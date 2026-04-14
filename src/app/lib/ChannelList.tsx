'use client';

import { Channel } from './types';
import { Avatar } from './Avatar';

interface ChannelListProps {
  channels: Channel[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function ChannelList({ channels, selectedId, onSelect }: ChannelListProps) {
  const formatSubscribers = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar">
      {channels.map((channel) => (
        <div
          key={channel.id}
          onClick={() => onSelect(channel.id)}
          className={`flex items-center gap-3 px-3 py-3 cursor-pointer transition-colors ${
            selectedId === channel.id
              ? 'bg-[#2A3B42] border-l-4 border-[#00A884]'
              : 'hover:bg-[#2F3C43]'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-[#00A884] flex items-center justify-center text-white text-xl font-bold">
            {channel.name.charAt(0)}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-white truncate">{channel.name}</span>
              <span className="text-xs text-[#8696A1]">{channel.lastBroadcast}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#667781] truncate">{channel.description}</span>
              <div className="flex items-center gap-1 text-xs text-[#53B9F5]">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.828 1.366a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.113 6.113l.774-1.548a1 1 0 011.059-.54l1.365.828a1 1 0 01.837.986V17a1 1 0 01-1 1h-2C7.716 18 2 12.284 2 5V3z" />
                </svg>
                <span>{formatSubscribers(channel.subscribers)}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}