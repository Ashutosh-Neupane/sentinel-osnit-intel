import React from "react";
import { Globe, Radar, Lock } from "lucide-react";

const highlights = [
  {
    title: "Multi-source",
    body: "Social, press, and technical signals in one run.",
    icon: Globe,
  },
  {
    title: "Risk-aware",
    body: "Normalized scoring with confidence and risk bands.",
    icon: Radar,
  },
  {
    title: "Report-ready",
    body: "Executive layout and PDF export when you need proof.",
    icon: Lock,
  },
] as const;

export function DashboardEmpty() {
  return (
    <div className="col-span-12 py-28 flex flex-col items-center justify-center text-center px-4">
      <div className="relative mb-8">
        <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-2xl scale-150" aria-hidden />
        <div className="relative w-24 h-24 bg-gray-900/80 rounded-full flex items-center justify-center border border-gray-800 shadow-inner">
          <Globe className="w-10 h-10 text-gray-500" />
        </div>
      </div>
      <h2 className="text-3xl font-bold text-white mb-3 tracking-tight">
        Initialize collection
      </h2>
      <p className="text-gray-500 max-w-lg mb-12 leading-relaxed">
        Enter a person, handle, organization, or domain. Sentinel orchestrates adapters,
        normalizes findings, and prepares an analyst-ready briefing.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl w-full text-left">
        {highlights.map(({ title, body, icon: Icon }) => (
          <div
            key={title}
            className="rounded-2xl border border-gray-800/80 bg-gray-900/30 p-5 hover:border-blue-500/25 hover:bg-gray-900/50 transition-colors"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/15">
                <Icon className="w-4 h-4 text-blue-400" />
              </div>
              <h3 className="text-sm font-semibold text-white">{title}</h3>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">{body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
