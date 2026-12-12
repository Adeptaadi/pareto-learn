"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TopicCard } from "@/components/features/topics/TopicCard";
import { NewTopicModal } from "@/components/features/topics/NewTopicModal";
import {
  Sparkles,
  ArrowRight,
  Compass,
  Atom,
  Cpu,
  Layers,
  Zap,
  CheckCircle2,
  GitFork,
  Search,
} from "lucide-react";

export default function HomePage() {
  const [topics, setTopics] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isNewTopicOpen, setIsNewTopicOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const res = await fetch("/api/topics?limit=6");
        const json = await res.json();
        if (json.data?.topics) {
          setTopics(json.data.topics);
        }
      } catch (err) {
        console.error("Failed to load featured topics:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatured();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#070b14]">
      <Navbar onOpenNewTopic={() => setIsNewTopicOpen(true)} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden">
          {/* Subtle ambient lighting */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full pointer-events-none" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[250px] bg-sky-500/5 blur-[120px] rounded-full pointer-events-none" />

          <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center max-w-4xl">
            {/* Pareto Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wide uppercase mb-6 shadow-sm shadow-amber-500/10 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <Sparkles className="w-3.5 h-3.5" />
              <span>The 80/20 Principle for Learning</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] mb-6">
              Learn <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">80% of any subject</span> by mastering the <span className="underline decoration-amber-500 decoration-wavy decoration-2">vital 20%</span>.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
              Skip hundreds of hours of superficial noise. Explore interactive radial concept graphs that visually isolate high-leverage principles and let you drill down to first principles.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mb-16">
              <Link
                href="/topics"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/25 transition-all hover:scale-[1.02]"
              >
                <Compass className="w-4 h-4" />
                <span>Explore Concept Graphs</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={() => setIsNewTopicOpen(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-800 font-semibold text-sm shadow-lg transition-colors"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Generate a Topic with AI</span>
              </button>
            </div>

            {/* Interactive Concept Breakdown Visualizer Preview */}
            <div className="rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800 p-6 sm:p-8 text-left shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800/80 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="text-xs text-slate-400 font-mono ml-2">Pareto Decomposition Model</span>
                </div>
                <span className="text-[11px] font-bold text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                  Recursive Zoom
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/40 relative">
                  <div className="text-[10px] uppercase font-extrabold text-amber-400 mb-1 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Level 0: Macro
                  </div>
                  <h4 className="font-bold text-white text-sm mb-1">Compound Subject</h4>
                  <p className="text-xs text-slate-300">
                    &quot;Machine Learning&quot; or &quot;Chemical Matter&quot;
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 relative">
                  <div className="text-[10px] uppercase font-bold text-slate-400 mb-1 flex items-center gap-1">
                    <Zap className="w-3 h-3 text-amber-400" /> Level 1: 20% Core
                  </div>
                  <h4 className="font-bold text-slate-200 text-sm mb-1">Core Sub-discipline</h4>
                  <p className="text-xs text-slate-400">
                    Supervised Learning or Atomic Elements
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 relative">
                  <div className="text-[10px] uppercase font-bold text-slate-400 mb-1 flex items-center gap-1">
                    <GitFork className="w-3 h-3 text-sky-400" /> Level 2: Engine
                  </div>
                  <h4 className="font-bold text-slate-200 text-sm mb-1">Functional Unit</h4>
                  <p className="text-xs text-slate-400">
                    Loss Optimization or Nucleus / Quarks
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 relative">
                  <div className="text-[10px] uppercase font-bold text-emerald-400 mb-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Level 3: Atomic
                  </div>
                  <h4 className="font-bold text-emerald-300 text-sm mb-1">Bedrock Truth</h4>
                  <p className="text-xs text-emerald-400/80">
                    Calculus Derivatives or Gluons
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Graphs Grid */}
        <section className="py-12 border-t border-slate-900 bg-[#070b14]/50">
          <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white tracking-tight">
                  Featured Knowledge Graphs
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Click any topic to enter full-screen interactive radial exploration
                </p>
              </div>

              <Link
                href="/topics"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors"
              >
                <span>View all topics</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-48 rounded-2xl bg-slate-900/40 border border-slate-800 animate-pulse p-6"
                  />
                ))}
              </div>
            ) : topics.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {topics.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-slate-500 text-sm">
                No topics found. Create the first topic to kick off!
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      <NewTopicModal
        isOpen={isNewTopicOpen}
        onClose={() => setIsNewTopicOpen(false)}
      />
    </div>
  );
}
