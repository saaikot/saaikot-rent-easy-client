// src/components/layout/Footer.tsx
"use client";

import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="footer footer-center p-10 bg-base-200 text-base-content rounded mt-auto">
      <nav className="grid grid-flow-col gap-4">
        <Link href="/about" className="link link-hover">About us</Link>
        <Link href="/contact" className="link link-hover">Contact</Link>
        <Link href="/faq" className="link link-hover">FAQ</Link>
      </nav>
      <nav>
        <div className="grid grid-flow-col gap-4 text-xl">
          <a href="#" className="hover:text-primary"><FaXTwitter /></a>
          <a href="#" className="hover:text-primary"><FaFacebook /></a>
          <a href="#" className="hover:text-primary"><FaInstagram /></a>
          <a href="#" className="hover:text-primary"><FaLinkedin /></a>
        </div>
      </nav>
      <aside>
        <p>Copyright © 2026 - All right reserved by RentEasy</p>
      </aside>
    </footer>
  );
}