// src/components/equipment/EquipmentCard.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface Equipment {
  _id: string;
  name: string;
  category: string;
  rentalPrice: number;
  rentalType: string;
  location: string;
  availableQuantity: number;
  image: string;
}

export default function EquipmentCard({ item, index }: { item: Equipment; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="h-full"
    >
      <div className="card bg-base-100 shadow-xl h-full flex flex-col">
        <figure className="h-52 relative">
          <Image
            src={item.image || "https://images.unsplash.com/photo-1581094794329-c8112a89af12"}
            alt={item.name}
            fill
            unoptimized
            className="object-cover"
          />
          <div className="absolute top-3 right-3 bg-primary text-primary-content px-3 py-1 rounded-full text-xs font-bold">
            {item.rentalType}
          </div>
        </figure>
        <div className="card-body flex-grow flex flex-col p-5">
          <div className="badge badge-outline badge-sm mb-2">{item.category}</div>
          <h2 className="card-title text-lg font-bold line-clamp-1">{item.name}</h2>
          <p className="text-sm text-base-content/70 flex-grow">
            {item.availableQuantity > 0 ? "Available for rent" : "Out of stock"}
          </p>
          
          <div className="flex justify-between items-center mt-4 mb-2">
            <span className="text-xl font-bold text-primary">
              ${item.rentalPrice} <span className="text-xs font-normal text-base-content/70">/ {item.rentalType}</span>
            </span>
            <span className="text-xs text-base-content/70">{item.location}</span>
          </div>
          
          <div className="card-actions justify-end mt-auto">
            <Link href={`/equipment/${item._id}`} className="btn btn-primary w-full">
              View Details
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}