import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const EECLogo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const sizeClass =
    size === 'sm'
      ? 'h-8 w-8 object-contain scale-110'
      : size === 'lg'
      ? 'h-16 sm:h-20 lg:h-24 w-auto object-contain'
      : 'h-12 sm:h-16 lg:h-20 w-auto object-contain';

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/eec-logo.png"
        alt="EEC — Eluru Entrepreneur Community"
        className={sizeClass}
      />
    </span>
  );
};
