"use client";

import Link from "next/link";
import { HiOutlineGlobeAlt } from "react-icons/hi2";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa6";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function Footer() {
  const language = useSelector((state: RootState) => state.ui.language);

  return (
    <footer className="mt-8 border-t border-slate-100 bg-slate-50 pt-12 pb-6">
      <div className="j-container">
        <div className="grid gap-8 md:grid-cols-5 md:gap-10">
          {/* Logo + tagline */}
          <div className="md:col-span-2 space-y-3">
            <div className="text-2xl font-bold text-slate-900">Jadoo</div>
            <p className="max-w-xs text-sm text-slate-500">
              {language === "bn"
                ? "কয়েক মিনিটেই বুক করুন আপনার ট্রিপ, আর অনেকদিন থাকুন সম্পূর্ণ নিয়ন্ত্রণে।"
                : "Book your trip in minutes, get full control for much longer."}
            </p>
          </div>

          {/* Company */}
          <div className="space-y-3 text-sm">
            <h4 className="font-semibold text-slate-900">
              {language === "bn" ? "কোম্পানি" : "Company"}
            </h4>
            <ul className="space-y-2 text-slate-500">
              <li>
                <Link
                  href="/about"
                  className="cursor-pointer hover:text-orange-500 transition"
                >
                  {language === "bn" ? "আমাদের সম্পর্কে" : "About"}
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="cursor-pointer hover:text-orange-500 transition"
                >
                  {language === "bn" ? "ক্যারিয়ার" : "Careers"}
                </Link>
              </li>
              <li>
                <Link
                  href="/mobile"
                  className="cursor-pointer hover:text-orange-500 transition"
                >
                  {language === "bn" ? "মোবাইল" : "Mobile"}
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="cursor-pointer hover:text-orange-500 transition"
                >
                  {language === "bn" ? "ব্লগ" : "Blog"}
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="cursor-pointer hover:text-orange-500 transition"
                >
                  {language === "bn" ? "কিভাবে কাজ করে" : "How it works"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-3 text-sm">
            <h4 className="font-semibold text-slate-900">
              {language === "bn" ? "যোগাযোগ" : "Contact"}
            </h4>
            <ul className="space-y-2 text-slate-500">
              <li>
                <Link
                  href="/help"
                  className="cursor-pointer hover:text-orange-500 transition"
                >
                  {language === "bn" ? "হেল্প/প্রশ্নোত্তর" : "Help/FAQ"}
                </Link>
              </li>
              <li>
                <Link
                  href="/press"
                  className="cursor-pointer hover:text-orange-500 transition"
                >
                  {language === "bn" ? "প্রেস" : "Press"}
                </Link>
              </li>
              <li>
                <Link
                  href="/affiliates"
                  className="cursor-pointer hover:text-orange-500 transition"
                >
                  {language === "bn" ? "অ্যাফিলিয়েটস" : "Affiliates"}
                </Link>
              </li>
              <li>
                <Link
                  href="/support"
                  className="cursor-pointer hover:text-orange-500 transition"
                >
                  {language === "bn" ? "সাপোর্ট" : "Support"}
                </Link>
              </li>
            </ul>
          </div>

          {/* More + social + app badges */}
          <div className="space-y-4 text-sm">
            <h4 className="font-semibold text-slate-900">
              {language === "bn" ? "আরও" : "More"}
            </h4>
            <div className="flex items-center gap-3">
              <button className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-orange-400 to-pink-400 text-white shadow-md">
                <FaFacebookF className="h-3.5 w-3.5" />
              </button>
              <button className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:border-orange-400 hover:text-orange-400 transition">
                <FaInstagram className="h-3.5 w-3.5" />
              </button>
              <button className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:border-orange-400 hover:text-orange-400 transition">
                <FaTwitter className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="space-y-2 text-xs text-slate-500">
              <p>
                {language === "bn" ? "আমাদের অ্যাপ ঘুরে দেখুন" : "Discover our app"}
              </p>
              <div className="flex gap-2">
                <div className="flex h-8 w-24 items-center justify-center gap-1 rounded-lg bg-slate-900 text-[10px] text-white">
                  <HiOutlineGlobeAlt className="h-3 w-3" />
                  {language === "bn" ? "অ্যাপ স্টোর" : "App Store"}
                </div>
                <div className="flex h-8 w-24 items-center justify-center gap-1 rounded-lg bg-slate-900 text-[10px] text-white">
                  <HiOutlineGlobeAlt className="h-3 w-3" />
                  {language === "bn" ? "গুগল প্লে" : "Google Play"}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-4 text-center text-xs text-slate-400">
          {language === "bn"
            ? `© ${new Date().getFullYear()} জাডু। সর্বস্বত্ব সংরক্ষিত।`
            : `© ${new Date().getFullYear()} Jadoo. All rights reserved.`}
        </div>
      </div>
    </footer>
  );
}