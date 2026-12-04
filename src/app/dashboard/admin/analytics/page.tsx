// src/app/dashboard/admin/analytics/page.tsx
"use client";

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { authClient } from "@/lib/auth-client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { toast } from "sonner";

interface AnalyticsData {
  totals: {
    totalUsers: number;
    totalEquipment: number;
    totalBookings: number;
    pendingApprovals: number;
    completedRentals: number;
    totalRevenue: number;
  };
  monthlyBookings: { _id: { year: number; month: number }; count: number; revenue: number }[];
}

export default function AdminAnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = useCallback(async () => {
    try {
      const token = (await authClient.token())?.data?.token;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      const res = await axios.get(`${backendUrl}/api/analytics/admin`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setData(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load analytics");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => fetchAnalytics(), 0);
    return () => clearTimeout(timer);
  }, [fetchAnalytics]);

  if (loading) return <div className="text-center py-20">Loading analytics...</div>;
  if (!data) return <div className="text-center py-20">No data available</div>;

  // Format data for chart
  const chartData = data.monthlyBookings.map(item => ({
    name: `${item._id.month}/${item._id.year}`,
    bookings: item.count,
    revenue: item.revenue
  }));

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Analytics</h1>
      
      {/* Top Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white border rounded shadow-sm">Total Users: {data.totals.totalUsers}</div>
        <div className="p-4 bg-white border rounded shadow-sm">Total Equipment: {data.totals.totalEquipment}</div>
        <div className="p-4 bg-white border rounded shadow-sm">Total Bookings: {data.totals.totalBookings}</div>
        <div className="p-4 bg-white border rounded shadow-sm">Pending Approvals: {data.totals.pendingApprovals}</div>
        <div className="p-4 bg-white border rounded shadow-sm">Completed Rentals: {data.totals.completedRentals}</div>
        <div className="p-4 bg-white border rounded shadow-sm text-green-600 font-bold">Total Revenue: ${data.totals.totalRevenue}</div>
      </div>

      {/* Chart */}
      <div className="bg-white p-6 border rounded shadow-sm h-80">
        <h2 className="text-lg font-bold mb-4">Monthly Bookings</h2>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="bookings" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}