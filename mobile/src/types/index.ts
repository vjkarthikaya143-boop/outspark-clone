export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
}

export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: 'resume' | 'linkedin' | 'combo';
  features: string[];
  imageUrl?: string;
  isActive: boolean;
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  author: string;
  imageUrl?: string;
  createdAt: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}
