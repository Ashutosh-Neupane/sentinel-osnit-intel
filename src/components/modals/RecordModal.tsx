import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { OSINTRecord } from '../../shared/types';
import { ConfidenceBadge, RiskLevel } from '../ui/Badges';

interface RecordModalProps {
  selectedRecord: OSINTRecord;
  setSelectedRecord: (r: OSINTRecord | null) => void;
}

export function RecordModal({ selectedRecord, setSelectedRecord }: RecordModalProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        onClick={() => setSelectedRecord(null)} 
        className="absolute inset-0 bg-black/95 backdrop-blur-md" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 30 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        exit={{ opacity: 0, scale: 0.95, y: 30 }} 
        className="relative w-full max-w-4xl bg-[#09090A] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl ring-1 ring-white/10"
      >
        <div className="p-8 md:p-12 space-y-10">
          <div className="flex justify-between items-start">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase tracking-widest">{selectedRecord.source}</span>
                <span className="text-[10px] text-gray-600 font-mono tracking-widest">{new Date(selectedRecord.timestamp).toLocaleString()}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-[0.9]">{selectedRecord.title}</h2>
            </div>
            <button onClick={() => setSelectedRecord(null)} className="p-3 bg-white/5 hover:bg-white/10 rounded-full transition-all border border-white/5"><ChevronRight className="w-6 h-6 rotate-90" /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             <div className="col-span-2 space-y-10">
                <div className="space-y-4">
                  <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em]">Metadata Analysis</p>
                  <p className="text-gray-400 text-xl leading-relaxed font-light">{selectedRecord.description || "Intelligence stream lacks descriptive metadata tags."}</p>
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] font-black text-gray-600 uppercase tracking-[0.4em]">Raw Data Trace</p>
                  <div className="bg-white/[0.02] rounded-3xl p-6 border border-white/[0.05] overflow-auto max-h-64 custom-scrollbar">
                     <pre className="text-[11px] font-mono text-blue-400/80 leading-relaxed">{JSON.stringify(selectedRecord.raw, null, 2)}</pre>
                  </div>
                </div>
             </div>
             <div className="space-y-8">
                <div className="bg-white/[0.03] rounded-[2rem] p-8 border border-white/[0.05] space-y-8">
                   <div className="space-y-3"><p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Match Threshold</p><ConfidenceBadge score={selectedRecord.confidence} /></div>
                   <div className="space-y-3"><p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Risk Factor</p><RiskLevel score={selectedRecord.riskScore} /></div>
                </div>
                <a href={selectedRecord.url} target="_blank" rel="noopener noreferrer" className="w-full h-16 flex items-center justify-between px-8 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl transition-all shadow-xl shadow-blue-600/20 group">
                  OPEN SOURCE ARCHIVE
                  <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
