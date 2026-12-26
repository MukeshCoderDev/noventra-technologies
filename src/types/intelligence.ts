/**
 * Noventra Intelligence — Frontend Integration Contract Types
 *
 * These interfaces define the future contract between this React frontend and
 * the planned Django REST Framework (DRF) + Retrieval-Augmented Generation (RAG)
 * backend.
 *
 * IMPORTANT:
 * - No RAG backend, vector database, embedding provider, or authentication
 *   server is connected yet.
 * - Client-side mode flags (`IntelligenceMode`) are strictly for UI routing
 *   and presentation. They MUST NEVER be treated as security boundaries.
 *   The future DRF backend must authenticate the user and enforce authorization
 *   on every API request.
 */

export type IntelligenceMode = 'customer' | 'employee';

export type IntelligenceSubView = 'customer' | 'employee' | 'architecture';

/**
 * Planned knowledge categories with separate backend access policies.
 */
export type KnowledgeCategory =
  | 'public_company'
  | 'customer_approved'
  | 'employee_handbook_hr'
  | 'internal_operations'
  | 'restricted_management';

export type MessageStatus =
  | 'complete'
  | 'streaming'
  | 'unavailable'
  | 'auth_required'
  | 'error';

export type FeedbackRating = 'helpful' | 'not_helpful';

/**
 * Structured source citation returned by a grounded backend response.
 * Empty when no backend retrieval occurred.
 */
export interface SourceCitation {
  id: string;
  document_name: string;
  section?: string;
  reference?: string;
  version?: string;
  updated_at?: string;
  category: KnowledgeCategory;
  href?: string;
}

export interface ContentLink {
  label: string;
  href: string;
  description?: string;
}

/**
 * Declarative, safe rich-content blocks rendered via React (never raw HTML).
 */
export type ResponseContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | { type: 'links'; title?: string; items: ContentLink[] };

export interface MessageFeedbackState {
  available: boolean;
  submitted?: FeedbackRating;
  note?: string;
  statusMessage?: string;
}

export interface IntelligenceMessage {
  conversation_id: string;
  message_id: string;
  role: 'user' | 'assistant';
  answer: string;
  blocks?: ResponseContentBlock[];
  sources: SourceCitation[];
  created_at: string;
  status: MessageStatus;
  /** True only when a connected backend explicitly returns grounded output. */
  is_grounded: boolean;
  /** True when showing static website copy in unconnected prototype mode. */
  is_static_overview?: boolean;
  /** True when the knowledge system lacks sufficient verified evidence. */
  insufficient_evidence?: boolean;
  feedback: MessageFeedbackState;
  error_message?: string;
  /** Original prompt saved on error/unavailable assistant turns for clean Retry. */
  retry_prompt?: string;
}

export interface ConversationSummary {
  conversation_id: string;
  mode: IntelligenceMode;
  title: string;
  created_at: string;
  updated_at: string;
  messages: IntelligenceMessage[];
}

/**
 * Authentication context returned by the future backend session endpoint.
 * Never trust a client-selected role or employee toggle.
 */
export interface AuthSessionContext {
  authenticated: boolean;
  status: 'authenticated' | 'unauthenticated' | 'awaiting_integration';
  user_display_name?: string;
  /** Server-asserted permission scopes (informational for UI only). */
  permitted_categories?: KnowledgeCategory[];
  message: string;
}

/**
 * Future API request contract for sending a message to DRF + RAG.
 * Note: Do NOT send privileged role/permission overrides from the client.
 */
export interface SendMessageRequest {
  conversation_id: string;
  message: string;
  /** UI channel only; server decides effective access from verified session. */
  channel: IntelligenceMode;
  client_timestamp: string;
}

/**
 * Future API response contract from DRF + RAG.
 */
export interface SendMessageResponse {
  conversation_id: string;
  message_id: string;
  answer: string;
  blocks?: ResponseContentBlock[];
  sources: SourceCitation[];
  created_at: string;
  status: MessageStatus;
  feedback_available: boolean;
  insufficient_evidence?: boolean;
  error_message?: string;
}

/**
 * Future streaming event contract (SSE / chunked HTTP) for progressive answers.
 */
export type IntelligenceStreamEvent =
  | { event: 'start'; conversation_id: string; message_id: string }
  | { event: 'delta'; message_id: string; text: string }
  | { event: 'citation'; message_id: string; source: SourceCitation }
  | { event: 'complete'; response: SendMessageResponse }
  | { event: 'error'; message_id: string; error_message: string };

export interface FeedbackRequest {
  conversation_id: string;
  message_id: string;
  rating: FeedbackRating;
  comment?: string;
}

export interface FeedbackResponse {
  status: 'recorded' | 'unavailable' | 'error';
  message: string;
}

/**
 * Future NIOP administrative extension interfaces (not implemented in this phase).
 */
export interface FutureAdminCapabilityDescriptor {
  id: string;
  title: string;
  description: string;
  status: 'Planned (NIOP)';
}
