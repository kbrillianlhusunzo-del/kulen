'use client';

import { Community } from './types';

interface CommunityListProps {
  communities: Community[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function CommunityList({ communities, selectedId, onSelect }: CommunityListProps) {
  const formatMembers = (num: number) => {
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar">
      {communities.map((community) => (
        <div
          key={community.id}
          onClick={() => onSelect(community.id)}
          className={`flex items-center gap-3 px-3 py-3 cursor-pointer transition-colors ${
            selectedId === community.id
              ? 'bg-[#2A3B42] border-l-4 border-[#00A884]'
              : 'hover:bg-[#2F3C43]'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00A884] to-[#00D4AA] flex items-center justify-center text-white text-xl font-bold">
            {community.name.charAt(0)}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-white truncate">{community.name}</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-[#667781]">
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                {formatMembers(community.members)} members
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {community.groups} groups
              </span>
            </div>
            <p className="text-sm text-[#667781] truncate mt-1">{community.description}</p>
          </div>
          
          <svg className="w-5 h-5 text-[#667781]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      ))}
    </div>
  );
}