export type CardType = 'Charge Card' | 'Credit Card';

export type CardFieldKey =
  | 'cardName'
  | 'eligibilityCriteria'
  | 'welcomeBenefits'
  | 'fees'
  | 'feeWaiver'
  | 'milestoneBenefits'
  | 'rewardsProgram'
  | 'airportLoungeAccess'
  | 'complimentaryMemberships'
  | 'insuranceCoverage'
  | 'emiAvailability'
  | 'fuelSurchargeWaiver';

export interface CardComparisonRecord {
  id: string;
  cardName: string;
  shortName: string;
  cardType: CardType;
  sourceUrl: string;
  accentTheme: 'platinum' | 'platinum-travel' | 'gold' | 'mrcc' | 'smart-earn' | 'platinum-reserve' | 'custom';
  joiningFeeNumeric: number;
  renewalFeeNumeric: number;
  minSalariedIncomeLakhs: number;
  hasLoungeAccess: boolean;
  hasFeeWaiver: boolean;
  supportsEmi: boolean;
  lastVerifiedLabel: string;
  // Exact 12 requested comparison fields
  eligibilityCriteria: string;
  welcomeBenefits: string;
  fees: string;
  feeWaiver: string;
  milestoneBenefits: string;
  rewardsProgram: string;
  airportLoungeAccess: string;
  complimentaryMemberships: string;
  insuranceCoverage: string;
  emiAvailability: string;
  fuelSurchargeWaiver: string;
  // Concise scannable highlights for summary header / spreadsheet quick-read
  feeShort: string;
  incomeShort: string;
  loungeShort: string;
}

export interface GroundedSource {
  url: string;
  title?: string;
}

export interface FieldDefinition {
  key: CardFieldKey;
  label: string;
  group: 'Overview' | 'Fees & Waivers' | 'Rewards & Benefits' | 'Protections & Usage';
  description: string;
}

export const COMPARISON_FIELDS: FieldDefinition[] = [
  {
    key: 'cardName',
    label: 'Card Variant Name',
    group: 'Overview',
    description: 'Official product name and card type (Charge vs. Credit).',
  },
  {
    key: 'eligibilityCriteria',
    label: 'Eligibility Criteria (Age, Income Limit)',
    group: 'Overview',
    description: 'Minimum age, residency, banking, and salaried/self-employed annual income thresholds.',
  },
  {
    key: 'welcomeBenefits',
    label: 'Welcome Benefits',
    group: 'Rewards & Benefits',
    description: 'First-year joining gifts, statement credits, vouchers, or bonus Membership Rewards points.',
  },
  {
    key: 'fees',
    label: 'Joining & Annual Fees',
    group: 'Fees & Waivers',
    description: 'First-year joining fee and second-year onwards annual renewal fee (excluding GST).',
  },
  {
    key: 'feeWaiver',
    label: 'Annual Card Fee Waiver Conditions',
    group: 'Fees & Waivers',
    description: 'Annual spend thresholds required to waive the renewal fee.',
  },
  {
    key: 'milestoneBenefits',
    label: 'Quarterly & Yearly Milestone Benefits',
    group: 'Rewards & Benefits',
    description: 'Monthly, quarterly, and annual spend-based vouchers or bonus reward points.',
  },
  {
    key: 'rewardsProgram',
    label: 'Cashback & Reward Programs',
    group: 'Rewards & Benefits',
    description: 'Base earn rates, accelerated partner multipliers, redemptions, and category exclusions.',
  },
  {
    key: 'airportLoungeAccess',
    label: 'Airport Lounge Access',
    group: 'Rewards & Benefits',
    description: 'Domestic and international lounge access networks, caps, and spend-gating criteria.',
  },
  {
    key: 'complimentaryMemberships',
    label: 'Complimentary Memberships',
    group: 'Rewards & Benefits',
    description: 'Hotel elite statuses, dining memberships, and lifestyle subscriptions bundled with the card.',
  },
  {
    key: 'insuranceCoverage',
    label: 'Insurance Coverage',
    group: 'Protections & Usage',
    description: 'Air accident cover, overseas medical insurance, purchase protection, and fraud liability.',
  },
  {
    key: 'emiAvailability',
    label: 'EMI Availability',
    group: 'Protections & Usage',
    description: 'Point-of-sale merchant EMI, post-purchase conversion options, tenures, and eligibility.',
  },
  {
    key: 'fuelSurchargeWaiver',
    label: 'Fuel Surcharge Waiver Details',
    group: 'Protections & Usage',
    description: 'Convenience fee and surcharge waivers across HPCL, BPCL, IOCL, and private fuel outlets.',
  },
];

export type FieldGroupFilter = 'All' | 'Overview' | 'Fees & Waivers' | 'Rewards & Benefits' | 'Protections & Usage';
