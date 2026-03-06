export type Language = 'en' | 'zh';

export const translations = {
  en: {
    nav: {
      insights: 'Insights',
      academy: 'Academy',
      events: 'Events',
      membership: 'Membership',
      login: 'Login'
    },
    hero: {
      badge: 'Future Laboratory Ecosystem',
      title: 'Architecting the Search Fund Scenius.',
      subtitle: 'Empowering EIRs and entrepreneurs through AI-driven matching engines, collaborative co-creation, and institutional-grade methodologies.',
      ctaPrimary: 'Explore Insights',
      ctaSecondary: 'Join Membership'
    },
    roles: {
      entrepreneurs: { title: 'Entrepreneurs', desc: 'EIRs looking for their next acquisition target.' },
      enterprises: { title: 'Enterprises', desc: 'Innovation-driven firms seeking transformation.' },
      capital: { title: 'Capital', desc: 'Institutional investors and family offices.' },
      mentors: { title: 'Mentors', desc: 'Industry experts guiding the next generation.' }
    },
    insights: {
      title: 'Latest Insights',
      subtitle: 'Thought leadership from the Future Lab.',
      viewAll: 'View all'
    },
    academy: {
      title: 'Academy',
      subtitle: 'Master the Search Fund model with our specialized cohorts.',
      learnMore: 'Learn More'
    },
    events: {
      title: 'Upcoming Events',
      subtitle: 'Connect with the ecosystem at our global summits and local salons.',
      register: 'Register'
    },
    membership: {
      title: 'Join the Ecosystem',
      subtitle: 'Unlock exclusive insights, priority event access, and institutional-grade tools.',
      getStarted: 'Get Started',
      contactUs: 'Contact Us',
      plans: {
        free: { name: 'Free', price: '$0', desc: 'Basic access to insights and events.' },
        pro: { name: 'Pro', price: '$99/mo', desc: 'Full access to insights, academy, and priority events.' },
        partner: { name: 'Partner', price: 'Custom', desc: 'Institutional-grade tools and strategic partnership.' }
      },
      joinNow: 'Join Now',
      currentPlan: 'Current Plan',
      upgradeSuccess: 'Membership upgraded successfully!'
    },
    about: {
      title: 'About AreteSFA',
      desc: 'AreteSFA is a next-generation platform dedicated to the Search Fund ecosystem. We combine traditional investment wisdom with cutting-edge AI technology to create a "Scenius"—a collective intelligence that accelerates innovation and entrepreneurship.'
    },
    ai: {
      title: 'AI Mentor',
      subtitle: 'Future Lab Ecosystem',
      placeholder: 'Ask about Search Funds...',
      welcome: 'Hello! I am your AreteSFA Mentor. How can I help you navigate the Future Lab ecosystem today?'
    },
    auth: {
      loginTitle: 'Welcome Back',
      loginSubtitle: 'Enter your email to access your account.',
      registerTitle: 'Create Account',
      registerSubtitle: 'Join the AreteSFA ecosystem today.',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@company.com',
      loginButton: 'Sign In',
      registerButton: 'Sign Up',
      logoutButton: 'Sign Out',
      wechatLogin: 'WeChat Login',
      success: 'Successfully logged in!',
      registerSuccess: 'Account created successfully!',
      error: 'Please enter a valid email.',
      noAccount: "Don't have an account?",
      hasAccount: 'Already have an account?',
      switchToRegister: 'Sign Up',
      switchToLogin: 'Sign In'
    }
  },
  zh: {
    nav: {
      insights: '洞察',
      academy: '学院',
      events: '活动',
      membership: '会员',
      login: '登录'
    },
    hero: {
      badge: '未来实验室生态系统',
      title: '构建搜索基金的集体智慧。',
      subtitle: '通过 AI 驱动的匹配引擎、协作共创和机构级方法论，赋能 EIR 和创业者。',
      ctaPrimary: '探索洞察',
      ctaSecondary: '加入会员'
    },
    roles: {
      entrepreneurs: { title: '创业者', desc: '寻找下一个收购目标的 EIR。' },
      enterprises: { title: '企业', desc: '寻求转型的创新驱动型公司。' },
      capital: { title: '资本', desc: '机构投资者和家族办公室。' },
      mentors: { title: '导师', desc: '指导下一代的行业专家。' }
    },
    insights: {
      title: '最新洞察',
      subtitle: '来自未来实验室的思想领导力。',
      viewAll: '查看全部'
    },
    academy: {
      title: '学院',
      subtitle: '通过我们的专业训练营掌握搜索基金模型。',
      learnMore: '了解更多'
    },
    events: {
      title: '近期活动',
      subtitle: '在全球峰会和本地沙龙中与生态系统建立联系。',
      register: '立即报名'
    },
    membership: {
      title: '加入生态系统',
      subtitle: '解锁专属洞察、优先活动访问权和机构级工具。',
      getStarted: '开始使用',
      contactUs: '联系我们',
      plans: {
        free: { name: '免费版', price: '¥0', desc: '基础洞察和活动访问权限。' },
        pro: { name: '专业版', price: '¥699/月', desc: '完整洞察、学院课程和优先活动权。' },
        partner: { name: '合作伙伴', price: '定制', desc: '机构级工具和战略合作伙伴关系。' }
      },
      joinNow: '立即加入',
      currentPlan: '当前方案',
      upgradeSuccess: '会员升级成功！'
    },
    about: {
      title: '关于 AreteSFA',
      desc: 'AreteSFA 是一个致力于搜索基金生态系统的下一代平台。我们将传统的投资智慧与尖端的 AI 技术相结合，创造一个“Scenius”——一个加速创新和创业的集体智慧。'
    },
    ai: {
      title: 'AI 导师',
      subtitle: '未来实验室生态系统',
      placeholder: '询问关于搜索基金的问题...',
      welcome: '您好！我是您的 AreteSFA 导师。今天我能如何帮助您了解未来实验室生态系统？'
    },
    auth: {
      loginTitle: '欢迎回来',
      loginSubtitle: '输入您的邮箱以访问您的账户。',
      registerTitle: '创建账户',
      registerSubtitle: '立即加入 AreteSFA 生态系统。',
      emailLabel: '电子邮箱',
      emailPlaceholder: 'name@company.com',
      loginButton: '登录',
      registerButton: '注册',
      logoutButton: '退出登录',
      wechatLogin: '微信登录',
      success: '登录成功！',
      registerSuccess: '账户创建成功！',
      error: '请输入有效的邮箱。',
      noAccount: '还没有账户？',
      hasAccount: '已有账户？',
      switchToRegister: '立即注册',
      switchToLogin: '立即登录'
    }
  }
};
