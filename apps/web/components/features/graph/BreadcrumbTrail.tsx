"use client";

import React from "react";
import { BreadcrumbItem } from "@/types/graph";
import { ChevronRight, Home, ArrowUpLeft, RotateCcw } from "lucide-react";

interface BreadcrumbTrailProps {
  trail: BreadcrumbItem[];
  onNavigateTo: (index: number) => void;
  onGoBack: () => void;
  onReset: () => void;
}

export function BreadcrumbTrail({
  trail,
  onNavigateTo,
  onGoBack,
  onReset,
}: BreadcrumbTrailProps) {
  if (!trail || trail.length <= 1) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/80 backdrop-blur-md border border-slate-800 text-xs text-slate-400">
        <Home className="w-3.5 h-3.5 text-amber-400" />
        <span className="font-semibold text-slate-200">{trail[0]?.label || "Root"}</span>
        <span className="text-[10px] text-slate-500">(Root Level)</span>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2 max-w-full">
      <div className="flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-xl px-2.5 py-1.5 shadow-lg">
        <button
          onClick={onGoBack}
          className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20 transition-colors"
          title="Go up one level"
        >
          <ArrowUpLeft className="w-3.5 h-3.5" />
          <span>Up 1 Level</span>
        </button>

        <button
          onClick={onReset}
          className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          title="Reset to topic root"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Root</span>
        </button>

        <div className="h-4 w-px bg-slate-800 mx-1" />

        <div className="flex items-center flex-wrap gap-1 text-xs">
          {trail.map((item, index) => {
            const isLast = index === trail.length - 1;

            return (
              <React.Fragment key={item.id}>
                {index > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-600 flex-shrink-0" />}
                <button
                  onClick={() => onNavigateTo(index)}
                  disabled={isLast}
                  className={`px-2 py-0.5 rounded transition-colors text-left truncate max-w-[140px] sm:max-w-[200px] ${
                    isLast
                      ? "text-amber-400 font-bold bg-amber-500/10 border border-amber-500/20 cursor-default"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/80 font-medium"
                  }`}
                  title={item.label}
                >
                  {item.label}
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}
