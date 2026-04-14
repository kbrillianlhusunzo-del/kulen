export interface Contact {
  id: number;
  name: string;
  avatar: string | null;
  online: boolean;
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
}

export interface Message {
  id: number;
  contactId: number;
  text: string;
  sent: boolean;
  timestamp: string;
  read: boolean;
}

export interface ChatData {
  contacts: Contact[];
  messages: Record<number, Message[]>;
}