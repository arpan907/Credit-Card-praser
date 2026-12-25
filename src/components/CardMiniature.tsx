import type { CardComparisonRecord } from '../types/cards';

interface CardMiniatureProps {
  theme: CardComparisonRecord['accentTheme'];
  label: string;
  size?: 'sm' | 'lg';
}

const THEME_STYLES: Record<
  CardComparisonRecord['accentTheme'],
  { bg: string; chip: string; text: string; border: string; accent: string }
> = {
  platinum: {
    bg: 'bg-gradient-to-br from-[#CBD5E1] via-[#E2E8F0] to-[#94A3B8]',
    chip: 'bg-[#F8FAFC]/80 border-[#64748B]/40',
    text: 'text-[#0F172A]',
    border: 'border-[#94A3B8]/80',
    accent: 'bg-[#334155]/20',
  },
  'platinum-travel': {
    bg: 'bg-gradient-to-br from-[#1E3A5F] via-[#3B6491] to-[#172D4A]',
    chip: 'bg-[#E2E8F0]/80 border-[#CBD5E1]/60',
    text: 'text-white',
    border: 'border-[#1E3A5F]/60',
    accent: 'bg-white/15',
  },
  gold: {
    bg: 'bg-gradient-to-br from-[#B8860B] via-[#E5C158] to-[#9A6F08]',
    chip: 'bg-[#FEF3C7]/85 border-[#92400E]/35',
    text: 'text-[#1C1917]',
    border: 'border-[#A16207]/50',
    accent: 'bg-[#78350F]/15',
  },
  mrcc: {
    bg: 'bg-gradient-to-br from-[#0F4C81] via-[#006FCF] to-[#002663]',
    chip: 'bg-[#E2E8F0]/85 border-[#93C5FD]/60',
    text: 'text-white',
    border: 'border-[#002663]/50',
    accent: 'bg-white/15',
  },
  'smart-earn': {
    bg: 'bg-gradient-to-br from-[#1E293B] via-[#334155] to-[#0F172A]',
    chip: 'bg-[#94A3B8]/60 border-[#E2E8F0]/50',
    text: 'text-white',
    border: 'border-[#334155]/60',
    accent: 'bg-[#38BDF8]/25',
  },
  'platinum-reserve': {
    bg: 'bg-gradient-to-br from-[#3F3F46] via-[#52525B] to-[#18181B]',
    chip: 'bg-[#E4E4E7]/85 border-[#A1A1AA]/60',
    text: 'text-[#FAFAFA]',
    border: 'border-[#27272A]/70',
    accent: 'bg-white/15',
  },
  custom: {
    bg: 'bg-gradient-to-br from-[#002663] via-[#004A99] to-[#0F172A]',
    chip: 'bg-[#E2E8F0]/80 border-[#93C5FD]/60',
    text: 'text-white',
    border: 'border-[#002663]/50',
    accent: 'bg-white/15',
  },
};

export function CardMiniature({ theme, label, size = 'sm' }: CardMiniatureProps) {
  const style = THEME_STYLES[theme];

  if (size === 'lg') {
    return (
      <div
        className={`relative flex h-[116px] w-[184px] shrink-0 flex-col justify-between overflow-hidden rounded-lg border p-3.5 shadow-sm ${style.bg} ${style.border} ${style.text}`}
        aria-hidden="true"
      >
        <div className={`pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full ${style.accent}`} />
        <div className="flex items-center justify-between">
          <span className="font-display text-[10px] font-semibold tracking-[0.14em] uppercase opacity-90">
            AMEX
          </span>
          <span className="font-mono text-[9px] tracking-wider opacity-75">INDIA</span>
        </div>
        <div className={`h-5 w-7 rounded-[3px] border ${style.chip}`} />
        <div className="truncate font-display text-[11px] font-semibold tracking-tight opacity-95">
          {label}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-[28px] w-[44px] shrink-0 flex-col justify-between overflow-hidden rounded-[4px] border p-1 ${style.bg} ${style.border}`}
      aria-hidden="true"
    >
      <div className={`pointer-events-none absolute -right-2 -top-2 h-6 w-6 rounded-full ${style.accent}`} />
      <div className={`h-[6px] w-[9px] rounded-[1px] border ${style.chip}`} />
      <div className={`h-[2px] w-4 rounded-full opacity-55 ${style.text === 'text-white' || style.text === 'text-[#FAFAFA]' ? 'bg-white' : 'bg-[#0F172A]'}`} />
    </div>
  );
}
