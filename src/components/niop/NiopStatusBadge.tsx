import type { NiopModuleStatus } from '../../data/niopData';

interface NiopStatusBadgeProps {
  status: NiopModuleStatus;
  compact?: boolean;
}

export function NiopStatusBadge({ status, compact = false }: NiopStatusBadgeProps) {
  const styles =
    status === 'Implemented'
      ? 'border-[#084145]/35 bg-[#084145]/10 text-[#084145]'
      : status === 'In development'
        ? 'border-[#BD7D22]/45 bg-[#BD7D22]/10 text-[#8F5C14]'
        : 'border-[#CBBFA3] bg-[#FAF5EB] text-[#5C5343]';

  const dotColor =
    status === 'Implemented'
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
