"use client";

import React from "react";
import Link from "next/link";
import { Search, User, Compass } from "lucide-react";

interface AppHeaderProps {
  isBedrock?: boolean;
  topicTitle?: string;
}

export function AppHeader({ isBedrock = false }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full h-16 border-b border-[#181c26] bg-[#080a0f]/90 backdrop-blur-md px-6 flex items-center justify-between">
      {/* Left: Infinity Logo + Brand */}
      <Link href="/" className="flex items-center gap-3 group">
        <div className="flex items-center justify-center">
          <svg
            className={`w-8 h-8 transition-colors duration-300 ${
              isBedrock ? "text-emerald-400 drop-shadow-[0_0_12px_rgba(16,185,129,0.7)]" : "text-amber-400 drop-shadow-[0_0_12px_rgba(245,158,11,0.6)]"
            }`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.74-8z" />
          </svg>
        </div>
        <span className="text-xl font-bold tracking-tight text-white font-sans">
          Pareto <span className={isBedrock ? "text-emerald-400" : "text-amber-400"}>Learn</span>
        </span>
      </Link>

      {/* Center: Navigation Links */}
      <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
        <Link
          href="/topics"
          className="relative text-white font-semibold py-1 group flex flex-col items-center"
        >
          <span>Explore</span>
          <span
            className={`absolute -bottom-2 h-0.5 w-6 rounded-full transition-all ${
              isBedrock ? "bg-emerald-400 shadow-[0_0_8px_#10b981]" : "bg-amber-400 shadow-[0_0_8px_#f59e0b]"
            }`}
          />
        </Link>
        <Link
          href="/topics"
          className="text-slate-400 hover:text-slate-200 transition-colors"
        >
          My Learning
        </Link>
        <Link
          href="/topics"
          className="text-slate-400 hover:text-slate-200 transition-colors"
        >
          Community
        </Link>
      </nav>

      {/* Right: Search, Pareto Ratio & Profile */}
      <div className="flex items-center gap-4">
        {/* Search Input */}
        <div className="relative hidden sm:block w-56 lg:w-64">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search concepts..."
            className="w-full rounded-full bg-[#11141e] border border-[#1e2333] pl-10 pr-4 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/50 transition-colors"
          />
        </div>

        {/* 20% / 80% Indicator (Screenshot 3) */}
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-[#11141e] border border-[#1e2333] text-xs">
          <div className="relative w-4 h-4 flex items-center justify-center">
            <svg className="w-4 h-4 transform -rotate-90">
              <circle
                cx="8"
                cy="8"
                r="6"
                stroke="#334155"
                strokeWidth="2.5"
                fill="transparent"
              />
              <circle
                cx="8"
                cy="8"
                r="6"
                stroke={isBedrock ? "#10b981" : "#f59e0b"}
                strokeWidth="2.5"
                strokeDasharray="37.7"
                strokeDashoffset="30.1"
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
          </div>
          <span className="font-semibold text-slate-300">20%</span>
          <span className="text-slate-500">/ 80%</span>
        </div>

        {/* Profile Avatar */}
        <Link
          href="/login"
          className="w-8 h-8 rounded-full bg-[#151926] border border-[#23293d] flex items-center justify-center text-slate-300 hover:text-white hover:border-amber-500/50 transition-colors"
          title="Account"
        >
          <User className="w-4 h-4" />
        </Link>
      </div>
    </header>
  );
}
