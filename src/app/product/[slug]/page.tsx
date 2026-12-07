import { notFound } from "next/navigation";

import { ProductDetailView } from "@/sections/product-detail-view";
import { getProduct, products } from "@/data/products";

export const instant = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return <ProductDetailView product={product} />;
}
