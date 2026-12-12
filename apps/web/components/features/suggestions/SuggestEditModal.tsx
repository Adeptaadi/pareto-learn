"use client";

import React, { useState } from "react";
import { ConceptNode } from "@/types/graph";
import { X, Send, Sparkles, AlertCircle, CheckCircle2 } from "lucide-react";

interface SuggestEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  topicSlug: string;
  targetNode: ConceptNode | null;
}

export function SuggestEditModal({
  isOpen,
  onClose,
  topicSlug,
  targetNode,
}: SuggestEditModalProps) {
  const [type, setType] = useState<"ADD_NODE" | "EDIT_NODE" | "REMOVE_NODE">("ADD_NODE");
  const [body, setBody] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!targetNode) return;
    if (body.trim().length < 5) {
      setError("Please write at least 5 characters for your suggestion.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`/api/topics/${topicSlug}/suggestions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nodeId: targetNode.id,
          type,
          body,
        }),
      });

      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Failed to submit suggestion");
      }

      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setBody("");
        onClose();
      }, 1500);
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2 text-amber-400 font-semibold text-sm">
          <Sparkles className="w-4 h-4" />
          <span>Suggest Concept Edit</span>
        </div>

        <h3 className="text-lg font-bold text-white mb-1">
          {targetNode ? `Target: "${targetNode.label}"` : "Suggest modification"}
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          Help refine the 80/20 knowledge graph. Suggest missing sub-concepts or corrections.
        </p>

        {success ? (
          <div className="py-8 text-center flex flex-col items-center gap-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 animate-bounce" />
            <h4 className="font-bold text-white text-base">Suggestion Submitted!</h4>
            <p className="text-xs text-slate-400">
              Thank you! Your feedback will be used to improve this concept map.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Suggestion Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: "ADD_NODE", label: "Add Sub-concept" },
                  { value: "EDIT_NODE", label: "Refine Explanation" },
                  { value: "REMOVE_NODE", label: "Flag / Remove" },
                ].map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setType(item.value as any)}
                    className={`py-2 px-2 text-center rounded-xl text-xs font-semibold border transition-all ${
                      type === item.value
                        ? "bg-amber-500/10 text-amber-400 border-amber-500/40 shadow-sm"
                        : "bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Your Suggestion / Details
              </label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={
                  type === "ADD_NODE"
                    ? "Name of the missing concept and why it's a vital 20% element..."
                    : "Describe what should be refined or corrected..."
                }
                rows={4}
                className="w-full rounded-xl bg-slate-950 border border-slate-800 p-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-amber-500/60 transition-colors resize-none"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-400">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? "Submitting..." : "Submit Suggestion"}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
