// src/app/dashboard/admin/all-users/page.tsx
"use client";

// Importing necessary tools
import { useEffect, useState } from "react";
import axios from "axios";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

// A simple type for user data
interface UserData {
  _id: string;
  name: string;
  email: string;
  role: string;
}

export default function AllUsersPage() {
  // State to store all users
  const [users, setUsers] = useState<UserData[]>([]);

  // Function to fetch users from the server
  const fetchUsers = async () => {
    try {
      // Get the login token
      const tokenRes = await authClient.token();
      const token = tokenRes?.data?.token;
      
      // Get backend link
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      
      // Call the API to get all users
      const res = await axios.get(`${backendUrl}/api/users/admin/all`, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      
      // Save users to state
      setUsers(res.data.users);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load users");
    }
  };

  // Run fetchUsers when page loads
  useEffect(() => { 
    fetchUsers(); 
  }, []);

  // Function to change a user's role
  const changeRole = async (id: string, role: string) => {
    try {
      // Get token and backend link
      const token = (await authClient.token())?.data?.token;
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";
      
      // Call the API to update role
      await axios.patch(`${backendUrl}/api/users/admin/role/${id}`, { role }, { 
        headers: { Authorization: `Bearer ${token}` } 
      });
      
      toast.success("Role updated");
      fetchUsers(); // Refresh the list
    } catch (error) {
      console.error(error);
      toast.error("Failed to update role");
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Title */}
      <h1 className="text-2xl font-bold">All Users</h1>
      
      {/* Table Container */}
      <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          
          {/* Table Head */}
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Email</th>
              <th className="px-6 py-4">Role</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          
          {/* Table Body */}
          <tbody className="divide-y">
            {users.map(u => (
              <tr key={u._id}>
                <td className="px-6 py-4 font-medium">{u.name}</td>
                <td className="px-6 py-4">{u.email}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-slate-100 rounded text-xs">{u.role}</span>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  {/* Buttons to change roles */}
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