import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  ArrowRight,
  Info,
  Loader2,
  Send,
  Trash2,
} from 'lucide-react';
import {
  CUSTOMER_SUGGESTED_QUESTIONS,
  CUSTOMER_WELCOME_MESSAGE,
} from '../../data/intelligenceData';
import {
  isIntelligenceBackendConfigured,
  validateMessageInput,
} from '../../services/intelligenceService';
import type { FeedbackRating, IntelligenceMessage } from '../../types/intelligence';
import { IntelligenceMessageBubble } from './IntelligenceMessageBubble';

interface CustomerAssistantViewProps {
  messages: IntelligenceMessage[];
  isSending: boolean;
  onSendMessage: (text: string) => void;
  onRetryMessage: (prompt: string) => void;
  onFeedback: (messageId: string, rating: FeedbackRating) => void;
  onClearConversation: () => void;
  onNavigate: (href: string) => void;
}

export function CustomerAssistantView({
  messages,
  isSending,
  onSendMessage,
  onRetryMessage,
  onFeedback,
  onClearConversation,
  onNavigate,
}: CustomerAssistantViewProps) {
  const [input, setInput] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const backendConnected = isIntelligenceBackendConfigured();

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, isSending]);

  useEffect(() => {
    if (messages.length === 0) {
      setConfirmClear(false);
    }
  }, [messages.length]);

  const handleSubmit = () => {
    if (isSending) return;
    const validation = validateMessageInput(input);
    if (!validation.valid) {
      setInputError(validation.error ?? 'Please enter a valid message.');
      return;
    }
    setInputError(null);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    onSendMessage(validation.cleaned);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  const handleTextareaChange = (value: string) => {
    setInput(value);
    if (inputError) setInputError(null);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 160)}px`;
    }
  };

  return (
    <div className="flex flex-1 flex-col min-h-0 bg-[#FDF6ED]">
      {/* Scrollable Conversation Area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8">
        <div className="mx-auto max-w-3xl space-y-6">
          {/* Honest Mode Banner */}
          {!backendConnected && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#E7DEC8] bg-[#FAF5EB] px-4 py-3 text-[12.5px] leading-[1.55] text-[#4B4437]">
              <Info className="h-4 w-4 text-[#8F5C14] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <strong className="font-semibold text-[#0B2326]">
                  Frontend Prototype Mode — RAG Backend Not Connected.
                </strong>{' '}
                Replies to public topics show static website overview copy only. Private records,
                internal strategies, and employee documents are never accessed here.
              </p>
            </div>
          )}

          {/* Empty / Welcome State */}
          {messages.length === 0 ? (
            <div className="pt-4 sm:pt-8 space-y-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-[1.5px] w-8 bg-[#BD7D22] shrink-0" aria-hidden="true" />
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8F5C14]">
                    Customer Intelligence · Public
                  </p>
                </div>
                <h1 className="font-editorial text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.15] tracking-[-0.015em] text-[#0B2326]">
                  {CUSTOMER_WELCOME_MESSAGE}
                </h1>
                <p className="mt-3 text-[15px] leading-[1.6] text-[#4B4437]">
                  Explore Noventra&apos;s five business pillars, AI data sourcing and licensing
                  approach, annotation and evaluation workflows, or prepare a project enquiry.
                </p>
              </div>

              <div>
                <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#625949] mb-3">
                  Suggested Questions
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {CUSTOMER_SUGGESTED_QUESTIONS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      disabled={isSending}
                      onClick={() => onSendMessage(item.prompt)}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-[#E7DEC8] bg-white px-4 py-3 text-left text-[13.5px] font-medium text-[#0B2326] hover:border-[#084145]/45 hover:bg-[#FAF5EB] transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                    >
                      <span>{item.prompt}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#084145] shrink-0 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Conversation Messages */}
              <div className="space-y-5">
                {messages.map((msg) => (
                  <IntelligenceMessageBubble
                    key={msg.message_id}
                    message={msg}
                    onNavigate={onNavigate}
                    onRetry={onRetryMessage}
                    onFeedback={onFeedback}
                  />
                ))}
              </div>

              {/* Loading Indicator */}
              {isSending && (
                <div
                  className="flex justify-start"
                  role="status"
                  aria-live="polite"
                  aria-label="Preparing response"
                >
                  <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#E7DEC8] bg-white px-4 py-3 text-[13.5px] text-[#4B4437]">
                    <Loader2
                      className="h-4 w-4 text-[#084145] animate-spin shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      {backendConnected
                        ? 'Consulting Noventra Intelligence…'
                        : 'Preparing public overview note…'}
                    </span>
                  </div>
                </div>
              )}
            </>
          )}

          <div ref={endRef} />
        </div>
      </div>

      {/* Composer Area */}
      <div className="border-t border-[#E7DEC8] bg-white px-4 sm:px-8 py-4">
        <div className="mx-auto max-w-3xl">
          {/* Clear Conversation Inline Confirmation */}
          {messages.length > 0 && (
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <span className="text-[#625949]">
                Session-only history · {messages.length}{' '}
                {messages.length === 1 ? 'message' : 'messages'}
              </span>

              {confirmClear ? (
                <div className="inline-flex items-center gap-2 rounded-lg border border-[#BD7D22]/40 bg-[#FAF5EB] px-3 py-1">
                  <span className="text-[#0B2326] font-medium">Clear this conversation?</span>
                  <button
                    type="button"
                    onClick={() => {
                      onClearConversation();
                      setConfirmClear(false);
                    }}
                    className="font-semibold text-[#8F5C14] hover:text-[#0B2326] transition-colors"
                  >
                    Confirm
                  </button>
                  <span className="text-[#DDD3BD]" aria-hidden="true">
                    |
                  </span>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="text-[#4B4437] hover:text-[#0B2326] transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex items-center gap-1 text-[#625949] hover:text-[#8F5C14] transition-colors rounded-md px-1.5 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear conversation</span>
                </button>
              )}
            </div>
          )}

          {/* Input Box */}
          <div className="flex items-end gap-2.5 rounded-2xl border border-[#DDD3BD] bg-[#FDF6ED]/50 p-2 focus-within:border-[#084145] focus-within:bg-white transition-colors">
            <textarea
              ref={textareaRef}
              rows={1}
              value={input}
              onChange={(e) => handleTextareaChange(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isSending}
              placeholder="Ask about Noventra's services, data licensing, annotation, or how to start a project…"
              aria-label="Message Noventra Intelligence"
              className="flex-1 resize-none bg-transparent px-3 py-2 text-[14.5px] leading-[1.5] text-[#0B2326] placeholder:text-[#625949] focus:outline-none disabled:opacity-60 max-h-[160px]"
            />
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSending || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#084145] text-[#FDF6ED] hover:bg-[#063134] transition-colors disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145]"
            >
              {isSending ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#625949]">
            {inputError ? (
              <span className="text-[#8F5C14] font-medium" role="alert">
                {inputError}
              </span>
            ) : (
              <span>Enter to send · Shift + Enter for a new line</span>
            )}
            <button
              type="button"
              onClick={() => onNavigate('#/contact')}
              className="text-[#084145] hover:text-[#8F5C14] font-medium transition-colors"
            >
              Need a human contact?
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
