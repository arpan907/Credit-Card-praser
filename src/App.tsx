import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Loader2,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Table2,
  Columns3,
  AlertCircle,
  X,
} from 'lucide-react';
import { AMEX_CARDS_DATA } from './data/amexCards';
import type {
  CardComparisonRecord,
  CardType,
  FieldGroupFilter,
  GroundedSource,
} from './types/cards';
import {
  computeSummaryStats,
  filterAndSortCards,
  filterFieldsByGroup,
  formatInr,
  generateCsvTable,
  generateMarkdownTable,
  type SortOption,
} from './utils/cardMetrics';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { SpreadsheetTable } from './components/SpreadsheetTable';
import { CardDetailDrawer } from './components/CardDetailDrawer';
import { ExtractUrlModal } from './components/ExtractUrlModal';
import { SourcesSection } from './components/SourcesSection';

const STORAGE_KEY = 'cardledger_india_cards_v1';
const SOURCES_STORAGE_KEY = 'cardledger_india_sources_v1';

const FIELD_GROUP_TABS: FieldGroupFilter[] = [
  'All',
  'Overview',
  'Fees & Waivers',
  'Rewards & Benefits',
  'Protections & Usage',
];

function loadInitialCards(): CardComparisonRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return AMEX_CARDS_DATA;
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed as CardComparisonRecord[];
    }
  } catch {
    // Ignore storage read issues and fall back to verified defaults
  }
  return AMEX_CARDS_DATA;
}

function loadInitialSources(): GroundedSource[] {
  try {
    const raw = window.localStorage.getItem(SOURCES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (Array.isArray(parsed)) {
      return parsed as GroundedSource[];
    }
  } catch {
    // Ignore storage read issues
  }
  return [];
}

export default function App() {
  const [cards, setCards] = useState<CardComparisonRecord[]>(loadInitialCards);
  const [groundedSources, setGroundedSources] = useState<GroundedSource[]>(loadInitialSources);
  const [isCustomized, setIsCustomized] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [cardType, setCardType] = useState<'All' | CardType>('All');
  const [onlyLounge, setOnlyLounge] = useState(false);
  const [onlyFeeWaiver, setOnlyFeeWaiver] = useState(false);
  const [onlyEmi, setOnlyEmi] = useState(false);
  const [selectedCardIds, setSelectedCardIds] = useState<string[]>([]);
  const [compareOnlySelected, setCompareOnlySelected] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [fieldGroup, setFieldGroup] = useState<FieldGroupFilter>('All');
  const [layoutMode, setLayoutMode] = useState<'matrix' | 'table'>('matrix');

  const [inspectedCard, setInspectedCard] = useState<CardComparisonRecord | null>(null);
  const [isExtractModalOpen, setIsExtractModalOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [statusNotice, setStatusNotice] = useState<{
    tone: 'success' | 'error';
    text: string;
  } | null>(null);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);

  useEffect(() => {
    try {
      const hasCustom =
        cards.length !== AMEX_CARDS_DATA.length ||
        cards.some((c, i) => c.lastVerifiedLabel !== AMEX_CARDS_DATA[i]?.lastVerifiedLabel || c.id !== AMEX_CARDS_DATA[i]?.id);
      setIsCustomized(hasCustom);
      if (hasCustom) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [cards]);

  useEffect(() => {
    try {
      if (groundedSources.length > 0) {
        window.localStorage.setItem(SOURCES_STORAGE_KEY, JSON.stringify(groundedSources));
      } else {
        window.localStorage.removeItem(SOURCES_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [groundedSources]);

  const filteredCards = useMemo(
    () =>
      filterAndSortCards(cards, {
        searchQuery,
        cardType,
        onlyLounge,
        onlyFeeWaiver,
        onlyEmi,
        selectedCardIds,
        compareOnlySelected,
        sortBy,
      }),
    [
      cards,
      searchQuery,
      cardType,
      onlyLounge,
      onlyFeeWaiver,
      onlyEmi,
      selectedCardIds,
      compareOnlySelected,
      sortBy,
    ]
  );

  const visibleFields = useMemo(() => filterFieldsByGroup(fieldGroup), [fieldGroup]);
  const summaryStats = useMemo(() => computeSummaryStats(filteredCards), [filteredCards]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    cardType !== 'All' ||
    onlyLounge ||
    onlyFeeWaiver ||
    onlyEmi ||
    compareOnlySelected ||
    sortBy !== 'default';

  function handleResetFilters() {
    setSearchQuery('');
    setCardType('All');
    setOnlyLounge(false);
    setOnlyFeeWaiver(false);
    setOnlyEmi(false);
    setCompareOnlySelected(false);
    setSortBy('default');
    setFieldGroup('All');
  }

  function handleToggleSelect(cardId: string) {
    setSelectedCardIds((prev) => {
      const next = prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId];
      if (next.length === 0) {
        setCompareOnlySelected(false);
      }
      return next;
    });
  }

  async function handleRefreshLiveData() {
    setIsRefreshing(true);
    setStatusNotice(null);
    try {
      const urls = cards.map((card) => card.sourceUrl);
      const response = await fetch('/api/cards/refresh', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ urls }),
      });
      const data = (await response.json()) as {
        cards?: CardComparisonRecord[];
        sources?: GroundedSource[];
        summaryNote?: string;
        error?: string;
      };
      if (!response.ok || !data.cards || data.cards.length === 0) {
        throw new Error(data.error || 'Live refresh failed. Existing verified table data was kept intact.');
      }

      setCards(data.cards);
      setGroundedSources(data.sources ?? []);
      setStatusNotice({
        tone: 'success',
        text: data.summaryNote || `Updated ${data.cards.length} cards via live Google Search grounding.`,
      });
    } catch (err) {
      setStatusNotice({
        tone: 'error',
        text: err instanceof Error ? err.message : 'Unable to refresh live data right now.',
      });
    } finally {
      setIsRefreshing(false);
    }
  }

  function handleCardExtracted(card: CardComparisonRecord, sources: GroundedSource[]) {
    setCards((prev) => {
      const existingIndex = prev.findIndex((c) => c.id === card.id || c.sourceUrl === card.sourceUrl);
      if (existingIndex >= 0) {
        const next = [...prev];
        next[existingIndex] = card;
        return next;
      }
      return [...prev, card];
    });
    if (sources.length > 0) {
      setGroundedSources((prev) => {
        const byUrl = new Map(prev.map((s) => [s.url, s]));
        for (const s of sources) {
          byUrl.set(s.url, s);
        }
        return Array.from(byUrl.values());
      });
    }
    setStatusNotice({
      tone: 'success',
      text: `Extracted "${card.cardName}" with all 12 comparison fields via live Google Search.`,
    });
  }

  function handleResetDefaultData() {
    setCards(AMEX_CARDS_DATA);
    setGroundedSources([]);
    setSelectedCardIds([]);
    setCompareOnlySelected(false);
    setStatusNotice({
      tone: 'success',
      text: 'Restored the default 6 verified American Express India cards.',
    });
  }

  function handleExportCsv() {
    const csv = generateCsvTable(filteredCards);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'amex-india-cards-comparison.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  async function handleCopyMarkdown() {
    const markdown = generateMarkdownTable(filteredCards);
    if (!markdown) return;
    try {
      await navigator.clipboard.writeText(markdown);
      setCopiedMarkdown(true);
      window.setTimeout(() => setCopiedMarkdown(false), 2000);
    } catch {
      setStatusNotice({
        tone: 'error',
        text: 'Clipboard permission denied. Use Export CSV to save the table instead.',
      });
    }
  }

  function jumpToGroup(group: FieldGroupFilter) {
    setFieldGroup(group);
    const el = document.getElementById('comparison-table');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-[56px] max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6">
          <a
            href="#top"
            className="font-display text-[17px] font-bold tracking-tight text-[#002663] whitespace-nowrap shrink-0"
          >
            CardLedger India
          </a>

          <nav
            aria-label="Comparison sections"
            className="hidden items-center gap-6 text-[13.5px] font-medium text-[#475569] md:flex"
          >
            <button
              type="button"
              onClick={() => jumpToGroup('All')}
              className="hover:text-[#0F172A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Comparison
            </button>
            <button
              type="button"
              onClick={() => jumpToGroup('Fees & Waivers')}
              className="hover:text-[#0F172A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Fees & Waivers
            </button>
            <button
              type="button"
              onClick={() => jumpToGroup('Rewards & Benefits')}
              className="hover:text-[#0F172A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Rewards & Lounges
            </button>
            <a
              href="#sources"
              className="hover:text-[#0F172A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Sources
            </a>
          </nav>

          <button
            type="button"
            onClick={handleRefreshLiveData}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 rounded-md bg-[#002663] px-4 py-2 text-[12.5px] font-medium text-white transition-colors hover:bg-[#003A8C] disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006FCF] focus-visible:ring-offset-2"
          >
            {isRefreshing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <RefreshCw className="h-3.5 w-3.5" />
            )}
            <span>{isRefreshing ? 'Refreshing...' : 'Refresh Live Data'}</span>
          </button>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6">
        {/* Editorial Heading & Concise Context */}
        <section className="flex flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h1 className="font-display text-[clamp(1.65rem,2.8vw,2.25rem)] font-bold leading-tight tracking-[-0.02em] text-[#0F172A]">
              American Express India Card Comparison
            </h1>
            <p className="mt-2 text-[14px] leading-relaxed text-[#475569]">
              Structured summary of all 12 requested criteria extracted from the six official American Express India charge and credit card pages. Click any card name to open its full breakdown, or refresh with live Google Search grounding.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsExtractModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" />
              Add URL
            </button>
            <button
              type="button"
              onClick={handleCopyMarkdown}
              disabled={filteredCards.length === 0}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              {copiedMarkdown ? (
                <Check className="h-3.5 w-3.5 text-[#15803D]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copiedMarkdown ? 'Copied Markdown' : 'Copy Markdown'}
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredCards.length === 0}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Export CSV
            </button>
          </div>
        </section>

        {/* Quiet 4-Column Unboxed Summary Metrics */}
        <section
          aria-label="Comparison summary"
          className="grid grid-cols-2 border-b border-[#E2E8F0] py-5 sm:grid-cols-4"
        >
          <div className="pr-4">
            <div className="text-[12px] font-medium text-[#64748B]">Cards Shown</div>
            <div className="mt-1 font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
              {summaryStats.totalCards}
            </div>
            <div className="mt-0.5 text-[11.5px] text-[#64748B]">
              {summaryStats.chargeCount} charge · {summaryStats.creditCount} credit
            </div>
          </div>
          <div className="border-l border-[#E2E8F0] pl-4 pr-4">
            <div className="text-[12px] font-medium text-[#64748B]">Annual Fee Range</div>
            <div className="mt-1 font-mono text-xl font-semibold text-[#0F172A] tabular-nums sm:text-2xl">
              {summaryStats.totalCards > 0
                ? `${formatInr(summaryStats.lowestRenewalFee)}–${formatInr(summaryStats.highestRenewalFee)}`
                : '—'}
            </div>
            <div className="mt-0.5 text-[11.5px] text-[#64748B]">Renewal fee excl. GST</div>
          </div>
          <div className="mt-4 border-[#E2E8F0] pr-4 sm:mt-0 sm:border-l sm:pl-4">
            <div className="text-[12px] font-medium text-[#64748B]">With Lounge Access</div>
            <div className="mt-1 font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
              {summaryStats.cardsWithLounge}
              <span className="text-[15px] font-normal text-[#64748B]"> / {summaryStats.totalCards}</span>
            </div>
            <div className="mt-0.5 text-[11.5px] text-[#64748B]">Domestic or global networks</div>
          </div>
          <div className="mt-4 border-l border-[#E2E8F0] pl-4 sm:mt-0">
            <div className="text-[12px] font-medium text-[#64748B]">With Fee Waiver</div>
            <div className="mt-1 font-mono text-2xl font-semibold text-[#0F172A] tabular-nums">
              {summaryStats.cardsWithWaiver}
              <span className="text-[15px] font-normal text-[#64748B]"> / {summaryStats.totalCards}</span>
            </div>
            <div className="mt-0.5 text-[11.5px] text-[#64748B]">Spend-linked renewal waiver</div>
          </div>
        </section>

        {/* Honest Live Refresh Status Notice */}
        {statusNotice && (
          <div
            role={statusNotice.tone === 'error' ? 'alert' : 'status'}
            className={`mt-5 flex items-start justify-between gap-3 border px-4 py-3 text-[13px] ${
              statusNotice.tone === 'error'
                ? 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]'
                : 'border-[#BBF7D0] bg-[#F0FDF4] text-[#166534]'
            }`}
          >
            <div className="flex items-start gap-2.5">
              {statusNotice.tone === 'error' ? (
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              ) : (
                <Check className="mt-0.5 h-4 w-4 shrink-0" />
              )}
              <span>{statusNotice.text}</span>
            </div>
            <button
              type="button"
              onClick={() => setStatusNotice(null)}
              aria-label="Dismiss notification"
              className="shrink-0 opacity-70 hover:opacity-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Workspace Controls & Filter Bar */}
        <section id="comparison-table" className="mt-6 space-y-3">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              <div className="relative min-w-[220px] flex-1 max-w-[320px]">
                <label htmlFor="card-search-input" className="sr-only">
                  Search cards and benefits
                </label>
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                <input
                  id="card-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Taj, Priority Pass, HPCL, EMI..."
                  className="w-full rounded-md border border-[#CBD5E1] bg-white py-2 pl-9 pr-3 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#006FCF] focus:outline-none focus:ring-2 focus:ring-[#006FCF]/20"
                />
              </div>

              <div
                className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F1F5F9] p-0.5"
                role="group"
                aria-label="Filter by card type"
              >
                {(['All', 'Charge Card', 'Credit Card'] as const).map((typeOption) => {
                  const active = cardType === typeOption;
                  return (
                    <button
                      key={typeOption}
                      type="button"
                      onClick={() => setCardType(typeOption)}
                      className={`rounded-[4px] px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-white text-[#0F172A] shadow-xs'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {typeOption === 'All' ? 'All Cards' : typeOption === 'Charge Card' ? 'Charge' : 'Credit'}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                aria-pressed={onlyLounge}
                onClick={() => setOnlyLounge((prev) => !prev)}
                className={`rounded-md border px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  onlyLounge
                    ? 'border-[#006FCF] bg-[#EFF6FF] text-[#002663]'
                    : 'border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Lounge Access
              </button>

              <button
                type="button"
                aria-pressed={onlyFeeWaiver}
                onClick={() => setOnlyFeeWaiver((prev) => !prev)}
                className={`rounded-md border px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  onlyFeeWaiver
                    ? 'border-[#006FCF] bg-[#EFF6FF] text-[#002663]'
                    : 'border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                Fee Waiver
              </button>

              <button
                type="button"
                aria-pressed={onlyEmi}
                onClick={() => setOnlyEmi((prev) => !prev)}
                className={`rounded-md border px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  onlyEmi
                    ? 'border-[#006FCF] bg-[#EFF6FF] text-[#002663]'
                    : 'border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                EMI
              </button>

              {selectedCardIds.length > 0 && (
                <button
                  type="button"
                  aria-pressed={compareOnlySelected}
                  onClick={() => setCompareOnlySelected((prev) => !prev)}
                  className={`rounded-md border px-3 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    compareOnlySelected
                      ? 'border-[#002663] bg-[#002663] text-white'
                      : 'border-[#006FCF] bg-[#EFF6FF] text-[#002663]'
                  }`}
                >
                  Pinned ({selectedCardIds.length})
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <div className="flex items-center gap-1.5">
                <label htmlFor="sort-cards-select" className="text-[12px] font-medium text-[#64748B] whitespace-nowrap">
                  Sort
                </label>
                <select
                  id="sort-cards-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-md border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-[12px] font-medium text-[#0F172A] focus:border-[#006FCF] focus:outline-none focus:ring-2 focus:ring-[#006FCF]/20"
                >
                  <option value="default">Default Order</option>
                  <option value="fee-asc">Fee: Low to High</option>
                  <option value="fee-desc">Fee: High to Low</option>
                  <option value="income-asc">Min. Income: Low to High</option>
                </select>
              </div>

              <div
                className="inline-flex items-center rounded-md border border-[#E2E8F0] bg-[#F1F5F9] p-0.5"
                role="group"
                aria-label="Table layout view"
              >
                <button
                  type="button"
                  aria-pressed={layoutMode === 'matrix'}
                  onClick={() => setLayoutMode('matrix')}
                  className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    layoutMode === 'matrix'
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <Columns3 className="h-3.5 w-3.5" />
                  Matrix
                </button>
                <button
                  type="button"
                  aria-pressed={layoutMode === 'table'}
                  onClick={() => setLayoutMode('table')}
                  className={`inline-flex items-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                    layoutMode === 'table'
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <Table2 className="h-3.5 w-3.5" />
                  12-Col Table
                </button>
              </div>
            </div>
          </div>

          {/* Field Group Filter Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0]">
            <div className="flex items-center gap-5 overflow-x-auto" role="tablist" aria-label="Attribute groups">
              {FIELD_GROUP_TABS.map((tab) => {
                const active = fieldGroup === tab;
                const count = filterFieldsByGroup(tab).length;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFieldGroup(tab)}
                    className={`border-b-2 pb-2.5 pt-1 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#002663] text-[#002663]'
                        : 'border-transparent text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    {tab === 'All' ? `All Fields (${count})` : `${tab} (${count})`}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 pb-2 text-[12px]">
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1 font-medium text-[#006FCF] hover:underline whitespace-nowrap"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset filters
                </button>
              )}
              {isCustomized && (
                <button
                  type="button"
                  onClick={handleResetDefaultData}
                  className="font-medium text-[#64748B] hover:text-[#0F172A] hover:underline whitespace-nowrap"
                >
                  Restore default 6 cards
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Main Table / Matrix Viewport */}
        <section className="mt-4">
          {isRefreshing ? (
            <div className="border border-[#E2E8F0] bg-white p-6" aria-busy="true" aria-live="polite">
              <div className="flex items-center gap-2.5 text-[13px] font-medium text-[#002663]">
                <Loader2 className="h-4 w-4 animate-spin" />
                Verifying all {cards.length} official American Express India pages via live Google Search...
              </div>
              <div className="mt-5 space-y-3">
                {[0, 1, 2, 3, 4].map((row) => (
                  <div key={row} className="grid grid-cols-4 gap-4">
                    <div className="h-9 animate-pulse rounded bg-[#F1F5F9]" />
                    <div className="h-9 animate-pulse rounded bg-[#F1F5F9]" />
                    <div className="h-9 animate-pulse rounded bg-[#F1F5F9]" />
                    <div className="h-9 animate-pulse rounded bg-[#F1F5F9]" />
                  </div>
                ))}
              </div>
            </div>
          ) : filteredCards.length === 0 ? (
            <div className="border border-[#E2E8F0] bg-white px-6 py-14 text-center">
              <h2 className="font-display text-base font-semibold text-[#0F172A]">
                No cards match your current filters
              </h2>
              <p className="mt-1.5 text-[13px] text-[#64748B]">
                Adjust your search term or clear active card-type and feature filters to see all available comparisons.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#002663] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#003A8C]"
              >
                Reset Filters
              </button>
            </div>
          ) : layoutMode === 'matrix' ? (
            <ComparisonMatrix
              cards={filteredCards}
              fields={visibleFields}
              searchQuery={searchQuery}
              selectedCardIds={selectedCardIds}
              onToggleSelect={handleToggleSelect}
              onInspectCard={setInspectedCard}
            />
          ) : (
            <SpreadsheetTable
              cards={filteredCards}
              fields={visibleFields}
              searchQuery={searchQuery}
              selectedCardIds={selectedCardIds}
              onToggleSelect={handleToggleSelect}
              onInspectCard={setInspectedCard}
            />
          )}
        </section>

        <SourcesSection cards={cards} groundedSources={groundedSources} />

        <footer className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#E2E8F0] pt-5 pb-4 text-[12px] text-[#64748B] sm:flex-row sm:items-center">
          <div>CardLedger India · Comparative reference compiled from official issuer terms.</div>
          <div>Figures exclude applicable GST unless explicitly noted.</div>
        </footer>
      </main>

      <CardDetailDrawer card={inspectedCard} onClose={() => setInspectedCard(null)} />
      <ExtractUrlModal
        isOpen={isExtractModalOpen}
        onClose={() => setIsExtractModalOpen(false)}
        onCardExtracted={handleCardExtracted}
      />
    </div>
  );
}
