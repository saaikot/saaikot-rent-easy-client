// src/app/dashboard/admin/all-rentals/page.tsx
"use client";

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

interface RentalData {
  _id: string;
  customerEmail: string;
  equipmentId: { name: string };
  totalAmount: number;
  paymentStatus: string;
  bookingStatus: string;
}

export default function AdminAllRentalsPage() {
  const [bookings, setBookings] = useState<RentalData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = useCallback(async () => {
    try {
      const token = (await authClient.token())?.data?.token;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      
      const res = await axios.get(`${backendUrl}/api/bookings`, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      setBookings(res.data.bookings);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load bookings");
    } finally {
      setLoading(false);
    }
  }, []);

  
  useEffect(() => { 
    const timer = setTimeout(() => {
      fetchBookings();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchBookings]);

  if (loading) return <div className="text-center py-20">Loading rentals...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">All Rentals</h1>
      
      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Equipment</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Payment</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {bookings.map(b => (
              <tr key={b._id}>
                <td className="px-6 py-4">{b.customerEmail}</td>
                <td className="px-6 py-4">{b.equipmentId?.name}</td>
                <td className="px-6 py-4 font-bold">${b.totalAmount}</td>
                <td className="px-6 py-4">{b.paymentStatus}</td>
                <td className="px-6 py-4">{b.bookingStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && <div className="p-6 text-center text-slate-500">No rentals found.</div>}
      </div>
    </div>
  );
}