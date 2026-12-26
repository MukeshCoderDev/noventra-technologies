import { BookOpen, FileText, PlayCircle } from 'lucide-react';
import type { InsightContentType } from '../../data/insightsData';

export function ContentTypeBadge({ type }: { type: InsightContentType }) {
  if (type === 'research') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#084145]/25 bg-[#084145]/8 px-2.5 py-0.5 text-[11px] font-medium text-[#084145]">
        <BookOpen className="h-3 w-3" aria-hidden="true" />
        Research &amp; Analysis
      </span>
    );
  }
  if (type === 'video') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BD7D22]/40 bg-[#BD7D22]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#8F5C14]">
        <PlayCircle className="h-3 w-3" aria-hidden="true" />
        Video
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3BD] bg-[#FAF5EB] px-2.5 py-0.5 text-[11px] font-medium text-[#4B4437]">
      <FileText className="h-3 w-3" aria-hidden="true" />
      Article
    </span>
  );
}

export function DemoBadge({ label = 'Demo Content' }: { label?: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-[#CBBFA3] bg-white px-2.5 py-0.5 font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[#625949]">
      {label}
    </span>
  );
}
