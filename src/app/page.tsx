'use client';

import { useState, useCallback, useEffect } from 'react';
import { ChatList } from './lib/ChatList';
import { ChatView } from './lib/ChatView';
import { MessageInput } from './lib/MessageInput';
import { TabsNav } from './lib/TabsNav';
import { ChannelList } from './lib/ChannelList';
import { CommunityList } from './lib/CommunityList';
import { GroupList } from './lib/GroupList';
import { DetailView } from './lib/DetailView';
import { chatData, channels, communities, groups } from './lib/data';
import type { Message, TabType, Channel, Community, Group } from './lib/types';

type ViewState = 'list' | 'detail' | 'chat';

const BREAKPOINT = 768;

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('chats');
  const [selectedContactId, setSelectedContactId] = useState<number | null>(null);
  const [selectedChannelId, setSelectedChannelId] = useState<number | null>(null);
  const [selectedCommunityId, setSelectedCommunityId] = useState<number | null>(null);
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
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

  const handleTabChange = useCallback((tab: TabType) => {
    setActiveTab(tab);
    setMobileView('list');
    setSelectedContactId(null);
    setSelectedChannelId(null);
    setSelectedCommunityId(null);
    setSelectedGroupId(null);
  }, []);

  const handleSelectContact = useCallback((id: number) => {
    setSelectedContactId(id);
    setMobileView('chat');
    
    setContacts(prev => prev.map(c => 
      c.id === id ? { ...c, unread: 0 } : c
    ));
  }, []);

  const handleSelectChannel = useCallback((id: number) => {
    setSelectedChannelId(id);
    setMobileView('detail');
  }, []);

  const handleSelectCommunity = useCallback((id: number) => {
    setSelectedCommunityId(id);
    setMobileView('detail');
  }, []);

  const handleSelectGroup = useCallback((id: number) => {
    setSelectedGroupId(id);
    setMobileView('detail');
  }, []);

  const handleBackList = useCallback(() => {
    setMobileView('list');
  }, []);

  const handleBackChat = useCallback(() => {
    setMobileView('list');
    setSelectedContactId(null);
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

  const getUnreadCounts = () => ({
    chats: contacts.reduce((sum, c) => sum + c.unread, 0),
    channels: 0,
    communities: 0,
    groups: 0,
  });

  const renderListPanel = () => {
    switch (activeTab) {
      case 'chats':
        return (
          <ChatList
            contacts={contacts}
            selectedId={selectedContactId}
            onSelect={handleSelectContact}
            onBack={handleBackChat}
            showBack={isMobile && mobileView === 'chat'}
          />
        );
      case 'channels':
        return (
          <ChannelList
            channels={channels as Channel[]}
            selectedId={selectedChannelId}
            onSelect={handleSelectChannel}
          />
        );
      case 'communities':
        return (
          <CommunityList
            communities={communities as Community[]}
            selectedId={selectedCommunityId}
            onSelect={handleSelectCommunity}
          />
        );
      case 'groups':
        return (
          <GroupList
            groups={groups as Group[]}
            selectedId={selectedGroupId}
            onSelect={handleSelectGroup}
          />
        );
    }
  };

  const renderDetailPanel = () => {
    const detailList = {
      chats: selectedContact ? (
        <div className="flex flex-col h-full">
          <ChatView
            contact={selectedContact}
            messages={currentMessages}
            onBack={handleBackChat}
            showBack={isMobile}
          />
          {selectedContact && (
            <MessageInput onSend={handleSendMessage} disabled={!selectedContact} />
          )}
        </div>
      ) : null,
      channels: selectedChannelId ? (
        <DetailView
          type="channel"
          channel={channels.find(c => c.id === selectedChannelId)}
          onBack={handleBackList}
        />
      ) : null,
      communities: selectedCommunityId ? (
        <DetailView
          type="community"
          community={communities.find(c => c.id === selectedCommunityId)}
          onBack={handleBackList}
        />
      ) : null,
      groups: selectedGroupId ? (
        <DetailView
          type="group"
          group={groups.find(g => g.id === selectedGroupId)}
          onBack={handleBackList}
        />
      ) : null,
    };

    return detailList[activeTab];
  };

  const renderEmptyState = () => (
    <div className="hidden md:flex flex-col items-center justify-center h-full bg-[#111B21]">
      <div className="w-24 h-24 mb-4 rounded-full bg-[#202C33] flex items-center justify-center">
        <svg className="w-12 h-12 text-[#667781]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </div>
      <p className="text-[#667781] text-center">
        {activeTab === 'chats' && 'Select a chat to start messaging'}
        {activeTab === 'channels' && 'Select a channel to view'}
        {activeTab === 'communities' && 'Select a community to explore'}
        {activeTab === 'groups' && 'Select a group to view'}
      </p>
    </div>
  );

  const renderListHeader = () => {
    const titles = {
      chats: 'Chats',
      channels: 'Channels',
      communities: 'Communities',
      groups: 'Groups',
    };

    return (
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#2F3C43]">
        <h1 className="text-xl font-semibold text-white">{titles[activeTab]}</h1>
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
    );
  };

  let showList = false;
  let showDetail = false;

  if (isMobile) {
    showList = mobileView === 'list';
    showDetail = mobileView === 'detail' || (mobileView === 'chat' && activeTab === 'chats');
  } else {
    showList = true;
    showDetail = mobileView !== 'list';
  }

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-[#111B21]">
      <div className="flex flex-1 min-h-0">
        {showList && (
          <div className={`flex flex-col ${isMobile ? 'flex-1' : 'w-[380px] flex-shrink-0'}`}>
            {renderListHeader()}
            {renderListPanel()}
          </div>
        )}

        {showDetail && (
          <div className={`flex flex-col ${isMobile ? 'flex-1' : 'flex-1'} min-w-0`}>
            {renderDetailPanel() || renderEmptyState()}
          </div>
        )}

        {!isMobile && mobileView === 'list' && activeTab !== 'chats' && (
          <div className="flex flex-col flex-1 min-w-0">
            {renderEmptyState()}
          </div>
        )}
      </div>

      <TabsNav
        activeTab={activeTab}
        onTabChange={handleTabChange}
        counts={getUnreadCounts()}
      />
    </div>
  );
}