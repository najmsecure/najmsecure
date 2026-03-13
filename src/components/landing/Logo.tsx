import React from 'react';

interface LogoProps {
  className?: string;
  withText?: boolean;
  light?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "w-8 h-8", withText = false, light = false }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="w-8 h-8 shrink-0">
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Outer Square Diamond */}
          <path
            d="M50 5L95 50L50 95L5 50L50 5Z"
            stroke="currentColor"
            strokeWidth="3"
            className="text-primary"
          />
          {/* Inner Diamond */}
          <path
            d="M50 20L80 50L50 80L20 50L50 20Z"
            stroke="currentColor"
            strokeWidth="2"
            className="text-primary opacity-40"
          />
          {/* Four Pointed Star Sparkle */}
          <path
            d="M50 25C50 25 52 48 75 50C52 52 50 75 50 75C50 75 48 52 25 50C48 48 50 25 50 25Z"
            fill="currentColor"
            className="text-primary"
          />
          {/* Circuit Board Connecting Lines */}
          <path d="M35 35L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-primary" />
          <path d="M65 35L80 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-primary" />
          <path d="M35 65L20 80" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-primary" />
          <path d="M65 65L80 80" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-primary" />
          
          {/* Small Connector Dots */}
          <circle cx="20" cy="20" r="3" fill="currentColor" className="text-primary" />
          <circle cx="80" cy="20" r="3" fill="currentColor" className="text-primary" />
          <circle cx="20" cy="80" r="3" fill="currentColor" className="text-primary" />
          <circle cx="80" cy="80" r="3" fill="currentColor" className="text-primary" />
        </svg>
      </div>
      {withText && (
        <div className="flex flex-col -space-y-0.5">
          <span className={`text-xl font-display font-bold tracking-tighter leading-none ${light || true ? 'text-white' : 'text-foreground'}`}>
            NajmSecure
          </span>
          <span className={`text-[7px] font-bold tracking-[0.1em] uppercase ${light || true ? 'text-primary' : 'text-primary'}`}>
            TECHNOLOGY
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
