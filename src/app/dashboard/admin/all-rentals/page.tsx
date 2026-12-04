// src/app/dashboard/admin/all-rentals/page.tsx
"use client";

// Importing necessary tools
import { useEffect, useState } from "react";
import axios from "axios";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

// A simple type for rental data
interface RentalData {
  _id: string;
  customerEmail: string;
  equipmentId: { name: string };
  totalAmount: number;
  paymentStatus: string;
  bookingStatus: string;
}

export default function AdminAllRentalsPage() {
  // State to store all bookings
  const [bookings, setBookings] = useState<RentalData[]>([]);

  // Function to fetch all bookings
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get token and backend URL
        const token = (await authClient.token())?.data?.token;
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
        
        // Call API
        const res = await axios.get(`${backendUrl}/api/bookings`, { 
          headers: { Authorization: `Bearer ${token}` } 
        });
        
        // Save data
        setBookings(res.data.bookings);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load bookings");
      }
    };
    
    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <h1 className="text-2xl font-bold">All Rentals</h1>
      
      {/* Table Container */}
      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          
          {/* Table Head */}
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Equipment</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Payment</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          
          {/* Table Body */}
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
      </div>
    </div>
  );
}