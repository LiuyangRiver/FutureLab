import express from "express";
import { createServer as createViteServer } from "vite";
import pg from "pg";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Postgres Pool
const pool = new Pool({
  connectionString: process.env.POSTGRES_URL || process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === "production" ? { rejectUnauthorized: false } : false
});

// Initialize Database
async function initDb() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email TEXT UNIQUE,
        role TEXT DEFAULT 'user',
        membership_type TEXT DEFAULT 'free',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS posts (
        id SERIAL PRIMARY KEY,
        title TEXT,
        slug TEXT UNIQUE,
        excerpt TEXT,
        content TEXT,
        category TEXT,
        paywall_type TEXT DEFAULT 'free',
        price DECIMAL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS courses (
        id SERIAL PRIMARY KEY,
        title TEXT,
        description TEXT,
        teacher TEXT,
        price DECIMAL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS events (
        id SERIAL PRIMARY KEY,
        title TEXT,
        date TEXT,
        location TEXT,
        organizer TEXT,
        capacity INTEGER,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS login_logs (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id),
        email TEXT,
        ip_address TEXT,
        user_agent TEXT,
        logged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    // Seed some data if empty
    const postCountResult = await pool.query("SELECT COUNT(*) FROM posts");
    if (parseInt(postCountResult.rows[0].count) === 0) {
      await pool.query(
        "INSERT INTO posts (title, slug, excerpt, content, category, paywall_type) VALUES ($1, $2, $3, $4, $5, $6)",
        [
          "Understanding Search Funds in 2026",
          "understanding-search-funds",
          "A comprehensive guide to the Search Fund model and its evolution in the AI era.",
          "Full content about Search Funds...",
          "Insights",
          "free"
        ]
      );
      await pool.query(
        "INSERT INTO events (title, date, location, organizer, capacity, description) VALUES ($1, $2, $3, $4, $5, $6)",
        [
          "Future Lab Demo Day",
          "2026-05-15",
          "Shanghai / Online",
          "AreteSFA",
          100,
          "Showcasing the latest AI Agents and Matching Engine projects."
        ]
      );
    }
    console.log("Database initialized successfully");
  } catch (err) {
    console.error("Database initialization failed:", err);
  }
}

const app = express();
app.use(express.json());

// API Routes
app.get("/api/posts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM posts ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

app.get("/api/events", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM events ORDER BY date ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

app.get("/api/courses", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM courses");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch courses" });
  }
});

app.post("/api/login", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required" });

  try {
    // Find or create user
    let userResult = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    let user = userResult.rows[0];
    
    if (!user) {
      const insertResult = await pool.query(
        "INSERT INTO users (email) VALUES ($1) RETURNING *",
        [email]
      );
      user = insertResult.rows[0];
    }

    // Log the login
    await pool.query(
      "INSERT INTO login_logs (user_id, email, ip_address, user_agent) VALUES ($1, $2, $3, $4)",
      [
        user.id,
        email,
        req.ip || 'unknown',
        req.headers['user-agent'] || 'unknown'
      ]
    );

    res.json({ user });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
});

app.post("/api/register", async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: "Email is required" });

  try {
    const checkResult = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    if (checkResult.rows.length > 0) {
      return res.status(400).json({ error: "User already exists" });
    }

    const insertResult = await pool.query(
      "INSERT INTO users (email) VALUES ($1) RETURNING *",
      [email]
    );
    const user = insertResult.rows[0];

    res.json({ user });
  } catch (err) {
    console.error("Registration error:", err);
    res.status(500).json({ error: "Registration failed" });
  }
});

app.post("/api/membership/upgrade", async (req, res) => {
  const { userId, plan } = req.body;
  if (!userId || !plan) return res.status(400).json({ error: "Missing parameters" });

  try {
    const result = await pool.query(
      "UPDATE users SET membership_type = $1 WHERE id = $2 RETURNING *",
      [plan, userId]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json({ user: result.rows[0] });
  } catch (err) {
    console.error("Upgrade error:", err);
    res.status(500).json({ error: "Upgrade failed" });
  }
});

app.get("/api/admin/logs", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM login_logs ORDER BY logged_at DESC LIMIT 50");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch logs" });
  }
});

// WeChat OAuth Routes
app.get("/api/auth/wechat/url", (req, res) => {
  const appId = process.env.WECHAT_APP_ID;
  const redirectUri = encodeURIComponent(`${process.env.APP_URL}/auth/wechat/callback`);
  const state = Math.random().toString(36).substring(7);
  
  // WeChat Open Platform Website Login URL
  const url = `https://open.weixin.qq.com/connect/qrconnect?appid=${appId}&redirect_uri=${redirectUri}&response_type=code&scope=snsapi_login&state=${state}#wechat_redirect`;
  
  res.json({ url });
});

app.get("/auth/wechat/callback", async (req, res) => {
  const { code } = req.query;
  const appId = process.env.WECHAT_APP_ID;
  const appSecret = process.env.WECHAT_APP_SECRET;

  if (!code) {
    return res.status(400).send("No code provided");
  }

  try {
    // 1. Exchange code for access token
    const tokenResponse = await axios.get(
      `https://api.weixin.qq.com/sns/oauth2/access_token?appid=${appId}&secret=${appSecret}&code=${code}&grant_type=authorization_code`
    );

    const { access_token, openid, errcode, errmsg } = tokenResponse.data;

    if (errcode) {
      throw new Error(`WeChat error: ${errmsg}`);
    }

    // 2. Get user info (optional, but good for display name/avatar)
    const userResponse = await axios.get(
      `https://api.weixin.qq.com/sns/userinfo?access_token=${access_token}&openid=${openid}`
    );

    const wechatUser = userResponse.data;
    const email = `${openid}@wechat.com`; // Placeholder email for WeChat users

    // 3. Find or create user in DB
    let userResult = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
    let user = userResult.rows[0];
    
    if (!user) {
      const insertResult = await pool.query(
        "INSERT INTO users (email) VALUES ($1) RETURNING *",
        [email]
      );
      user = insertResult.rows[0];
    }

    // 4. Log the login
    await pool.query(
      "INSERT INTO login_logs (user_id, email, ip_address, user_agent) VALUES ($1, $2, $3, $4)",
      [user.id, email, req.ip || 'unknown', req.headers['user-agent'] || 'unknown']
    );

    // 5. Send success message to parent window and close popup
    res.send(`
      <html>
        <body>
          <script>
            if (window.opener) {
              window.opener.postMessage({ 
                type: 'OAUTH_AUTH_SUCCESS', 
                user: ${JSON.stringify(user)} 
              }, '*');
              window.close();
            } else {
              window.location.href = '/';
            }
          </script>
          <p>WeChat Login Successful. This window should close automatically.</p>
        </body>
      </html>
    `);
  } catch (err) {
    console.error("WeChat callback error:", err);
    res.status(500).send("Authentication failed");
  }
});

async function setupServer() {
  await initDb();

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      // Skip API routes
      if (req.path.startsWith('/api/')) return;
      res.sendFile(path.join(distPath, "index.html"));
    });
  }
}

setupServer();

// For local development
if (process.env.NODE_ENV !== "production" || !process.env.VERCEL) {
  const PORT = 3000;
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
