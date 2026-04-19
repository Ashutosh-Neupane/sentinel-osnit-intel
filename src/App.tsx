import React, { useState, useRef, useEffect } from "react";
import { AnimatePresence } from "motion/react";
import { AppShell } from "./components/layout/AppShell";
import { Header } from "./components/layout/Header";
import { DashboardEmpty } from "./components/dashboard/DashboardEmpty";
import { DashboardLoading } from "./components/dashboard/DashboardLoading";
import { IntelligenceDashboard } from "./views/IntelligenceDashboard";
import { ReportView } from "./views/ReportView";
import { RecordModal } from "./components/modals/RecordModal";
import { ExportingOverlay } from "./components/overlays/ExportingOverlay";
import { useOsintSearch } from "./hooks/useOsintSearch";
import { useIntelligenceSummary } from "./hooks/useIntelligenceSummary";
import { useReportPdf } from "./hooks/useReportPdf";
import type { OSINTRecord } from "./shared/types";

export default function App() {
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"dashboard" | "report">("dashboard");
  const [selectedRecord, setSelectedRecord] = useState<OSINTRecord | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  const { isLoading, result, runSearch } = useOsintSearch();
  const { summary, isSummarizing, requestSummary, clear } = useIntelligenceSummary();

  useEffect(() => {
    if (result?.records?.length) {
      void requestSummary(result);
    }
  }, [result, requestSummary]);

  const { downloadPdf } = useReportPdf({
    result,
    reportRef,
    viewMode,
    setViewMode,
    setIsExporting,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    clear();
    setViewMode("dashboard");
    void runSearch(query);
  };

  return (
    <AppShell>
      <Header
        query={query}
        setQuery={setQuery}
        handleSearch={handleSearch}
        resultExists={!!result}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      {viewMode === "dashboard" ? (
        <>
          {!result && !isLoading && (
            <main className="max-w-[1600px] mx-auto p-6 grid grid-cols-12 gap-6">
              <DashboardEmpty />
            </main>
          )}
          {isLoading && (
            <main className="max-w-[1600px] mx-auto p-6 grid grid-cols-12 gap-6">
              <DashboardLoading />
            </main>
          )}
          {result && (
            <IntelligenceDashboard
              result={result}
              summary={summary}
              isSummarizing={isSummarizing}
              isExporting={isExporting}
              onSelectRecord={setSelectedRecord}
              onExportPdf={downloadPdf}
              onViewReport={() => setViewMode("report")}
            />
          )}
        </>
      ) : (
        result && (
          <ReportView
            result={result}
            summary={summary}
            reportRef={reportRef}
            isExporting={isExporting}
            onBack={() => setViewMode("dashboard")}
            onExportPdf={downloadPdf}
          />
        )
      )}

      <AnimatePresence>
        {selectedRecord && (
          <RecordModal
            selectedRecord={selectedRecord}
            setSelectedRecord={setSelectedRecord}
          />
        )}
      </AnimatePresence>

      <ExportingOverlay isExporting={isExporting} />
    </AppShell>
  );
}
