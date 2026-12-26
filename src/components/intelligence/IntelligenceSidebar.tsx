import {
  ArrowUpRight,
  Lock,
  MessageSquare,
  Plus,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import type { ConversationSummary, IntelligenceSubView } from '../../types/intelligence';

interface IntelligenceSidebarProps {
  activeView: IntelligenceSubView;
  conversations: ConversationSummary[];
  activeConversationId: string;
  onSelectView: (view: IntelligenceSubView) => void;
  onSelectConversation: (conversationId: string) => void;
  onNewConversation: () => void;
  onNavigate: (href: string) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function IntelligenceSidebar({
  activeView,
  conversations,
  activeConversationId,
  onSelectView,
  onSelectConversation,
  onNewConversation,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}: IntelligenceSidebarProps) {
  const handleSelectView = (view: IntelligenceSubView) => {
    onSelectView(view);
    onCloseMobile();
  };

  const handleSelectConv = (id: string) => {
    onSelectView('customer');
    onSelectConversation(id);
    onCloseMobile();
  };

  const content = (
    <div className="flex h-full flex-col bg-[#FAF5EB] border-r border-[#E7DEC8]">
      {/* Workspace Brand Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#E7DEC8]">
        <div>
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8F5C14]">
            Noventra Platform
          </p>
          <p className="font-editorial text-[19px] leading-tight text-[#0B2326]">
            Intelligence
          </p>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="inline-flex lg:hidden h-8 w-8 items-center justify-center rounded-lg border border-[#DDD3BD] text-[#0B2326] hover:bg-white transition-colors"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Primary Action */}
      <div className="p-4">
        <button
          type="button"
          onClick={() => {
            onNewConversation();
            onCloseMobile();
          }}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-[#084145] px-4 py-2.5 text-[13px] font-semibold text-[#FDF6ED] hover:bg-[#063134] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Conversation</span>
        </button>
      </div>

      {/* Workspace Mode Switcher (UI Routing Only — NOT a security boundary) */}
      <div className="px-4 pb-4 border-b border-[#E7DEC8]">
        <p className="px-2 mb-2 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#625949]">
          Experiences
        </p>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => handleSelectView('customer')}
            className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
              activeView === 'customer'
                ? 'bg-white border border-[#E7DEC8] font-semibold text-[#0B2326]'
                : 'border border-transparent text-[#313E3E] hover:bg-white/70'
            }`}
          >
            <span className="inline-flex items-center gap-2.5 min-w-0">
              <Sparkles className="h-4 w-4 text-[#084145] shrink-0" aria-hidden="true" />
              <span className="truncate">Customer Intelligence</span>
            </span>
            <span className="font-mono-tech text-[9.5px] uppercase text-[#625949] shrink-0">
              Public
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectView('employee')}
            className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
              activeView === 'employee'
                ? 'bg-white border border-[#E7DEC8] font-semibold text-[#0B2326]'
                : 'border border-transparent text-[#313E3E] hover:bg-white/70'
            }`}
          >
            <span className="inline-flex items-center gap-2.5 min-w-0">
              <Lock className="h-4 w-4 text-[#8F5C14] shrink-0" aria-hidden="true" />
              <span className="truncate">Employee Intelligence</span>
            </span>
            <span className="font-mono-tech text-[9.5px] uppercase text-[#8F5C14] shrink-0">
              Locked
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleSelectView('architecture')}
            className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
              activeView === 'architecture'
                ? 'bg-white border border-[#E7DEC8] font-semibold text-[#0B2326]'
                : 'border border-transparent text-[#313E3E] hover:bg-white/70'
            }`}
          >
            <span className="inline-flex items-center gap-2.5 min-w-0">
              <ShieldCheck className="h-4 w-4 text-[#084145] shrink-0" aria-hidden="true" />
              <span className="truncate">Access &amp; Architecture</span>
            </span>
          </button>
        </div>
        <p className="mt-2.5 px-2 text-[11px] leading-snug text-[#625949]">
          Switching views changes the interface only. Access is enforced by the future backend.
        </p>
      </div>

      {/* Current Session History */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <p className="px-2 mb-2 font-mono-tech text-[10px] uppercase tracking-[0.12em] text-[#625949]">
          This Session
        </p>
        {conversations.length === 0 ? (
          <p className="px-2 text-[12px] text-[#625949]">No session messages yet.</p>
        ) : (
          <ul className="space-y-1">
            {conversations.map((conv) => {
              const isSelected =
                activeView === 'customer' && conv.conversation_id === activeConversationId;
              return (
                <li key={conv.conversation_id}>
                  <button
                    type="button"
                    onClick={() => handleSelectConv(conv.conversation_id)}
                    className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12.5px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                      isSelected
                        ? 'bg-white border border-[#E7DEC8] text-[#0B2326] font-medium'
                        : 'border border-transparent text-[#4B4437] hover:bg-white/70'
                    }`}
                  >
                    <MessageSquare
                      className="h-3.5 w-3.5 text-[#625949] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{conv.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Human Handoff Footer */}
      <div className="p-4 border-t border-[#E7DEC8] space-y-2.5">
        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onNavigate('#/contact');
          }}
          className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#E7DEC8] bg-white px-3.5 py-2.5 text-[12.5px] font-semibold text-[#084145] hover:border-[#084145]/40 hover:bg-[#FDF6ED] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
        >
          <span>Contact Noventra Team</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </button>
        <p className="px-1 text-[10.5px] leading-snug text-[#625949]">
          Human enquiries open the project enquiry page directly. No automatic handoff occurs.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-[280px] xl:w-[300px] shrink-0 h-full">{content}</aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <button
            type="button"
            aria-label="Close navigation overlay"
            onClick={onCloseMobile}
            className="fixed inset-0 bg-[#0B2326]/40 backdrop-blur-[1px]"
          />
          <aside className="relative z-10 w-[285px] max-w-[85vw] h-full shadow-xl">{content}</aside>
        </div>
      )}
    </>
  );
}
