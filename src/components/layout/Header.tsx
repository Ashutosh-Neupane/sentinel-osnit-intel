import React from 'react';
import { Search, Shield, LayoutDashboard, FileText } from 'lucide-react';
import { cn } from '../../lib/utils';

interface HeaderProps {
  query: string;
  setQuery: (val: string) => void;
  handleSearch: (e: React.FormEvent) => void;
  resultExists: boolean;
  viewMode: 'dashboard' | 'report';
  setViewMode: (val: 'dashboard' | 'report') => void;
}

export function Header({
  query,
  setQuery,
  handleSearch,
  resultExists,
  viewMode,
  setViewMode
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-[60] border-b border-gray-800/50 bg-[#070708]/85 backdrop-blur-md px-6 py-4 flex items-center justify-between shadow-[0_1px_0_rgba(59,130,246,0.05)]">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20">
          <Shield className="text-white w-6 h-6" />
        </div>
        <div className="hidden sm:block">
          <h1 className="text-lg font-bold text-white tracking-tight text-nowrap">SENTINEL_INTEL</h1>
          <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest leading-none">OSINT Engine V1.2</p>
        </div>
      </div>
      
      <form onSubmit={handleSearch} className="flex-1 max-w-xl mx-4 sm:mx-8 relative">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-blue-500 transition-colors w-4 h-4" />
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Target Entity..."
            className="w-full bg-gray-900/50 border border-gray-800 rounded-xl py-2 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all text-sm"
          />
        </div>
      </form>

      <div className="flex items-center gap-2 sm:gap-4">
        {resultExists && (
          <div className="flex bg-gray-900 rounded-lg p-1 border border-gray-800">
            <button 
              onClick={() => setViewMode('dashboard')}
              className={cn("p-1.5 rounded-md transition-all", viewMode === 'dashboard' ? 'bg-gray-800 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300')}
              title="Dashboard View"
            >
              <LayoutDashboard className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setViewMode('report')}
              className={cn("p-1.5 rounded-md transition-all", viewMode === 'report' ? 'bg-gray-800 text-white shadow-sm' : 'text-gray-500 hover:text-gray-300')}
              title="Structured Report"
            >
              <FileText className="w-4 h-4" />
            </button>
          </div>
        )}
        <div className="h-6 w-px bg-gray-800 hidden sm:block"></div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-[10px] font-mono text-emerald-500 hidden md:block uppercase tracking-wider">Operational</span>
        </div>
      </div>
    </header>
  );
}
