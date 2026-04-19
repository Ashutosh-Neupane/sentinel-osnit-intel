import React from 'react';
import { motion } from 'motion/react';
import { Github, Globe, ChevronRight } from 'lucide-react';
import { OSINTRecord } from '../../shared/types';
import { ConfidenceBadge, RiskLevel } from '../ui/Badges';

interface RecordCardProps {
  record: OSINTRecord;
  index: number;
  onSelect: (r: OSINTRecord) => void;
}

export function RecordCard({ record, index, onSelect }: RecordCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ delay: index * 0.05, type: 'spring', stiffness: 100 }} 
      onClick={() => onSelect(record)} 
      className="group relative bg-[#121214]/50 border border-white/[0.05] rounded-[1.5rem] p-6 hover:bg-[#161618] hover:border-white/10 transition-all cursor-pointer ring-1 ring-transparent hover:ring-blue-500/20"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 bg-white/[0.03] rounded-xl border border-white/[0.05] group-hover:bg-blue-500/10 group-hover:border-blue-500/20 transition-all">
          {record.source === 'github' ? (
            <Github className="w-4 h-4 text-gray-400 group-hover:text-blue-400" />
          ) : (
            <Globe className="w-4 h-4 text-gray-400 group-hover:text-blue-400" />
          )}
        </div>
        <ConfidenceBadge score={record.confidence} />
      </div>
      <h4 className="text-white font-bold text-lg leading-tight mb-2 group-hover:text-blue-400 transition-colors line-clamp-1">
        {record.title}
      </h4>
      <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2 min-h-[2.5rem]">
        {record.description}
      </p>
      <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between">
         <span className="text-[8px] font-black text-gray-600 uppercase tracking-[0.3em] font-mono">
           {record.source}
         </span>
         <RiskLevel score={record.riskScore} />
      </div>
    </motion.div>
  );
}

export function NewsCard({ record, index, onSelect }: RecordCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }} 
      transition={{ delay: index * 0.1 }} 
      onClick={() => onSelect(record)} 
      className="group flex flex-col md:flex-row gap-6 bg-[#121214]/30 border border-white/[0.05] rounded-[2rem] p-8 hover:bg-red-500/[0.02] hover:border-red-500/20 transition-all cursor-pointer"
    >
      <div className="flex-1 space-y-4">
         <div className="flex items-center gap-3">
            <span className="text-[9px] font-black text-red-500 uppercase tracking-widest">
              {new Date(record.timestamp).toLocaleDateString()}
            </span>
            <div className="w-1 h-1 rounded-full bg-gray-800" />
            <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest font-mono">
              {record.source}
            </span>
         </div>
         <h3 className="text-2xl font-black text-white group-hover:text-red-400 transition-all tracking-tight leading-none">
           {record.title}
         </h3>
         <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
           {record.description}
         </p>
      </div>
      <div className="flex md:flex-col items-center md:items-end justify-between border-t md:border-t-0 md:border-l border-white/[0.05] pt-4 md:pt-0 md:pl-8 min-w-[160px]">
        <RiskLevel score={record.riskScore} />
        <div className="flex items-center gap-2 group-hover:translate-x-1 transition-transform">
           <span className="text-[9px] font-black uppercase text-gray-700 group-hover:text-white">INTEL_ENTRY</span>
           <ChevronRight className="w-4 h-4 text-gray-700 group-hover:text-white" />
        </div>
      </div>
    </motion.div>
  );
}
