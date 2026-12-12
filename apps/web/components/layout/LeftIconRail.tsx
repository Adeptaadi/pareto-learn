"use client";

import React from "react";
import Link from "next/link";
import { Home, Network, Layers, BarChart3 } from "lucide-react";

interface LeftIconRailProps {
  activeTab?: string;
}

export function LeftIconRail({ activeTab = "graph" }: LeftIconRailProps) {
  return (
    <aside className="w-14 border-r border-[#151926] bg-[#08090e] flex flex-col items-center py-5 gap-6 select-none z-30">
      <Link
        href="/"
        className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
        title="Home"
      >
        <Home className="w-5 h-5" />
      </Link>

      <button
        className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.25)] transition-all"
        title="Knowledge Graph"
      >
        <Network className="w-5 h-5" />
      </button>

      <Link
        href="/topics"
        className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
        title="Topic Layers"
      >
        <Layers className="w-5 h-5" />
      </Link>

      <button
        className="p-2.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
        title="Pareto Analytics"
      >
        <BarChart3 className="w-5 h-5" />
      </button>
    </aside>
  );
}
