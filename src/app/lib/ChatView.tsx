'use client';

import { useRef, useEffect } from 'react';
import { Contact, Message } from './types';
import { Avatar } from './Avatar';

interface ChatViewProps {
  contact: Contact | null;
  messages: Message[];
  onBack?: () => void;
  showBack?: boolean;
}

export function ChatView({ contact, messages, onBack, showBack }: ChatViewProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!contact) {
    return (
      <div className="hidden md:flex flex-col items-center justify-center h-full bg-[#111B21]">
        <div className="w-24 h-24 mb-4 rounded-full bg-[#202C33] flex items-center justify-center">
          <svg className="w-12 h-12 text-[#667781]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </div>
        <p className="text-[#667781] text-center">Select a chat to start messaging</p>
      </div>
    );
  }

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
        <Avatar name={contact.name} online={contact.online} size="sm" />
        
        <div className="flex-1 min-w-0">
          <h2 className="font-semibold text-white truncate">{contact.name}</h2>
          <p className="text-xs text-[#53B9F5]">
            {contact.online ? 'online' : 'offline'}
          </p>
        </div>
        
        <div className="flex items-center gap-1">
          <button className="p-2 hover:bg-[#2F3C43] rounded-full transition-colors">
            <svg className="w-6 h-6 text-[#8696A1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </button>
          <button className="p-2 hover:bg-[#2F3C43] rounded-full transition-colors">
            <svg className="w-6 h-6 text-[#8696A1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
        <div className="text-center text-xs text-[#667781] py-2">Today</div>
        
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sent ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[75%] px-4 py-2 ${
                message.sent
                  ? 'bg-[#00A884] text-white'
                  : 'bg-[#202C33] text-white'
              }`}
            >
              <p className="text-[15px] break-words whitespace-pre-wrap">{message.text}</p>
              <div className="flex items-center justify-end gap-1 mt-1">
                <span className="text-[11px] text-white/70">{message.timestamp}</span>
                {message.sent && (
                  <svg className="w-3.5 h-3.5 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}