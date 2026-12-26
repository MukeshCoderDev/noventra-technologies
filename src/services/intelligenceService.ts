import {
  PUBLIC_TOPIC_OVERVIEWS,
  UNKNOWN_UNCONNECTED_LINKS,
} from '../data/intelligenceData';
import type {
  AuthSessionContext,
  ConversationSummary,
  FeedbackRequest,
  FeedbackResponse,
  SendMessageRequest,
  SendMessageResponse,
  SourceCitation,
} from '../types/intelligence';

const MAX_MESSAGE_LENGTH = 2000;

/**
 * Configurable API base URL for the future Django REST Framework + RAG backend.
 * Intentionally empty by default — no live backend is connected yet.
 * Never store API keys or private secrets in `VITE_*` variables.
 */
function getConfiguredApiBaseUrl(): string | null {
  const raw = import.meta.env.VITE_INTELLIGENCE_API_BASE_URL as string | undefined;
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, '');
  return trimmed.length > 0 ? trimmed : null;
}

export function isIntelligenceBackendConfigured(): boolean {
  return getConfiguredApiBaseUrl() !== null;
}

export function getApiEndpointPreview(): string {
  const base = getConfiguredApiBaseUrl();
  return base ? `${base}/api/v1/intelligence/` : 'Not configured (VITE_INTELLIGENCE_API_BASE_URL)';
}

/**
 * Safe link validator ensuring rendered links cannot inject `javascript:` or
 * unsafe protocols into anchor elements.
 */
export function isSafeHref(href: string | undefined): boolean {
  if (!href) return false;
  const trimmed = href.trim();
  if (trimmed.startsWith('#') || trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
  } catch {
    return false;
  }
}

export function createClientMessageId(prefix: 'msg' | 'conv'): string {
  const random = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${random}`;
}

export function validateMessageInput(raw: string): { valid: boolean; cleaned: string; error?: string } {
  const cleaned = raw.trim();
  if (!cleaned) {
    return { valid: false, cleaned: '', error: 'Please enter a question before sending.' };
  }
  if (cleaned.length > MAX_MESSAGE_LENGTH) {
    return {
      valid: false,
      cleaned,
      error: `Messages must be ${MAX_MESSAGE_LENGTH} characters or fewer.`,
    };
  }
  return { valid: true, cleaned };
}

/**
 * Checks authentication session context.
 * No fake authentication is implemented: when no backend is configured,
 * this always returns `awaiting_integration` with `authenticated: false`.
 */
export async function getAuthSessionContext(): Promise<AuthSessionContext> {
  const baseUrl = getConfiguredApiBaseUrl();
  if (!baseUrl) {
    return {
      authenticated: false,
      status: 'awaiting_integration',
      message:
        'Employee authentication is not connected yet. Server-side authentication and per-request authorization will be enforced by the future Django REST Framework backend.',
    };
  }

  try {
    const response = await fetch(`${baseUrl}/api/v1/intelligence/session/`, {
      method: 'GET',
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      return {
        authenticated: false,
        status: 'unauthenticated',
        message: 'Sign in through the authenticated Noventra environment to access internal knowledge.',
      };
    }

    const data = (await response.json().catch(() => null)) as Partial<AuthSessionContext> | null;
    if (!data || data.authenticated !== true) {
      return {
        authenticated: false,
        status: 'unauthenticated',
        message: 'No active authenticated session was confirmed by the server.',
      };
    }

    return {
      authenticated: true,
      status: 'authenticated',
      user_display_name: typeof data.user_display_name === 'string' ? data.user_display_name : undefined,
      permitted_categories: Array.isArray(data.permitted_categories) ? data.permitted_categories : [],
      message: 'Authenticated session verified by the server.',
    };
  } catch {
    return {
      authenticated: false,
      status: 'unauthenticated',
      message: 'Unable to verify authentication status with the configured backend.',
    };
  }
}

function matchStaticPublicOverview(query: string) {
  const normalized = query.toLowerCase();
  let bestScore = 0;
  let bestMatch: (typeof PUBLIC_TOPIC_OVERVIEWS)[number] | null = null;

  for (const topic of PUBLIC_TOPIC_OVERVIEWS) {
    let score = 0;
    for (const kw of topic.keywords) {
      if (normalized.includes(kw)) {
        score += kw.length > 8 ? 3 : 2;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = topic;
    }
  }

  return bestScore > 0 ? bestMatch : null;
}

function parseSourceCitations(raw: unknown): SourceCitation[] {
  if (!Array.isArray(raw)) return [];
  const valid: SourceCitation[] = [];
  for (const item of raw) {
    if (
      item &&
      typeof item === 'object' &&
      typeof (item as SourceCitation).document_name === 'string'
    ) {
      const candidate = item as SourceCitation;
      valid.push({
        id: typeof candidate.id === 'string' ? candidate.id : createClientMessageId('msg'),
        document_name: candidate.document_name,
        section: typeof candidate.section === 'string' ? candidate.section : undefined,
        reference: typeof candidate.reference === 'string' ? candidate.reference : undefined,
        version: typeof candidate.version === 'string' ? candidate.version : undefined,
        updated_at: typeof candidate.updated_at === 'string' ? candidate.updated_at : undefined,
        category: candidate.category ?? 'public_company',
        href: isSafeHref(candidate.href) ? candidate.href : undefined,
      });
    }
  }
  return valid;
}

/**
 * Send a customer-facing message through the replaceable DRF + RAG service contract.
 *
 * When `VITE_INTELLIGENCE_API_BASE_URL` is not configured:
 * - Transparently returns `status: 'unavailable'`.
 * - NEVER fabricates RAG retrieval, citations, or verified backend answers.
 * - Optionally attaches static public website summary blocks clearly marked
 *   as unconnected website overview copy (no private data, empty `sources: []`).
 */
export async function sendCustomerMessage(
  request: SendMessageRequest,
  signal?: AbortSignal
): Promise<SendMessageResponse & { is_static_overview?: boolean }> {
  const baseUrl = getConfiguredApiBaseUrl();

  if (!baseUrl) {
    await new Promise((resolve) => window.setTimeout(resolve, 420));
    const matchedTopic = matchStaticPublicOverview(request.message);

    if (matchedTopic) {
      return {
        conversation_id: request.conversation_id,
        message_id: createClientMessageId('msg'),
        answer: matchedTopic.answer,
        blocks: matchedTopic.blocks,
        sources: [],
        created_at: new Date().toISOString(),
        status: 'unavailable',
        feedback_available: false,
        is_static_overview: true,
        insufficient_evidence: false,
      };
    }

    return {
      conversation_id: request.conversation_id,
      message_id: createClientMessageId('msg'),
      answer:
        "I couldn't find enough verified information to answer that confidently because the live Noventra Intelligence backend is not connected yet. I can help you contact the Noventra team or explore our public website pages.",
      blocks: [
        {
          type: 'links',
          title: 'Recommended next steps',
          items: UNKNOWN_UNCONNECTED_LINKS,
        },
      ],
      sources: [],
      created_at: new Date().toISOString(),
      status: 'unavailable',
      feedback_available: false,
      insufficient_evidence: true,
    };
  }

  try {
    const response = await fetch(`${baseUrl}/api/v1/intelligence/customer/messages/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        conversation_id: request.conversation_id,
        message: request.message,
        client_timestamp: request.client_timestamp,
      }),
      signal,
    });

    if (!response.ok) {
      return {
        conversation_id: request.conversation_id,
        message_id: createClientMessageId('msg'),
        answer: '',
        sources: [],
        created_at: new Date().toISOString(),
        status: 'error',
        feedback_available: false,
        error_message: `The intelligence service returned status ${response.status}. No answer was received.`,
      };
    }

    const data = (await response.json().catch(() => null)) as Record<string, unknown> | null;
    if (!data || typeof data.answer !== 'string') {
      return {
        conversation_id: request.conversation_id,
        message_id: createClientMessageId('msg'),
        answer: '',
        sources: [],
        created_at: new Date().toISOString(),
        status: 'error',
        feedback_available: false,
        error_message: 'The server response did not match the expected message contract.',
      };
    }

    return {
      conversation_id:
        typeof data.conversation_id === 'string' ? data.conversation_id : request.conversation_id,
      message_id:
        typeof data.message_id === 'string' ? data.message_id : createClientMessageId('msg'),
      answer: data.answer,
      blocks: Array.isArray(data.blocks) ? (data.blocks as SendMessageResponse['blocks']) : undefined,
      sources: parseSourceCitations(data.sources),
      created_at:
        typeof data.created_at === 'string' ? data.created_at : new Date().toISOString(),
      status: 'complete',
      feedback_available: data.feedback_available === true,
      insufficient_evidence: data.insufficient_evidence === true,
    };
  } catch {
    return {
      conversation_id: request.conversation_id,
      message_id: createClientMessageId('msg'),
      answer: '',
      sources: [],
      created_at: new Date().toISOString(),
      status: 'error',
      feedback_available: false,
      error_message:
        'Unable to reach the configured Noventra Intelligence service. Check your connection and retry.',
    };
  }
}

/**
 * Employee Intelligence messages require server-side authentication and authorization.
 * This client guard prevents accidental unauthenticated dispatch, while the real
 * security boundary must always live on the Django REST Framework backend.
 */
export async function sendEmployeeMessage(
  request: SendMessageRequest
): Promise<SendMessageResponse> {
  const baseUrl = getConfiguredApiBaseUrl();
  if (!baseUrl) {
    return {
      conversation_id: request.conversation_id,
      message_id: createClientMessageId('msg'),
      answer:
        'Internal employee knowledge access is awaiting authentication and backend integration. No employee policies or internal documents were searched.',
      sources: [],
      created_at: new Date().toISOString(),
      status: 'auth_required',
      feedback_available: false,
    };
  }

  // Real requests must rely on server-verified session cookies / auth headers.
  try {
    const response = await fetch(`${baseUrl}/api/v1/intelligence/employee/messages/`, {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        conversation_id: request.conversation_id,
        message: request.message,
        client_timestamp: request.client_timestamp,
      }),
    });

    if (response.status === 401 || response.status === 403) {
      return {
        conversation_id: request.conversation_id,
        message_id: createClientMessageId('msg'),
        answer:
          'You are not authorised to query internal employee knowledge. Please sign in with a permitted account.',
        sources: [],
        created_at: new Date().toISOString(),
        status: 'auth_required',
        feedback_available: false,
      };
    }

    if (!response.ok) {
      return {
        conversation_id: request.conversation_id,
        message_id: createClientMessageId('msg'),
        answer: '',
        sources: [],
        created_at: new Date().toISOString(),
        status: 'error',
        feedback_available: false,
        error_message: `Internal intelligence service returned status ${response.status}.`,
      };
    }

    const data = (await response.json().catch(() => null)) as Record<string, unknown> | null;
    if (!data || typeof data.answer !== 'string') {
      return {
        conversation_id: request.conversation_id,
        message_id: createClientMessageId('msg'),
        answer: '',
        sources: [],
        created_at: new Date().toISOString(),
        status: 'error',
        feedback_available: false,
        error_message: 'Invalid response received from the internal intelligence service.',
      };
    }

    return {
      conversation_id:
        typeof data.conversation_id === 'string' ? data.conversation_id : request.conversation_id,
      message_id:
        typeof data.message_id === 'string' ? data.message_id : createClientMessageId('msg'),
      answer: data.answer,
      sources: parseSourceCitations(data.sources),
      created_at:
        typeof data.created_at === 'string' ? data.created_at : new Date().toISOString(),
      status: 'complete',
      feedback_available: data.feedback_available === true,
      insufficient_evidence: data.insufficient_evidence === true,
    };
  } catch {
    return {
      conversation_id: request.conversation_id,
      message_id: createClientMessageId('msg'),
      answer: '',
      sources: [],
      created_at: new Date().toISOString(),
      status: 'error',
      feedback_available: false,
      error_message: 'Unable to reach the configured internal intelligence service.',
    };
  }
}

export async function submitMessageFeedback(
  request: FeedbackRequest
): Promise<FeedbackResponse> {
  const baseUrl = getConfiguredApiBaseUrl();
  if (!baseUrl) {
    return {
      status: 'unavailable',
      message: 'Feedback is not stored because the backend is not connected yet.',
    };
  }

  try {
    const response = await fetch(`${baseUrl}/api/v1/intelligence/feedback/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: 'Could not record feedback right now.',
      };
    }

    return {
      status: 'recorded',
      message: 'Thank you for your feedback.',
    };
  } catch {
    return {
      status: 'error',
      message: 'Unable to reach the feedback service.',
    };
  }
}

export async function fetchConversationHistory(): Promise<{
  status: 'ok' | 'unavailable';
  conversations: ConversationSummary[];
}> {
  const baseUrl = getConfiguredApiBaseUrl();
  if (!baseUrl) {
    return { status: 'unavailable', conversations: [] };
  }

  try {
    const response = await fetch(`${baseUrl}/api/v1/intelligence/conversations/`, {
      method: 'GET',
      credentials: 'include',
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) return { status: 'unavailable', conversations: [] };
    const data = (await response.json().catch(() => null)) as { conversations?: ConversationSummary[] } | null;
    return {
      status: 'ok',
      conversations: Array.isArray(data?.conversations) ? data.conversations : [],
    };
  } catch {
    return { status: 'unavailable', conversations: [] };
  }
}
