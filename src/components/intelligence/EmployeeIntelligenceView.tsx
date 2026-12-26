import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  FileSearch,
  FolderLock,
  Link2,
  Lock,
  Send,
  ShieldAlert,
} from 'lucide-react';
import {
  EMPLOYEE_EXAMPLE_QUESTIONS,
  EMPLOYEE_WELCOME_MESSAGE,
} from '../../data/intelligenceData';
import type { AuthSessionContext } from '../../types/intelligence';

interface EmployeeIntelligenceViewProps {
  session: AuthSessionContext | null;
  onSwitchToCustomer: () => void;
  onViewArchitecture: () => void;
  onNavigate: (href: string) => void;
}

const FUTURE_CAPABILITY_SLOTS = [
  {
    icon: BookOpen,
    title: 'Source Document References',
    detail: 'Cited handbook, policy, and SOP titles returned directly by the backend.',
  },
  {
    icon: FileSearch,
    title: 'Relevant Policy Sections',
    detail: 'Exact section and clause excerpts scoped to permitted documents only.',
  },
  {
    icon: CalendarClock,
    title: 'Document Dates & Versions',
    detail: 'Effective dates and revision identifiers so employees confirm currency.',
  },
  {
    icon: FolderLock,
    title: 'Permission-Aware Search Results',
    detail: 'Server-side authorization filtering results before any model context is built.',
  },
  {
    icon: Link2,
    title: 'Authorised Internal Resources',
    detail: 'Direct links to approved internal forms, procedures, and onboarding portals.',
  },
];

export function EmployeeIntelligenceView({
  session,
  onSwitchToCustomer,
  onViewArchitecture,
  onNavigate,
}: EmployeeIntelligenceViewProps) {
  const isAuthenticated = session?.authenticated === true;

  return (
    <div className="flex flex-1 flex-col min-h-0 bg-[#FDF6ED]">
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8">
        <div className="mx-auto max-w-4xl space-y-6">
          {/* Authentication Boundary Banner */}
          <div className="rounded-2xl border border-[#BD7D22]/45 bg-[#FFF9F2] p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#084145] text-[#FDF6ED]">
                  <Lock className="h-4.5 w-4.5" aria-hidden="true" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-[15.5px] font-semibold text-[#0B2326]">
                      {isAuthenticated
                        ? 'Authenticated Employee Session'
                        : 'Authentication Required — Internal Knowledge Locked'}
                    </h2>
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.08em] rounded border border-[#BD7D22]/45 bg-white px-2 py-0.5 text-[#8F5C14]">
                      Awaiting Backend Integration
                    </span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#4B4437] max-w-2xl">
                    {session?.message ||
                      'Employee Intelligence is a private workspace awaiting server-side authentication and Django REST Framework RAG integration. Switching tabs does not grant employee access, and no internal policies, employee records, or handbook documents are loaded.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-[#E7DEC8] flex flex-wrap items-center gap-3 text-[12.5px]">
              <button
                type="button"
                onClick={onSwitchToCustomer}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#084145] px-4 py-2 font-semibold text-[#FDF6ED] hover:bg-[#063134] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
              >
                <span>Return to Customer Intelligence</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onViewArchitecture}
                className="inline-flex items-center gap-1.5 font-semibold text-[#084145] hover:text-[#8F5C14] transition-colors"
              >
                <span>Review Access &amp; Security Architecture</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Welcome Header */}
          <div className="max-w-2xl pt-2">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1.5px] w-8 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8F5C14]">
                Employee Intelligence · Private Experience
              </p>
            </div>
            <h1 className="font-editorial text-[clamp(1.7rem,2.9vw,2.35rem)] font-normal leading-[1.15] tracking-[-0.015em] text-[#0B2326]">
              {EMPLOYEE_WELCOME_MESSAGE}
            </h1>
            <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#4B4437]">
              Designed for future authenticated staff queries across approved internal handbooks,
              HR policies, onboarding guides, and operational procedures.
            </p>
          </div>

          {/* Example Prompts (Display-Only While Unauthenticated) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#625949]">
                Example Internal Queries (Preview Only — Locked)
              </p>
              <span className="text-[11px] text-[#625949]">
                No policies or answers are loaded
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {EMPLOYEE_EXAMPLE_QUESTIONS.map((item) => (
                <div
                  key={item.id}
                  aria-disabled="true"
                  className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-[#CBBFA3] bg-white/70 px-4 py-3 text-[13.5px] text-[#4B4437]"
                >
                  <span>{item.prompt}</span>
                  <Lock className="h-3.5 w-3.5 text-[#8F5C14] shrink-0" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>

          {/* Future-Ready Evidence & Citation Workspace Slots */}
          <div className="rounded-2xl border border-[#E7DEC8] bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E7DEC8]">
              <div>
                <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#8F5C14]">
                  Future-Ready Interface Structure
                </p>
                <h2 className="mt-1 font-editorial text-[22px] font-normal text-[#0B2326]">
                  Authorised Knowledge &amp; Reference Panels
                </h2>
              </div>
              <span className="rounded-full border border-[#E7DEC8] bg-[#FAF5EB] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#625949]">
                No Documents Loaded
              </span>
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {FUTURE_CAPABILITY_SLOTS.map((slot) => {
                const Icon = slot.icon;
                return (
                  <div
                    key={slot.title}
                    className="rounded-xl border border-dashed border-[#CBBFA3] bg-[#FDF6ED]/65 p-4"
                  >
                    <Icon className="h-4 w-4 text-[#084145]" aria-hidden="true" />
                    <h3 className="mt-2.5 text-[13.5px] font-semibold text-[#0B2326]">
                      {slot.title}
                    </h3>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#4B4437]">
                      {slot.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Human Support Notice */}
          <div className="flex items-start gap-3 rounded-xl border border-[#E7DEC8] bg-[#FAF5EB] px-4 py-3.5 text-[13px] text-[#4B4437]">
            <ShieldAlert className="h-4 w-4 text-[#8F5C14] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1 space-y-1">
              <p>
                <strong className="font-semibold text-[#0B2326]">
                  No fake authentication or simulated policies.
                </strong>{' '}
                Employee login and per-document RBAC will be connected through Noventra&apos;s
                separate backend environment. For public enquiries, use the Contact page.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('#/contact')}
                className="inline-flex items-center gap-1 font-semibold text-[#084145] hover:text-[#8F5C14] transition-colors pt-0.5"
              >
                <span>Open public Contact / Project Enquiry</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Intentionally Disabled Composer While Unauthenticated */}
      <div className="border-t border-[#E7DEC8] bg-white px-4 sm:px-8 py-4">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-2.5 rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB]/80 p-2">
            <Lock className="h-4 w-4 text-[#8F5C14] ml-2.5 shrink-0" aria-hidden="true" />
            <input
              type="text"
              disabled
              value=""
              readOnly
              placeholder="Internal employee queries require authenticated server-side access (awaiting integration)…"
              aria-label="Employee Intelligence input locked"
              className="flex-1 bg-transparent px-2 py-2 text-[14px] text-[#625949] placeholder:text-[#625949] cursor-not-allowed focus:outline-none"
            />
            <button
              type="button"
              disabled
              aria-label="Send locked pending authentication"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#084145]/30 text-white cursor-not-allowed"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <p className="mt-2 text-[11px] text-[#625949]">
            Server-side authentication required before internal knowledge queries can be submitted.
          </p>
        </div>
      </div>
    </div>
  );
}
