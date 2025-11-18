"use client";

import Link from "next/link";
import { HiOutlineQuestionMarkCircle, HiOutlinePhone, HiOutlineChatBubbleLeftRight } from "react-icons/hi2";

export default function SupportSidebar() {
  return (
    <div className="pointer-events-none fixed right-4 top-1/2 z-40 -translate-y-1/2 md:right-6">
      <div className="pointer-events-auto flex flex-col gap-2 rounded-2xl bg-white/90 p-2 shadow-[0_18px_45px_rgba(0,0,0,0.18)] backdrop-blur">
        <Link
          href="/support-help"
          aria-label="Help and FAQ"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-orange-50 hover:text-orange-500 transition"
        >
          <HiOutlineQuestionMarkCircle className="h-5 w-5" />
        </Link>
        <Link
          href="/support-call"
          aria-label="Contact support"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-orange-50 hover:text-orange-500 transition"
        >
          <HiOutlinePhone className="h-5 w-5" />
        </Link>
        <Link
          href="/support-chat"
          aria-label="Open chat"
          className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-orange-50 hover:text-orange-500 transition"
        >
          <HiOutlineChatBubbleLeftRight className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}
