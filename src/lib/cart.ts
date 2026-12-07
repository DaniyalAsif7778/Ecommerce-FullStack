import { getProduct } from "@/data/products";
import type { CartItems, CartProductLine } from "@/types/storefront";

export function getCartLines(cart: CartItems): CartProductLine[] {
  return Object.entries(cart).flatMap(([productId, quantity]) => {
    const product = getProduct(productId);
    // Ignore stale IDs so removed catalog entries cannot break cart pages.
    return product ? [{ product, quantity }] : [];
  });
}

export function getCartSubtotal(lines: CartProductLine[]) {
  // Subtotal excludes shipping and discounts; those are displayed separately.
  return lines.reduce(
    (total, line) => total + line.product.price * line.quantity,
    0,
  );
}
