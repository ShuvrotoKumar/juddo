"use client";

import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function AboutPage() {
  const language = useSelector((state: RootState) => state.ui.language);
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-sky-50 py-24">
      <div className="j-container max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-semibold text-slate-900 mb-4">
          {language === "bn" ? "আমাদের সম্পর্কে" : "About Jadoo"}
        </h1>
        <p className="text-slate-600 mb-6">
          {language === "bn"
            ? "জাডু একটি আধুনিক ভ্রমণ প্ল্যাটফর্ম, যেখানে আপনি কয়েক মিনিটের মধ্যেই আপনার স্বপ্নের ট্রিপ পরিকল্পনা ও বুক করতে পারেন। আমরা প্রযুক্তি ও মানবিক সেবার সমন্বয়ে নিরাপদ, আরামদায়ক এবং ঝামেলামুক্ত ভ্রমণের প্রতিশ্রুতি দিই।"
            : "Jadoo is a modern travel platform where you can design and book your dream trips in just a few minutes. We combine technology and human service to deliver safe, comfortable and effortless travel experiences."}
        </p>
        <section className="grid gap-4 md:grid-cols-3 mt-8">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-orange-500 mb-1">
              {language === "bn" ? "গন্তব্য" : "Destinations"}
            </p>
            <p className="text-2xl font-semibold text-slate-900">80+</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-orange-500 mb-1">
              {language === "bn" ? "সন্তুষ্ট ভ্রমণকারী" : "Happy travelers"}
            </p>
            <p className="text-2xl font-semibold text-slate-900">10k+</p>
          </div>
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-orange-500 mb-1">
              {language === "bn" ? "পার্টনার" : "Partners"}
            </p>
            <p className="text-2xl font-semibold text-slate-900">200+</p>
          </div>
        </section>
      </div>
    </main>
  );
}
