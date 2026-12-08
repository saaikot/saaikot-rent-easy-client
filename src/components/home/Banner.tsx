// src/components/home/Banner.tsx
"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Banner() {
  return (
    <div className="relative h-[80vh] flex items-center justify-center bg-black/60 bg-blend-overlay"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=1920&auto=format&fit=crop')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
      
      <div className="text-center px-4 max-w-3xl">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-7xl font-extrabold text-white mb-6"
        >
          Find the Perfect Equipment for Your Next Project
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-200 mb-10"
        >
          Rent high-quality construction, photography, and event equipment from trusted owners. Transparent, secure, and fast.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <Link href="/equipment" className="btn btn-primary btn-lg px-10">
            Browse Equipment
          </Link>
        </motion.div>
      </div>
    </div>
  );
}