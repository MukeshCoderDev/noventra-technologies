import { Sparkles } from 'lucide-react';

interface IntelligenceLauncherProps {
  onOpen: () => void;
}

/**
 * Calm, unobtrusive enterprise entry point to Noventra Intelligence across
 * public pages. Hidden while the user is already inside `#/intelligence`.
 */
export function IntelligenceLauncher({ onOpen }: IntelligenceLauncherProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Open Noventra Intelligence assistant"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-[#FDF6ED]/25 bg-[#084145] px-4 py-2.5 text-[13px] font-semibold text-[#FDF6ED] shadow-[0_10px_28px_-10px_rgba(8,65,69,0.55)] hover:bg-[#063134] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145]"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#BD7D22] text-white shrink-0">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">Noventra Intelligence</span>
      <span className="sm:hidden">Intelligence</span>
    </button>
  );
}
