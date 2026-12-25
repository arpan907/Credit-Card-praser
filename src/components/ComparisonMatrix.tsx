import { ArrowUpRight } from 'lucide-react';
import type { CardComparisonRecord, FieldDefinition } from '../types/cards';
import { getCardFieldValue, matchesSearchTerm } from '../utils/cardMetrics';
import { CardMiniature } from './CardMiniature';

interface ComparisonMatrixProps {
  cards: CardComparisonRecord[];
  fields: FieldDefinition[];
  searchQuery: string;
  selectedCardIds: string[];
  onToggleSelect: (cardId: string) => void;
  onInspectCard: (card: CardComparisonRecord) => void;
}

export function ComparisonMatrix({
  cards,
  fields,
  searchQuery,
  selectedCardIds,
  onToggleSelect,
  onInspectCard,
}: ComparisonMatrixProps) {
  const attributeRows = fields.filter((field) => field.key !== 'cardName');

  return (
    <div className="overflow-hidden border border-[#E2E8F0] bg-white">
      <div className="table-scroll overflow-x-auto">
        <table className="w-full min-w-[1160px] table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-[#CBD5E1] bg-[#F8FAFC]">
              <th
                scope="col"
                className="sticky left-0 z-20 w-[184px] border-r border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-3.5 align-bottom"
              >
                <div className="font-display text-xs font-semibold text-[#0F172A]">
                  Comparison Attribute
                </div>
                <div className="mt-1 text-[11px] font-normal text-[#64748B]">
                  {fields.length} field{fields.length === 1 ? '' : 's'} · {cards.length} card{cards.length === 1 ? '' : 's'}
                </div>
              </th>
              {cards.map((card) => {
                const isSelected = selectedCardIds.includes(card.id);
                return (
                  <th
                    key={card.id}
                    scope="col"
                    className={`border-r border-[#E2E8F0] px-3.5 py-3.5 align-top last:border-r-0 ${
                      isSelected ? 'bg-[#F0F7FF]' : 'bg-[#F8FAFC]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <CardMiniature theme={card.accentTheme} label={card.shortName} size="sm" />
                      <label className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-normal text-[#475569]">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => onToggleSelect(card.id)}
                          aria-label={`Select ${card.cardName} to compare`}
                          className="h-3.5 w-3.5 rounded border-[#CBD5E1] text-[#006FCF] focus:ring-[#006FCF]"
                        />
                        <span>Pin</span>
                      </label>
                    </div>
                    <button
                      type="button"
                      onClick={() => onInspectCard(card)}
                      className="mt-2.5 block w-full truncate text-left font-display text-[13px] font-semibold leading-snug text-[#0F172A] transition-colors hover:text-[#006FCF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006FCF]"
                    >
                      {card.shortName}
                    </button>
                    <div className="mt-0.5 text-[11px] font-normal text-[#64748B]">
                      {card.cardType}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-1.5 border-t border-[#E2E8F0] pt-2">
                      <span className="truncate font-mono text-[11px] font-medium text-[#0F172A] tabular-nums whitespace-nowrap">
                        {card.feeShort}
                      </span>
                      <a
                        href={card.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open official page for ${card.cardName}`}
                        className="inline-flex items-center gap-0.5 text-[11px] font-medium text-[#006FCF] hover:underline whitespace-nowrap shrink-0"
                      >
                        Source
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {attributeRows.map((field, rowIdx) => (
              <tr
                key={field.key}
                className={`border-b border-[#E2E8F0] last:border-b-0 ${
                  rowIdx % 2 === 1 ? 'bg-[#FCFDFE]' : 'bg-white'
                } transition-colors hover:bg-[#F1F5F9]/60`}
              >
                <th
                  scope="row"
                  className={`sticky left-0 z-10 w-[184px] border-r border-[#E2E8F0] px-3.5 py-3 align-top ${
                    rowIdx % 2 === 1 ? 'bg-[#FCFDFE]' : 'bg-white'
                  }`}
                >
                  <div className="font-display text-[12px] font-semibold leading-snug text-[#0F172A]">
                    {field.label}
                  </div>
                  <div className="mt-1 text-[10.5px] font-normal leading-relaxed text-[#64748B]">
                    {field.group}
                  </div>
                </th>
                {cards.map((card) => {
                  const value = getCardFieldValue(card, field.key);
                  const isMatch = matchesSearchTerm(value, searchQuery);
                  const isSelected = selectedCardIds.includes(card.id);
                  const isMonoHeavy = field.key === 'fees';

                  return (
                    <td
                      key={`${card.id}-${field.key}`}
                      className={`border-r border-[#E2E8F0] px-3.5 py-3 align-top text-[12px] leading-[1.52] text-[#334155] last:border-r-0 ${
                        isMatch
                          ? 'bg-[#FEF9C3]/70 text-[#0F172A]'
                          : isSelected
                          ? 'bg-[#F0F7FF]/50'
                          : ''
                      } ${isMonoHeavy ? 'tabular-nums' : ''}`}
                    >
                      {value}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
