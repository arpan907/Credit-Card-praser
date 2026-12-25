import { ArrowUpRight } from 'lucide-react';
import type { CardComparisonRecord, FieldDefinition } from '../types/cards';
import { getCardFieldValue, matchesSearchTerm } from '../utils/cardMetrics';
import { CardMiniature } from './CardMiniature';

interface SpreadsheetTableProps {
  cards: CardComparisonRecord[];
  fields: FieldDefinition[];
  searchQuery: string;
  selectedCardIds: string[];
  onToggleSelect: (cardId: string) => void;
  onInspectCard: (card: CardComparisonRecord) => void;
}

export function SpreadsheetTable({
  cards,
  fields,
  searchQuery,
  selectedCardIds,
  onToggleSelect,
  onInspectCard,
}: SpreadsheetTableProps) {
  return (
    <div className="overflow-hidden border border-[#E2E8F0] bg-white">
      <div className="table-scroll overflow-x-auto">
        <table className="w-full min-w-[2400px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#CBD5E1] bg-[#F8FAFC]">
              {fields.map((field, index) => (
                <th
                  key={field.key}
                  scope="col"
                  className={`${
                    index === 0
                      ? 'sticky left-0 z-20 w-[230px] min-w-[230px] border-r border-[#CBD5E1] bg-[#F8FAFC]'
                      : 'min-w-[220px] border-r border-[#E2E8F0]'
                  } px-3.5 py-3 align-bottom font-display text-[12px] font-semibold text-[#0F172A] last:border-r-0`}
                >
                  <div>{field.label}</div>
                </th>
              ))}
              <th
                scope="col"
                className="min-w-[100px] px-3.5 py-3 align-bottom font-display text-[12px] font-semibold text-[#0F172A]"
              >
                Official URL
              </th>
            </tr>
          </thead>
          <tbody>
            {cards.map((card, rowIdx) => {
              const isSelected = selectedCardIds.includes(card.id);
              const rowBg = isSelected
                ? 'bg-[#F0F7FF]'
                : rowIdx % 2 === 1
                ? 'bg-[#FCFDFE]'
                : 'bg-white';

              return (
                <tr
                  key={card.id}
                  className={`border-b border-[#E2E8F0] last:border-b-0 ${rowBg} transition-colors hover:bg-[#F1F5F9]/70`}
                >
                  {fields.map((field, colIdx) => {
                    if (field.key === 'cardName') {
                      return (
                        <th
                          key={`${card.id}-${field.key}`}
                          scope="row"
                          className={`sticky left-0 z-10 border-r border-[#CBD5E1] px-3.5 py-3.5 align-top ${rowBg}`}
                        >
                          <div className="flex items-start gap-2.5">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              onChange={() => onToggleSelect(card.id)}
                              aria-label={`Select ${card.cardName} to compare`}
                              className="mt-1 h-3.5 w-3.5 rounded border-[#CBD5E1] text-[#006FCF] focus:ring-[#006FCF]"
                            />
                            <div className="min-w-0">
                              <div className="mb-1.5">
                                <CardMiniature theme={card.accentTheme} label={card.shortName} size="sm" />
                              </div>
                              <button
                                type="button"
                                onClick={() => onInspectCard(card)}
                                className="text-left font-display text-[13px] font-semibold leading-snug text-[#0F172A] hover:text-[#006FCF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006FCF]"
                              >
                                {card.cardName}
                              </button>
                              <div className="mt-0.5 text-[11px] font-normal text-[#64748B]">
                                {card.cardType} · {card.feeShort}
                              </div>
                            </div>
                          </div>
                        </th>
                      );
                    }

                    const value = getCardFieldValue(card, field.key);
                    const isMatch = matchesSearchTerm(value, searchQuery);
                    return (
                      <td
                        key={`${card.id}-${field.key}`}
                        className={`border-r border-[#E2E8F0] px-3.5 py-3.5 align-top text-[12px] leading-[1.55] text-[#334155] ${
                          isMatch ? 'bg-[#FEF9C3]/70 text-[#0F172A]' : ''
                        } ${field.key === 'fees' ? 'tabular-nums' : ''} ${
                          colIdx === fields.length - 1 ? '' : ''
                        }`}
                      >
                        {value}
                      </td>
                    );
                  })}
                  <td className="px-3.5 py-3.5 align-top">
                    <a
                      href={card.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12px] font-medium text-[#006FCF] hover:underline whitespace-nowrap"
                    >
                      View
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
