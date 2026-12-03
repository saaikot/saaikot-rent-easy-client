// src/app/dashboard/favorites/page.tsx
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface Favorite {
  _id: string;
  equipmentId: {
    _id: string;
    name: string;
    imageURL: string;
    price: number;
  };
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  // 👇 fetchFavorites ফাংশনটি useEffect-এর ভেতরে সরিয়ে নেওয়া হয়েছে
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const tokenRes = await authClient.token();
        const token = tokenRes?.data?.token;
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

        const res = await axios.get(`${backendUrl}/api/favorites`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setFavorites(res.data.favorites || []);
      } catch (error) {
        toast.error("Failed to load favorites");
      } finally {
        setLoading(false);
      }
    };
    
    fetchFavorites();
  }, []);

  const handleRemove = async (equipmentId: string) => {
    try {
      const tokenRes = await authClient.token();
      const token = tokenRes?.data?.token;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

      await axios.delete(`${backendUrl}/api/favorites/${equipmentId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Removed from favorites");
      setFavorites(favorites.filter(fav => fav.equipmentId?._id !== equipmentId));
    } catch (error) {
      toast.error("Failed to remove");
    }
  };

  if (loading) return <div>Loading favorites...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">My Favorites</h1>
      
      {favorites.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-xl border">
          {/* 👇 React Error Fix: &apos; ব্যবহার করা হয়েছে */}
          <p className="text-slate-500">You haven&apos;t added any equipment to favorites yet.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="px-6 py-4 font-semibold text-slate-700">Equipment</th>
                <th className="px-6 py-4 font-semibold text-slate-700">Price</th>
                <th className="px-6 py-4 font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {favorites.map((fav) => {
                const eq = fav.equipmentId;
                if (!eq) return null;
                
                return (
                  <tr key={fav._id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img src={eq.imageURL} alt="eq" className="w-10 h-10 rounded object-cover" />
                      <span className="font-medium">{eq.name}</span>
                    </td>
                    <td className="px-6 py-4 font-bold">${eq.price}</td>
                    <td className="px-6 py-4 flex gap-2">
                      <Link href={`/all-equipment/${eq._id}`}>
                        <Button size="sm" variant="outline">View Details</Button>
                      </Link>
                      <Button size="sm" variant="destructive" onClick={() => handleRemove(eq._id)}>
                        <Trash2 className="w-4 h-4 mr-1" /> Remove
                      </Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}