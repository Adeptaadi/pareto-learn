"use client";

import React, { useState } from "react";
import { ConceptNode } from "@/types/graph";
import {
  Bookmark,
  X,
  Sparkles,
  BookOpen,
  GitFork,
  ArrowRight,
  Atom,
  Check,
} from "lucide-react";

interface NodeInspectorPanelProps {
  node: ConceptNode | null;
  onClose: () => void;
  onDrillDown: (node: ConceptNode) => void;
  onSelectChild: (child: ConceptNode) => void;
  topicTitle: string;
}

export function NodeInspectorPanel({
  node,
  onClose,
  onDrillDown,
  onSelectChild,
  topicTitle,
}: NodeInspectorPanelProps) {
  const [bookmarked, setBookmarked] = useState(false);

  if (!node) return null;

  const isBedrock = node.isBedrock;
  const isCore = node.isCore;
  const impactScore = node.impactScore ?? Math.round(node.importance * 100);

  return (
    <aside className="w-80 sm:w-96 rounded-2xl bg-[#10131d]/95 backdrop-blur-2xl border border-[#1e2436] p-6 shadow-2xl flex flex-col justify-between max-h-[calc(100vh-6rem)] overflow-y-auto animate-in fade-in slide-in-from-right-4 duration-300">
      <div>
        {/* Header with Title, Bookmark & Close */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h2 className="text-2xl font-bold text-white tracking-tight leading-snug">
            {node.label}
          </h2>
          <div className="flex items-center gap-1.5 flex-shrink-0 text-slate-400">
            <button
              onClick={() => setBookmarked(!bookmarked)}
              className={`p-1.5 rounded-lg hover:bg-slate-800 transition-colors ${
                bookmarked ? "text-amber-400" : "hover:text-white"
              }`}
              title="Bookmark concept"
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-amber-400" : ""}`} />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-slate-800 hover:text-white transition-colors"
              title="Close panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Badge */}
        <div className="mb-5">
          {isBedrock ? (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shadow-[0_0_12px_rgba(16,185,129,0.3)]">
              BEDROCK TRUTH
            </span>
          ) : isCore ? (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/15 text-amber-400 border border-amber-500/30 shadow-[0_0_12px_rgba(245,158,11,0.25)]">
              HIGH-IMPACT CONCEPT
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-slate-800 text-slate-400 border border-slate-700">
              SUPPORTING CONCEPT
            </span>
          )}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-4 pb-5 mb-5 border-b border-[#1b202e]">
          <div>
            <div className="text-[11px] font-medium text-slate-400">Impact Score</div>
            <div
              className={`text-2xl font-bold mt-0.5 ${
                isBedrock ? "text-emerald-400" : "text-amber-400"
              }`}
            >
              {impactScore} <span className="text-xs text-slate-500 font-normal">/ 100</span>
            </div>
          </div>
          <div>
            <div className="text-[11px] font-medium text-slate-400">
              Coverage (in {topicTitle})
            </div>
            <div className="text-xl font-bold text-slate-200 mt-1">
              {node.coverage || "≈ 5%"}
            </div>
          </div>
        </div>

        {/* Explanation Section */}
        <div className="mb-6">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300 mb-2">
            {isBedrock ? (
              <>
                <Atom className="w-3.5 h-3.5 text-emerald-400" />
                <span>First Principle</span>
              </>
            ) : (
              <>
                <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                <span>Explanation</span>
              </>
            )}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed font-normal">
            {node.summary}
          </p>
        </div>

        {/* Bedrock Formula Card (Screenshot 4) */}
        {isBedrock && node.formula && (
          <div className="mb-6 p-4 rounded-xl bg-[#0a0d14] border border-[#1b202e]">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#161a26]">
              <span className="text-xl font-serif font-bold text-white tracking-wider">
                {node.formula.equation}
              </span>
              <span className="text-[10px] uppercase font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                Governing Law
              </span>
            </div>
            <div className="space-y-1 text-xs text-slate-400 font-mono">
              {node.formula.variables.map((v) => (
                <div key={v.symbol} className="flex items-center justify-between">
                  <span className="text-slate-300 font-semibold">{v.symbol}</span>
                  <span className="text-slate-500">{v.meaning}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bedrock Related Concepts Chips (Screenshot 4) */}
        {isBedrock && node.relatedConcepts && (
          <div className="mb-6">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <GitFork className="w-3.5 h-3.5 text-emerald-400" />
              <span>Related Concepts</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {node.relatedConcepts.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-lg text-xs font-medium text-slate-300 bg-[#141824] border border-[#1f2538]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Child Concepts (Screenshot 1 & 2) */}
        {!isBedrock && node.children && node.children.length > 0 && (
          <div className="mb-6">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <GitFork className="w-3.5 h-3.5 text-amber-400" />
              <span>Key Sub-Concepts</span>
            </div>
            <div className="space-y-1.5">
              {node.children.map((child) => (
                <button
                  key={child.id}
                  onClick={() => onSelectChild(child)}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#0c0e16] hover:bg-[#151926] border border-[#1b202e] hover:border-amber-500/40 text-left transition-all group"
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        child.isCore ? "bg-amber-400 shadow-[0_0_6px_#f59e0b]" : "bg-slate-600"
                      }`}
                    />
                    <span className="text-xs font-medium text-slate-300 group-hover:text-white truncate">
                      {child.label}
                    </span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Big Drill Deeper CTA Button (Screenshots 1 & 2) */}
      {!isBedrock && (
        <button
          onClick={() => onDrillDown(node)}
          className="w-full mt-4 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/25 transition-all hover:scale-[1.01] flex items-center justify-center gap-2 group"
        >
          <span>Drill Deeper</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      )}
    </aside>
  );
}
