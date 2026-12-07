"use client";

import Image from "next/image";
import { useState } from "react";

import type { Product } from "@/types/product";

export function ProductGallery({ product }: { product: Product }) {
  const [selectedImage, setSelectedImage] = useState(0);

  return (
    <div className="grid grid-cols-[72px_minmax(0,1fr)] gap-3 sm:grid-cols-[84px_minmax(0,1fr)] sm:gap-4">
      <div className="flex flex-col gap-3">
        {product.images.slice(0, 4).map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setSelectedImage(index)}
            aria-label={`View product image ${index + 1}`}
            aria-pressed={selectedImage === index}
            className={`bg-secondary relative aspect-square overflow-hidden rounded-md ${selectedImage === index ? "ring-brand ring-2" : ""}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="84px"
              className="object-contain p-2"
            />
          </button>
        ))}
      </div>
      <div className="bg-secondary relative aspect-square overflow-hidden rounded-md">
        <Image
          src={product.images[selectedImage]?.src ?? product.images[0].src}
          alt={product.images[selectedImage]?.alt ?? product.images[0].alt}
          fill
          priority
          sizes="(max-width: 1024px) 75vw, 42vw"
          className="object-contain p-5 sm:p-8"
        />
      </div>
    </div>
  );
}
