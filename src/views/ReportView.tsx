import React, { type RefObject } from "react";
import {
  Shield,
  Sparkles,
  Globe,
  Newspaper,
  ChevronRight,
  Download,
  Activity,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import type { SearchResult } from "../shared/types";
import { ConfidenceBadge, RiskLevel } from "../components/ui/Badges";

interface ReportViewProps {
  result: SearchResult;
  summary: string | null;
  reportRef: RefObject<HTMLDivElement | null>;
  isExporting: boolean;
  onBack: () => void;
  onExportPdf: () => void;
}

export function ReportView({
  result,
  summary,
  reportRef,
  isExporting,
  onBack,
  onExportPdf,
}: ReportViewProps) {
  const socialRecords = result.records.filter((r) => r.type === "social");
  const newsRecords = result.records.filter((r) => r.type === "news");

  return (
    <main className="bg-[#FCFCFC] min-h-screen text-[#1A1A1A] py-12 px-8 overflow-auto">
      <div
        ref={reportRef}
        id="report-container"
        className="max-w-[1000px] mx-auto bg-white p-12 shadow-sm border border-gray-100 rounded-lg"
      >
        <div className="flex justify-between items-start border-b-2 border-black pb-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-black flex items-center justify-center rounded-lg">
                <Shield className="text-white w-7 h-7" />
              </div>
              <div>
                <h1 className="text-2xl font-black uppercase tracking-tighter leading-none">
                  Sentinel intelligence
                </h1>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em] font-mono">
                  Restricted access · OSINT bureau
                </p>
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold">
                <span className="text-gray-400 mr-2 uppercase text-[10px]">Targeted identity:</span>{" "}
                {result.entity}
              </p>
              <p className="text-sm font-bold">
                <span className="text-gray-400 mr-2 uppercase text-[10px]">Reference ID:</span>{" "}
                {result.searchId}
              </p>
            </div>
          </div>
          <div className="text-right flex flex-col items-end">
            <div className="bg-black text-white px-2 py-1 text-[10px] font-black mb-4 tracking-widest uppercase">
              Official report
            </div>
            <p className="text-[11px] font-bold font-mono uppercase leading-tight text-gray-400">
              Created at
              <br />
              {new Date().toLocaleString()}
            </p>
          </div>
        </div>

        <div className="space-y-8 mb-16">
          <div className="flex items-center gap-3 border-b border-gray-200 pb-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <h2 className="text-xs font-black uppercase tracking-widest">Executive briefing</h2>
          </div>
          <div className="prose max-w-none text-sm leading-relaxed text-gray-700">
            {summary ? (
              <ReactMarkdown>{summary}</ReactMarkdown>
            ) : (
              "Pending analysis summation…"
            )}
          </div>
        </div>

        <div className="space-y-12">
          <div>
            <div className="flex items-center gap-3 border-b border-gray-200 pb-2 mb-6">
              <Globe className="w-5 h-5 text-gray-400" />
              <h2 className="text-xs font-black uppercase tracking-widest text-gray-400">
                Social footprint log
              </h2>
            </div>
            <div className="space-y-6">
              {socialRecords.map((r) => (
                <div key={r.id} className="grid grid-cols-12 gap-6 border-b border-gray-50 pb-6">
                  <div className="col-span-9 space-y-2">
                    <h4 className="font-bold text-lg leading-tight">{r.title}</h4>
                    <p className="text-xs text-blue-600 font-mono break-all">{r.url}</p>
                    <p className="text-sm text-gray-600">{r.description}</p>
                  </div>
                  <div className="col-span-3 text-right">
                    <div className="space-y-2">
                      <ConfidenceBadge score={r.confidence} />
                      <RiskLevel score={r.riskScore} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 border-b border-gray-200 pb-2 mb-6 text-red-600">
              <Newspaper className="w-5 h-5" />
              <h2 className="text-xs font-black uppercase tracking-widest">Press and media repository</h2>
            </div>
            <div className="space-y-6">
              {newsRecords.map((r) => (
                <div key={r.id} className="grid grid-cols-12 gap-6 border-b border-gray-50 pb-6">
                  <div className="col-span-9 space-y-2">
                    <h4 className="font-bold text-lg leading-tight">{r.title}</h4>
                    <p className="text-xs text-red-600 font-mono break-all">
                      {r.source} · {new Date(r.timestamp).toLocaleDateString()}
                    </p>
                    <p className="text-sm text-gray-600">{r.description}</p>
                  </div>
                  <div className="col-span-3 text-right">
                    <div className="space-y-2">
                      <ConfidenceBadge score={r.confidence} />
                      <RiskLevel score={r.riskScore} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 pt-8 border-t border-gray-200 text-center">
          <p className="text-[10px] font-mono text-gray-400 uppercase tracking-[0.5em]">
            End of report · Sentinel OSINT
          </p>
          <p className="text-[8px] text-gray-300 mt-2 uppercase">
            Integrity verified via automated analysis · Page 01 of 01
          </p>
        </div>
      </div>

      {!isExporting && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-black/90 backdrop-blur-md p-2 rounded-2xl border border-white/10 shadow-2xl z-[70]">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 px-6 py-3 text-white font-bold hover:bg-white/10 rounded-xl transition-all"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Back to dashboard
          </button>
          <div className="w-px h-8 bg-white/10" />
          <button
            type="button"
            onClick={onExportPdf}
            disabled={isExporting}
            className="flex items-center gap-2 px-6 py-3 bg-white text-black font-bold hover:bg-gray-200 rounded-xl transition-all disabled:opacity-50"
          >
            {isExporting ? (
              <Activity className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            {isExporting ? "Preparing…" : "Confirm download"}
          </button>
        </div>
      )}
    </main>
  );
}
