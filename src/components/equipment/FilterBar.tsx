// src/components/equipment/FilterBar.tsx
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

const categories = [
  "Construction Equipment", "Photography Equipment",
  "Vehicles & Transportation", "Agriculture Equipment",
  "Electronics", "Event Equipment",
];

export default function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Local state for search input (to debounce)
  const [search, setSearch] = useState(searchParams.get("search") || "");

  // Get current filter values from URL
  const category = searchParams.get("category") || "";
  const rentalType = searchParams.get("rentalType") || "";
  const availability = searchParams.get("availability") || "";
  const sort = searchParams.get("sort") || "newest";

  // Function to update URL parameters
  const updateUrl = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.set("page", "1"); // Reset to page 1 on filter change
    router.push(`/equipment?${params.toString()}`);
  };

  // Debounce search input (500ms)
  useEffect(() => {
    if (search === (searchParams.get("search") || "")) return;

    const delay = setTimeout(() => {
      updateUrl("search", search);
    }, 500);
    return () => clearTimeout(delay);
  }, [search, searchParams]);

  return (
    <div className="bg-base-100 p-4 rounded-xl shadow-sm border border-base-300 grid grid-cols-1 md:grid-cols-5 gap-4">
      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or location..."
        className="input input-bordered w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category */}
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

      {/* Rental Type */}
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

      {/* Availability */}
      <select
        className="select select-bordered w-full"
        value={availability}
        onChange={(e) => updateUrl("availability", e.target.value)}
      >
        <option value="">All Availability</option>
        <option value="available">Available</option>
        <option value="unavailable">Unavailable</option>
      </select>

      {/* Sort */}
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