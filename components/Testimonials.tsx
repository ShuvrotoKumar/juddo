"use client";

import { useState } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";
import { useTestimonialsQuery } from "@/lib/travelApi";

export default function Testimonials() {
  const language = useSelector((state: RootState) => state.ui.language);
  const { data } = useTestimonialsQuery();

  const fallback = [
    {
      id: 1,
      name: "Mike Taylor",
      locationEn: "Lahore, Pakistan",
      locationBn: "লাহোর, পাকিস্তান",
      textEn:
        "I am delighted with this service. The trip was perfectly organized and I enjoyed every moment of my vacation. Highly recommended!",
      textBn:
        "আমি এই সার্ভিসে ভীষণ সন্তুষ্ট। ভ্রমণটি দারুণভাবে আয়োজন করা হয়েছিল এবং প্রতিটি মুহূর্ত উপভোগ করেছি। অত্যন্ত সুপারিশ করছি!",
    },
    {
      id: 2,
      name: "Emma Wilson",
      locationEn: "London, UK",
      locationBn: "লন্ডন, যুক্তরাজ্য",
      textEn:
        "An incredible experience from start to finish. The booking process was smooth and everything was just as described.",
      textBn:
        "শুরু থেকে শেষ পর্যন্ত অসাধারণ অভিজ্ঞতা। বুকিং প্রক্রিয়াটি ছিল খুব সহজ এবং সবকিছু বর্ণনার মতোই ছিল।",
    },
  ];

  // Use API data only if it has at least 2 items, otherwise fallback
  const testimonials =
    data && data.length >= 2
      ? data.map((t, i) => ({
          id: t.id ?? i,
          name: t.name,
          locationEn: t.location,
          locationBn: t.location, // if your API doesn’t have BN, reuse EN
          textEn: t.text,
          textBn: t.text,
        }))
      : fallback;

  const [index, setIndex] = useState(0);
  const current = testimonials[index % testimonials.length];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="j-section bg-slate-50" id="testimonials">
      <div className="j-container flex flex-col gap-10 md:flex-row md:items-center ">
        {/* Left text */}
        <div className="flex-1 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
            {language === "bn" ? "মতামত" : "Testimonials"}
          </p>
          <h2 className="max-w-sm text-2xl font-semibold text-slate-900 md:text-4xl">
            {language === "bn"
              ? "আমাদের সম্পর্কে ভ্রমণকারীরা যা বলেন"
              : "What People Say About Us"}
          </h2>
        </div>

        {/* Right card with arrows */}
        <div className="relative flex-1">
          <div className="absolute -top-6 right-2 flex gap-3 text-slate-400">
            <button
              type="button"
              onClick={handlePrev}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 hover:border-orange-400 hover:text-orange-400 transition"
            >
              <HiChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-400 text-white shadow-md hover:bg-orange-500 transition"
            >
              <HiChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="relative h-72">
            <div className="absolute left-10 top-8 h-60 w-full max-w-md rounded-3xl bg-white opacity-40 shadow-[0_20px_40px_rgba(0,0,0,0.06)]" />

            <article className="absolute left-0 top-0 w-full max-w-md rounded-3xl bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.12)] transition-transform duration-300">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-tr from-orange-300 to-pink-300 text-sm font-semibold text-white">
                  {current.name[0]}
                </div>
                <p className="text-sm leading-relaxed text-slate-500">
                  {language === "bn" ? current.textBn : current.textEn}
                </p>
              </div>
              <div className="mt-4">
                <p className="text-sm font-semibold text-slate-900">
                  {current.name}
                </p>
                <p className="text-xs text-slate-500">
                  {language === "bn"
                    ? current.locationBn
                    : current.locationEn}
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}