// src/components/equipment/FilterBar.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useCallback } from "react"; // Imported useCallback

const categories = [
  "Construction Equipment", "Photography Equipment",
  "Vehicles & Transportation", "Agriculture Equipment",
  "Electronics", "Event Equipment",
];

export default function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const category = searchParams.get("category") || "";
  const rentalType = searchParams.get("rentalType") || "";
  const availability = searchParams.get("availability") || "";
  const sort = searchParams.get("sort") || "newest";

  // Wrapped in useCallback to fix the missing dependency warning
  const updateUrl = useCallback((key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.set("page", "1"); 
    router.push(`/equipment?${params.toString()}`);
  }, [searchParams, router]);

  useEffect(() => {
    if (search === (searchParams.get("search") || "")) return;

    const delay = setTimeout(() => {
      updateUrl("search", search);
    }, 500);
    return () => clearTimeout(delay);
  }, [search, searchParams, updateUrl]); // Added updateUrl here

  return (
    <div className="bg-base-100 p-4 rounded-xl shadow-sm border border-base-300 grid grid-cols-1 md:grid-cols-5 gap-4">
      <input
        type="text"
        placeholder="Search by name or location..."
        className="input input-bordered w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="select select-bordered w-full"
        value={category}
        onChange={(e) => updateUrl("category", e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <select
        className="select select-bordered w-full"
        value={rentalType}
        onChange={(e) => updateUrl("rentalType", e.target.value)}
      >
        <option value="">All Rental Types</option>
        <option value="Daily">Daily</option>
        <option value="Weekly">Weekly</option>
        <option value="Monthly">Monthly</option>
      </select>

      <select
        className="select select-bordered w-full"
        value={availability}
        onChange={(e) => updateUrl("availability", e.target.value)}
      >
        <option value="">All Availability</option>
        <option value="available">Available</option>
        <option value="unavailable">Unavailable</option>
      </select>

      <select
        className="select select-bordered w-full"
        value={sort}
        onChange={(e) => updateUrl("sort", e.target.value)}
      >
        <option value="newest">Recently Added</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
      </select>
    </div>
  );
}