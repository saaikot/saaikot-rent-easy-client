// src/app/(auth)/login/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { FaGoogle } from "react-icons/fa";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { error } = await authClient.signIn.email({ email, password });
      if (error) throw new Error(error.message);
      toast.success("Login successful!");
      router.push("/dashboard");
    } catch (err) {
      // Fix: Replaced 'any' with proper error handling
      const message = err instanceof Error ? err.message : "Invalid credentials";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" });
    } catch {
      // Fix: Removed unused 'err' variable
      toast.error("Google login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="card w-full max-w-md bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-2xl font-bold text-center">Welcome Back</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label"><span className="label-text">Email</span></label>
              <input type="email" placeholder="your@gmail.com" className="input input-bordered" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Password</span></label>
              <input type="password" placeholder="Enter your password" className="input input-bordered" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button type="submit" className="btn btn-primary w-full" disabled={loading}>
              {loading ? <span className="loading loading-spinner"></span> : "Login"}
            </button>
          </form>
          <div className="divider">OR</div>
          <button type="button" onClick={handleGoogleLogin} className="btn btn-outline w-full">
            <FaGoogle className="mr-2" /> Login with Google
          </button>
          <div className="text-center mt-4">
            {/* Fix: Replaced Don't with Don&apos;t to fix JSX parsing error */}
            <span className="text-sm">Don&apos;t have an account? </span>
            <Link href="/register" className="text-primary hover:underline">Register</Link>
          </div>
        </div>
      </div>
    </div>
  );
}