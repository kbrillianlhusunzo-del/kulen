'use client';

import { useState, FormEvent } from 'react';
import type { TabType } from './types';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: TabType;
  onAdd: (data: { name: string; description?: string }) => void;
}

export function Modal({ isOpen, onClose, type, onAdd }: ModalProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd({ name: name.trim(), description: description.trim() });
      setName('');
      setDescription('');
      onClose();
    }
  };

  const titles: Record<TabType, string> = {
    chats: 'New Chat',
    channels: 'New Channel',
    communities: 'New Community',
    groups: 'New Group',
    settings: 'Settings',
  };

  const placeholders: Record<TabType, string> = {
    chats: 'Enter phone number or name',
    channels: 'Channel name',
    communities: 'Community name',
    groups: 'Group name',
    settings: '',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
      />
      <div className="relative bg-[#202C33] rounded-lg w-full max-w-md mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#2F3C43]">
          <h2 className="text-lg font-semibold text-white">{titles[type]}</h2>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-[#2F3C43] rounded-full transition-colors"
          >
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={placeholders[type]}
            className="w-full px-4 py-3 bg-[#111B21] text-white placeholder-[#667781] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A884]"
            autoFocus
          />
          
          {(type === 'channels' || type === 'communities') && (
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description (optional)"
              className="w-full px-4 py-3 mt-3 bg-[#111B21] text-white placeholder-[#667781] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00A884] resize-none"
              rows={2}
            />
          )}

          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full mt-4 py-3 bg-[#00A884] text-white font-semibold rounded-lg hover:bg-[#00A884]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {type === 'chats' ? 'Start Chat' : type === 'channels' ? 'Create Channel' : type === 'communities' ? 'Create Community' : 'Create Group'}
          </button>
        </form>
      </div>
    </div>
  );
}