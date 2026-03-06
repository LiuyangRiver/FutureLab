export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  paywall_type: 'free' | 'paid' | 'member';
  price: number;
  created_at: string;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  teacher: string;
  price: number;
  created_at: string;
}

export interface Event {
  id: number;
  title: string;
  date: string;
  location: string;
  organizer: string;
  capacity: number;
  description: string;
  created_at: string;
}

export interface User {
  id: number;
  email: string;
  role: 'user' | 'admin';
  membership_type: 'free' | 'pro' | 'partner';
}
