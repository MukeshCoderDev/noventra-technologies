import { ArrowRight, CheckCircle2, Lock, Server, ShieldCheck } from 'lucide-react';
import {
  FUTURE_ADMIN_CAPABILITIES,
  FUTURE_RAG_PIPELINE_STAGES,
  KNOWLEDGE_BOUNDARIES,
  SECURITY_PRINCIPLES,
} from '../../data/intelligenceData';
import {
  getApiEndpointPreview,
  isIntelligenceBackendConfigured,
} from '../../services/intelligenceService';

interface IntelligenceArchitectureViewProps {
  onOpenCustomer: () => void;
  onOpenEmployee: () => void;
  onNavigate: (href: string) => void;
}

export function IntelligenceArchitectureView({
  onOpenCustomer,
  onOpenEmployee,
  onNavigate,
}: IntelligenceArchitectureViewProps) {
  const configured = isIntelligenceBackendConfigured();

  return (
    <div className="flex-1 overflow-y-auto bg-[#FDF6ED] px-4 sm:px-8 py-6 sm:py-10">
      <div className="mx-auto max-w-4xl space-y-10">
        {/* Header */}
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-3">
            <span className="h-[1.5px] w-8 bg-[#BD7D22] shrink-0" aria-hidden="true" />
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8F5C14]">
              Integration Architecture &amp; Access Boundaries
            </p>
          </div>
          <h1 className="font-editorial text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.015em] text-[#0B2326]">
            Built for Grounded Answers &amp; Strict Access Separation.
          </h1>
          <p className="mt-3 text-[15px] leading-[1.65] text-[#313E3E]">
            This frontend establishes the experience layer and typed integration contract for the
            planned Django REST Framework (DRF) and Retrieval-Augmented Generation (RAG) backend.
            No vector database, embedding provider, LLM provider, or authentication server is
            connected today.
          </p>
        </div>

        {/* Integration Contract Status */}
        <div className="rounded-2xl border border-[#E7DEC8] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E7DEC8]">
            <div className="flex items-center gap-2.5">
              <Server className="h-4.5 w-4.5 text-[#084145]" aria-hidden="true" />
              <h2 className="text-[15.5px] font-semibold text-[#0B2326]">
                API Integration Layer Status
              </h2>
            </div>
            <span
              className={`font-mono-tech text-[10px] uppercase tracking-[0.08em] rounded-full px-3 py-1 border ${
                configured
                  ? 'border-[#084145]/30 bg-[#084145]/5 text-[#084145]'
                  : 'border-[#BD7D22]/40 bg-[#FAF5EB] text-[#8F5C14]'
              }`}
            >
              {configured ? 'Endpoint Configured' : 'Backend Pending Integration'}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13px]">
            <div className="rounded-xl bg-[#FAF5EB] border border-[#E7DEC8] p-4">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#625949]">
                Configured Base URL
              </p>
              <p className="mt-1 font-mono-tech text-[12px] text-[#0B2326] break-all">
                {getApiEndpointPreview()}
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF5EB] border border-[#E7DEC8] p-4">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#625949]">
                Planned Backend Stack
              </p>
              <p className="mt-1 text-[13px] font-medium text-[#0B2326]">
                Python · Django · Django REST Framework · PostgreSQL · RAG Layer
              </p>
            </div>
          </div>

          <p className="mt-4 text-[12.5px] leading-relaxed text-[#4B4437]">
            Contract interfaces define <code className="font-mono-tech text-[11.5px]">conversation_id</code>,{' '}
            <code className="font-mono-tech text-[11.5px]">message_id</code>,{' '}
            <code className="font-mono-tech text-[11.5px]">answer</code>,{' '}
            <code className="font-mono-tech text-[11.5px]">sources</code>,{' '}
            <code className="font-mono-tech text-[11.5px]">created_at</code>,{' '}
            <code className="font-mono-tech text-[11.5px]">status</code>, and{' '}
            <code className="font-mono-tech text-[11.5px]">feedback_available</code>, plus
            streaming event types and feedback endpoints. No credentials or API keys are stored in
            frontend code.
          </p>
        </div>

        {/* Five Knowledge Categories & Access Boundaries */}
        <section>
          <div className="mb-4">
            <h2 className="font-editorial text-[24px] font-normal text-[#0B2326]">
              Knowledge Categories &amp; Access Tiers
            </h2>
            <p className="mt-1 text-[14px] text-[#4B4437]">
              Separate corpora with server-enforced policies. Public visitors cannot query
              employee, operational, or restricted management knowledge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {KNOWLEDGE_BOUNDARIES.map((item) => {
              const isLocked =
                item.accessTier === 'Employee (Auth Required)' ||
                item.accessTier === 'Management (Future)';
              return (
                <div
                  key={item.category}
                  className="rounded-2xl border border-[#E7DEC8] bg-white p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#8F5C14]">
                        {isLocked ? (
                          <Lock className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="h-3 w-3 text-[#084145]" aria-hidden="true" />
                        )}
                        {item.accessTier}
                      </span>
                    </div>
                    <h3 className="mt-2 text-[15px] font-semibold text-[#0B2326]">{item.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-[#4B4437]">
                      {item.description}
                    </p>
                  </div>
                  <p className="mt-3 pt-3 border-t border-[#E7DEC8] font-mono-tech text-[10.5px] text-[#625949]">
                    {item.currentStatus}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Future RAG Pipeline Overview */}
        <section>
          <div className="mb-4">
            <h2 className="font-editorial text-[24px] font-normal text-[#0B2326]">
              Planned RAG Processing Flow
            </h2>
            <p className="mt-1 text-[14px] text-[#4B4437]">
              Conceptual sequence to be implemented separately on the backend. No vector store,
              embedding model, or LLM provider has been selected yet.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {FUTURE_RAG_PIPELINE_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="rounded-2xl border border-[#E7DEC8] bg-white p-4"
              >
                <span className="font-mono-tech text-[11px] text-[#BD7D22]">{stage.step}</span>
                <h3 className="mt-1.5 text-[14px] font-semibold text-[#0B2326]">{stage.title}</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#4B4437]">{stage.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Security & Responsible AI */}
        <section className="rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] p-6">
          <div className="flex items-center gap-2.5 mb-4">
            <ShieldCheck className="h-5 w-5 text-[#084145]" aria-hidden="true" />
            <h2 className="font-editorial text-[23px] font-normal text-[#0B2326]">
              Responsible AI &amp; Security Principles
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SECURITY_PRINCIPLES.map((rule) => (
              <div key={rule.title} className="rounded-xl border border-[#E7DEC8] bg-white p-4">
                <h3 className="text-[13.5px] font-semibold text-[#0B2326]">{rule.title}</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#4B4437]">
                  {rule.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Future NIOP Administrative Extensibility */}
        <section>
          <div className="mb-4">
            <h2 className="font-editorial text-[24px] font-normal text-[#0B2326]">
              Future Administrative Extensibility (NIOP)
            </h2>
            <p className="mt-1 text-[14px] text-[#4B4437]">
              Not implemented in this phase; documented so the service contract can evolve cleanly
              within the future internal operating platform.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {FUTURE_ADMIN_CAPABILITIES.map((cap) => (
              <div
                key={cap.id}
                className="rounded-2xl border border-dashed border-[#CBBFA3] bg-white/80 p-4"
              >
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#8F5C14]">
                  {cap.status}
                </span>
                <h3 className="mt-1.5 text-[14px] font-semibold text-[#0B2326]">{cap.title}</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-[#4B4437]">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Navigation */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#E7DEC8]">
          <button
            type="button"
            onClick={onOpenCustomer}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#084145] px-5 py-2.5 text-[13px] font-semibold text-[#FDF6ED] hover:bg-[#063134] transition-colors"
          >
            <span>Open Customer Intelligence</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onOpenEmployee}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3BD] bg-white px-5 py-2.5 text-[13px] font-semibold text-[#0B2326] hover:bg-[#FAF5EB] transition-colors"
          >
            <span>View Employee Intelligence</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('#/contact')}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#084145] hover:text-[#8F5C14] px-2 py-2 transition-colors"
          >
            <span>Contact Noventra Team</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
