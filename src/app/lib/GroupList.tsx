'use client';

import { Group } from './types';

interface GroupListProps {
  groups: Group[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

export function GroupList({ groups, selectedId, onSelect }: GroupListProps) {
  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar">
      {groups.map((group) => (
        <div
          key={group.id}
          onClick={() => onSelect(group.id)}
          className={`flex items-center gap-3 px-3 py-3 cursor-pointer transition-colors ${
            selectedId === group.id
              ? 'bg-[#2A3B42] border-l-4 border-[#00A884]'
              : 'hover:bg-[#2F3C43]'
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#667781] to-[#8696A1] flex items-center justify-center text-white text-xl font-bold">
            {group.name.charAt(0)}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-white truncate">{group.name}</span>
              <span className="text-xs text-[#8696A1]">{group.lastActivity}</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-[#667781]">
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {group.participants} participants
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3 h-3 text-[#00A884]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 13c2.21 0 4.152.509 5.879 1.404M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a2 2 0 11-4 0 2 2 0 014 0zM7.188 7.188A9.塘9.937 0 0112 5c2.21 0 4.152.509 5.879 1.404" />
                </svg>
                Admin: {group.admin}
              </span>
            </div>
          </div>
          
          <svg className="w-5 h-5 text-[#667781]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      ))}
    </div>
  );
}