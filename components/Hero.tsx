"use client";

import { HiPlay } from "react-icons/hi2";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function Hero() {
  const language = useSelector((state: RootState) => state.ui.language);
  return (
    <section
      id="hero"
      className="j-section bg-gradient-to-br from-orange-50 via-white to-sky-50"
    >
      <div className="j-container flex flex-col-reverse items-center gap-12 md:flex-row md:gap-16">
        <div className="flex-1 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-400">
            {language === "bn"
              ? "সেরা গন্তব্য সারা বিশ্ব জুড়ে"
              : "Best Destinations Around The World"}
          </p>
          <h1 className="text-3xl font-bold leading-snug text-slate-900 md:text-5xl">
            {language === "bn" ? "ভ্রমণ করুন, উপভোগ করুন" : "Travel, enjoy and live a"}
            <br className="hidden md:block" />
            {language === "bn" ? "নতুন ও পরিপূর্ণ জীবন" : "new and full life"}
          </h1>
          <p className="max-w-md text-sm text-slate-500 md:text-base">
            {language === "bn"
              ? "আরামদায়ক ভ্রমণ, সহজ বুকিং এবং প্রিমিয়াম পরিষেবার মাধ্যমে আপনার পরবর্তী যাত্রা আরও স্মরণীয় করে তুলুন।"
              : "Make your next journey memorable with comfortable travel, easy booking and premium services."}
          </p>
          <div className="flex items-center gap-6">
            <button className="j-btn-primary">
              {language === "bn" ? "আরও জানুন" : "Find out more"}
            </button>
            <button className="inline-flex items-center gap-3 text-sm font-medium text-slate-600 hover:text-slate-900">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-300 text-white shadow-md">
                <HiPlay className="h-5 w-5" />
              </span>
              {language === "bn" ? "ডেমো দেখুন" : "Play Demo"}
            </button>
          </div>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-orange-200/70 blur-3xl" />
          <div className="absolute -left-6 bottom-0 h-32 w-32 rounded-full bg-sky-200/70 blur-2xl" />

          <div className="relative h-80 w-64 overflow-hidden rounded-[2.5rem] bg-gradient-to-tr from-orange-200 via-pink-100 to-sky-200 shadow-xl md:h-96 md:w-72">
            <div className="absolute inset-6 rounded-[2rem] bg-white/80 shadow-lg" />
            <div className="absolute inset-x-10 bottom-10 rounded-2xl bg-white/90 p-4 text-xs shadow-lg">
              <p className="text-[11px] font-semibold text-slate-800">
                Trip to Greece
              </p>
              <p className="mt-1 text-[11px] text-slate-500">24-08-2024 | 10 Days</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
