import React from 'react';

/**
 * Returns color configurations for Lotto balls according to standard rules:
 * 1-10: Yellow (#FBC400)
 * 11-20: Blue (#69C8F2)
 * 21-30: Red (#FF7272)
 * 31-40: Gray (#AAAAAA)
 * 41-45: Green (#B0D840)
 */
export function getBallColorInfo(number) {
  const num = Number(number);
  if (num >= 1 && num <= 10) {
    return {
      bg: '#FBC400',
      text: '#1E293B',
      border: '#EAB308',
      name: 'yellow'
    };
  } else if (num >= 11 && num <= 20) {
    return {
      bg: '#69C8F2',
      text: '#0F172A',
      border: '#38BDF8',
      name: 'blue'
    };
  } else if (num >= 21 && num <= 30) {
    return {
      bg: '#FF7272',
      text: '#FFFFFF',
      border: '#EF4444',
      name: 'red'
    };
  } else if (num >= 31 && num <= 40) {
    return {
      bg: '#AAAAAA',
      text: '#FFFFFF',
      border: '#9CA3AF',
      name: 'gray'
    };
  } else if (num >= 41 && num <= 45) {
    return {
      bg: '#B0D840',
      text: '#0F172A',
      border: '#84CC16',
      name: 'green'
    };
  }
  return {
    bg: '#475569',
    text: '#FFFFFF',
    border: '#64748B',
    name: 'slate'
  };
}

export function LottoBall({ 
  number, 
  size = 'md', 
  isFixed = false, 
  isExcluded = false, 
  count = null,
  onClick = null,
  selectedMode = null, // 'fix' | 'exclude' | null
  className = ''
}) {
  const colorInfo = getBallColorInfo(number);
  const formattedNumber = String(number).padStart(2, '0');

  // Size variations
  const sizeClasses = {
    sm: 'w-7 h-7 text-xs font-bold',
    md: 'w-10 h-10 text-sm font-extrabold',
    lg: 'w-12 h-12 text-base font-extrabold',
    xl: 'w-14 h-14 text-lg font-black'
  }[size] || 'w-10 h-10 text-sm font-extrabold';

  const opacityClass = isExcluded ? 'opacity-40 grayscale-[40%]' : 'opacity-100';

  return (
    <div className="relative inline-flex flex-col items-center group">
      <button
        type="button"
        onClick={onClick}
        disabled={!onClick}
        className={`
          relative flex items-center justify-center rounded-full ball-shadow
          transition-all duration-200 transform hover:scale-110 active:scale-95
          ${sizeClasses}
          ${opacityClass}
          ${isFixed ? 'ring-4 ring-amber-400 ring-offset-2 ring-offset-slate-900 scale-105' : ''}
          ${isExcluded ? 'ring-2 ring-rose-500 ring-offset-1 ring-offset-slate-900' : ''}
          ${onClick ? 'cursor-pointer' : 'cursor-default'}
          ${className}
        `}
        style={{
          backgroundColor: colorInfo.bg,
          color: colorInfo.text,
        }}
      >
        {/* Shine highlight */}
        <span className="absolute top-1 left-2.5 w-2 h-1.5 bg-white/60 rounded-full blur-[0.5px]"></span>
        
        {formattedNumber}

        {/* Status badges */}
        {isFixed && (
          <span className="absolute -top-1.5 -right-1.5 bg-amber-400 text-slate-900 w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-extrabold shadow-md border border-amber-200">
            ★
          </span>
        )}

        {isExcluded && (
          <span className="absolute -top-1.5 -right-1.5 bg-rose-600 text-white w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-extrabold shadow-md border border-rose-300">
            ✕
          </span>
        )}
      </button>

      {/* Optional count display */}
      {count !== null && (
        <span className="mt-1 text-[11px] font-semibold text-slate-400">
          {count}회
        </span>
      )}
    </div>
  );
}
