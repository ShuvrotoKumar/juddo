"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { HiChevronDown } from "react-icons/hi2";
import type { RootState } from "@/lib/store";
import { setLanguage } from "@/lib/uiSlice";

const navItems = [
  { key: "home", href: "/#hero" },
  { key: "services", href: "/#services" },
  { key: "destinations", href: "/#destinations" },
  { key: "booking", href: "/#booking" },
  { key: "testimonials", href: "/#testimonials" },
  { key: "brands", href: "/#brands" },
  { key: "newsletter", href: "/#newsletter" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const language = useSelector((state: RootState) => state.ui.language);
  const dispatch = useDispatch();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-sm backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 md:py-5">
        <div className="text-2xl md:text-3xl font-bold text-slate-900">
          Jadoo
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-600">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-slate-900 transition"
            >
              {language === "bn"
                ? {
                    home: "হোম",
                    services: "সার্ভিস",
                    destinations: "গন্তব্য",
                    booking: "বুকিং",
                    testimonials: "মতামত",
                    brands: "ব্র্যান্ডস",
                    newsletter: "নিউজলেটার",
                  }[item.key]
                : {
                    home: "Home",
                    services: "Services",
                    destinations: "Destinations",
                    booking: "Booking",
                    testimonials: "Testimonials",
                    brands: "Brands",
                    newsletter: "Newsletter",
                  }[item.key]}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4 text-sm">
          <Link
            href="/login"
            className="text-slate-600 hover:text-slate-900 transition"
          >
            {language === "bn" ? "লগইন" : "Login"}
          </Link>
          <Link
            href="/signup"
            className="rounded-xl border border-orange-500 px-5 py-2 font-medium text-orange-500 hover:bg-orange-500 hover:text-white transition"
          >
            {language === "bn" ? "সাইন আপ" : "Sign Up"}
          </Link>
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex items-center gap-1 text-slate-600 hover:text-slate-900 transition"
            >
              {language === "bn" ? "BN" : "EN"}
              <HiChevronDown className="h-4 w-4" />
            </button>
            {open && (
              <div className="absolute right-0 mt-2 w-28 rounded-lg border border-slate-200 bg-white py-1 text-xs shadow-lg">
                <button
                  type="button"
                  className="block w-full px-3 py-1 text-left hover:bg-slate-50"
                  onClick={() => {
                    dispatch(setLanguage("en"));
                    setOpen(false);
                  }}
                >
                  English
                </button>
                <button
                  type="button"
                  className="block w-full px-3 py-1 text-left hover:bg-slate-50"
                  onClick={() => {
                    dispatch(setLanguage("bn"));
                    setOpen(false);
                  }}
                >
                  বাংলা
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
