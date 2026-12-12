"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Sparkles, Compass, LogIn, UserPlus, LogOut, PlusCircle } from "lucide-react";
import React from "react";

interface NavbarProps {
  onOpenNewTopic?: () => void;
}

export function Navbar({ onOpenNewTopic }: NavbarProps) {
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-800/80 bg-[#070b14]/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 shadow-lg shadow-amber-500/20 group-hover:scale-105 transition-transform">
            <span className="font-extrabold text-black text-lg">80</span>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-black text-xl tracking-tight text-white">Pareto</span>
              <span className="text-amber-400 font-bold text-xl tracking-tight">Learn</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-500/80 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 ml-1">
                80/20
              </span>
            </div>
            <span className="text-[11px] text-slate-400 -mt-1 font-medium">Understand the Vital 20%</span>
          </div>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-6">
          <Link
            href="/topics"
            className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors"
          >
            <Compass className="h-4 w-4" />
            <span>Explore Topics</span>
          </Link>

          {session ? (
            <div className="flex items-center gap-3">
              {onOpenNewTopic && (
                <button
                  onClick={onOpenNewTopic}
                  className="hidden sm:flex items-center gap-2 rounded-lg bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-400 border border-amber-500/30 hover:bg-amber-500/20 transition-all"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  <span>New Topic</span>
                </button>
              )}
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{session.user?.name || session.user?.email}</span>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-rose-400 transition-colors p-1.5 rounded-md hover:bg-slate-900"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Login</span>
              </Link>
              <Link
                href="/register"
                className="flex items-center gap-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold px-3 py-1.5 text-xs shadow-md shadow-amber-500/20 transition-all hover:scale-[1.02]"
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>Sign Up</span>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
