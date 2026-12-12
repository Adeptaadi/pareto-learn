"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AppHeader } from "@/components/layout/AppHeader";
import { LeftIconRail } from "@/components/layout/LeftIconRail";
import { ParetoOrbitalCanvas } from "@/components/features/graph/ParetoOrbitalCanvas";
import { NodeInspectorPanel } from "@/components/features/graph/NodeInspectorPanel";
import { ParetoLensSlider } from "@/components/features/graph/ParetoLensSlider";
import { ConceptNode, ConceptGraphData } from "@/types/graph";
import { Home, ChevronRight, Loader2, AlertCircle, ArrowLeft } from "lucide-react";

export default function TopicGraphPage() {
  const params = useParams();
  const slug = params.slug as string;

  const [topic, setTopic] = useState<any | null>(null);
  const [graphData, setGraphData] = useState<ConceptGraphData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Navigation state (drill-down stack)
  const [navStack, setNavStack] = useState<ConceptNode[]>([]);
  const [selectedNode, setSelectedNode] = useState<ConceptNode | null>(null);
  const [isInspectorOpen, setIsInspectorOpen] = useState(true);

  // Pareto Lens threshold (20% to 100%)
  const [paretoLens, setParetoLens] = useState(20);

  useEffect(() => {
    async function loadGraph() {
      if (!slug) return;
      setLoading(true);
      setError(null);

      try {
        const topicRes = await fetch(`/api/topics/${slug}`);
        const topicJson = await topicRes.json();
        if (!topicRes.ok) {
          throw new Error(topicJson.error || "Topic not found");
        }
        setTopic(topicJson.data);

        const graphRes = await fetch(`/api/topics/${slug}/graph`);
        const graphJson = await graphRes.json();
        if (!graphRes.ok) {
          throw new Error(graphJson.error || "Failed to load concept graph");
        }
        const data = graphJson.data;
        setGraphData(data);

        if (data?.rootNode) {
          setNavStack([data.rootNode]);
          // Default select the first core child or root node
          const firstCore = data.rootNode.children?.find((c: ConceptNode) => c.isCore);
          setSelectedNode(firstCore || data.rootNode);
        }
      } catch (err: any) {
        console.error("Error loading topic graph:", err);
        setError(err.message || "Failed to load concept graph");
      } finally {
        setLoading(false);
      }
    }

    loadGraph();
  }, [slug]);

  const activeNode = navStack.length > 0 ? navStack[navStack.length - 1] : graphData?.rootNode;
  const isBedrock = activeNode?.isBedrock || selectedNode?.isBedrock;

  // Drill down into child
  const handleDrillDown = useCallback((child: ConceptNode) => {
    setNavStack((prev) => [...prev, child]);
    setSelectedNode(child);
    setIsInspectorOpen(true);
  }, []);

  // Select node
  const handleSelectNode = useCallback((node: ConceptNode) => {
    setSelectedNode(node);
    setIsInspectorOpen(true);
  }, []);

  // Jump to ancestor in breadcrumb
  const handleJumpToAncestor = useCallback((index: number) => {
    setNavStack((prev) => {
      const next = prev.slice(0, index + 1);
      setSelectedNode(next[next.length - 1]);
      return next;
    });
  }, []);

  return (
    <div className="h-screen w-screen flex flex-col bg-[#08090e] text-slate-100 overflow-hidden select-none">
      {/* Top Header */}
      <AppHeader isBedrock={isBedrock} topicTitle={topic?.title} />

      {/* Main Body */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Vertical Icon Rail (Screenshot 2) */}
        <LeftIconRail />

        {/* Center Orbital Viewport */}
        <main className="flex-1 relative flex flex-col overflow-hidden bg-[#07090f]">
          {/* Top-Left Breadcrumbs (Screenshot 1, 2, 4) */}
          <div className="absolute top-5 left-6 z-20 flex items-center gap-2 text-xs font-medium text-slate-400 pointer-events-auto">
            <Link
              href="/"
              className="text-slate-500 hover:text-white transition-colors"
              title="Home"
            >
              <Home className="w-4 h-4" />
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
            <Link
              href="/topics"
              className="hover:text-slate-200 transition-colors"
            >
              {topic?.category ? topic.category.replace("_", " ") : "Physics"}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-600" />

            {/* Ancestor trail */}
            {navStack.map((node, idx) => {
              const isLast = idx === navStack.length - 1;
              return (
                <React.Fragment key={node.id}>
                  {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-600" />}
                  <button
                    onClick={() => handleJumpToAncestor(idx)}
                    disabled={isLast}
                    className={`transition-colors truncate max-w-[150px] ${
                      isLast
                        ? isBedrock
                          ? "text-emerald-400 font-bold"
                          : "text-amber-400 font-bold"
                        : "hover:text-white text-slate-400"
                    }`}
                  >
                    {node.label}
                  </button>
                </React.Fragment>
              );
            })}
          </div>

          {/* Canvas or Loading / Error state */}
          {loading ? (
            <div className="h-full w-full flex flex-col items-center justify-center gap-3 text-slate-400">
              <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
              <span className="text-xs font-mono">Initializing Pareto Orbital Canvas...</span>
            </div>
          ) : error ? (
            <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
              <AlertCircle className="w-8 h-8 text-rose-500 mb-3" />
              <h2 className="text-base font-bold text-white mb-1">Graph Unavailable</h2>
              <p className="text-xs text-slate-400 mb-4">{error}</p>
              <Link
                href="/topics"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 hover:text-white font-semibold"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Topics</span>
              </Link>
            </div>
          ) : graphData && activeNode ? (
            <ParetoOrbitalCanvas
              rootNode={graphData.rootNode}
              activeNode={activeNode}
              selectedNode={selectedNode}
              onSelectNode={handleSelectNode}
              onDrillDown={handleDrillDown}
              onJumpToAncestor={handleJumpToAncestor}
              ancestryTrail={navStack}
              paretoLens={paretoLens}
            />
          ) : null}

          {/* Bottom Left Floating Pareto Lens Slider (Screenshot 1, 2, 3) */}
          <div className="absolute bottom-6 left-6 z-20 pointer-events-auto">
            <ParetoLensSlider
              value={paretoLens}
              onChange={setParetoLens}
              isBedrock={isBedrock}
            />
          </div>
        </main>

        {/* Right Floating Node Inspector Panel (Screenshot 1, 2, 4) */}
        {isInspectorOpen && selectedNode && (
          <div className="p-4 z-30 flex-shrink-0">
            <NodeInspectorPanel
              node={selectedNode}
              onClose={() => setIsInspectorOpen(false)}
              onDrillDown={handleDrillDown}
              onSelectChild={(child) => {
                setSelectedNode(child);
              }}
              topicTitle={topic?.title || "Topic"}
            />
          </div>
        )}
      </div>
    </div>
  );
}
