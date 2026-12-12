"use client";

import React, { useState, useMemo, useCallback } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { ConceptNode, BreadcrumbItem } from "@/types/graph";
import { ConceptNodeComponent } from "./ConceptNodeComponent";
import { BreadcrumbTrail } from "./BreadcrumbTrail";
import {
  Sparkles,
  Info,
  Layers,
  ZoomIn,
  Compass,
  FileEdit,
  ExternalLink,
  ChevronRight,
  X,
  CheckCircle2,
} from "lucide-react";

const nodeTypes: any = {
  conceptNode: ConceptNodeComponent,
};

interface ConceptGraphProps {
  rootNode: ConceptNode;
  topicTitle: string;
  topicSlug: string;
  isAIDraft: boolean;
  onOpenSuggest?: (node: ConceptNode) => void;
}

export function ConceptGraph({
  rootNode,
  topicTitle,
  topicSlug,
  isAIDraft,
  onOpenSuggest,
}: ConceptGraphProps) {
  // Navigation stack for drill-down
  const [navStack, setNavStack] = useState<ConceptNode[]>([rootNode]);
  const activeNode = navStack[navStack.length - 1];

  // Selected node for detail drawer
  const [selectedNode, setSelectedNode] = useState<ConceptNode | null>(activeNode);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Drill down into a child concept
  const handleDrillDown = useCallback((childNode: ConceptNode) => {
    setNavStack((prev) => [...prev, childNode]);
    setSelectedNode(childNode);
  }, []);

  // Inspect / Select node
  const handleSelectNode = useCallback((node: ConceptNode) => {
    setSelectedNode(node);
    setIsDrawerOpen(true);
  }, []);

  // Navigate directly via breadcrumb index
  const handleNavigateTo = useCallback((index: number) => {
    setNavStack((prev) => prev.slice(0, index + 1));
  }, []);

  // Go back up one level
  const handleGoBack = useCallback(() => {
    setNavStack((prev) => (prev.length > 1 ? prev.slice(0, prev.length - 1) : prev));
  }, []);

  // Reset to root
  const handleReset = useCallback(() => {
    setNavStack([rootNode]);
    setSelectedNode(rootNode);
  }, [rootNode]);

  // Compute Layout for Active Node and its direct children
  const { initialNodes, initialEdges } = useMemo(() => {
    const nodes: Node[] = [];
    const edges: Edge[] = [];

    // Center active node
    nodes.push({
      id: activeNode.id,
      type: "conceptNode",
      position: { x: 0, y: 0 },
      data: {
        concept: activeNode,
        isActiveRoot: true,
        onDrillDown: handleDrillDown,
        onSelectNode: handleSelectNode,
      },
    });

    const children = activeNode.children || [];
    const count = children.length;

    if (count > 0) {
      // Calculate radial / orbital layout
      const radiusX = 420;
      const radiusY = 280;

      children.forEach((child, index) => {
        // Distribute in an ellipse around the center
        const angle = (index / count) * 2 * Math.PI - Math.PI / 2;
        const x = Math.cos(angle) * radiusX;
        const y = Math.sin(angle) * radiusY;

        nodes.push({
          id: child.id,
          type: "conceptNode",
          position: { x, y },
          data: {
            concept: child,
            isActiveRoot: false,
            onDrillDown: handleDrillDown,
            onSelectNode: handleSelectNode,
          },
        });

        // Add edge
        edges.push({
          id: `edge_${activeNode.id}_${child.id}`,
          source: activeNode.id,
          target: child.id,
          animated: child.isCore,
          className: child.isCore ? "core-edge" : "support-edge",
          style: {
            stroke: child.isCore ? "#f59e0b" : "#475569",
            strokeWidth: child.isCore ? 3 : 1.5,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color: child.isCore ? "#f59e0b" : "#475569",
            width: 16,
            height: 16,
          },
        });
      });
    }

    return { initialNodes: nodes, initialEdges: edges };
  }, [activeNode, handleDrillDown, handleSelectNode]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // Sync state whenever initialNodes changes (e.g. on navigation)
  React.useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  // Breadcrumb items
  const breadcrumbItems: BreadcrumbItem[] = navStack.map((n) => ({
    id: n.id,
    label: n.label,
  }));

  const coreChildrenCount = (activeNode.children || []).filter((c) => c.isCore).length;
  const totalChildrenCount = activeNode.children?.length || 0;

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] bg-[#070b14] overflow-hidden">
      {/* Top Floating Overlay Controls */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        {/* Left: Breadcrumbs & Topic Title */}
        <div className="pointer-events-auto flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-white tracking-tight drop-shadow-md">
              {topicTitle}
            </h1>
            {isAIDraft && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                <Sparkles className="w-3 h-3" />
                AI Draft (80/20 Analyzed)
              </span>
            )}
          </div>

          <BreadcrumbTrail
            trail={breadcrumbItems}
            onNavigateTo={handleNavigateTo}
            onGoBack={handleGoBack}
            onReset={handleReset}
          />
        </div>

        {/* Right: Stats & Suggest Edit Action */}
        <div className="pointer-events-auto flex items-center gap-2.5">
          <div className="hidden sm:flex items-center gap-3 bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-xl px-3 py-1.5 text-xs shadow-lg">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="text-slate-300 font-semibold">{coreChildrenCount}</span>
              <span className="text-slate-500">Core 20%</span>
            </div>
            <div className="h-3 w-px bg-slate-800" />
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-500" />
              <span className="text-slate-300 font-semibold">
                {totalChildrenCount - coreChildrenCount}
              </span>
              <span className="text-slate-500">Supporting</span>
            </div>
          </div>

          {onOpenSuggest && (
            <button
              onClick={() => onOpenSuggest(activeNode)}
              className="flex items-center gap-1.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-white px-3 py-1.5 rounded-xl text-xs font-semibold shadow-lg transition-colors"
            >
              <FileEdit className="w-3.5 h-3.5 text-amber-400" />
              <span>Suggest Edit</span>
            </button>
          )}
        </div>
      </div>

      {/* Main React Flow Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.35, duration: 600 }}
        minZoom={0.2}
        maxZoom={1.8}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#1e293b" gap={28} size={1} />
        <Controls position="bottom-right" className="!m-4" />
        <MiniMap
          nodeColor={(n) => {
            const data = n.data as any;
            return data?.concept?.isCore ? "#f59e0b" : "#475569";
          }}
          maskColor="rgba(7, 11, 20, 0.75)"
          className="!m-4 !border !border-slate-800 !bg-slate-950 !rounded-xl !overflow-hidden hidden md:block"
        />
      </ReactFlow>

      {/* Bottom Floating Legend */}
      <div className="absolute bottom-4 left-4 z-20 hidden md:flex items-center gap-3 bg-slate-900/80 backdrop-blur-md border border-slate-800/80 px-3.5 py-2 rounded-xl text-xs text-slate-400">
        <span className="font-semibold text-slate-300">Legend:</span>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]" />
          <span className="text-amber-300">20% Core Concepts</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded-full bg-slate-600" />
          <span>Supporting 80% Context</span>
        </div>
        <div className="h-3 w-px bg-slate-800" />
        <span className="text-[11px] text-slate-500">Click &quot;Drill deeper&quot; to unpack sub-concepts</span>
      </div>

      {/* Inspect Node Details Drawer */}
      {selectedNode && isDrawerOpen && (
        <div className="absolute top-16 right-4 bottom-4 w-80 sm:w-96 bg-slate-900/95 backdrop-blur-xl border border-slate-800 rounded-2xl p-5 z-30 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
          <div>
            <div className="flex items-start justify-between gap-3 mb-3">
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  selectedNode.isCore
                    ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                    : "bg-slate-800 text-slate-400 border border-slate-700"
                }`}
              >
                {selectedNode.isCore ? "20% High-Impact Core" : "Supporting 80% Context"}
              </span>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <h2 className="text-xl font-bold text-white tracking-tight leading-snug">
              {selectedNode.label}
            </h2>

            <div className="flex items-center gap-3 my-3 text-xs text-slate-400 border-y border-slate-800/80 py-2">
              <div>
                <span className="text-slate-500">Depth Level: </span>
                <span className="font-semibold text-slate-300">{selectedNode.depth}</span>
              </div>
              <div>
                <span className="text-slate-500">Pareto Impact: </span>
                <span className="font-semibold text-amber-400">
                  {Math.round(selectedNode.importance * 100)}%
                </span>
              </div>
            </div>

            <div className="mt-4">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                Plain English Explanation
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800/60">
                {selectedNode.summary}
              </p>
            </div>

            {/* Sub concepts list */}
            {selectedNode.children && selectedNode.children.length > 0 && (
              <div className="mt-5">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Contains {selectedNode.children.length} Sub-concepts
                </h4>
                <div className="space-y-1.5">
                  {selectedNode.children.map((child) => (
                    <div
                      key={child.id}
                      onClick={() => handleDrillDown(child)}
                      className="group flex items-center justify-between p-2 rounded-lg bg-slate-950/40 hover:bg-slate-800/60 border border-slate-800/60 hover:border-amber-500/30 cursor-pointer transition-all"
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            child.isCore ? "bg-amber-400" : "bg-slate-500"
                          }`}
                        />
                        <span className="text-xs font-medium text-slate-300 group-hover:text-white truncate">
                          {child.label}
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-amber-400 flex-shrink-0" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedNode.isLeaf && (
              <div className="mt-5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 flex items-start gap-2 text-xs">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">Fundamental (Bedrock) Concept</span>
                  <p className="text-emerald-400/80 mt-0.5">
                    This represents the atomic limit of decomposition. No deeper concepts exist
                    below this principle.
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 pt-3 border-t border-slate-800 flex items-center gap-2">
            {!selectedNode.isLeaf && selectedNode.children?.length > 0 && (
              <button
                onClick={() => {
                  handleDrillDown(selectedNode);
                  setIsDrawerOpen(false);
                }}
                className="flex-1 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-1.5"
              >
                <span>Drill down into {selectedNode.label}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}

            {onOpenSuggest && (
              <button
                onClick={() => {
                  onOpenSuggest(selectedNode);
                  setIsDrawerOpen(false);
                }}
                className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-medium text-xs border border-slate-700 transition-colors"
                title="Suggest modification to this node"
              >
                Suggest
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
