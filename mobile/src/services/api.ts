import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '../constants';
import { User, Product, Blog, ContactForm } from '../types';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('token');
      await AsyncStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
      await AsyncStorage.setItem('token', response.data.token);
      await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },
  
  register: async (email: string, password: string, name: string, phone?: string) => {
    const response = await api.post('/auth/register', { email, password, name, phone });
    if (response.data.token) {
      await AsyncStorage.setItem('token', response.data.token);
      await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },
  
  socialLogin: async (email: string, name: string, provider: string, providerId?: string) => {
    const response = await api.post('/auth/social', { email, name, provider, providerId });
    if (response.data.token) {
      await AsyncStorage.setItem('token', response.data.token);
      await AsyncStorage.setItem('user', JSON.stringify(response.data.user));
    }
    return response.data;
  },
  
  logout: async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
  },
  
  getCurrentUser: async (): Promise<User | null> => {
    const userStr = await AsyncStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },
  
  isAuthenticated: async (): Promise<boolean> => {
    const token = await AsyncStorage.getItem('token');
    return !!token;
  },
};

export const productService = {
  getProducts: async (): Promise<Product[]> => {
    const response = await api.get('/products');
    return response.data;
  },
  
  getProduct: async (id: string): Promise<Product> => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },
};

export const blogService = {
  getBlogs: async (): Promise<Blog[]> => {
    const response = await api.get('/blog');
    return response.data;
  },
  
  getBlog: async (slug: string): Promise<Blog> => {
    const response = await api.get(`/blog/${slug}`);
    return response.data;
  },
};

export const testimonialService = {
  getTestimonials: async (product?: string) => {
    const params = product ? { product } : {};
    const response = await api.get('/testimonials', { params });
    return response.data;
  },
};

export const contactService = {
  submitContact: async (data: ContactForm) => {
    const response = await api.post('/contact', data);
    return response.data;
  },
};

export const userService = {
  getProfile: async (): Promise<User> => {
    const response = await api.get('/user/profile');
    return response.data;
  },
  
  updateProfile: async (data: { name?: string; phone?: string }) => {
    const response = await api.put('/user/profile', data);
    return response.data;
  },
};

export default api;
