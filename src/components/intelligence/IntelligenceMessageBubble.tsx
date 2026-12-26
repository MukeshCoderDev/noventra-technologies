import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  FileText,
  Info,
  RotateCcw,
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import { isSafeHref } from '../../services/intelligenceService';
import type { FeedbackRating, IntelligenceMessage, SourceCitation } from '../../types/intelligence';

interface IntelligenceMessageBubbleProps {
  message: IntelligenceMessage;
  onNavigate: (href: string) => void;
  onRetry?: (prompt: string) => void;
  onFeedback?: (messageId: string, rating: FeedbackRating) => void;
}

function formatMessageTextForCopy(message: IntelligenceMessage): string {
  const parts: string[] = [];
  if (message.answer) {
    parts.push(message.answer);
  }
  if (message.blocks) {
    for (const block of message.blocks) {
      if (block.type === 'paragraph') {
        parts.push(block.text);
      } else if (block.type === 'list') {
        parts.push(
          block.items
            .map((item, idx) => (block.ordered ? `${idx + 1}. ${item}` : `- ${item}`))
            .join('\n')
        );
      }
    }
  }
  if (message.sources.length > 0) {
    parts.push(
      'Sources:\n' +
        message.sources
          .map((s) => {
            const meta = [s.section, s.reference, s.version, s.updated_at].filter(Boolean).join(' · ');
            return meta ? `- ${s.document_name} (${meta})` : `- ${s.document_name}`;
          })
          .join('\n')
    );
  }
  return parts.join('\n\n');
}

function CitationCard({
  citation,
  onNavigate,
}: {
  citation: SourceCitation;
  onNavigate: (href: string) => void;
}) {
  const canLink = isSafeHref(citation.href);
  const metaParts = [citation.section, citation.reference].filter(Boolean);
  const versionParts = [
    citation.version ? `v${citation.version}` : null,
    citation.updated_at ? `Updated ${citation.updated_at}` : null,
  ].filter(Boolean);

  return (
    <div className="rounded-xl border border-[#E7DEC8] bg-[#FAF5EB] px-3.5 py-2.5 text-left">
      <div className="flex items-start gap-2">
        <FileText className="h-3.5 w-3.5 text-[#084145] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          {canLink && citation.href ? (
            <a
              href={citation.href}
              onClick={(e) => {
                if (citation.href?.startsWith('#')) {
                  e.preventDefault();
                  onNavigate(citation.href);
                }
              }}
              className="text-[12.5px] font-semibold text-[#084145] hover:text-[#8F5C14] underline underline-offset-2 transition-colors"
            >
              {citation.document_name}
            </a>
          ) : (
            <p className="text-[12.5px] font-semibold text-[#0B2326]">{citation.document_name}</p>
          )}
          {metaParts.length > 0 && (
            <p className="mt-0.5 text-[11.5px] text-[#4B4437]">{metaParts.join(' · ')}</p>
          )}
          {versionParts.length > 0 && (
            <p className="mt-0.5 font-mono-tech text-[10.5px] text-[#625949]">
              {versionParts.join(' · ')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function IntelligenceMessageBubble({
  message,
  onNavigate,
  onRetry,
  onFeedback,
}: IntelligenceMessageBubbleProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatMessageTextForCopy(message));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (message.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] sm:max-w-[75%] rounded-2xl rounded-br-sm bg-[#084145] px-4 py-3 text-[14.5px] leading-[1.6] text-[#FDF6ED] whitespace-pre-wrap break-words">
          {message.answer}
        </div>
      </div>
    );
  }

  const isError = message.status === 'error';
  const isUnavailable = message.status === 'unavailable';
  const formattedTime = (() => {
    try {
      return new Date(message.created_at).toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return '';
    }
  })();

  return (
    <article className="flex justify-start" aria-label="Noventra Intelligence response">
      <div
        className={`w-full max-w-[95%] sm:max-w-[88%] rounded-2xl rounded-bl-sm border p-5 sm:p-6 ${
          isError
            ? 'border-[#BD7D22]/50 bg-[#FFF9F2]'
            : 'border-[#E7DEC8] bg-white'
        }`}
      >
        {/* Header Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3.5 border-b border-[#E7DEC8]/70">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#084145]" aria-hidden="true" />
            <span className="text-[12.5px] font-semibold text-[#0B2326]">
              Noventra Intelligence
            </span>
            {isUnavailable && message.is_static_overview && (
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 rounded border border-[#E7DEC8] bg-[#FAF5EB] text-[#8F5C14]">
                Static Public Overview
              </span>
            )}
            {isUnavailable && !message.is_static_overview && (
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 rounded border border-[#E7DEC8] bg-[#FAF5EB] text-[#625949]">
                Backend Not Connected
              </span>
            )}
            {message.is_grounded && (
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 rounded border border-[#084145]/25 bg-[#084145]/5 text-[#084145]">
                Grounded Response
              </span>
            )}
          </div>
          {formattedTime && (
            <span className="font-mono-tech text-[10.5px] text-[#625949]">{formattedTime}</span>
          )}
        </div>

        {/* Error View */}
        {isError ? (
          <div className="space-y-3">
            <div className="flex items-start gap-2.5 text-[#0B2326]">
              <AlertCircle className="h-4.5 w-4.5 text-[#8F5C14] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[14.5px] leading-[1.6] text-[#313E3E]">
                {message.error_message ||
                  'Unable to retrieve a response right now. Please try again.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {onRetry && message.retry_prompt && (
                <button
                  type="button"
                  onClick={() => onRetry(message.retry_prompt!)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#084145] px-4 py-2 text-[12.5px] font-semibold text-[#FDF6ED] hover:bg-[#063134] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Retry</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('#/contact')}
                className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#084145] hover:text-[#8F5C14] transition-colors"
              >
                <span>Contact Noventra team</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3.5 text-[14.5px] leading-[1.65] text-[#313E3E]">
            {/* Honest Backend Notice when unconnected */}
            {isUnavailable && (
              <div className="flex items-start gap-2.5 rounded-xl border border-[#E7DEC8] bg-[#FAF5EB] px-3.5 py-2.5 text-[12.5px] leading-[1.5] text-[#4B4437]">
                <Info className="h-4 w-4 text-[#8F5C14] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  {message.is_static_overview
                    ? 'Live AI retrieval is not connected yet. The summary below reflects existing public website copy only—no backend knowledge base or private documents were searched.'
                    : 'No live RAG backend is connected yet. No internal or private documents were searched.'}
                </p>
              </div>
            )}

            {/* Main Answer */}
            <p className="text-[#0B2326] whitespace-pre-wrap">{message.answer}</p>

            {/* Declarative Safe Content Blocks */}
            {message.blocks?.map((block, idx) => {
              if (block.type === 'paragraph') {
                return (
                  <p key={idx} className="whitespace-pre-wrap">
                    {block.text}
                  </p>
                );
              }
              if (block.type === 'list') {
                const ListTag = block.ordered ? 'ol' : 'ul';
                return (
                  <ListTag
                    key={idx}
                    className={`space-y-1.5 pl-5 text-[14px] text-[#313E3E] ${
                      block.ordered ? 'list-decimal' : 'list-disc'
                    }`}
                  >
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ListTag>
                );
              }
              if (block.type === 'links') {
                return (
                  <div key={idx} className="pt-2">
                    {block.title && (
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#625949] mb-2">
                        {block.title}
                      </p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {block.items
                        .filter((link) => isSafeHref(link.href))
                        .map((link) => (
                          <a
                            key={`${link.href}-${link.label}`}
                            href={link.href}
                            onClick={(e) => {
                              if (link.href.startsWith('#')) {
                                e.preventDefault();
                                onNavigate(link.href);
                              }
                            }}
                            className="group rounded-xl border border-[#E7DEC8] bg-[#FDF6ED]/70 px-3.5 py-2.5 hover:border-[#084145]/40 hover:bg-[#FAF5EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[13px] font-semibold text-[#084145] group-hover:text-[#8F5C14] transition-colors">
                                {link.label}
                              </span>
                              <ArrowRight
                                className="h-3.5 w-3.5 text-[#084145] shrink-0"
                                aria-hidden="true"
                              />
                            </div>
                            {link.description && (
                              <p className="mt-0.5 text-[11.5px] text-[#4B4437] leading-snug">
                                {link.description}
                              </p>
                            )}
                          </a>
                        ))}
                    </div>
                  </div>
                );
              }
              return null;
            })}

            {/* Insufficient evidence escalation */}
            {message.insufficient_evidence && (
              <div className="rounded-xl border border-dashed border-[#CBBFA3] bg-[#FDF6ED] px-4 py-3 text-[13px] text-[#4B4437] flex flex-wrap items-center justify-between gap-3">
                <span>Need a verified answer from a person?</span>
                <button
                  type="button"
                  onClick={() => onNavigate('#/contact')}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#084145] hover:text-[#8F5C14] transition-colors"
                >
                  <span>Prepare a project enquiry</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* Source Citations (rendered only when non-empty) */}
            {message.sources.length > 0 && (
              <div className="pt-3 border-t border-[#E7DEC8]/70">
                <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#625949] mb-2">
                  Source References ({message.sources.length})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {message.sources.map((citation) => (
                    <CitationCard
                      key={citation.id}
                      citation={citation}
                      onNavigate={onNavigate}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Actions Footer */}
            <div className="pt-3 border-t border-[#E7DEC8]/70 flex flex-wrap items-center justify-between gap-3 text-[12px] text-[#625949]">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 hover:bg-[#FAF5EB] hover:text-[#0B2326] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#084145]" aria-hidden="true" />
                      <span className="text-[#084145] font-medium">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>

                {isUnavailable && onRetry && message.retry_prompt && (
                  <button
                    type="button"
                    onClick={() => onRetry(message.retry_prompt!)}
                    className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 hover:bg-[#FAF5EB] hover:text-[#0B2326] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Retry</span>
                  </button>
                )}

                {onFeedback && (
                  <div className="inline-flex items-center gap-1 border-l border-[#E7DEC8] pl-3">
                    <button
                      type="button"
                      onClick={() => onFeedback(message.message_id, 'helpful')}
                      aria-label="Mark response helpful"
                      className={`inline-flex items-center justify-center rounded-md p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                        message.feedback.submitted === 'helpful'
                          ? 'bg-[#084145] text-[#FDF6ED]'
                          : 'hover:bg-[#FAF5EB] hover:text-[#0B2326]'
                      }`}
                    >
                      <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onFeedback(message.message_id, 'not_helpful')}
                      aria-label="Mark response not helpful"
                      className={`inline-flex items-center justify-center rounded-md p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                        message.feedback.submitted === 'not_helpful'
                          ? 'bg-[#8F5C14] text-white'
                          : 'hover:bg-[#FAF5EB] hover:text-[#0B2326]'
                      }`}
                    >
                      <ThumbsDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                )}

                {message.feedback.statusMessage && (
                  <span className="text-[11px] text-[#625949]">
                    {message.feedback.statusMessage}
                  </span>
                )}
              </div>

              {message.sources.length === 0 && (
                <span className="font-mono-tech text-[10.5px] text-[#625949]">
                  No source documents cited
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
