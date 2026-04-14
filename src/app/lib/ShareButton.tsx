'use client';

import { useState } from 'react';
import type { Channel, Community, Group, Contact, Message } from './types';

interface ShareButtonProps {
  type: 'channel' | 'community' | 'group' | 'chat';
  item: Channel | Community | Group | Contact;
  messages?: Message[];
}

export function ShareButton({ type, item, messages }: ShareButtonProps) {
  const [showMenu, setShowMenu] = useState(false);

  const getShareText = () => {
    if (type === 'channel') {
      const ch = item as Channel;
      return `Check out "${ch.name}" channel on ChatFlow!\n\n${ch.description}\n\nSubscribers: ${ch.subscribers.toLocaleString()}`;
    }
    if (type === 'community') {
      const co = item as Community;
      return `Join "${co.name}" community on ChatFlow!\n\n${co.description}\n\nMembers: ${co.members.toLocaleString()}`;
    }
    if (type === 'group') {
      const gp = item as Group;
      return `Join "${gp.name}" group on ChatFlow!\n\nParticipants: ${gp.participants}`;
    }
    return `Chat with ${(item as Contact).name} on ChatFlow`;
  };

  const handleEmailShare = () => {
    const subject = encodeURIComponent(`Check out ${(item as Channel | Community | Group).name || (item as Contact).name} on ChatFlow`);
    const body = encodeURIComponent(getShareText());
    window.open(`mailto:?subject=${subject}&body=${body}`, '_blank');
    setShowMenu(false);
  };

  const handleCopyLink = () => {
    const link = `${window.location.origin}?${type}=${item.id}`;
    navigator.clipboard.writeText(link);
    setShowMenu(false);
  };

  const handleShareNative = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: (item as Channel | Community | Group).name || (item as Contact).name,
          text: getShareText(),
          url: window.location.origin,
        });
      } catch (err) {
        // User cancelled or error
      }
    }
    setShowMenu(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu(!showMenu)}
        className="p-2 hover:bg-[#2F3C43] rounded-full transition-colors"
      >
        <svg className="w-6 h-6 text-[#8696A1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
        </svg>
      </button>

      {showMenu && (
        <>
          <div 
            className="fixed inset-0 z-10"
            onClick={() => setShowMenu(false)}
          />
          <div className="absolute right-0 top-full mt-2 w-48 bg-[#202C33] rounded-lg shadow-lg border border-[#2F3C43] overflow-hidden z-20">
            <button
              onClick={handleEmailShare}
              className="flex items-center gap-3 w-full px-4 py-3 text-white hover:bg-[#2F3C43] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">Share via Email</span>
            </button>
            
            <button
              onClick={handleCopyLink}
              className="flex items-center gap-3 w-full px-4 py-3 text-white hover:bg-[#2F3C43] transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
              </svg>
              <span className="text-sm">Copy Link</span>
            </button>

            {'share' in navigator && (
              <button
                onClick={handleShareNative}
                className="flex items-center gap-3 w-full px-4 py-3 text-white hover:bg-[#2F3C43] transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                <span className="text-sm">More</span>
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}