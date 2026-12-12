"use client";

import React from "react";
import { Handle, Position } from "@xyflow/react";
import { ConceptNode } from "@/types/graph";
import { Sparkles, Layers, ArrowDownRight, CheckCircle2, Info } from "lucide-react";

export interface ConceptNodeData {
  concept: ConceptNode;
  isActiveRoot: boolean;
  onDrillDown: (node: ConceptNode) => void;
  onSelectNode: (node: ConceptNode) => void;
}

export function ConceptNodeComponent(props: any) {
  const { data, selected } = props;
  const { concept, isActiveRoot, onDrillDown, onSelectNode } = (data || {}) as ConceptNodeData;

  if (!concept) return null;

  const isCore = concept.isCore;
  const isLeaf = concept.isLeaf || !concept.children || concept.children.length === 0;

  return (
    <div
      onClick={() => onSelectNode(concept)}
      className={`relative group cursor-pointer transition-all duration-300 select-none ${
        isActiveRoot
          ? "ring-2 ring-amber-400 shadow-[0_0_40px_rgba(245,158,11,0.5)] scale-105"
          : selected
          ? "ring-2 ring-sky-400 shadow-lg"
          : ""
      }`}
    >
      {/* Handles for connections */}
      <Handle
        type="target"
        position={Position.Top}
        className="!bg-slate-500 !w-2 !h-2 !border-none opacity-0 group-hover:opacity-100 transition-opacity"
      />

      <div
        className={`w-64 sm:w-72 rounded-2xl p-4 transition-all duration-300 backdrop-blur-xl border ${
          isCore
            ? "bg-gradient-to-b from-[#1c1917]/95 via-[#0f172a]/95 to-[#090d16]/95 border-amber-500/60 shadow-[0_4px_25px_rgba(245,158,11,0.15)] hover:border-amber-400 hover:shadow-[0_8px_35px_rgba(245,158,11,0.3)]"
            : "bg-slate-900/90 border-slate-800 shadow-md hover:border-slate-700 hover:bg-slate-850"
        }`}
      >
        {/* Top Header Tag */}
        <div className="flex items-center justify-between gap-2 mb-2">
          {isCore ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-sm shadow-amber-500/30 animate-pulse-glow">
              <Sparkles className="w-3 h-3 fill-slate-950" />
              20% Core (Pareto)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium text-slate-400 bg-slate-800/80 border border-slate-700/50">
              <Layers className="w-3 h-3 text-slate-400" />
              Supporting 80%
            </span>
          )}

          <div className="flex items-center gap-1.5 text-[11px] font-mono">
            <span className={isCore ? "text-amber-400 font-bold" : "text-slate-400"}>
              {Math.round(concept.importance * 100)}%
            </span>
            <span className="text-slate-500 text-[10px]">impact</span>
          </div>
        </div>

        {/* Node Label / Title */}
        <h3
          className={`font-bold leading-snug line-clamp-2 ${
            isCore
              ? "text-white text-base tracking-tight group-hover:text-amber-300 transition-colors"
              : "text-slate-200 text-sm group-hover:text-white"
          }`}
        >
          {concept.label}
        </h3>

        {/* Summary Snippet */}
        <p className="mt-1.5 text-xs text-slate-400 line-clamp-2 leading-relaxed">
          {concept.summary}
        </p>

        {/* Bottom Actions & Status */}
        <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
          {isLeaf ? (
            <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Fundamental (Atomic)</span>
            </span>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDrillDown(concept);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-500/10 hover:bg-amber-500/25 text-amber-400 border border-amber-500/30 hover:border-amber-400 transition-all shadow-sm group-hover:scale-105"
            >
              <span>Drill deeper</span>
              <ArrowDownRight className="w-3.5 h-3.5" />
              <span className="ml-0.5 text-[10px] px-1 rounded bg-amber-500/20 text-amber-300">
                {concept.children?.length || 0}
              </span>
            </button>
          )}

          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectNode(concept);
            }}
            className="text-slate-500 hover:text-slate-300 p-1 rounded transition-colors"
            title="Inspect concept"
          >
            <Info className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Bottom}
        className="!bg-amber-500 !w-2 !h-2 !border-none opacity-0 group-hover:opacity-100 transition-opacity"
      />
    </div>
  );
}
