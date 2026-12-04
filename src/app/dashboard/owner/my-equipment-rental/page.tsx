// src/app/dashboard/owner/my-equipment-rental/page.tsx
"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface Rental {
  _id: string;
  customerName: string;
  customerEmail: string;
  equipmentId: { name: string };
  rentalStartDate: string;
  rentalEndDate: string;
  requiredQuantity: number;
  totalAmount: number;
  paymentStatus: string;
  bookingStatus: string;
}

export default function OwnerRentalsPage() {
  const [bookings, setBookings] = useState<Rental[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRentals = async () => {
      try {
        const tokenRes = await authClient.token();
        const token = tokenRes?.data?.token;
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
        const res = await axios.get(`${backendUrl}/api/bookings/owner-rentals`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setBookings(res.data.bookings || []);
      } catch (error) {
        
        console.error(error);
        toast.error("Failed to load rentals");
      } finally {
        setLoading(false);
      }
    };
    fetchRentals();
  }, []);

  const handleUpdateStatus = async (id: string, status: string) => {
    try {
      const tokenRes = await authClient.token();
      const token = tokenRes?.data?.token;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      await axios.patch(`${backendUrl}/api/bookings/${id}/status`, { bookingStatus: status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success(`Booking marked as ${status}`);
      window.location.reload();
    } catch (error) {
      
      console.error(error);
      toast.error("Failed to update status");
    }
  };

  if (loading) return <div>Loading rentals...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Equipment Rentals</h1>
      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-700">Equipment</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Customer</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Dates</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Qty</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Amount</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Status</th>
              <th className="px-6 py-4 font-semibold text-slate-700">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {bookings.map((b) => (
              <tr key={b._id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-medium">{b.equipmentId?.name}</td>
                <td className="px-6 py-4">{b.customerName}<br/><span className="text-xs text-slate-500">{b.customerEmail}</span></td>
                <td className="px-6 py-4 text-xs">{new Date(b.rentalStartDate).toLocaleDateString()} to {new Date(b.rentalEndDate).toLocaleDateString()}</td>
                <td className="px-6 py-4">{b.requiredQuantity}</td>
                <td className="px-6 py-4 font-bold">${b.totalAmount}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                    {b.bookingStatus}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  {b.bookingStatus === 'confirmed' && (
                    <Button size="sm" onClick={() => handleUpdateStatus(b._id, 'completed')}>Mark Completed</Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {bookings.length === 0 && <div className="p-6 text-center text-slate-500">No rentals found.</div>}
      </div>
    </div>
  );
}