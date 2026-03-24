import connectDB from "../lib/mongodb";
import Product from "../models/Product";
import Category from "../models/Category";
import { products } from "../data/products";
import { categories } from "../data/categories";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function seed() {
  await connectDB();

  try {
    // Clear existing data
    await Product.deleteMany({});
    await Category.deleteMany({});

    // Map categories to match model if necessary
    const formattedCategories = categories.map(cat => ({
      slug: cat.slug,
      name: cat.name,
      description: cat.description,
      image: cat.image,
      productCount: cat.productCount
    }));

    await Category.insertMany(formattedCategories);
    console.log("Categories seeded!");

    // Map products to match model
    const formattedProducts = products.map(p => ({
      name: p.name,
      slug: p.slug,
      category: p.category,
      brand: p.brand,
      price: p.price,
      originalPrice: p.originalPrice,
      image: p.image,
      images: p.images,
      description: p.description,
      features: p.features,
      inStock: p.inStock,
      rating: p.rating,
      reviewCount: p.reviewCount,
      badge: p.badge
    }));

    await Product.insertMany(formattedProducts);
    console.log("Products seeded!");

    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
}

seed();
