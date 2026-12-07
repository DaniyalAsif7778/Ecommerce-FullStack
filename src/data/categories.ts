export const departmentCategories = [
  "Woman’s Fashion",
  "Men’s Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby’s & Toys",
  "Groceries & Pets",
  "Health & Beauty",
] as const;

export const productCategoryFilters = [
  "All Products",
  "Electronics",
  "Fashion",
  "Gaming",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby’s & Toys",
  "Groceries & Pets",
  "Health & Beauty",
  "Phones",
  "Computers",
  "SmartWatch",
  "Camera",
  "HeadPhones",
  "Men’s Fashion",
  "Woman’s Fashion",
] as const;

const aliases: Record<string, string[]> = {
  // The UI offers department filters while products use broader catalog categories.
  // Map each department to the product categories that should appear for it.
  Phones: ["Electronics"],
  Computers: ["Electronics"],
  SmartWatch: ["Electronics"],
  Camera: ["Electronics"],
  HeadPhones: ["Electronics"],
  "Men’s Fashion": ["Fashion"],
  "Woman’s Fashion": ["Fashion"],
  Medicine: ["Health & Beauty"],
};

export function productMatchesCategory(
  productCategory: string | undefined,
  selectedCategory: string,
) {
  if (!productCategory || selectedCategory === "All Products") return true;
  const mappedCategories = aliases[selectedCategory] ?? [selectedCategory];
  return mappedCategories.includes(productCategory);
}
