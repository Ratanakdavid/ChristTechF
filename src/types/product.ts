export interface Product {
  id: number;
  name: string;
  description?: string | null;
  price: string;
  stock: number;
  imageUrl?: string | null;
  categoryId: number;
  category: {
    id: number;
    name: string;
  };
  rating?: string | null;
  reviewCount?: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductDto {
  name: string;
  description?: string;
  price: number;
  stock: number;
  imageUrl?: string;
  categoryId: number;
  rating?: number;
  reviewCount?: number;
}

export type UpdateProductDto = Partial<CreateProductDto>;