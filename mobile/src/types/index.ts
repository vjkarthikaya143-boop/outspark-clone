export interface User {
  _id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  isSocialLogin?: boolean;
  createdAt?: string;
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
  createdAt?: string;
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  author: string;
  imageUrl?: string;
  category?: string;
  isPublished?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface Testimonial {
  _id: string;
  name: string;
  text: string;
  product?: string;
  rating?: number;
  avatar?: string;
  isActive?: boolean;
  createdAt?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}
