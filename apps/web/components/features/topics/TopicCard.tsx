import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight, Layers, Tag } from "lucide-react";

interface TopicCardProps {
  topic: {
    id: string;
    slug: string;
    title: string;
    description: string;
    category: string;
    createdAt?: string | Date;
    graph?: {
      isAIDraft?: boolean;
    } | null;
  };
}

export function TopicCard({ topic }: TopicCardProps) {
  return (
    <Link
      href={`/topics/${topic.slug}`}
      className="group relative flex flex-col justify-between rounded-2xl bg-slate-900/80 hover:bg-slate-850 border border-slate-800 hover:border-amber-500/50 p-6 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(245,158,11,0.12)] hover:-translate-y-1"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-slate-800 text-slate-300 border border-slate-700/60">
            <Tag className="w-3 h-3 text-amber-400" />
            {topic.category.replace("_", " ")}
          </span>

          {topic.graph?.isAIDraft ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-amber-400/90 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
              <Sparkles className="w-2.5 h-2.5" />
              AI Draft
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              Verified Map
            </span>
          )}
        </div>

        <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors line-clamp-1 mb-2">
          {topic.title}
        </h3>

        <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
          {topic.description}
        </p>
      </div>

      <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
        <span className="text-[11px] text-slate-500 font-medium">Interactive Radial Graph</span>
        <span className="inline-flex items-center gap-1 text-amber-400 font-semibold group-hover:translate-x-1 transition-transform">
          <span>Explore 20%</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
