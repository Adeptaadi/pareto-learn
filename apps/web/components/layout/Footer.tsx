import React from "react";

export function Footer() {
  return (
    <footer className="border-t border-slate-900 bg-[#070b14] py-8 text-slate-500 text-xs">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-amber-500" />
          <p>© {new Date().getFullYear()} Pareto Learn. Focused on the 20% that creates 80% of understanding.</p>
        </div>
        <p className="text-slate-600">
          Built with Next.js 14, React Flow, and Claude 3.5 Sonnet.
        </p>
      </div>
    </footer>
  );
}
