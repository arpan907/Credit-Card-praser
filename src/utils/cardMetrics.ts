import {
  COMPARISON_FIELDS,
  type CardComparisonRecord,
  type CardFieldKey,
  type CardType,
  type FieldGroupFilter,
} from '../types/cards.ts';

export type SortOption = 'default' | 'fee-asc' | 'fee-desc' | 'income-asc';

export interface CardFilterState {
  searchQuery: string;
  cardType: 'All' | CardType;
  onlyLounge: boolean;
  onlyFeeWaiver: boolean;
  onlyEmi: boolean;
  selectedCardIds: string[];
  compareOnlySelected: boolean;
  sortBy: SortOption;
}

export interface ComparisonSummary {
  totalCards: number;
  chargeCount: number;
  creditCount: number;
  lowestRenewalFee: number;
  highestRenewalFee: number;
  cardsWithLounge: number;
  cardsWithWaiver: number;
}

export function filterAndSortCards(
  cards: CardComparisonRecord[],
  filters: CardFilterState
): CardComparisonRecord[] {
  const query = filters.searchQuery.trim().toLowerCase();

  const filtered = cards.filter((card) => {
    if (filters.compareOnlySelected && filters.selectedCardIds.length > 0) {
      if (!filters.selectedCardIds.includes(card.id)) {
        return false;
      }
    }
    if (filters.cardType !== 'All' && card.cardType !== filters.cardType) {
      return false;
    }
    if (filters.onlyLounge && !card.hasLoungeAccess) {
      return false;
    }
    if (filters.onlyFeeWaiver && !card.hasFeeWaiver) {
      return false;
    }
    if (filters.onlyEmi && !card.supportsEmi) {
      return false;
    }
    if (!query) {
      return true;
    }
    const searchable = [
      card.cardName,
      card.shortName,
      card.cardType,
      card.eligibilityCriteria,
      card.welcomeBenefits,
      card.fees,
      card.feeWaiver,
      card.milestoneBenefits,
      card.rewardsProgram,
      card.airportLoungeAccess,
      card.complimentaryMemberships,
      card.insuranceCoverage,
      card.emiAvailability,
      card.fuelSurchargeWaiver,
    ]
      .join(' ')
      .toLowerCase();
    return searchable.includes(query);
  });

  const sorted = [...filtered];
  if (filters.sortBy === 'fee-asc') {
    sorted.sort((a, b) => a.renewalFeeNumeric - b.renewalFeeNumeric);
  } else if (filters.sortBy === 'fee-desc') {
    sorted.sort((a, b) => b.renewalFeeNumeric - a.renewalFeeNumeric);
  } else if (filters.sortBy === 'income-asc') {
    sorted.sort((a, b) => a.minSalariedIncomeLakhs - b.minSalariedIncomeLakhs);
  }
  return sorted;
}

export function filterFieldsByGroup(group: FieldGroupFilter) {
  if (group === 'All') {
    return COMPARISON_FIELDS;
  }
  return COMPARISON_FIELDS.filter((field) => field.group === group);
}

export function getCardFieldValue(card: CardComparisonRecord, key: CardFieldKey): string {
  if (key === 'cardName') {
    return `${card.cardName} (${card.cardType})`;
  }
  return card[key];
}

export function computeSummaryStats(cards: CardComparisonRecord[]): ComparisonSummary {
  if (cards.length === 0) {
    return {
      totalCards: 0,
      chargeCount: 0,
      creditCount: 0,
      lowestRenewalFee: 0,
      highestRenewalFee: 0,
      cardsWithLounge: 0,
      cardsWithWaiver: 0,
    };
  }

  let chargeCount = 0;
  let creditCount = 0;
  let lowestRenewalFee = Infinity;
  let highestRenewalFee = -Infinity;
  let cardsWithLounge = 0;
  let cardsWithWaiver = 0;

  for (const card of cards) {
    if (card.cardType === 'Charge Card') {
      chargeCount += 1;
    } else {
      creditCount += 1;
    }
    if (card.renewalFeeNumeric < lowestRenewalFee) {
      lowestRenewalFee = card.renewalFeeNumeric;
    }
    if (card.renewalFeeNumeric > highestRenewalFee) {
      highestRenewalFee = card.renewalFeeNumeric;
    }
    if (card.hasLoungeAccess) {
      cardsWithLounge += 1;
    }
    if (card.hasFeeWaiver) {
      cardsWithWaiver += 1;
    }
  }

  return {
    totalCards: cards.length,
    chargeCount,
    creditCount,
    lowestRenewalFee,
    highestRenewalFee,
    cardsWithLounge,
    cardsWithWaiver,
  };
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function escapeCsvCell(value: string): string {
  const normalized = value.replace(/\r?\n/g, ' ').trim();
  const neutralized = /^[=+\-@]/.test(normalized) ? `'${normalized}` : normalized;
  if (/[",\n\r]/.test(neutralized)) {
    return `"${neutralized.replace(/"/g, '""')}"`;
  }
  return neutralized;
}

export function generateCsvTable(cards: CardComparisonRecord[]): string {
  const headers = [...COMPARISON_FIELDS.map((f) => escapeCsvCell(f.label)), escapeCsvCell('Source URL')];
  const rows = cards.map((card) => [
    ...COMPARISON_FIELDS.map((field) => escapeCsvCell(getCardFieldValue(card, field.key))),
    escapeCsvCell(card.sourceUrl),
  ]);
  return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
}

function escapeMarkdownCell(value: string): string {
  return value.replace(/\|/g, '\\|').replace(/\r?\n/g, ' ').trim();
}

export function generateMarkdownTable(cards: CardComparisonRecord[]): string {
  if (cards.length === 0) {
    return '';
  }
  const headerRow = `| Attribute | ${cards.map((c) => escapeMarkdownCell(c.cardName)).join(' | ')} |`;
  const dividerRow = `| :--- | ${cards.map(() => ':---').join(' | ')} |`;
  const bodyRows = COMPARISON_FIELDS.filter((f) => f.key !== 'cardName').map((field) => {
    const cells = cards.map((card) => escapeMarkdownCell(getCardFieldValue(card, field.key)));
    return `| **${escapeMarkdownCell(field.label)}** | ${cells.join(' | ')} |`;
  });
  return [headerRow, dividerRow, ...bodyRows].join('\n');
}

export function isValidCardUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function matchesSearchTerm(text: string, query: string): boolean {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return false;
  }
  return text.toLowerCase().includes(trimmed);
}
