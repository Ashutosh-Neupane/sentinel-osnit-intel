import { useCallback, type RefObject } from "react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import type { SearchResult } from "../shared/types";

type ViewMode = "dashboard" | "report";

interface UseReportPdfParams {
  result: SearchResult | null;
  reportRef: RefObject<HTMLDivElement | null>;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  setIsExporting: (v: boolean) => void;
}

export function useReportPdf({
  result,
  reportRef,
  viewMode,
  setViewMode,
  setIsExporting,
}: UseReportPdfParams) {
  const downloadPdf = useCallback(async () => {
    if (!result) return;
    setIsExporting(true);

    try {
      const previousMode = viewMode;

      if (viewMode !== "report") {
        setViewMode("report");
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      const element = reportRef.current;
      if (!element) {
        throw new Error("Report element not found in DOM");
      }

      const canvas = await html2canvas(element, {
        scale: 1.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#FCFCFC",
        logging: true,
        onclone: (clonedDoc) => {
          const el = clonedDoc.getElementById("report-container");
          if (el) {
            (el as HTMLElement).style.boxShadow = "none";
            const allElements = el.getElementsByTagName("*");
            for (let i = 0; i < allElements.length; i++) {
              const node = allElements[i] as HTMLElement;
              const style = window.getComputedStyle(node);
              if (style.color.includes("oklch")) node.style.color = "#111827";
              if (style.backgroundColor.includes("oklch"))
                node.style.backgroundColor = "transparent";
              if (style.borderColor.includes("oklch"))
                node.style.borderColor = "#e5e7eb";
            }
          }
        },
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.8);
      const pdf = new jsPDF({
        orientation: "p",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      const imgWidth = 210;
      const pageHeight = 297;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, "FAST");
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight, undefined, "FAST");
        heightLeft -= pageHeight;
      }

      const fileName = `SENTINEL_REPORT_${result.entity.toUpperCase().replace(/\s+/g, "_")}_${new Date().getTime()}.pdf`;
      pdf.save(fileName);

      if (previousMode === "dashboard") {
        setViewMode("dashboard");
      }
    } catch (error) {
      console.error("Critical PDF failure:", error);
      alert(
        `Export Failed: ${error instanceof Error ? error.message : "Unknown Error"}\n\nTips:\n1. Ensure you have high-speed internet.\n2. Try viewing the report first, then download.\n3. Use the system Print functionality (Ctrl+P) as a backup.`
      );
    } finally {
      setIsExporting(false);
    }
  }, [result, reportRef, viewMode, setViewMode, setIsExporting]);

  return { downloadPdf };
}
