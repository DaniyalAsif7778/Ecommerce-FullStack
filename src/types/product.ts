export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductColor {
  name: string;
  value: string;
}

/** Presentation model only; connect it to a data source when one is requested. */
export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  compareAtPrice?: number;
  images: ProductImage[];
  colors?: ProductColor[];
  category?: string;
  rating?: number;
  reviewCount?: number;
  badge?: string;
}
