// src/app/dashboard/admin/all-equipment/page.tsx
"use client";

// Importing necessary tools
import { useEffect, useState } from "react";
import axios from "axios";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

// A simple type for equipment data
interface EquipmentData {
  _id: string;
  name: string;
  ownerName: string;
  status: string;
}

export default function AdminAllEquipmentPage() {
  // State to store equipment list
  const [equipment, setEquipment] = useState<EquipmentData[]>([]);

  // Function to fetch all equipment from the server
  const fetchEquipment = async () => {
    try {
      // Get token and backend URL
      const token = (await authClient.token())?.data?.token;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      
      // Call API
      const res = await axios.get(`${backendUrl}/api/equipment/admin/all`, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      
      // Save data to state
      setEquipment(res.data.items);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load equipment");
    }
  };

  // Load data when page opens
  useEffect(() => { 

    
    fetchEquipment();
     
  }, []);

  // Function to approve or reject equipment
  const updateStatus = async (id: string, action: 'approve' | 'reject') => {
    try {
      const token = (await authClient.token())?.data?.token;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      
      // Call API to update status
      await axios.patch(`${backendUrl}/api/equipment/${id}/${action}`, {}, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      
      toast.success(`Equipment ${action}d`);
      fetchEquipment(); // Refresh list
    } catch (error) {
      console.error(error);
      toast.error(`Failed to ${action} equipment`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <h1 className="text-2xl font-bold">All Equipment</h1>
      
      {/* Table Container */}
      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          
          {/* Table Head */}
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Owner</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          
          {/* Table Body */}
          <tbody className="divide-y">
            {equipment.map(e => (
              <tr key={e._id}>
                <td className="px-6 py-4 font-medium">{e.name}</td>
                <td className="px-6 py-4">{e.ownerName}</td>
                <td className="px-6 py-4">
                  {/* Status Badge */}
                  <span className={`px-2 py-1 rounded text-xs ${
                    e.status === 'approved' ? 'bg-green-100 text-green-700' : 
                    e.status === 'rejected' ? 'bg-red-100 text-red-700' : 
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {e.status}
                  </span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  {/* Show buttons only if status is pending */}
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