import React from 'react';

interface PeerlessSectionTitleProps {
  subtitle: string;
  title: string;
  alignment?: 'left' | 'center';
  light?: boolean;
}

export const PeerlessSectionTitle: React.FC<PeerlessSectionTitleProps> = ({
  subtitle,
  title,
  alignment = 'left',
  light = false
}) => {
  return (
    <div className={`space-y-1 ${alignment === 'center' ? 'text-center' : 'text-left'}`}>
      <p className={`font-bold text-xs sm:text-sm uppercase tracking-wider inline-flex items-center gap-1.5 ${
        light ? 'text-emerald-300' : 'text-[#B90808]'
      }`}>
        <span>{subtitle}</span>
        <svg width="43" height="8" viewBox="0 0 43 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block shrink-0">
          <path
            d="M35 4C35 6.20914 36.7909 8 39 8C41.2091 8 43 6.20914 43 4C43 1.79086 41.2091 0 39 0C36.7909 0 35 1.79086 35 4ZM0 4.75H39V3.25H0V4.75Z"
            fill={light ? '#10B981' : '#B90808'}
          />
        </svg>
      </p>
      <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight ${
        light ? 'text-white' : 'text-[#0F387A]'
      }`}>
        {title}
      </h2>
    </div>
  );
};
