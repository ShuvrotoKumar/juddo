"use client";

import { HiOutlineChatBubbleLeftRight, HiPaperAirplane } from "react-icons/hi2";
import { useSelector } from "react-redux";
import type { RootState } from "@/lib/store";

export default function SupportChatPage() {
  const language = useSelector((state: RootState) => state.ui.language);
  const isBn = language === "bn";

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-sky-50 py-24">
      <div className="j-container max-w-3xl space-y-6">
        {/* Chat bar */}
        <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-500">
            <HiOutlineChatBubbleLeftRight className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-slate-900">
              {isBn ? "লাইভ চ্যাট" : "Live chat"}
            </h1>
            <p className="text-xs text-slate-500">
              {isBn
                ? "চ্যাটের মাধ্যমে আমাদের সাপোর্ট টিমের সাথে সরাসরি কথা বলুন।"
                : "Talk directly to our support team via chat."}
            </p>
          </div>
        </div>

        {/* Simple static chat UI */}
        <div className="flex flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm">
          <div className="space-y-3 text-xs">
            <div className="inline-flex max-w-[75%] flex-col gap-1 rounded-2xl bg-slate-50 px-3 py-2 text-slate-700">
              <span className="font-semibold">
                {isBn ? "Jadoo সাপোর্ট" : "Jadoo Support"}
              </span>
              <span>
                {isBn
                  ? "হ্যালো! আজকে আপনাকে কিভাবে সাহায্য করতে পারি?"
                  : "Hi! How can we help you today?"}
              </span>
            </div>
          </div>

          {/* Message bar */}
          <form className="mt-2 flex items-center gap-2 border-t border-slate-100 pt-3">
            <input
              type="text"
              disabled
              placeholder={
                isBn
                  ? "ডেমো চ্যাট — ভবিষ্যতে এখানে টাইপ করা যাবে"
                  : "Demo chat — typing will be enabled in a real backend"
              }
              className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-600 outline-none placeholder:text-slate-300"
            />
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500 text-white shadow-sm"
            >
              <HiPaperAirplane className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
