// src/app/dashboard/admin/all-equipment/page.tsx
"use client";

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface EquipmentData {
  _id: string;
  name: string;
  ownerName: string;
  status: string;
}

export default function AdminAllEquipmentPage() {
  const [equipment, setEquipment] = useState<EquipmentData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEquipment = useCallback(async (showLoading = false) => {
    try {
      if (showLoading) setLoading(true);
      const token = (await authClient.token())?.data?.token;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      
      const res = await axios.get(`${backendUrl}/api/equipment/admin/all`, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      setEquipment(res.data.items);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load equipment");
    } finally {
      setLoading(false);
    }
  }, []);

  
  useEffect(() => { 
    const timer = setTimeout(() => {
      fetchEquipment();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchEquipment]);

  const updateStatus = async (id: string, action: 'approve' | 'reject') => {
    try {
      const token = (await authClient.token())?.data?.token;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      
      await axios.patch(`${backendUrl}/api/equipment/${id}/${action}`, {}, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      
      toast.success(`Equipment ${action}d`);
      fetchEquipment(true);
    } catch (error) {
      console.error(error);
      toast.error(`Failed to ${action} equipment`);
    }
  };

  if (loading) return <div className="text-center py-20">Loading equipment...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">All Equipment</h1>
      
      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Owner</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {equipment.map(e => (
              <tr key={e._id}>
                <td className="px-6 py-4 font-medium">{e.name}</td>
                <td className="px-6 py-4">{e.ownerName}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs ${
                    e.status === 'approved' ? 'bg-green-100 text-green-700' : 
                    e.status === 'rejected' ? 'bg-red-100 text-red-700' : 
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {e.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  {e.status === 'pending' && (
                    <>
                      <Button size="sm" className="bg-green-600" onClick={() => updateStatus(e._id, 'approve')}>Approve</Button>
                      <Button size="sm" variant="destructive" onClick={() => updateStatus(e._id, 'reject')}>Reject</Button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}