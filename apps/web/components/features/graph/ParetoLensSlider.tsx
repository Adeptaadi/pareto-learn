"use client";

import React from "react";
import { Layers, Info } from "lucide-react";

interface ParetoLensSliderProps {
  value: number; // 20 to 100
  onChange: (val: number) => void;
  isBedrock?: boolean;
}

export function ParetoLensSlider({ value, onChange, isBedrock = false }: ParetoLensSliderProps) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#10131d]/90 backdrop-blur-xl border border-[#1e2436] shadow-2xl select-none">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
        <Layers className={`w-3.5 h-3.5 ${isBedrock ? "text-emerald-400" : "text-amber-400"}`} />
        <span>Pareto Lens</span>
        <Info className="w-3 h-3 text-slate-500 cursor-pointer hover:text-slate-300 transition-colors" />
      </div>

      <div className="relative flex items-center w-36 sm:w-44">
        <input
          type="range"
          min="20"
          max="100"
          step="5"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={`w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-${
            isBedrock ? "emerald" : "amber"
          }-500 focus:outline-none`}
          style={{
            accentColor: isBedrock ? "#10b981" : "#f59e0b",
          }}
        />
      </div>

      <span
        className={`text-xs font-mono font-bold w-10 text-right ${
          isBedrock ? "text-emerald-400" : "text-amber-400"
        }`}
      >
        {value}%
      </span>
    </div>
  );
}
