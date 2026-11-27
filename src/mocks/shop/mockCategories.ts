import type { ProductCategory } from "@/types/shop";

export const MOCK_CATEGORIES: ProductCategory[] = [
  {
    id: "cat-1",
    name: "Electronics",
    slug: "electronics",
    description: "Laptops, tablets, smartwatches & gadgets",
    imageUrl:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=600&auto=format&fit=crop",
    productCount: 4,
  },
  {
    id: "cat-2",
    name: "Audio & Tech",
    slug: "audio",
    description: "Headphones, speakers & studio gear",
    imageUrl:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&auto=format&fit=crop",
    productCount: 3,
  },
  {
    id: "cat-3",
    name: "Fashion",
    slug: "fashion",
    description: "Apparel, sneakers & everyday essentials",
    imageUrl:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=600&auto=format&fit=crop",
    productCount: 3,
  },
  {
    id: "cat-4",
    name: "Home & Living",
    slug: "home-living",
    description: "Minimalist lighting, desks & decor",
    imageUrl:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=600&auto=format&fit=crop",
    productCount: 2,
  },
  {
    id: "cat-5",
    name: "Fitness",
    slug: "fitness",
    description: "Smart bands, bottles & workout gear",
    imageUrl:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=600&auto=format&fit=crop",
    productCount: 1,
  },
  {
    id: "cat-6",
    name: "Accessories",
    slug: "accessories",
    description: "Backpacks, wallets & desk mats",
    imageUrl:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop",
    productCount: 1,
  },
];
