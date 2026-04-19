import React from 'react';
import { cn } from '../../lib/utils';

export const RiskLevel = ({ score }: { score: number }) => {
  const level = score > 60 ? 'High' : score > 30 ? 'Medium' : 'Low';
  const color = score > 60 
    ? 'text-red-500 bg-red-500/10 border-red-500/20' 
    : score > 30 
      ? 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20' 
      : 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
  
  return (
    <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border", color)}>
      RISK_{level.toUpperCase()} ({score}%)
    </span>
  );
};

export const ConfidenceBadge = ({ score }: { score: number }) => {
  const color = score > 70 ? 'text-emerald-400' : score > 40 ? 'text-blue-400' : 'text-gray-400';
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-16 h-1 bg-gray-800 rounded-full overflow-hidden">
        <div 
          className={cn("h-full", score > 70 ? 'bg-emerald-400' : score > 40 ? 'bg-blue-400' : 'bg-gray-400')} 
          style={{ width: `${score}%` }} 
        />
      </div>
      <span className={cn("text-[10px] font-mono", color)}>{score}% Match</span>
    </div>
  );
};
