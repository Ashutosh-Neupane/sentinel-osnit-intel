import React from "react";
import { motion } from "motion/react";
import { Download, FileText, Activity } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface ChartRow {
  name: string;
  count: number;
  color: string;
}

interface FootprintSidebarProps {
  chartData: ChartRow[];
  isExporting: boolean;
  onExportPdf: () => void;
  onViewReport: () => void;
}

export function FootprintSidebar({
  chartData,
  isExporting,
  onExportPdf,
  onViewReport,
}: FootprintSidebarProps) {
  return (
    <div className="col-span-12 lg:col-span-3 space-y-6">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6"
      >
        <h3 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-6">
          Footprint distribution
        </h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 0, right: 0, left: -40, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#2D2D2D" vertical={false} />
              <XAxis dataKey="name" stroke="#666" fontSize={10} axisLine={false} tickLine={false} />
              <YAxis stroke="#444" fontSize={10} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: "transparent" }} contentStyle={{ display: "none" }} />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6"
      >
        <h3 className="text-[10px] font-bold text-gray-500 mb-4 uppercase tracking-widest">
          Deliverables
        </h3>
        <button
          type="button"
          onClick={onExportPdf}
          disabled={isExporting}
          className="w-full flex items-center justify-center gap-2 bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition-all shadow-xl shadow-white/5 disabled:opacity-50 disabled:cursor-not-allowed group"
        >
          {isExporting ? (
            <Activity className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
          )}
          {isExporting ? "Exporting…" : "Export PDF"}
        </button>
        <button
          type="button"
          onClick={onViewReport}
          className="w-full mt-3 flex items-center justify-center gap-2 bg-gray-800 text-white font-bold py-3 rounded-xl hover:bg-gray-700 transition-all"
        >
          <FileText className="w-4 h-4" />
          View report
        </button>
      </motion.div>
    </div>
  );
}
