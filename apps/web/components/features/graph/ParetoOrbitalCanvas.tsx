"use client";

import React, { useMemo } from "react";
import { ConceptNode } from "@/types/graph";
import { Atom, ChevronRight } from "lucide-react";

interface ParetoOrbitalCanvasProps {
  rootNode: ConceptNode;
  activeNode: ConceptNode;
  selectedNode: ConceptNode | null;
  onSelectNode: (node: ConceptNode) => void;
  onDrillDown: (node: ConceptNode) => void;
  onJumpToAncestor: (index: number) => void;
  ancestryTrail: ConceptNode[];
  paretoLens: number; // 20 to 100
}

export function ParetoOrbitalCanvas({
  rootNode,
  activeNode,
  selectedNode,
  onSelectNode,
  onDrillDown,
  onJumpToAncestor,
  ancestryTrail,
  paretoLens,
}: ParetoOrbitalCanvasProps) {
  const isBedrockMode = activeNode.isBedrock || selectedNode?.isBedrock;

  // Determine core children and outer supporting nodes
  const children = activeNode.children || [];
  const coreChildren = children.filter((c) => c.isCore);
  const nonCoreChildren = children.filter((c) => !c.isCore);

  // Outer supporting nodes (from node.outerSupporting or nonCoreChildren)
  const outerSupportingList = useMemo(() => {
    if (activeNode.outerSupporting && activeNode.outerSupporting.length > 0) {
      return activeNode.outerSupporting;
    }
    return nonCoreChildren.map((c) => ({ id: c.id, label: c.label }));
  }, [activeNode, nonCoreChildren]);

  // Cardinal angles for up to 4 core nodes: Top (North -90°), Right (East 0°), Bottom (South 90°), Left (West 180°)
  const cardinalAngles = [-90, 0, 90, 180];

  // Diagonal angles for up to 6 outer supporting nodes
  const outerAngles = [-135, -45, 25, 45, 135, 205];

  const innerRadius = 200;
  const outerRadius = 340;

  // Calculate positions
  const coreNodesWithPos = coreChildren.slice(0, 4).map((child, index) => {
    const angleDeg = cardinalAngles[index % cardinalAngles.length];
    const angleRad = (angleDeg * Math.PI) / 180;
    const x = Math.cos(angleRad) * innerRadius;
    const y = Math.sin(angleRad) * innerRadius;
    return { ...child, x, y, angleDeg };
  });

  const outerNodesWithPos = outerSupportingList.slice(0, 6).map((item, index) => {
    const angleDeg = outerAngles[index % outerAngles.length];
    const angleRad = (angleDeg * Math.PI) / 180;
    const x = Math.cos(angleRad) * outerRadius;
    const y = Math.sin(angleRad) * outerRadius;
    return { ...item, x, y };
  });

  // Calculate outer node opacity based on Pareto Lens slider (20% -> 0.25, 100% -> 1.0)
  const outerOpacity = Math.max(0.2, (paretoLens - 20) / 80 * 0.8 + 0.2);

  // If in Bedrock Mode (Screenshot 4)
  if (isBedrockMode) {
    const bedrockNode = selectedNode?.isBedrock ? selectedNode : activeNode;

    return (
      <div className="relative w-full h-full flex items-center justify-center select-none overflow-hidden">
        {/* SVG Orbital Background */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <radialGradient id="bedrockGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
              <stop offset="70%" stopColor="#10b981" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#080a0f" stopOpacity="0" />
            </radialGradient>
          </defs>

          <g transform="translate(50%, 50%)">
            {/* Ambient Background Radial Glow */}
            <circle cx="0" cy="0" r="320" fill="url(#bedrockGlow)" />

            {/* Concentric Orbital Rings */}
            <circle
              cx="0"
              cy="0"
              r="170"
              fill="none"
              stroke="#064e3b"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <circle
              cx="0"
              cy="0"
              r="260"
              fill="none"
              stroke="#064e3b"
              strokeWidth="1"
              strokeDasharray="6 6"
              opacity="0.6"
            />

            {/* Orbiting Satellite Particles */}
            <circle cx="120" cy="-120" r="3.5" fill="#34d399" className="animate-ping" />
            <circle cx="-184" cy="184" r="3.5" fill="#34d399" />
            <circle cx="260" cy="0" r="3" fill="#10b981" />

            {/* Horizontal connection line */}
            <line x1="-380" y1="0" x2="380" y2="0" stroke="#064e3b" strokeWidth="1.5" strokeDasharray="3 3" />
          </g>
        </svg>

        {/* Center Bedrock Node */}
        <div className="relative flex flex-col items-center justify-center z-10">
          <div
            onClick={() => onSelectNode(bedrockNode)}
            className="w-48 h-48 rounded-full bg-gradient-to-b from-[#064e3b] via-[#022c22] to-[#041d17] border-2 border-emerald-400 p-5 flex flex-col items-center justify-center text-center shadow-[0_0_60px_rgba(16,185,129,0.7)] cursor-pointer transition-transform hover:scale-105"
          >
            <Atom className="w-10 h-10 text-emerald-400 mb-2 drop-shadow-[0_0_12px_rgba(16,185,129,0.8)]" />
            <h2 className="text-2xl font-bold text-white tracking-tight leading-tight">
              {bedrockNode.label}
            </h2>
            <span className="mt-2 text-[10px] font-extrabold tracking-wider uppercase text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-full border border-emerald-500/40">
              BEDROCK TRUTH
            </span>
          </div>
        </div>

        {/* Lineage Horizontal Chain (Left to Right from Screenshot 4) */}
        <div className="absolute left-8 lg:left-14 flex items-center gap-3 z-10">
          {ancestryTrail.map((ancestor, idx) => (
            <React.Fragment key={ancestor.id}>
              {idx > 0 && <div className="w-6 h-px bg-slate-700" />}
              <button
                onClick={() => onJumpToAncestor(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  ancestor.id === bedrockNode.id
                    ? "bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]"
                    : "bg-[#0d1017] border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                {ancestor.label}
              </button>
            </React.Fragment>
          ))}
          {/* Related Satellite Node e.g. Inertia */}
          {bedrockNode.relatedConcepts && bedrockNode.relatedConcepts.length > 0 && (
            <>
              <div className="w-6 h-px bg-slate-700" />
              <div className="px-3 py-1.5 rounded-xl text-xs font-medium bg-[#0d1017]/80 border border-slate-800 text-slate-500">
                {bedrockNode.relatedConcepts[0]}
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  // Normal Mode: Radial / Orbital Starburst (Screenshots 1, 2, 3)
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none overflow-hidden">
      {/* SVG Canvas for Orbital Lines and Connectors */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <radialGradient id="centerAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#080a0f" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g transform="translate(50%, 50%)">
          {/* Ambient Center Glow */}
          <circle cx="0" cy="0" r="300" fill="url(#centerAura)" />

          {/* Concentric Guide Rings */}
          <circle
            cx="0"
            cy="0"
            r={innerRadius}
            fill="none"
            stroke="#1e2436"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle
            cx="0"
            cy="0"
            r={outerRadius}
            fill="none"
            stroke="#161b2a"
            strokeWidth="1"
            strokeDasharray="6 6"
          />

          {/* Radial Crosshairs */}
          {[-90, -45, 0, 45, 90, 135, 180, 225].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="0"
              x2={Math.cos((deg * Math.PI) / 180) * outerRadius}
              y2={Math.sin((deg * Math.PI) / 180) * outerRadius}
              stroke="#131724"
              strokeWidth="1"
            />
          ))}

          {/* Fluid Golden Connection Bridges from Center to Core Nodes */}
          {coreNodesWithPos.map((node) => (
            <g key={`bridge_${node.id}`}>
              {/* Outer Glow Line */}
              <line
                x1="0"
                y1="0"
                x2={node.x}
                y2={node.y}
                stroke="#f59e0b"
                strokeWidth="4"
                opacity="0.3"
                filter="blur(3px)"
              />
              {/* Core Solid Line */}
              <line
                x1="0"
                y1="0"
                x2={node.x}
                y2={node.y}
                stroke="#f59e0b"
                strokeWidth="2.5"
              />
            </g>
          ))}

          {/* Thin Lines to Outer Supporting Nodes */}
          {outerNodesWithPos.map((node) => (
            <line
              key={`outer_line_${node.id}`}
              x1="0"
              y1="0"
              x2={node.x}
              y2={node.y}
              stroke="#334155"
              strokeWidth="1"
              opacity={outerOpacity * 0.5}
            />
          ))}
        </g>
      </svg>

      {/* Center Topic Node */}
      <div
        onClick={() => onSelectNode(activeNode)}
        className="absolute z-20 w-36 h-36 rounded-full bg-gradient-to-b from-[#181c2a] via-[#111420] to-[#0c0e18] border-2 border-amber-500/80 p-3 flex flex-col items-center justify-center text-center shadow-[0_0_40px_rgba(245,158,11,0.35)] cursor-pointer hover:scale-105 transition-transform"
      >
        <Atom className="w-8 h-8 text-amber-400 mb-1 drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
        <h2 className="text-base font-bold text-white tracking-tight leading-tight px-1">
          {activeNode.label}
        </h2>
        <span className="text-[10px] text-amber-400/80 font-mono mt-0.5">
          {activeNode.coverage || "≈ 22% Coverage"}
        </span>
      </div>

      {/* 4 Cardinal 20% Core Nodes (Top, Right, Bottom, Left) */}
      {coreNodesWithPos.map((node) => {
        const isSelected = selectedNode?.id === node.id;
        const impact = node.impactScore ?? Math.round(node.importance * 100);

        return (
          <div
            key={node.id}
            onClick={() => onSelectNode(node)}
            style={{
              transform: `translate(${node.x}px, ${node.y}px)`,
            }}
            className="absolute z-20 cursor-pointer transition-all duration-300"
          >
            <div
              className={`w-28 h-28 -translate-x-1/2 -translate-y-1/2 rounded-full flex flex-col items-center justify-center text-center p-2.5 transition-all duration-300 ${
                isSelected
                  ? "bg-gradient-to-b from-[#2a2215] to-[#120f0a] border-2 border-amber-300 shadow-[0_0_45px_rgba(245,158,11,0.9)] scale-110"
                  : "bg-gradient-to-b from-[#1b1916] via-[#10121a] to-[#090b12] border-2 border-amber-500/70 shadow-[0_0_28px_rgba(245,158,11,0.45)] hover:border-amber-400 hover:shadow-[0_0_35px_rgba(245,158,11,0.7)] hover:scale-105"
              }`}
            >
              <h3 className="text-xs font-bold text-white leading-tight line-clamp-2 px-1">
                {node.label}
              </h3>
              <span className="mt-1 text-[11px] font-mono font-bold text-amber-400">
                {impact}%
              </span>
            </div>
          </div>
        );
      })}

      {/* Outer 80% Supporting Nodes */}
      {outerNodesWithPos.map((item) => (
        <div
          key={item.id}
          style={{
            transform: `translate(${item.x}px, ${item.y}px)`,
            opacity: outerOpacity,
          }}
          className="absolute z-10 transition-opacity duration-300 pointer-events-auto"
        >
          <div
            onClick={() => {
              // Select or find node
              const match = nonCoreChildren.find((c) => c.id === item.id);
              if (match) onSelectNode(match);
            }}
            className="w-18 h-18 -translate-x-1/2 -translate-y-1/2 px-3 py-2 rounded-full bg-[#111420]/90 hover:bg-[#1b2030] border border-[#23293d] hover:border-slate-500 text-center flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 transition-all"
          >
            <span className="text-[11px] font-medium text-slate-300 leading-tight">
              {item.label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
