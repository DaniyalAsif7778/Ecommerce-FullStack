"use client";

import { create } from "zustand";

import { storefrontSeed } from "@/data/storefront-seed";
import type { StorefrontState } from "@/types/storefront";

export const useStorefront = create<StorefrontState>()((set) => ({
  cart: { ...storefrontSeed.cart },
  wishlist: [...storefrontSeed.wishlist],
  cartCount: Object.keys(storefrontSeed.cart).length,
  addToCart: (productId, quantity = 1) =>
    set((state) => {
      const cart = {
        ...state.cart,
        [productId]: (state.cart[productId] ?? 0) + quantity,
      };
      return { cart, cartCount: Object.keys(cart).length };
    }),
  setQuantity: (productId, quantity) =>
    set((state) => {
      const cart = { ...state.cart };
      if (quantity < 1) delete cart[productId];
      else cart[productId] = quantity;
      return { cart, cartCount: Object.keys(cart).length };
    }),
  removeFromCart: (productId) =>
    set((state) => {
      const cart = { ...state.cart };
      delete cart[productId];
      return { cart, cartCount: Object.keys(cart).length };
    }),
  clearCart: () => set({ cart: {}, cartCount: 0 }),
  toggleWishlist: (productId) =>
    set((state) => ({
      wishlist: state.wishlist.includes(productId)
        ? state.wishlist.filter((id) => id !== productId)
        : [...state.wishlist, productId],
    })),
  moveWishlistToCart: () =>
    set((state) => {
      const cart = { ...state.cart };
      for (const productId of state.wishlist) {
        cart[productId] = (cart[productId] ?? 0) + 1;
      }
      return {
        cart,
        cartCount: Object.keys(cart).length,
        wishlist: [],
      };
    }),
}));
