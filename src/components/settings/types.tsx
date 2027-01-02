export type User = {
  id: number;
  name: string;
  phone: string;
  email: string;
  avatar_url: string | null;
};

export type Faq = {
  id: number;
  category: string;
  question: string;
  answer: string;
  sort_order: number;
};

export type ContactChannel = {
  id: number;
  label: string | null;
  value: string;
  icon: string;
  action_url: string | null;
  sort_order: number;
  is_active: boolean;
};

export type ContactMessage = {
  category: string;
  subject: string;
  message: string;
};

export type Ticket = {
  id: number;
  ticket_number?: string;
  subject: string;
  status: string;
  created_at: string;
  updated_at: string;
};

export type TicketDetail = Ticket & {
  category: string;
  description: string;
  priority: string | null;
  type: string | null;
  assigned_to: { id: number; name: string } | null;
  creator: { id: number; name: string };
  attachments?: { id: number; file_name: string; size: number; url: string }[];
};