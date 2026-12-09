import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export type AtomScoreLevel = string;

export interface AtomScoreInput {
  value: number;
  level: AtomScoreLevel;
}

export interface InvoiceProps {
  chosen: Invoice[]
  invoice: Invoice;
  categories: DisplayCategory[];
  busyId: string | null;
  onMove: (invoice: Invoice, category: string) => void;
  onChangeStatus: (invoice: Invoice, status: string) => void;
}

export interface AtomScore {
  id: string;
  userId: string;
  score: number | string;
  level: string;
  recommendation: string | null;
  calculatedAt: string;
  createdAt: string;
}

export interface InputBoxProps {
  inputRef: React.RefObject<HTMLInputElement | null>;
  fn: (message: string) => void;
  disabled?: boolean;
}

export interface DialogueContainerProps {
  messages: Message[];
}

export interface ChatHistoryItem {
  id: string;
  role: "USER" | "ASSISTANT";
  content: string;
  createdAt: string;
}

export interface Message {
  id: number;
  input: string;
  user: "user" | "assistant";
}

export interface FormListStep {
  id: string;
  label: string;
  description?: string;
  hasError?: boolean;
  disabled?: boolean;
}

export interface DialogueProps {
  input: string;
  user: "user" | "assistant";
}

export interface FormListProps {
  steps: FormListStep[];
  currentStep: number;
  onStepChange?: (index: number) => void;
  canNavigateTo?: (index: number) => boolean;
  ariaLabel?: string;
  className?: string;
}

export type Status = "complete" | "current" | "upcoming";

export interface ScanNotificationsResponse {
  skipped: boolean;
  created: number;
}
export interface GmailAccount {
  id: string;
  provider: string;
  email: string;
  status: string;
  lastSyncAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ButtonFormProps {
  fn: () => void;
  text: string;
}

export type NotificationsContextValue = {
  items: NotificationItem[];
  loading: boolean;
  error: string | null;
  unreadCount: number;
  refetch: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  remove: (id: string) => Promise<void>;
};

export type ManualInvoicePanel = {
  categories: ServiceCategory[];
  onCreated: () => Promise<unknown> | void;
};

export type NotificationCard = {
  notification: NotificationItem;
  onRead: (id: string) => void;
  onDelete?: (id: string) => void;
};

export interface NotificationItem {
  id: string;
  userId: string;
  invoiceId: string;
  serviceId: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  scheduledAt: string | null;
  sentAt: string | null;
  createdAt: string;
  service: {
    id: string;
    name: string;
    category: { name: string };
  };
}

export type ProviderImgProps = { provider?: string | null };

export type Invoice = {
  invoice: InvoiceType;
  categories: DisplayCategory[];
  busyId: string | null;
  confirmDeleteId: string | null;
  onMove: (invoice: InvoiceType, category: string) => void;
  onDelete: (invoice: InvoiceType) => void;
  onAskDelete: (id: string) => void;
  onCancelDelete: () => void;
};

export type AddServicePanelProps = {
  categories: ServiceCategory[];
  sources: ServiceSource[];
  onChanged: () => Promise<unknown> | void;
};

export type ManageinvoicesPanelProps = {
  invoice: Invoice[];
  categories: DisplayCategory[];
  onChanged: () => Promise<unknown> | void;
};

export type AtomcitoAnswerDrawerProps = {
  open: boolean;
  onClose: () => void;
  title?: string;
  content: string;
};

export type InvoiceContainerProps = {
  chosen: Invoice[];
  invoices: Invoice[];
  categories: DisplayCategory[];
  busyId: string | null;
  invoicesBulkSelected: string[];
  handleCheckbox: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onMove: (invoice: Invoice, category: string) => void | Promise<void>;
  onChangeStatus: (invoice: Invoice, status: string) => void | Promise<void>;
};

export type SortByProps = {
  label: string;
  icon: LucideIcon;
  items: Invoice[];
  setInvoiceState: (invoices: Invoice[]) => void;
};

export type filterByProps = {
  label: string;
  items: Invoice[];
  setInvoiceState: (invoices: Invoice[]) => void;
};

export interface SyncResult {
  discovered: number;
  created: number;
  merged: number;
  ignored: number;
  failed: number;
  queued: number;
}
export interface ChatBot {
  webhookUrl: string;

  webhookConfig?: {
    method?: string;
    headers?: Record<string, string>;
  };

  target?: string;
  mode?: "window" | "fullscreen";
  chatInputKey?: string;
  chatSessionKey?: string;
  loadPreviousSession?: boolean;
  metadata?: Record<string, unknown>;
  showWelcomeScreen?: boolean;
  defaultLanguage?: string;
  initialMessages?: string[];
  i18n?: Record<string, unknown>;
  enableStreaming?: boolean;
  allowFileUploads?: boolean;
}

declare module "@n8n/chat/style.css";

export type Props = {
  props?: React.ReactNode;
  children?: React.ReactNode;
};

export type MotionButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
};

export type NavItemProps = {
  itemsCenter?: boolean;
  label: string;
  flexCol: boolean;
  icon: LucideIcon;
  active: boolean;
  onClick: () => void;
  layoutId: string;
};

export type TransitionButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
};

export type SectionLabelProps = {
  children: React.ReactNode;
};

export type NavGroupItem = {
  label: string;
  icon: LucideIcon;
  path: string;
};
// Temporal hasta que estén hechas las páginas. igual al de arriba. pegale un ojo lian.
export interface serviceItems {
  label: string;
  icon: LucideIcon;
  path: string;
}

export type NavGroupProps = {
  itemsCenter?: boolean;
  items: NavGroupItem[];
  layoutId: string;
};

export interface customWidth {
  xs: "w-32";
  sm: "w-64";
  md: "w-80";
  lg: "w-96";
  xl: "w-120";
}

export type widthSize = keyof customWidth;

//este es medio temporal hasta que tengamos hechas las paginas pero eso
//va en otra branch
export interface serviceItems {
  path: string;
  label: string;
  icon: LucideIcon;
}
export interface SidepanelChildren {
  width: widthSize;
  mainTitle?: boolean;
}

export interface SidepanelProps extends SidepanelChildren {
  children: React.ReactNode;
  hoverExpand?: boolean;
}

// Usuario que devuelve nuestro backend
export interface User {
  id: string;
  googleId: string;
  email: string;
  name: string;
  avatarUrl: string | null;
}

export interface AuthContextType {
  user: User | null;
  login: (userData: User, token: string) => void;
  register: (userData: User, token: string) => void;
  logout: () => void;
  loading: boolean;
}

export interface AuthProviderProps {
  children: ReactNode;
}

//esto para el billing
export type InvoiceStatus = "Pagado" | "Pendiente" | "Vencido";

export interface InvoiceConsumption {
  value: number;
  unit: string;
}

export interface Invoice {
  id: string;
  serviceId: string;
  category: string;
  service: string;
  provider: string;
  issueDate: string;
  dueDate: string | null;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  period: string;
  consumption?: InvoiceConsumption;
  /** true cuando el comprobante no traía el importe y hay que completarlo. */
  requiresReview?: boolean;
  source?: string;
  invoiceNumber?: string | null;
  /** Link al mail original en Gmail, para ir a verlo o pagarlo. */
  emailUrl?: string | null;
}

/**
 * Categoría que quedó asociada a un remitente cuando el usuario corrigió un
 * comprobante. Se aplica a los comprobantes nuevos de esa misma dirección.
 */
export interface SenderRule {
  sender: string;
  category: string;
}

/** Servicio que el usuario agregó para que el escaneo lo busque. */
export interface ServiceSource {
  id: string;
  name: string;
  sender: string | null;
  keywords: string | null;
  category: string;
  /** Mails descartados que volvieron a la cola al agregarlo. */
  requeued?: number;
}

/** Categoría tal como está guardada (las base + las que crea el usuario). */
export interface CategoryRecord {
  id: string;
  name: string;
  description: string | null;
}

/** Servicio existente al que se puede asignar un comprobante manual. */
export interface BillableService {
  id: string;
  name: string;
  provider: string | null;
  category: string;
  invoiceCount: number;
}

/** Resultado de leer un comprobante subido a mano. */
export interface ManualInvoice {
  id: string;
  service: string;
  category: string;
  amount: number;
  currency: string;
  issueDate: string;
  dueDate: string | null;
  invoiceNumber: string | null;
  requiresReview: boolean;
}

export interface ServiceCategory {
  name: string;
  description: string;
  icon: LucideIcon;
}

/** Categoría con su id y cantidad de comprobantes, para la grilla. */
export type DisplayCategory = ServiceCategory & {
  id: string | null;
  invoiceCount: number;
};
