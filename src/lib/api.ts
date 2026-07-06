import { Category, CreateCategoryDto, UpdateCategoryDto } from '@/types/category';
import { AuthResponse, LoginPayload, RegisterPayload } from '@/types/auth';
import { Product, CreateProductDto, UpdateProductDto } from '@/types/product';
import { Order } from '@/types/order';
import { CartItem } from '@/types/cart';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('accessToken');
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const token = getToken();

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message || `API error: ${res.status}`);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

export const authApi = {
  register: (data: RegisterPayload) =>
    request<AuthResponse>('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  login: (data: LoginPayload) =>
    request<AuthResponse>('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  profile: () => request<{ userId: number; email: string; role: string }>('/auth/profile'),
};

export const categoryApi = {
  getAll: () => request<Category[]>('/categories'),
  getOne: (id: number) => request<Category>(`/categories/${id}`),
  create: (data: CreateCategoryDto) =>
    request<Category>('/categories', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: UpdateCategoryDto) =>
    request<Category>(`/categories/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (id: number) => request<void>(`/categories/${id}`, { method: 'DELETE' }),
};

export const productApi = {
  getAll: (categoryId?: number) =>
    request<Product[]>(`/products${categoryId ? `?categoryId=${categoryId}` : ''}`),
  getOne: (id: number) => request<Product>(`/products/${id}`),
  create: (data: CreateProductDto) =>
    request<Product>('/products', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: UpdateProductDto) =>
    request<Product>(`/products/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  delete: (id: number) => request<void>(`/products/${id}`, { method: 'DELETE' }),
};

export const cartApi = {
  getAll: () => request<CartItem[]>('/cart'),
  add: (productId: number, quantity: number = 1) =>
    request<CartItem>('/cart', { method: 'POST', body: JSON.stringify({ productId, quantity }) }),
  updateQuantity: (id: number, quantity: number) =>
    request<CartItem>(`/cart/${id}`, { method: 'PATCH', body: JSON.stringify({ quantity }) }),
  remove: (id: number) => request<void>(`/cart/${id}`, { method: 'DELETE' }),
  clear: () => request<void>('/cart', { method: 'DELETE' }),
};

export const orderApi = {
  checkout: () => request<Order>('/orders/checkout', { method: 'POST' }),
  getMine: () => request<Order[]>('/orders/my'),
  getAll: () => request<Order[]>('/orders'),
  getOne: (id: number) => request<Order>(`/orders/${id}`),
  updateStatus: (id: number, status: Order['status']) =>
    request<Order>(`/orders/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
};