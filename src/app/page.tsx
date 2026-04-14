'use client';

import { useState, useCallback, useEffect } from 'react';
import { ChatList } from './lib/ChatList';
import { ChatView } from './lib/ChatView';
import { MessageInput } from './lib/MessageInput';
import { chatData } from './lib/data';
import type { Message } from './lib/types';

type ViewState = 'list' | 'chat';

const BREAKPOINT = 768;

export default function Home() {
  const [selectedContactId, setSelectedContactId] = useState<number | null>(null);
  const [mobileView, setMobileView] = useState<ViewState>('list');
  const [isMobile, setIsMobile] = useState(false);
  const [messages, setMessages] = useState(chatData.messages);
  const [contacts, setContacts] = useState(chatData.contacts);

  const selectedContact = contacts.find(c => c.id === selectedContactId) || null;
  const currentMessages = selectedContactId ? messages[selectedContactId] || [] : [];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < BREAKPOINT);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleSelectContact = useCallback((id: number) => {
    setSelectedContactId(id);
    setMobileView('chat');
    
    setContacts(prev => prev.map(c => 
      c.id === id ? { ...c, unread: 0 } : c
    ));
  }, []);

  const handleBack = useCallback(() => {
    setMobileView('list');
  }, []);

  const handleSendMessage = useCallback((text: string) => {
    if (!selectedContactId || !text.trim()) return;

    const now = new Date();
    const timestamp = now.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });

    const newMessage: Message = {
      id: Date.now(),
      contactId: selectedContactId,
      text: text.trim(),
      sent: true,
      timestamp,
      read: false,
    };

    setMessages(prev => ({
      ...prev,
      [selectedContactId]: [...(prev[selectedContactId] || []), newMessage],
    }));

    setContacts(prev => prev.map(c => 
      c.id === selectedContactId 
        ? { ...c, lastMessage: text.trim(), lastMessageTime: timestamp }
        : c
    ));
  }, [selectedContactId]);

  const showListBack = isMobile && mobileView === 'chat';
  const showChatBack = isMobile && mobileView === 'chat';

  return (
    <main className="flex h-screen w-screen overflow-hidden bg-[#111B21]">
      {(!isMobile || mobileView === 'list') && (
        <div className={isMobile ? 'flex-1' : 'w-[380px] flex-shrink-0'}>
          <ChatList
            contacts={contacts}
            selectedId={selectedContactId}
            onSelect={handleSelectContact}
            onBack={handleBack}
            showBack={showListBack}
          />
        </div>
      )}

      {(!isMobile || mobileView === 'chat') && (
        <div className={`flex flex-col ${isMobile ? 'flex-1' : 'flex-1'} min-w-0`}>
          <ChatView
            contact={selectedContact}
            messages={currentMessages}
            onBack={handleBack}
            showBack={showChatBack}
          />
          
          {selectedContact && (
            <MessageInput onSend={handleSendMessage} disabled={!selectedContact} />
          )}
        </div>
      )}
    </main>
  );
}