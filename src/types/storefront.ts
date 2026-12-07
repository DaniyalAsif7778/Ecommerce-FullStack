import type { Product } from "@/types/product";

export type CartItems = Record<string, number>;
export type CartProductLine = { product: Product; quantity: number };

export interface StorefrontSeed {
  cart: CartItems;
  wishlist: string[];
}

export interface StorefrontState extends StorefrontSeed {
  cartCount: number;
  addToCart: (productId: string, quantity?: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  moveWishlistToCart: () => void;
}
