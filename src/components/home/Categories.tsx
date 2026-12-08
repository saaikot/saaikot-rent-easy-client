// src/components/home/Categories.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const categories = [
  { name: "Construction Equipment", icon: "🏗️" },
  { name: "Photography Equipment", icon: "📷" },
  { name: "Vehicles & Transportation", icon: "🚚" },
  { name: "Agriculture Equipment", icon: "🚜" },
  { name: "Electronics", icon: "💻" },
  { name: "Event Equipment", icon: "🎪" },
];

export default function Categories() {
  return (
    <div className="py-20 bg-base-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-base-content">Popular Categories</h2>
          <p className="mt-4 text-base-content/70">Explore equipment by category</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link 
                href={`/equipment?category=${encodeURIComponent(cat.name)}`}
                className="flex flex-col items-center justify-center p-6 bg-base-100 rounded-xl hover:shadow-lg transition-all h-full border border-base-300"
              >
                <span className="text-4xl mb-4">{cat.icon}</span>
                <span className="text-sm font-semibold text-center text-base-content">{cat.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}