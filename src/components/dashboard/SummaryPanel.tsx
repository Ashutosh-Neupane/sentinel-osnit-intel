import React from "react";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface SummaryPanelProps {
  isSummarizing: boolean;
  summary: string | null;
}

export function SummaryPanel({ isSummarizing, summary }: SummaryPanelProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-blue-500/5 border border-blue-500/10 rounded-2xl p-6 relative group overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity pointer-events-none">
        <Sparkles className="w-32 h-32 text-blue-500" />
      </div>
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-500/20 rounded-lg shadow-inner">
          <Sparkles className="w-5 h-5 text-blue-400" />
        </div>
        <h2 className="text-xl font-bold text-white tracking-tight">AI summary</h2>
      </div>
      <div className="prose prose-invert max-w-none prose-sm prose-p:text-gray-400 prose-headings:text-blue-300 prose-strong:text-blue-400 prose-headings:mb-2 prose-headings:mt-4">
        {isSummarizing ? (
          <div className="space-y-3">
            <div className="h-4 bg-gray-800/30 rounded w-full animate-pulse" />
            <div className="h-4 bg-gray-800/30 rounded w-[95%] animate-pulse" />
            <div className="h-4 bg-gray-800/30 rounded w-[85%] animate-pulse" />
          </div>
        ) : summary ? (
          <ReactMarkdown>{summary}</ReactMarkdown>
        ) : (
          <p className="text-gray-600 font-mono text-[10px] uppercase animate-pulse">
            Generating briefing…
          </p>
        )}
      </div>
    </motion.section>
  );
}
