'use client';

import { Channel, Community, Group } from './types';

type DetailType = 'channel' | 'community' | 'group';

interface DetailViewProps {
  type: DetailType;
  channel?: Channel;
  community?: Community;
  group?: Group;
  onBack: () => void;
}

export function DetailView({ type, channel, community, group, onBack }: DetailViewProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getTitle = () => {
    if (type === 'channel') return channel?.name;
    if (type === 'community') return community?.name;
    return group?.name;
  };

  const detail = channel || community || group;
  if (!detail) return null;

  return (
    <div className="flex flex-col h-full bg-[#111B21]">
      <div className="flex items-center gap-3 px-4 py-3 border-b border-[#2F3C43]">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 hover:bg-[#2F3C43] rounded-full transition-colors"
        >
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        
        <div className="w-10 h-10 rounded-full bg-[#00A884] flex items-center justify-center text-white font-bold">
          {String(getTitle()).charAt(0)}
        </div>
        
        <div className="flex-1 min-w-0">
          <h2 className="font-semibold text-white truncate">{getTitle()}</h2>
          <p className="text-xs text-[#53B9F5]">
            {type === 'channel' && `${formatNumber(channel!.subscribers)} subscribers`}
            {type === 'community' && `${formatNumber(community!.members)} members • ${community!.groups} groups`}
            {type === 'group' && `${group!.participants} participants`}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <div className="bg-[#202C33] rounded-lg p-4 mb-4">
          <h3 className="text-[#8696A1] text-sm mb-2">
            {type === 'channel' && 'Description'}
            {type === 'community' && 'About'}
            {type === 'group' && 'Group Info'}
          </h3>
          <p className="text-white">
            {type === 'channel' && channel?.description}
            {type === 'community' && community?.description}
            {type === 'group' && `Created by ${group?.admin}`}
          </p>
        </div>

        {type === 'channel' && (
          <div className="bg-[#202C33] rounded-lg p-4">
            <h3 className="text-[#8696A1] text-sm mb-2">Statistics</h3>
            <div className="flex justify-between text-white">
              <span>Subscribers</span>
              <span className="text-[#00A884]">{formatNumber(channel!.subscribers)}</span>
            </div>
            <div className="flex justify-between text-white mt-2">
              <span>Last Broadcast</span>
              <span>{channel!.lastBroadcast}</span>
            </div>
          </div>
        )}

        {type === 'community' && (
          <div className="bg-[#202C33] rounded-lg p-4">
            <h3 className="text-[#8696A1] text-sm mb-2">Statistics</h3>
            <div className="flex justify-between text-white">
              <span>Members</span>
              <span className="text-[#00A884]">{formatNumber(community!.members)}</span>
            </div>
            <div className="flex justify-between text-white mt-2">
              <span>Groups</span>
              <span>{community!.groups}</span>
            </div>
          </div>
        )}

        {type === 'group' && (
          <div className="bg-[#202C33] rounded-lg p-4">
            <h3 className="text-[#8696A1] text-sm mb-2">Details</h3>
            <div className="flex justify-between text-white">
              <span>Participants</span>
              <span className="text-[#00A884]">{group!.participants}</span>
            </div>
            <div className="flex justify-between text-white mt-2">
              <span>Admin</span>
              <span>{group!.admin}</span>
            </div>
            <div className="flex justify-between text-white mt-2">
              <span>Last Activity</span>
              <span>{group!.lastActivity}</span>
            </div>
          </div>
        )}
      </div>

      <div className="px-4 py-3 border-t border-[#2F3C43]">
        <button className="w-full py-3 bg-[#00A884] text-white font-semibold rounded-lg hover:bg-[#00A884]/90 transition-colors">
          {type === 'channel' && 'Subscribe'}
          {type === 'community' && 'Join Community'}
          {type === 'group' && 'Open Chat'}
        </button>
      </div>
    </div>
  );
}