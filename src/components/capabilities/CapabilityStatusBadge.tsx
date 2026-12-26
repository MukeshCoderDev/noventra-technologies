import type { CapabilityStatus } from '../../data/capabilitiesData';

interface CapabilityStatusBadgeProps {
  status: CapabilityStatus;
  compact?: boolean;
}

export function CapabilityStatusBadge({ status, compact = false }: CapabilityStatusBadgeProps) {
  const styles =
    status === 'Available'
      ? 'border-[#084145]/30 bg-[#084145]/8 text-[#084145]'
      : status === 'In development'
        ? 'border-[#BD7D22]/40 bg-[#BD7D22]/10 text-[#8F5C14]'
        : 'border-[#CBBFA3] bg-[#FAF5EB] text-[#5C5343]';

  const dotColor =
    status === 'Available'
      ? 'bg-[#084145]'
      : status === 'In development'
        ? 'bg-[#BD7D22]'
        : 'bg-[#847A68]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-mono-tech uppercase tracking-[0.06em] whitespace-nowrap text-[11px] ${
        compact ? 'px-2 py-0.5' : 'px-2.5 py-1'
      } ${styles}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
