import { ArrowUpRight } from 'lucide-react';
import type { CardComparisonRecord, GroundedSource } from '../types/cards';

interface SourcesSectionProps {
  cards: CardComparisonRecord[];
  groundedSources: GroundedSource[];
}

export function SourcesSection({ cards, groundedSources }: SourcesSectionProps) {
  return (
    <section id="sources" className="mt-10 border-t border-[#E2E8F0] pt-8">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 className="font-display text-base font-semibold text-[#0F172A]">
          Official Card URLs & Sources
        </h2>
        <p className="text-[12px] text-[#64748B]">
          Verify issuer terms directly before applying; fees exclude applicable GST unless stated.
        </p>
      </div>

      <div className="mt-4 overflow-hidden border border-[#E2E8F0] bg-white">
        <div className="divide-y divide-[#E2E8F0]">
          {cards.map((card) => (
            <div
              key={card.id}
              className="flex flex-col justify-between gap-2 px-4 py-3 text-[12.5px] sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <span className="font-medium text-[#0F172A]">{card.cardName}</span>
                <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#64748B]">{card.cardType}</span>
                <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#64748B]">{card.lastVerifiedLabel}</span>
              </div>
              <a
                href={card.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#006FCF] hover:underline whitespace-nowrap shrink-0"
              >
                Official Page
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {groundedSources.length > 0 && (
        <div className="mt-5">
          <h3 className="font-display text-[13px] font-semibold text-[#0F172A]">
            Live Google Search Citations ({groundedSources.length})
          </h3>
          <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {groundedSources.map((src) => (
              <li
                key={src.url}
                className="border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-[12px]"
              >
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start justify-between gap-2 font-medium text-[#006FCF] hover:underline"
                >
                  <span className="line-clamp-1">{src.title || src.url}</span>
                  <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0" />
                </a>
                <div className="mt-0.5 truncate font-mono text-[10.5px] text-[#64748B]">
                  {src.url}
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
