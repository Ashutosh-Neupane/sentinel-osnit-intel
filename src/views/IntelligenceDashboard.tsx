import React, { useMemo } from "react";
import type { OSINTRecord, SearchResult } from "../shared/types";
import { FootprintSidebar } from "../components/dashboard/FootprintSidebar";
import { SummaryPanel } from "../components/dashboard/SummaryPanel";
import { IntelSections } from "../components/dashboard/IntelSections";

interface IntelligenceDashboardProps {
  result: SearchResult;
  summary: string | null;
  isSummarizing: boolean;
  isExporting: boolean;
  onSelectRecord: (r: OSINTRecord) => void;
  onExportPdf: () => void;
  onViewReport: () => void;
}

export function IntelligenceDashboard({
  result,
  summary,
  isSummarizing,
  isExporting,
  onSelectRecord,
  onExportPdf,
  onViewReport,
}: IntelligenceDashboardProps) {
  const { socialRecords, newsRecords, chartData } = useMemo(() => {
    const social = result.records.filter((r) => r.type === "social");
    const news = result.records.filter((r) => r.type === "news");
    const tech = result.records.filter((r) => r.type === "tech");
    return {
      socialRecords: social,
      newsRecords: news,
      chartData: [
        { name: "Social", count: social.length, color: "#60A5FA" },
        { name: "News", count: news.length, color: "#F87171" },
        { name: "Tech", count: tech.length, color: "#34D399" },
      ],
    };
  }, [result.records]);

  return (
    <main className="max-w-[1600px] mx-auto p-6 grid grid-cols-12 gap-6">
      <FootprintSidebar
        chartData={chartData}
        isExporting={isExporting}
        onExportPdf={onExportPdf}
        onViewReport={onViewReport}
      />

      <div className="col-span-12 lg:col-span-9 space-y-8">
        <SummaryPanel isSummarizing={isSummarizing} summary={summary} />
        <IntelSections
          socialRecords={socialRecords}
          newsRecords={newsRecords}
          onSelectRecord={onSelectRecord}
        />
      </div>
    </main>
  );
}
