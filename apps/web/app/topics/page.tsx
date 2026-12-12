"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { TopicCard } from "@/components/features/topics/TopicCard";
import { NewTopicModal } from "@/components/features/topics/NewTopicModal";
import { Search, PlusCircle, Compass, Sparkles } from "lucide-react";

const CATEGORIES = [
  { id: "ALL", label: "All Categories" },
  { id: "PROGRAMMING", label: "Programming & Tech" },
  { id: "SCIENCE", label: "Science & Physics" },
  { id: "SKILLS", label: "Skills" },
  { id: "PRODUCTIVITY", label: "Productivity" },
];

export default function TopicsPage() {
  const [topics, setTopics] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("ALL");
  const [search, setSearch] = useState("");
  const [isNewTopicOpen, setIsNewTopicOpen] = useState(false);

  useEffect(() => {
    async function fetchTopics() {
      setLoading(true);
      try {
        const queryParams = new URLSearchParams();
        if (category !== "ALL") queryParams.set("category", category);
        if (search.trim()) queryParams.set("search", search.trim());

        const res = await fetch(`/api/topics?${queryParams.toString()}`);
        const json = await res.json();
        if (json.data?.topics) {
          setTopics(json.data.topics);
        }
      } catch (err) {
        console.error("Failed to fetch topics:", err);
      } finally {
        setLoading(false);
      }
    }

    const timer = setTimeout(() => {
      fetchTopics();
    }, 250);

    return () => clearTimeout(timer);
  }, [category, search]);

  return (
    <div className="min-h-screen flex flex-col bg-[#070b14]">
      <Navbar onOpenNewTopic={() => setIsNewTopicOpen(true)} />

      <main className="flex-1 container mx-auto px-4 sm:px-6 py-10 max-w-6xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-1">
              <Compass className="w-3.5 h-3.5" />
              <span>Knowledge Maps</span>
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">Explore Topics</h1>
            <p className="text-xs text-slate-400 mt-1">
              Browse interactive radial concept graphs breaking topics down via the 80/20 rule.
            </p>
          </div>

          <button
            onClick={() => setIsNewTopicOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Generate New Topic</span>
          </button>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  category === cat.id
                    ? "bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20"
                    : "bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search concepts or topics..."
              className="w-full rounded-xl bg-slate-900 border border-slate-800 pl-9 pr-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/60 transition-colors"
            />
          </div>
        </div>

        {/* Topics Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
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
          <div className="text-center py-16 rounded-2xl bg-slate-900/40 border border-slate-800/80">
            <Sparkles className="w-8 h-8 text-amber-500/60 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-1">No matching topics found</h3>
            <p className="text-xs text-slate-400 mb-4 max-w-sm mx-auto">
              Be the first to create and explore a Pareto concept map for this subject!
            </p>
            <button
              onClick={() => setIsNewTopicOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md transition-all"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>Generate with AI</span>
            </button>
          </div>
        )}
      </main>

      <Footer />

      <NewTopicModal
        isOpen={isNewTopicOpen}
        onClose={() => setIsNewTopicOpen(false)}
      />
    </div>
  );
}
