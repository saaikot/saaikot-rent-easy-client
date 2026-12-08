// src/components/home/FeaturedEquipment.tsx
"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import EquipmentCard from "../equipment/EquipmentCard";
import Link from "next/link";

// Define the type to avoid 'any' error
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

export default function FeaturedEquipment() {
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/equipment/featured")
      .then((res) => setEquipment(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-20"><span className="loading loading-spinner text-primary"></span></div>;

  return (
    <div className="py-20 bg-base-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-base-content">Featured Equipment</h2>
            <p className="mt-4 text-base-content/70">Top-rated equipment ready for rent</p>
          </div>
          <Link href="/equipment" className="btn btn-outline">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {equipment.map((item: Equipment, index: number) => (
            <EquipmentCard key={item._id} item={item} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}