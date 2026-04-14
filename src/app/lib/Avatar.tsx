'use client';

interface AvatarProps {
  name: string;
  online?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function Avatar({ name, online, size = 'md' }: AvatarProps) {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const sizeClasses = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-14 h-14 text-lg',
  };

  return (
    <div className="relative flex-shrink-0">
      <div
        className={`${sizeClasses[size]} rounded-full bg-[#00A884] flex items-center justify-center text-white font-semibold`}
      >
        {initials}
      </div>
      {online !== undefined && (
        <span
          className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#111B21] ${
            online ? 'bg-[#53B9F5]' : 'bg-[#667781]'
          }`}
        />
      )}
    </div>
  );
}