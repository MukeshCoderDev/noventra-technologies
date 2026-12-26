import { useCallback, useEffect, useState } from 'react';
import { Lock, Menu, ShieldCheck, Sparkles } from 'lucide-react';
import {
  createClientMessageId,
  getAuthSessionContext,
  isIntelligenceBackendConfigured,
  sendCustomerMessage,
  submitMessageFeedback,
} from '../../services/intelligenceService';
import type {
  AuthSessionContext,
  ConversationSummary,
  FeedbackRating,
  IntelligenceMessage,
  IntelligenceSubView,
} from '../../types/intelligence';
import { CustomerAssistantView } from './CustomerAssistantView';
import { EmployeeIntelligenceView } from './EmployeeIntelligenceView';
import { IntelligenceArchitectureView } from './IntelligenceArchitectureView';
import { IntelligenceSidebar } from './IntelligenceSidebar';

interface IntelligencePageProps {
  initialView: IntelligenceSubView;
  onChangeView: (view: IntelligenceSubView) => void;
  onNavigate: (href: string) => void;
}

function createEmptyConversation(): ConversationSummary {
  const now = new Date().toISOString();
  return {
    conversation_id: createClientMessageId('conv'),
    mode: 'customer',
    title: 'New conversation',
    created_at: now,
    updated_at: now,
    messages: [],
  };
}

export function IntelligencePage({
  initialView,
  onChangeView,
  onNavigate,
}: IntelligencePageProps) {
  const [conversations, setConversations] = useState<ConversationSummary[]>(() => [
    createEmptyConversation(),
  ]);
  const [activeConvId, setActiveConvId] = useState<string>(() => conversations[0].conversation_id);
  const [isSending, setIsSending] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [session, setSession] = useState<AuthSessionContext | null>(null);

  const backendConnected = isIntelligenceBackendConfigured();

  // Check server-side authentication session context on mount / employee view.
  useEffect(() => {
    let active = true;
    getAuthSessionContext().then((ctx) => {
      if (active) setSession(ctx);
    });
    return () => {
      active = false;
    };
  }, [initialView]);

  const activeConversation =
    conversations.find((c) => c.conversation_id === activeConvId) ?? conversations[0];

  const handleNewConversation = useCallback(() => {
    const fresh = createEmptyConversation();
    setConversations((prev) => [fresh, ...prev]);
    setActiveConvId(fresh.conversation_id);
    onChangeView('customer');
  }, [onChangeView]);

  const handleSendCustomerMessage = useCallback(
    async (text: string) => {
      if (isSending) return;
      const targetConvId = activeConversation.conversation_id;
      const now = new Date().toISOString();

      const userMsg: IntelligenceMessage = {
        conversation_id: targetConvId,
        message_id: createClientMessageId('msg'),
        role: 'user',
        answer: text,
        sources: [],
        created_at: now,
        status: 'complete',
        is_grounded: false,
        feedback: { available: false },
      };

      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.conversation_id !== targetConvId) return conv;
          const updatedTitle =
            conv.messages.length === 0
              ? text.length > 36
                ? `${text.slice(0, 36).trim()}…`
                : text
              : conv.title;
          return {
            ...conv,
            title: updatedTitle,
            updated_at: now,
            messages: [...conv.messages, userMsg],
          };
        })
      );

      setIsSending(true);
      try {
        const result = await sendCustomerMessage({
          conversation_id: targetConvId,
          message: text,
          channel: 'customer',
          client_timestamp: now,
        });

        const assistantMsg: IntelligenceMessage = {
          conversation_id: result.conversation_id,
          message_id: result.message_id,
          role: 'assistant',
          answer: result.answer,
          blocks: result.blocks,
          sources: result.sources,
          created_at: result.created_at,
          status: result.status,
          is_grounded: result.status === 'complete' && result.sources.length > 0,
          is_static_overview: result.is_static_overview,
          insufficient_evidence: result.insufficient_evidence,
          feedback: { available: result.feedback_available },
          error_message: result.error_message,
          retry_prompt: result.status === 'error' || result.status === 'unavailable' ? text : undefined,
        };

        setConversations((prev) =>
          prev.map((conv) =>
            conv.conversation_id === targetConvId
              ? {
                  ...conv,
                  updated_at: result.created_at,
                  messages: [...conv.messages, assistantMsg],
                }
              : conv
          )
        );
      } finally {
        setIsSending(false);
      }
    },
    [activeConversation.conversation_id, isSending]
  );

  const handleRetryMessage = useCallback(
    async (prompt: string) => {
      if (isSending) return;
      const targetConvId = activeConversation.conversation_id;
      const now = new Date().toISOString();
      setIsSending(true);
      try {
        const result = await sendCustomerMessage({
          conversation_id: targetConvId,
          message: prompt,
          channel: 'customer',
          client_timestamp: now,
        });

        const retryMsg: IntelligenceMessage = {
          conversation_id: result.conversation_id,
          message_id: result.message_id,
          role: 'assistant',
          answer: result.answer,
          blocks: result.blocks,
          sources: result.sources,
          created_at: result.created_at,
          status: result.status,
          is_grounded: result.status === 'complete' && result.sources.length > 0,
          is_static_overview: result.is_static_overview,
          insufficient_evidence: result.insufficient_evidence,
          feedback: { available: result.feedback_available },
          error_message: result.error_message,
          retry_prompt:
            result.status === 'error' || result.status === 'unavailable' ? prompt : undefined,
        };

        setConversations((prev) =>
          prev.map((conv) =>
            conv.conversation_id === targetConvId
              ? {
                  ...conv,
                  updated_at: result.created_at,
                  messages: [...conv.messages, retryMsg],
                }
              : conv
          )
        );
      } finally {
        setIsSending(false);
      }
    },
    [activeConversation.conversation_id, isSending]
  );

  const handleFeedback = useCallback(
    async (messageId: string, rating: FeedbackRating) => {
      const response = await submitMessageFeedback({
        conversation_id: activeConversation.conversation_id,
        message_id: messageId,
        rating,
      });

      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.conversation_id !== activeConversation.conversation_id) return conv;
          return {
            ...conv,
            messages: conv.messages.map((msg) =>
              msg.message_id === messageId
                ? {
                    ...msg,
                    feedback: {
                      ...msg.feedback,
                      submitted: rating,
                      statusMessage:
                        response.status === 'recorded'
                          ? 'Feedback recorded'
                          : 'Feedback not stored (backend pending)',
                    },
                  }
                : msg
            ),
          };
        })
      );
    },
    [activeConversation.conversation_id]
  );

  const handleClearConversation = useCallback(() => {
    const targetConvId = activeConversation.conversation_id;
    setConversations((prev) =>
      prev.map((conv) =>
        conv.conversation_id === targetConvId
          ? {
              ...conv,
              title: 'New conversation',
              updated_at: new Date().toISOString(),
              messages: [],
            }
          : conv
      )
    );
  }, [activeConversation.conversation_id]);

  // Only show conversations that have messages in the sidebar history list
  const nonEmptyConversations = conversations.filter((c) => c.messages.length > 0);

  const viewMeta =
    initialView === 'employee'
      ? {
          label: 'Employee Intelligence',
          badge: 'Authentication Required',
          icon: Lock,
          badgeTone: 'border-[#BD7D22]/40 bg-[#FFF9F2] text-[#8F5C14]',
        }
      : initialView === 'architecture'
      ? {
          label: 'Access & Architecture',
          badge: 'DRF + RAG Contract',
          icon: ShieldCheck,
          badgeTone: 'border-[#E7DEC8] bg-[#FAF5EB] text-[#4B4437]',
        }
      : {
          label: 'Customer Intelligence',
          badge: backendConnected ? 'Connected' : 'Prototype Mode · Backend Pending',
          icon: Sparkles,
          badgeTone: backendConnected
            ? 'border-[#084145]/30 bg-[#084145]/5 text-[#084145]'
            : 'border-[#BD7D22]/40 bg-[#FAF5EB] text-[#8F5C14]',
        };

  const ViewIcon = viewMeta.icon;

  return (
    <div className="flex h-[calc(100dvh-64px)] min-h-[540px] w-full overflow-hidden bg-[#FDF6ED]">
      <IntelligenceSidebar
        activeView={initialView}
        conversations={nonEmptyConversations}
        activeConversationId={activeConversation.conversation_id}
        onSelectView={onChangeView}
        onSelectConversation={setActiveConvId}
        onNewConversation={handleNewConversation}
        onNavigate={onNavigate}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex flex-1 flex-col min-w-0 min-h-0">
        {/* Workspace Sub-header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#E7DEC8] bg-white px-4 sm:px-6 h-[56px] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open Intelligence menu"
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-[#DDD3BD] text-[#0B2326] hover:bg-[#FAF5EB] transition-colors shrink-0"
            >
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <ViewIcon className="h-4 w-4 text-[#084145] shrink-0" aria-hidden="true" />
              <span className="text-[14.5px] font-semibold text-[#0B2326] truncate">
                {viewMeta.label}
              </span>
            </div>
          </div>

          <span
            className={`hidden sm:inline-flex items-center rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.06em] whitespace-nowrap shrink-0 ${viewMeta.badgeTone}`}
          >
            {viewMeta.badge}
          </span>
        </div>

        {/* Active View */}
        {initialView === 'employee' ? (
          <EmployeeIntelligenceView
            session={session}
            onSwitchToCustomer={() => onChangeView('customer')}
            onViewArchitecture={() => onChangeView('architecture')}
            onNavigate={onNavigate}
          />
        ) : initialView === 'architecture' ? (
          <IntelligenceArchitectureView
            onOpenCustomer={() => onChangeView('customer')}
            onOpenEmployee={() => onChangeView('employee')}
            onNavigate={onNavigate}
          />
        ) : (
          <CustomerAssistantView
            messages={activeConversation.messages}
            isSending={isSending}
            onSendMessage={handleSendCustomerMessage}
            onRetryMessage={handleRetryMessage}
            onFeedback={handleFeedback}
            onClearConversation={handleClearConversation}
            onNavigate={onNavigate}
          />
        )}
      </div>
    </div>
  );
}
