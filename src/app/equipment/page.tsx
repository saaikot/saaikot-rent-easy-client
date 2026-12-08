// src/app/equipment/page.tsx
"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import api from "@/lib/api";
import EquipmentCard from "@/components/equipment/EquipmentCard";
import FilterBar from "@/components/equipment/FilterBar";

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

function EquipmentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);

  const page = Number(searchParams.get("page")) || 1;

  useEffect(() => {
    const fetchEquipment = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams(searchParams.toString());
        if (!params.has("limit")) params.set("limit", "9");

        const res = await api.get(`/equipment?${params.toString()}`);
        setEquipment(res.data.items);
        setTotalPages(res.data.pages);
      } catch (error) {
        console.error("Failed to fetch equipment", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEquipment();
  }, [searchParams]);

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", newPage.toString());
    router.push(`/equipment?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-base-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-base-content mb-2">All Equipment</h1>
          <p className="text-base-content/70">Browse our collection of high-quality rental equipment.</p>
        </div>

        <div className="mb-8">
          <FilterBar />
        </div>

        {loading ? (
          <div className="text-center py-20">
            <span className="loading loading-spinner text-primary loading-lg"></span>
          </div>
        ) : equipment.length === 0 ? (
          <div className="text-center py-20 bg-base-100 rounded-xl border border-dashed border-base-300">
            <h3 className="text-lg font-medium text-base-content">No equipment found</h3>
            <p className="text-base-content/70 mt-1">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {equipment.map((item, index) => (
                <EquipmentCard key={item._id} item={item} index={index} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-10">
                <div className="join">
                  <button 
                    className="join-item btn" 
                    disabled={page === 1}
                    onClick={() => handlePageChange(page - 1)}
                  >
                    «
                  </button>
                  <button className="join-item btn btn-active">Page {page} of {totalPages}</button>
                  <button 
                    className="join-item btn" 
                    disabled={page === totalPages}
                    onClick={() => handlePageChange(page + 1)}
                  >
                    »
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function AllEquipmentPage() {
  return (
    <Suspense fallback={<div className="text-center py-20"><span className="loading loading-spinner text-primary loading-lg"></span></div>}>
      <EquipmentContent />
    </Suspense>
  );
}