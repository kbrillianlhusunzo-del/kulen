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

export interface Channel {
  id: number;
  name: string;
  description: string;
  subscribers: number;
  lastBroadcast: string;
  image?: string;
}

export interface Community {
  id: number;
  name: string;
  members: number;
  groups: number;
  description: string;
  image?: string;
}

export interface Group {
  id: number;
  name: string;
  participants: number;
  lastActivity: string;
  admin: string;
  image?: string;
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  phone: string;
  about: string;
  avatar: string | null;
}

export type TabType = 'chats' | 'channels' | 'communities' | 'groups' | 'settings';