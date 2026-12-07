import { getProduct } from "@/data/products";
import type { CartItems, CartProductLine } from "@/types/storefront";

export function getCartLines(cart: CartItems): CartProductLine[] {
  return Object.entries(cart).flatMap(([productId, quantity]) => {
    const product = getProduct(productId);
    return product ? [{ product, quantity }] : [];
  });
}

export function getCartSubtotal(lines: CartProductLine[]) {
  return lines.reduce(
    (total, line) => total + line.product.price * line.quantity,
    0,
  );
}
