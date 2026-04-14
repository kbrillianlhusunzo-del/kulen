'use client';

import { Contact } from './types';
import { Avatar } from './Avatar';

interface ChatListProps {
  contacts: Contact[];
  selectedId: number | null;
  onSelect: (id: number) => void;
  onBack?: () => void;
  showBack?: boolean;
}

export function ChatList({ contacts, selectedId, onSelect, onBack, showBack }: ChatListProps) {
  return (
    <div className="flex flex-col h-full bg-[#111B21]">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#2F3C43]">
        {showBack && (
          <button 
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-[#2F3C43] rounded-full transition-colors"
          >
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        <h1 className="text-xl font-semibold text-white">Chats</h1>
        <div className="flex-1" />
        <button className="p-2 hover:bg-[#2F3C43] rounded-full transition-colors">
          <svg className="w-6 h-6 text-[#8696A1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <button className="p-2 hover:bg-[#2F3C43] rounded-full transition-colors">
          <svg className="w-6 h-6 text-[#8696A1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
          </svg>
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            onClick={() => onSelect(contact.id)}
            className={`flex items-center gap-3 px-3 py-3 cursor-pointer transition-colors ${
              selectedId === contact.id
                ? 'bg-[#2A3B42] border-l-4 border-[#00A884]'
                : 'hover:bg-[#2F3C43]'
            }`}
          >
            <Avatar name={contact.name} online={contact.online} size="md" />
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold text-white truncate">{contact.name}</span>
                <span className="text-xs text-[#8696A1]">{contact.lastMessageTime}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-[#667781] truncate">{contact.lastMessage}</span>
                {contact.unread > 0 && (
                  <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 bg-[#00A884] text-white text-xs font-semibold rounded-full">
                    {contact.unread}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}