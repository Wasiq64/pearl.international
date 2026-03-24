export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "1",
    slug: "electronics",
    name: "Electronics",
    description:
      "Latest gadgets, smartphones, laptops, TVs, and home appliances.",
    image: "/images/categories/electronics.jpg",
    productCount: 12,
  },
  {
    id: "2",
    slug: "disposable-items",
    name: "Disposable Items",
    description:
      "Plates, cups, cutlery, napkins, and eco-friendly disposable products.",
    image: "/images/categories/disposable.jpg",
    productCount: 10,
  },
  {
    id: "3",
    slug: "stationery",
    name: "Stationery",
    description:
      "Pens, notebooks, files, organizers, and premium office supplies.",
    image: "/images/categories/stationery.jpg",
    productCount: 10,
  },
  {
    id: "4",
    slug: "crockery",
    name: "Crockery",
    description:
      "Dinner sets, tea sets, mugs, bowls, and fine kitchen crockery.",
    image: "/images/categories/crockery.jpg",
    productCount: 10,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
