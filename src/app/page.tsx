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
import { Settings } from './lib/Settings';
import { Modal } from './lib/Modal';
import { ShareButton } from './lib/ShareButton';
import { chatData as initialChatData, channels as initialChannels, communities as initialCommunities, groups as initialGroups } from './lib/data';
import type { Message, TabType, Channel, Community, Group, Contact, UserProfile } from './lib/types';

type ViewState = 'list' | 'detail' | 'chat';

const BREAKPOINT = 768;

const defaultProfile: UserProfile = {
  id: 1,
  name: 'User',
  email: 'user@email.com',
  phone: '+1 234 567 8900',
  about: 'Hey there! I am using ChatFlow',
  avatar: null,
};

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('chats');
  const [selectedContactId, setSelectedContactId] = useState<number | null>(null);
  const [selectedChannelId, setSelectedChannelId] = useState<number | null>(null);
  const [selectedCommunityId, setSelectedCommunityId] = useState<number | null>(null);
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const [mobileView, setMobileView] = useState<ViewState>('list');
  const [isMobile, setIsMobile] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [messages, setMessages] = useState(initialChatData.messages);
  const [contacts, setContacts] = useState(initialChatData.contacts);
  const [channels, setChannels] = useState<Channel[]>(initialChannels);
  const [communities, setCommunities] = useState<Community[]>(initialCommunities);
  const [groups, setGroups] = useState<Group[]>(initialGroups);
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);

  const selectedContact = contacts.find(c => c.id === selectedContactId) || null;
  const selectedChannel = channels.find(c => c.id === selectedChannelId) || null;
  const selectedCommunity = communities.find(c => c.id === selectedCommunityId) || null;
  const selectedGroup = groups.find(g => g.id === selectedGroupId) || null;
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

  const handleAddNew = useCallback((data: { name: string; description?: string }) => {
    const now = new Date();
    const timeStr = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

    if (activeTab === 'chats') {
      const newId = Math.max(...contacts.map(c => c.id), 0) + 1;
      const newContact = {
        id: newId,
        name: data.name,
        avatar: null,
        online: true,
        lastMessage: 'New chat started',
        lastMessageTime: timeStr,
        unread: 0,
      };
      setContacts(prev => [newContact, ...prev]);
      setMessages(prev => ({ ...prev, [newId]: [] }));
    } else if (activeTab === 'channels') {
      const newChannel: Channel = {
        id: Date.now(),
        name: data.name,
        description: data.description || 'New channel',
        subscribers: 1,
        lastBroadcast: 'Just now',
      };
      setChannels(prev => [newChannel, ...prev]);
    } else if (activeTab === 'communities') {
      const newCommunity: Community = {
        id: Date.now(),
        name: data.name,
        description: data.description || 'New community',
        members: 1,
        groups: 1,
      };
      setCommunities(prev => [newCommunity, ...prev]);
    } else if (activeTab === 'groups') {
      const newGroup: Group = {
        id: Date.now(),
        name: data.name,
        participants: 1,
        lastActivity: 'Just now',
        admin: 'You',
      };
      setGroups(prev => [newGroup, ...prev]);
    }
  }, [activeTab, contacts]);

  const handleExitGroup = useCallback((groupId: number) => {
    setGroups(prev => prev.filter(g => g.id !== groupId));
    setMobileView('list');
    setSelectedGroupId(null);
  }, []);

  const handleExitCommunity = useCallback((communityId: number) => {
    setCommunities(prev => prev.filter(c => c.id !== communityId));
    setMobileView('list');
    setSelectedCommunityId(null);
  }, []);

  const getUnreadCounts = (): Record<TabType, number> => ({
    chats: contacts.reduce((sum, c) => sum + c.unread, 0),
    channels: 0,
    communities: 0,
    groups: 0,
    settings: 0,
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
            channels={channels}
            selectedId={selectedChannelId}
            onSelect={handleSelectChannel}
          />
        );
      case 'communities':
        return (
          <CommunityList
            communities={communities}
            selectedId={selectedCommunityId}
            onSelect={handleSelectCommunity}
          />
        );
      case 'groups':
        return (
          <GroupList
            groups={groups}
            selectedId={selectedGroupId}
            onSelect={handleSelectGroup}
          />
        );
      case 'settings':
        return (
          <Settings
            profile={profile}
            onUpdateProfile={setProfile}
            onExitGroup={handleExitGroup}
            onExitCommunity={handleExitCommunity}
            groups={groups.map(g => ({ id: g.id, name: g.name }))}
            communities={communities.map(c => ({ id: c.id, name: c.name }))}
          />
        );
    }
  };

  const renderDetailPanel = () => {
    if (activeTab === 'chats' && selectedContact) {
      return (
        <div className="flex flex-col h-full">
          <ChatView
            contact={selectedContact}
            messages={currentMessages}
            onBack={handleBackChat}
            showBack={isMobile}
          />
          <MessageInput onSend={handleSendMessage} disabled={!selectedContact} />
        </div>
      );
    }
    if (activeTab === 'channels' && selectedChannel) {
      return <DetailView type="channel" channel={selectedChannel} onBack={handleBackList} />;
    }
    if (activeTab === 'communities' && selectedCommunity) {
      return <DetailView type="community" community={selectedCommunity} onBack={handleBackList} />;
    }
    if (activeTab === 'groups' && selectedGroup) {
      return <DetailView type="group" group={selectedGroup} onBack={handleBackList} />;
    }
    return null;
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
    const titles: Record<TabType, string> = {
      chats: 'Chats',
      channels: 'Channels',
      communities: 'Communities',
      groups: 'Groups',
      settings: 'Settings',
    };

    return (
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#2F3C43]">
        <h1 className="text-xl font-semibold text-white">{titles[activeTab]}</h1>
        <div className="flex-1" />
        {activeTab !== 'settings' && (
          <button 
            onClick={() => setShowAddModal(true)}
            className="p-2 hover:bg-[#2F3C43] rounded-full transition-colors"
          >
            <svg className="w-6 h-6 text-[#00A884]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        )}
        {activeTab !== 'settings' && (
          <button className="p-2 hover:bg-[#2F3C43] rounded-full transition-colors">
            <svg className="w-6 h-6 text-[#8696A1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        )}
        {activeTab !== 'settings' && (
          <button className="p-2 hover:bg-[#2F3C43] rounded-full transition-colors">
            <svg className="w-6 h-6 text-[#8696A1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
        )}
      </div>
    );
  };

  const renderDetailHeader = () => {
    const activeItem = selectedChannel || selectedCommunity || selectedGroup || selectedContact;
    if (!activeItem) return null;

    const name = (activeItem as Channel).name || (activeItem as Contact).name;

    return (
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#2F3C43]">
        <button 
          onClick={handleBackChat}
          className="p-2 -ml-2 hover:bg-[#2F3C43] rounded-full transition-colors"
        >
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="w-10 h-10 rounded-full bg-[#00A884] flex items-center justify-center text-white font-bold">
          {String(name).charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h2 className="font-semibold text-white truncate">{name}</h2>
        </div>
        <ShareButton 
          type={activeTab === 'chats' ? 'chat' : activeTab === 'channels' ? 'channel' : activeTab === 'communities' ? 'community' : 'group'} 
          item={activeItem}
        />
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
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        type={activeTab}
        onAdd={handleAddNew}
      />
      
      <div className="flex flex-1 min-h-0">
        {showList && (
          <div className={`flex flex-col ${isMobile ? 'flex-1' : activeTab === 'settings' ? 'flex-1' : 'w-[380px] flex-shrink-0'}`}>
            {activeTab !== 'settings' && renderListHeader()}
            {renderListPanel()}
          </div>
        )}

        {showDetail && activeTab !== 'chats' && activeTab !== 'settings' && (
          <div className={`flex flex-col ${isMobile ? 'flex-1' : 'flex-1'} min-w-0`}>
            {renderDetailHeader()}
            {renderDetailPanel() || renderEmptyState()}
          </div>
        )}

        {showDetail && activeTab === 'chats' && selectedContact && (
          <div className={`flex flex-col ${isMobile ? 'flex-1' : 'flex-1'} min-w-0`}>
            {renderDetailHeader()}
            {renderDetailPanel() || renderEmptyState()}
          </div>
        )}

        {!isMobile && mobileView === 'list' && activeTab !== 'settings' && (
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