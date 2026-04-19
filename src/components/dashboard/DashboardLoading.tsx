import React from "react";

export function DashboardLoading() {
  return (
    <div className="col-span-12 py-40 flex flex-col items-center justify-center">
      <div className="relative w-16 h-16 mb-8">
        <div className="absolute inset-0 border-4 border-blue-500/10 rounded-full" />
        <div className="absolute inset-0 border-4 border-t-blue-500 rounded-full animate-spin" />
      </div>
      <p className="text-xs font-mono text-gray-500 animate-pulse uppercase tracking-widest">
        Running orchestrator… syncing adapters…
      </p>
    </div>
  );
}
