import React from "react";
import { Globe, Newspaper } from "lucide-react";
import type { OSINTRecord } from "../../shared/types";
import { RecordCard, NewsCard } from "../cards/Cards";

interface IntelSectionsProps {
  socialRecords: OSINTRecord[];
  newsRecords: OSINTRecord[];
  onSelectRecord: (r: OSINTRecord) => void;
}

export function IntelSections({
  socialRecords,
  newsRecords,
  onSelectRecord,
}: IntelSectionsProps) {
  return (
    <>
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <Globe className="w-5 h-5 text-blue-500" />
          <h2 className="text-xl font-bold text-white">Social footprint</h2>
          <div className="flex-1 h-px bg-gray-800 mx-4" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {socialRecords.map((r, i) => (
            <RecordCard key={r.id} record={r} index={i} onSelect={onSelectRecord} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <Newspaper className="w-5 h-5 text-red-500" />
          <h2 className="text-xl font-bold text-white">News intelligence</h2>
          <div className="flex-1 h-px bg-gray-800 mx-4" />
        </div>
        <div className="space-y-4">
          {newsRecords.map((r, i) => (
            <NewsCard key={r.id} record={r} index={i} onSelect={onSelectRecord} />
          ))}
        </div>
      </section>
    </>
  );
}
