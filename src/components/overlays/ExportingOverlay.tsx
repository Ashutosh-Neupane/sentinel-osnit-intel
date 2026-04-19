import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText } from 'lucide-react';

export function ExportingOverlay({ isExporting }: { isExporting: boolean }) {
  return (
    <AnimatePresence>
      {isExporting && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center"
        >
          <div className="relative w-24 h-24 mb-8">
             <div className="absolute inset-0 border-4 border-blue-500/10 rounded-full"></div>
             <div className="absolute inset-0 border-4 border-t-blue-500 rounded-full animate-spin"></div>
             <div className="absolute inset-0 flex items-center justify-center">
                <FileText className="w-8 h-8 text-blue-500" />
             </div>
          </div>
          <h3 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter">Compiling Intelligence Report</h3>
          <p className="text-gray-400 font-mono text-xs uppercase tracking-[0.3em] animate-pulse">Capturing Assets // Generating PDF Archive</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
