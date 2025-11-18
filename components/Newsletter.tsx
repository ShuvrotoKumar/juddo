"use client";

import { HiOutlineGlobeAlt, HiPaperAirplane } from "react-icons/hi2";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function Newsletter() {
  const language = useSelector((state: RootState) => state.ui.language);

  return (
    <section id="newsletter" className="j-section">
      <div className="j-container">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-orange-100 via-orange-50 to-yellow-100 p-8 shadow-[0_24px_60px_rgba(0,0,0,0.12)] md:p-12">
          <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-orange-300/60 blur-3xl" />
          <div className="pointer-events-none absolute -left-10 bottom-0 h-28 w-28 rounded-full bg-sky-200/60 blur-2xl" />

          {/* Floating airplane icon */}
          {/* <div className="absolute -top-4 right-10 flex h-14 w-14 items-center justify-center rounded-full bg-orange-400 text-white shadow-md">
            <HiPaperAirplane className="h-6 w-6" />
          </div> */}

          <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            {/* Sidebar world panel */}
            <div className="hidden h-32 w-24 flex-shrink-0 items-center justify-center rounded-2xl border border-orange-200/70 bg-white/60 shadow-sm md:flex">
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                  <HiOutlineGlobeAlt className="h-5 w-5" />
                </div>
                <span className="text-[11px] font-semibold tracking-[0.15em] text-slate-500 uppercase">
                  Jadoo
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:text-left">
              <h2 className="max-w-xl text-xl font-semibold text-slate-900 md:text-2xl">
                {language === "bn"
                  ? "তথ্য, সর্বশেষ খবর এবং আকর্ষণীয় অফার পেতে সাবস্ক্রাইব করুন"
                  : "Subscribe to get information, latest news and other interesting offers"}
              </h2>

              <div className="flex w-full max-w-md flex-col gap-3 md:flex-row">
                <input
                  type="email"
                  placeholder={language === "bn" ? "আপনার ইমেইল" : "Your email"}
                  className="w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 text-sm text-slate-600 shadow-sm outline-none placeholder:text-slate-300 focus:border-orange-400"
                />
                <button className="j-btn-primary rounded-xl">
                  {language === "bn" ? "সাবস্ক্রাইব" : "Subscribe"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}