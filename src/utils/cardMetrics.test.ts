import test from 'node:test';
import assert from 'node:assert/strict';
import { AMEX_CARDS_DATA } from '../data/amexCards';
import {
  computeSummaryStats,
  escapeCsvCell,
  filterAndSortCards,
  filterFieldsByGroup,
  generateCsvTable,
  generateMarkdownTable,
  isValidCardUrl,
  type CardFilterState,
} from './cardMetrics';

const baseFilters: CardFilterState = {
  searchQuery: '',
  cardType: 'All',
  onlyLounge: false,
  onlyFeeWaiver: false,
  onlyEmi: false,
  selectedCardIds: [],
  compareOnlySelected: false,
  sortBy: 'default',
};

test('filterAndSortCards filters by cardType accurately', () => {
  const chargeCards = filterAndSortCards(AMEX_CARDS_DATA, {
    ...baseFilters,
    cardType: 'Charge Card',
  });
  assert.equal(chargeCards.length, 2);
  assert.deepEqual(
    chargeCards.map((c) => c.id),
    ['platinum-charge', 'gold-charge']
  );

  const creditCards = filterAndSortCards(AMEX_CARDS_DATA, {
    ...baseFilters,
    cardType: 'Credit Card',
  });
  assert.equal(creditCards.length, 4);
});

test('filterAndSortCards combines feature toggles and search', () => {
  const result = filterAndSortCards(AMEX_CARDS_DATA, {
    ...baseFilters,
    onlyLounge: true,
    onlyFeeWaiver: true,
    searchQuery: 'Priority Pass',
  });
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'platinum-reserve');
});

test('filterAndSortCards sorts by renewal fee ascending and descending', () => {
  const asc = filterAndSortCards(AMEX_CARDS_DATA, {
    ...baseFilters,
    sortBy: 'fee-asc',
  });
  assert.equal(asc[0].id, 'smart-earn');
  assert.equal(asc[asc.length - 1].id, 'platinum-charge');

  const desc = filterAndSortCards(AMEX_CARDS_DATA, {
    ...baseFilters,
    sortBy: 'fee-desc',
  });
  assert.equal(desc[0].id, 'platinum-charge');
  assert.equal(desc[desc.length - 1].id, 'smart-earn');
});

test('computeSummaryStats computes accurate totals and bounds', () => {
  const stats = computeSummaryStats(AMEX_CARDS_DATA);
  assert.equal(stats.totalCards, 6);
  assert.equal(stats.chargeCount, 2);
  assert.equal(stats.creditCount, 4);
  assert.equal(stats.lowestRenewalFee, 495);
  assert.equal(stats.highestRenewalFee, 66000);
  assert.equal(stats.cardsWithLounge, 3);
  assert.equal(stats.cardsWithWaiver, 3);
});

test('escapeCsvCell handles commas, quotes, newlines, and formula prefixes', () => {
  assert.equal(escapeCsvCell('Hello, world'), '"Hello, world"');
  assert.equal(escapeCsvCell('Say "Hi"'), '"Say ""Hi"""');
  assert.equal(escapeCsvCell('=SUM(A1:A2)'), "'=SUM(A1:A2)");
  assert.equal(escapeCsvCell('Line1\nLine2'), 'Line1 Line2');
});

test('generateCsvTable includes all 12 requested columns plus Source URL', () => {
  const csv = generateCsvTable(AMEX_CARDS_DATA.slice(0, 2));
  const lines = csv.split('\n');
  assert.equal(lines.length, 3);
  assert.ok(lines[0].includes('Card Variant Name'));
  assert.ok(lines[0].includes('Fuel Surcharge Waiver Details'));
  assert.ok(lines[0].includes('Source URL'));
});

test('generateMarkdownTable formats valid GFM pipe table', () => {
  const md = generateMarkdownTable(AMEX_CARDS_DATA.slice(0, 2));
  const lines = md.split('\n');
  assert.equal(lines[0].startsWith('| Attribute |'), true);
  assert.equal(lines[1].startsWith('| :--- |'), true);
  assert.ok(lines.length === 13); // header + divider + 11 non-name fields
});

test('isValidCardUrl accepts http/https and rejects invalid schemes or empties', () => {
  assert.equal(isValidCardUrl('https://www.americanexpress.com/in/'), true);
  assert.equal(isValidCardUrl('http://americanexpress.com/in/credit-cards/smart-earn-credit-card/'), true);
  assert.equal(isValidCardUrl('javascript:alert(1)'), false);
  assert.equal(isValidCardUrl('not a url'), false);
  assert.equal(isValidCardUrl('   '), false);
});

test('filterFieldsByGroup narrows attributes by category', () => {
  assert.equal(filterFieldsByGroup('All').length, 12);
  assert.equal(filterFieldsByGroup('Fees & Waivers').length, 2);
  assert.equal(filterFieldsByGroup('Protections & Usage').length, 3);
});
