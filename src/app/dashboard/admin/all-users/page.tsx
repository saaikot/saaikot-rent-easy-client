// src/app/dashboard/admin/all-users/page.tsx
"use client";

import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

interface UserData {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export default function AllUsersPage() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async (showLoading = false) => {
    try {
      if (showLoading) setLoading(true);
      const token = (await authClient.token())?.data?.token;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      
      const res = await axios.get(`${backendUrl}/api/users/admin/all`, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      setUsers(res.data.users);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  }, []);

  
  useEffect(() => { 
    const timer = setTimeout(() => {
      fetchUsers();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchUsers]);

  const changeRole = async (id: string, role: string) => {
    try {
      const token = (await authClient.token())?.data?.token;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      
      await axios.patch(`${backendUrl}/api/users/admin/role/${id}`, { role }, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      
      toast.success("Role updated");
      fetchUsers(true);
    } catch (error) {
      console.error(error);
      toast.error("Failed to update role");
    }
  };

  if (loading) return <div className="text-center py-20">Loading users...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">All Users</h1>
      
      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {users.map(u => (
              <tr key={u._id}>
                <td className="px-6 py-4 font-medium">{u.name}</td>
                <td className="px-6 py-4">{u.email}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-slate-100 rounded text-xs">{u.role}</span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => changeRole(u._id, 'owner')}>Make Owner</Button>
                  <Button size="sm" variant="outline" onClick={() => changeRole(u._id, 'customer')}>Make Customer</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}