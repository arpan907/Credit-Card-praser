import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { COMPARISON_FIELDS, type CardComparisonRecord } from '../types/cards';
import { getCardFieldValue } from '../utils/cardMetrics';
import { CardMiniature } from './CardMiniature';

interface CardDetailDrawerProps {
  card: CardComparisonRecord | null;
  onClose: () => void;
}

export function CardDetailDrawer({ card, onClose }: CardDetailDrawerProps) {
  useEffect(() => {
    if (!card) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [card, onClose]);

  if (!card) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0F172A]/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="card-drawer-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[580px] flex-col border-l border-[#E2E8F0] bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 py-5">
          <div className="min-w-0">
            <div className="text-[11px] font-medium text-[#64748B]">
              {card.cardType} · {card.lastVerifiedLabel}
            </div>
            <h2
              id="card-drawer-title"
              className="mt-1 font-display text-lg font-semibold leading-snug text-[#0F172A]"
            >
              {card.cardName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close card details"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#475569] transition-colors hover:bg-[#F1F5F9] hover:text-[#0F172A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006FCF]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="table-scroll flex-1 overflow-y-auto px-6 py-5">
          <div className="flex flex-col gap-5 border-b border-[#E2E8F0] pb-5 sm:flex-row sm:items-center">
            <CardMiniature theme={card.accentTheme} label={card.shortName} size="lg" />
            <div className="grid flex-1 grid-cols-1 gap-3 text-[13px]">
              <div>
                <div className="text-[11px] font-medium text-[#64748B]">Annual Fee</div>
                <div className="mt-0.5 font-mono font-medium text-[#0F172A] tabular-nums">
                  {card.feeShort}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#64748B]">Income Threshold</div>
                <div className="mt-0.5 font-medium text-[#0F172A]">{card.incomeShort}</div>
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#64748B]">Airport Lounges</div>
                <div className="mt-0.5 font-medium text-[#0F172A]">{card.loungeShort}</div>
              </div>
            </div>
          </div>

          <dl className="divide-y divide-[#E2E8F0]">
            {COMPARISON_FIELDS.filter((f) => f.key !== 'cardName').map((field) => (
              <div key={field.key} className="py-4">
                <dt className="flex items-baseline justify-between gap-3">
                  <span className="font-display text-[13px] font-semibold text-[#0F172A]">
                    {field.label}
                  </span>
                  <span className="text-[11px] text-[#64748B] whitespace-nowrap">{field.group}</span>
                </dt>
                <dd
                  className={`mt-1.5 text-[13px] leading-[1.6] text-[#334155] ${
                    field.key === 'fees' ? 'tabular-nums' : ''
                  }`}
                >
                  {getCardFieldValue(card, field.key)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4">
          <a
            href={card.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#006FCF] hover:underline"
          >
            Open official product page
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-[13px] font-medium text-[#0F172A] transition-colors hover:bg-[#F1F5F9] whitespace-nowrap"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
