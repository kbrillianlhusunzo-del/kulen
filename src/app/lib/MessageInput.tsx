'use client';

import { useState, KeyboardEvent } from 'react';

interface MessageInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export function MessageInput({ onSend, disabled }: MessageInputProps) {
  const [text, setText] = useState('');

  const handleSend = () => {
    if (text.trim() && !disabled) {
      onSend(text.trim());
      setText('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex items-center gap-2 px-4 py-3 bg-[#0D1117]">
      <button className="p-2 hover:bg-[#2F3C43] rounded-full transition-colors">
        <svg className="w-6 h-6 text-[#8696A1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>
      
      <button className="p-2 hover:bg-[#2F3C43] rounded-full transition-colors">
        <svg className="w-6 h-6 text-[#8696A1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
        </svg>
      </button>
      
      <div className="flex-1">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          disabled={disabled}
          rows={1}
          className="w-full px-4 py-2.5 bg-[#202C33] text-white placeholder-[#667781] rounded-full resize-none focus:outline-none focus:ring-2 focus:ring-[#00A884] disabled:opacity-50"
          style={{ minHeight: '42px', maxHeight: '120px' }}
        />
      </div>
      
      <button
        onClick={handleSend}
        disabled={!text.trim() || disabled}
        className={`p-3 rounded-full transition-colors ${
          text.trim() && !disabled
            ? 'bg-[#00A884] hover:bg-[#00A884]/90'
            : 'bg-[#202C33]'
        }`}
      >
        <svg className={`w-5 h-5 ${text.trim() && !disabled ? 'text-white' : 'text-[#667781]'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      </button>
    </div>
  );
}