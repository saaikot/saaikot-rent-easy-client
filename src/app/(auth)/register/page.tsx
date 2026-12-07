// src/app/(auth)/register/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: "", email: "", password: "", photoURL: "" });
  const [loading, setLoading] = useState(false);

  const validatePassword = (pwd: string) => {
    if (!/[A-Z]/.test(pwd)) return "Password must have an uppercase letter";
    if (!/[a-z]/.test(pwd)) return "Password must have a lowercase letter";
    if (pwd.length < 6) return "Password must be at least 6 characters";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errorMsg = validatePassword(formData.password);
    if (errorMsg) return toast.error(errorMsg);

    setLoading(true);
    try {
      const { error } = await authClient.signUp.email({
        email: formData.email,
        password: formData.password,
        name: formData.name,
        image: formData.photoURL,
      });

      if (error) throw new Error(error.message);
      
      toast.success("Registration successful!");
      router.push("/dashboard");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Registration failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-2xl font-bold text-center">Create an Account</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label"><span className="label-text">Name</span></label>
              <input type="text" placeholder="Your Name" className="input input-bordered" required 
                onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Email</span></label>
              <input type="email" placeholder="your@gmail.com" className="input input-bordered" required 
                onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Photo URL (Optional)</span></label>
              <input type="url" placeholder="https://example.com/photo.jpg" className="input input-bordered" 
                onChange={(e) => setFormData({ ...formData, photoURL: e.target.value })} />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Password</span></label>
              <input type="password" placeholder="Enter your password" className="input input-bordered" required 
                onChange={(e) => setFormData({ ...formData, password: e.target.value })} />
            </div>
            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? <span className="loading loading-spinner"></span> : "Register"}
            </button>
          </form>
          <div className="text-center mt-4">
            <span className="text-sm">Already have an account? </span>
            <Link href="/login" className="text-primary hover:underline">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}