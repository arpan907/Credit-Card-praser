import type { CardComparisonRecord } from '../types/cards';

export const AMEX_CARDS_DATA: CardComparisonRecord[] = [
  {
    id: 'platinum-charge',
    cardName: 'American Express Platinum Card',
    shortName: 'Platinum Charge',
    cardType: 'Charge Card',
    sourceUrl:
      'https://www.americanexpress.com/in/charge-cards/platinum-card/?linknav=in-amex-cardshop-allcards-learn-AmericanExpressPlatinum-fc',
    accentTheme: 'platinum',
    joiningFeeNumeric: 66000,
    renewalFeeNumeric: 66000,
    minSalariedIncomeLakhs: 25,
    hasLoungeAccess: true,
    hasFeeWaiver: false,
    supportsEmi: false,
    lastVerifiedLabel: 'Verified from official terms',
    feeShort: '₹66,000 + GST',
    incomeShort: '₹25L salaried · ₹15L self-employed',
    loungeShort: '1,550+ global lounges',
    eligibilityCriteria:
      'Age: 18+ years. Income: Min. ₹25 Lakhs/year (salaried) or ₹15 Lakhs/year (self-employed ITR, business operating >12 months). Indian resident in a serviceable city with savings/current bank account and good credit history.',
    welcomeBenefits:
      'Welcome gift worth up to ₹60,000 (choice of Taj Experiences E-Gift Card for Taj/SeleQtions/Vivanta, Luxe Gift Card, or The Postcard Hotels & Resorts) upon annual fee payment and meeting activation criteria.',
    fees: 'Joining Fee: ₹66,000 + applicable GST. Annual Renewal Fee: ₹66,000 + applicable GST (same from Year 2 onwards).',
    feeWaiver:
      'No spend-based annual fee waiver available. Full renewal fee applies every membership year.',
    milestoneBenefits:
      'No quarterly or annual domestic spend-threshold milestone vouchers. Value is structured around lifestyle privileges, elite hotel status pairings, Reward Xcelerator multipliers, and welcome/concierge benefits.',
    rewardsProgram:
      'Membership Rewards points on eligible spends with 3X points on international spends and accelerated partner rates via Reward Xcelerator. Redeemable for airline/hotel transfers, Taj vouchers, and Platinum Collection rewards. Excludes fuel, insurance, utilities, and cash advances.',
    airportLoungeAccess:
      'American Express Global Lounge Collection (1,550+ lounges in 140+ countries): unlimited Centurion Lounge access, complimentary Priority Pass membership for Basic (and eligible supplementary) cardmember for lounges outside India, plus Plaza Premium, Delta Sky Club (when flying Delta), and select Lufthansa Lounges.',
    complimentaryMemberships:
      'Marriott Bonvoy Gold Elite, Hilton Honors Gold, Radisson Rewards Premium, Taj Epicure / Epicure Plus (IHCL), EazyDiner Prime, and Accor Plus Explorer.',
    insuranceCoverage:
      'Air Accident Insurance up to ₹5 Crore (when tickets are bought on the card), Overseas Medical Insurance (up to US$50,000 with pre-travel registration via partner insurer such as ICICI Lombard), Purchase Protection up to ₹5,00,000, trip inconvenience/global assist support, and Zero Lost Card Liability.',
    emiAvailability:
      'Not available for standard point-of-sale or merchant EMI conversions. As a Charge Card, full statement balance is payable each billing cycle.',
    fuelSurchargeWaiver:
      'HPCL: 0% surcharge on transactions below ₹25,000 (threshold varies by charge card tier; 0.3%–1% above threshold). BPCL & IOCL: 1% convenience fee (min. ₹10 + GST). Other private outlets (Shell, Reliance, etc.): 2.5% (min. ₹10 + GST).',
  },
  {
    id: 'platinum-travel',
    cardName: 'American Express Platinum Travel Credit Card',
    shortName: 'Platinum Travel',
    cardType: 'Credit Card',
    sourceUrl:
      'https://www.americanexpress.com/in/credit-cards/platinum-travel-credit-card/?linknav=in-amex-cardshop-details-browse-AmericanExpressPlatinumTravel',
    accentTheme: 'platinum-travel',
    joiningFeeNumeric: 5000,
    renewalFeeNumeric: 5000,
    minSalariedIncomeLakhs: 6,
    hasLoungeAccess: true,
    hasFeeWaiver: false,
    supportsEmi: true,
    lastVerifiedLabel: 'Verified from official terms',
    feeShort: '₹5,000 + GST',
    incomeShort: '₹6L+ annual income',
    loungeShort: '8 domestic/yr (spend-gated)',
    eligibilityCriteria:
      'Age: 18+ years. Income: Min. ₹6 Lakhs/year for both salaried and self-employed applicants (business operating >12 months). Indian resident in a serviceable city with bank account and healthy credit history.',
    welcomeBenefits:
      '10,000 Bonus Membership Rewards points upon payment of the annual fee and completing card activation/spend requirement, redeemable across the Platinum Travel Collection.',
    fees: 'Joining Fee: ₹5,000 + applicable GST. Annual Renewal Fee: ₹5,000 + applicable GST from Year 2 onwards.',
    feeWaiver:
      'No spend-based renewal fee waiver available. Value is recovered primarily through annual travel milestones.',
    milestoneBenefits:
      'Annual milestones: Spend ₹4 Lakhs in a membership year for 10,000 Membership Rewards points (Platinum Travel Collection). Spend ₹7 Lakhs for a ₹20,000 Taj Experiences E-Gift Card (Taj, SeleQtions & Vivanta). No separate quarterly voucher milestones.',
    rewardsProgram:
      '1 Membership Rewards point per ₹50 spent on eligible purchases. Excludes fuel, insurance, utilities, cash transactions, and POS EMI conversions. Points redeemable for travel, air miles transfers, and partner vouchers.',
    airportLoungeAccess:
      'Up to 8 complimentary domestic airport lounge visits per calendar year (capped at 2 visits per calendar quarter) for Primary Cardmember only. Spend-gated: requires ₹1 Lakh spend in the preceding calendar quarter. Same-day boarding pass and ₹2 validation charge apply. No Amex Proprietary Lounge or Priority Pass access.',
    complimentaryMemberships:
      'No bundled hotel elite tier memberships (such as Marriott/Hilton/Taj Epicure). Focuses on Membership Rewards milestones and travel vouchers.',
    insuranceCoverage:
      'Zero Lost Card Liability and online fraud protection. No complimentary Air Accident Insurance, Overseas Medical Insurance, or comprehensive built-in Purchase Protection cover under standard card terms.',
    emiAvailability:
      'Available on eligible transactions of ₹5,000+. Supports Merchant/POS EMI (online SafeKey and in-store) and post-purchase PayFlex conversion over 3, 6, 9, 12, 18, or 24 months (approx. 1.17%–1.33%/month interest; processing fees may apply). POS EMI does not earn Membership Rewards points.',
    fuelSurchargeWaiver:
      'HPCL: 0% surcharge on fuel transactions below ₹5,000; 1% fee on ₹5,000 and above. BPCL & IOCL: 1% convenience fee (min. ₹10 + GST). Other private fuel stations: 2.5% (min. ₹10 + GST).',
  },
  {
    id: 'gold-charge',
    cardName: 'American Express Gold Card',
    shortName: 'Gold Charge',
    cardType: 'Charge Card',
    sourceUrl:
      'https://www.americanexpress.com/in/charge-cards/gold-card/?linknav=in-amex-cardshop-details-browse-AmericanExpressGold',
    accentTheme: 'gold',
    joiningFeeNumeric: 1000,
    renewalFeeNumeric: 4500,
    minSalariedIncomeLakhs: 6,
    hasLoungeAccess: false,
    hasFeeWaiver: false,
    supportsEmi: false,
    lastVerifiedLabel: 'Verified from official terms',
    feeShort: '₹1,000 / ₹4,500',
    incomeShort: '₹6L+ annual income',
    loungeShort: 'Not included',
    eligibilityCriteria:
      'Age: 18+ years. Income: Min. ₹6 Lakhs/year for salaried and self-employed applicants (business operating >12 months). Indian resident in a serviceable city with bank account and good credit score.',
    welcomeBenefits:
      '4,000 Bonus Membership Rewards points upon payment of the first-year joining fee and meeting initial spending requirements within the first 90 days of cardmembership.',
    fees: 'Joining Fee (Year 1): ₹1,000 + applicable GST. Annual Renewal Fee (Year 2 onwards): ₹4,500 + applicable GST.',
    feeWaiver:
      'No automatic spend-based annual fee waiver published on the standard fee schedule.',
    milestoneBenefits:
      'Monthly milestone: Earn 1,000 Bonus Membership Rewards points every calendar month by completing 6 transactions of ₹1,000 or more each (up to 12,000 bonus points/year). No separate quarterly or annual spend-tier voucher milestones.',
    rewardsProgram:
      '1 Membership Rewards point per ₹50 spent (including utility bill payments). Excludes fuel, insurance, and cash transactions. Redeemable via the 18 Karat and 24 Karat Gold Collection for high-value vouchers (Taj, Tanishq, Amazon, Flipkart, Shoppers Stop, etc.).',
    airportLoungeAccess:
      'No complimentary domestic or international airport lounge access included.',
    complimentaryMemberships:
      'No bundled hotel elite status or Priority Pass memberships. Offers curated dining and hotel stay discounts (such as The Lalit and dining partner offers).',
    insuranceCoverage:
      'Air Accident Insurance cover (up to ₹30 Lakhs / ₹3,000,000 in case of accidental death when tickets are purchased on the card, under applicable legacy/charge card policy terms) plus Zero Lost Card Liability. No comprehensive Purchase Protection or Overseas Medical cover.',
    emiAvailability:
      'Not available for standard point-of-sale or merchant EMI conversions. Full balance is due every billing cycle as a Charge Card.',
    fuelSurchargeWaiver:
      'HPCL: 0% surcharge below threshold (up to ₹25,000 for select charge card tiers / ₹5,000 standard; convenience fee applies above threshold). BPCL & IOCL: 1% convenience fee (min. ₹10 + GST). Private fuel stations: 2.5% (min. ₹10 + GST).',
  },
  {
    id: 'membership-rewards',
    cardName: 'American Express Membership Rewards Credit Card',
    shortName: 'MRCC',
    cardType: 'Credit Card',
    sourceUrl:
      'https://www.americanexpress.com/in/credit-cards/membership-rewards-card/?linknav=in-amex-cardshop-details-browse-AmericanExpressMembershipRewards',
    accentTheme: 'mrcc',
    joiningFeeNumeric: 1000,
    renewalFeeNumeric: 4500,
    minSalariedIncomeLakhs: 4.5,
    hasLoungeAccess: false,
    hasFeeWaiver: true,
    supportsEmi: true,
    lastVerifiedLabel: 'Verified from official terms',
    feeShort: '₹1,000 / ₹4,500',
    incomeShort: '₹4.5L–₹6L+ salaried · ₹6L+ SE',
    loungeShort: 'Not included',
    eligibilityCriteria:
      'Age: 18+ years. Income: Min. ₹4.5 Lakhs to ₹6 Lakhs/year for salaried (subject to internal credit policy) and ₹6 Lakhs/year for self-employed (business >12 months). Indian resident in serviceable city with bank account and good credit history.',
    welcomeBenefits:
      '4,000 Bonus Membership Rewards points upon making eligible spends of ₹15,000 or more within the first 90 days of cardmembership (plus 5,000 bonus points upon first-year card renewal fee payment).',
    fees: 'Joining Fee (Year 1): ₹1,000 + applicable GST. Annual Renewal Fee (Year 2 onwards): ₹4,500 + applicable GST.',
    feeWaiver:
      '100% renewal fee waiver (₹4,500 waived) when eligible annual spends reach ₹1,50,000 or more in the immediately preceding cardmembership year (excluding cash advances and fees).',
    milestoneBenefits:
      'Two monthly milestones (up to 24,000 bonus pts/year): (1) 1,000 bonus MR points for making 4 transactions of ₹1,500+ in a calendar month. (2) Additional 1,000 bonus MR points for spending ₹20,000+ in a calendar month (requires prior enrollment via Amex app/MYCA).',
    rewardsProgram:
      '1 Membership Rewards point per ₹50 spent (excluding fuel, insurance, utilities, cash, and POS EMI). Redeemable via the 18 Karat & 24 Karat Gold Collection for vouchers, statement credit, or travel partners.',
    airportLoungeAccess:
      'No complimentary domestic or international airport lounge access included.',
    complimentaryMemberships:
      'No complimentary hotel, dining, or Priority Pass memberships bundled with the card.',
    insuranceCoverage:
      'Zero Lost Card Liability and online fraud protection. No complimentary Air Accident Insurance, Overseas Medical Insurance, or Purchase Protection cover.',
    emiAvailability:
      'Available on eligible transactions of ₹5,000+ via Merchant/POS EMI (SafeKey online and in-store) and post-purchase PayFlex conversion. Tenures: 3, 6, 9, 12, 18, and 24 months (approx. 1.17%–1.33%/month interest; processing fees may apply).',
    fuelSurchargeWaiver:
      'HPCL: 0% surcharge on fuel transactions below ₹5,000; 1% fee on ₹5,000 and above. BPCL & IOCL: 1% convenience fee (min. ₹10 + GST). Other private fuel stations: 2.5% (min. ₹10 + GST).',
  },
  {
    id: 'smart-earn',
    cardName: 'American Express SmartEarn Credit Card',
    shortName: 'SmartEarn',
    cardType: 'Credit Card',
    sourceUrl:
      'http://americanexpress.com/in/credit-cards/smart-earn-credit-card/?linknav=in-amex-cardshop-details-browse-SmartEarnCreditCard',
    accentTheme: 'smart-earn',
    joiningFeeNumeric: 495,
    renewalFeeNumeric: 495,
    minSalariedIncomeLakhs: 4.5,
    hasLoungeAccess: false,
    hasFeeWaiver: true,
    supportsEmi: true,
    lastVerifiedLabel: 'Verified from official terms',
    feeShort: '₹495 + GST',
    incomeShort: '₹4.5L+ salaried · ₹6L+ SE',
    loungeShort: 'Not included',
    eligibilityCriteria:
      'Age: 18+ years. Income: Min. ₹4.5 Lakhs/year for salaried and ₹6 Lakhs/year for self-employed (business >12 months). Indian resident in a serviceable city with bank account and healthy credit history.',
    welcomeBenefits:
      '₹500 cashback as a statement credit upon spending ₹10,000 or more within the first 90 days of cardmembership (applicable in Year 1 upon joining fee payment).',
    fees: 'Joining Fee: ₹495 + applicable GST. Annual Renewal Fee: ₹495 + applicable GST from Year 2 onwards.',
    feeWaiver:
      '100% renewal fee waiver (₹495 waived) when eligible annual spends reach ₹40,000 or more in the preceding cardmembership year (net of refunds, cash advances, and fees).',
    milestoneBenefits:
      'Annual spend milestone vouchers (total up to ₹1,500/year): ₹500 voucher each upon reaching ₹1,20,000, ₹1,80,000, and ₹2,40,000 cumulative eligible spends in a cardmembership year.',
    rewardsProgram:
      '10X Membership Rewards points per ₹50 on partner merchants (Zomato, Flipkart, Uber, BookMyShow, Ajio, Nykaa, Myntra, Blinkit, PVR; capped monthly, e.g. 500 pts/month). 5X points per ₹50 on Amazon (capped monthly). 1X base point per ₹50 elsewhere. Excludes fuel, insurance, utilities, cash, and POS EMI.',
    airportLoungeAccess:
      'No complimentary domestic or international airport lounge access included.',
    complimentaryMemberships:
      'No complimentary hotel elite status, dining subscription, or Priority Pass memberships included.',
    insuranceCoverage:
      'Zero Lost Card Liability and online fraud protection. No complimentary Air Accident Insurance, Overseas Medical Insurance, or Purchase Protection cover.',
    emiAvailability:
      'Available on eligible transactions of ₹5,000+ via Merchant/POS EMI and post-purchase PayFlex conversion over 3, 6, 9, 12, 18, or 24 months (approx. 1.17%–1.33%/month interest; processing fees may apply). POS EMI spends are excluded from rewards.',
    fuelSurchargeWaiver:
      'HPCL: 0% surcharge on fuel transactions below ₹5,000; 1% fee on ₹5,000 and above. BPCL & IOCL: 1% convenience fee (min. ₹10 + GST). Other private fuel stations: 2.5% (min. ₹10 + GST).',
  },
  {
    id: 'platinum-reserve',
    cardName: 'American Express Platinum Reserve Credit Card',
    shortName: 'Platinum Reserve',
    cardType: 'Credit Card',
    sourceUrl:
      'https://www.americanexpress.com/in/credit-cards/platinum-reserve-credit-card/?linknav=in-amex-cardshop-details-browse-AmericanExpressPlatinumReserve',
    accentTheme: 'platinum-reserve',
    joiningFeeNumeric: 10000,
    renewalFeeNumeric: 10000,
    minSalariedIncomeLakhs: 6,
    hasLoungeAccess: true,
    hasFeeWaiver: true,
    supportsEmi: true,
    lastVerifiedLabel: 'Verified from official terms',
    feeShort: '₹10,000 + GST',
    incomeShort: '₹6L+ annual income',
    loungeShort: '12 domestic + 2 intl/yr',
    eligibilityCriteria:
      'Age: 18+ years. Income: Min. ₹6 Lakhs/year for both salaried and self-employed applicants (business >12 months). Indian resident in a serviceable city with savings/current bank account and strong credit history.',
    welcomeBenefits:
      '11,000 Bonus Membership Rewards points upon payment of the annual fee and spending ₹30,000 or more within the first 90 days of cardmembership.',
    fees: 'Joining Fee: ₹10,000 + applicable GST. Annual Renewal Fee: ₹10,000 + applicable GST from Year 2 onwards.',
    feeWaiver:
      '100% renewal fee waiver (₹10,000 waived) when eligible annual spends reach ₹10,00,000 or more in the immediately preceding cardmembership year.',
    milestoneBenefits:
      'Monthly spend milestone (enrollment-based): Spend ₹50,000 in a calendar month to receive a ₹1,000 e-voucher (choice of BookMyShow, Flipkart, Myntra, PVR, Shoppers Stop, MakeMyTrip, etc.; up to ₹12,000/year). Processed by next-to-next calendar month.',
    rewardsProgram:
      '1 Membership Rewards point per ₹50 spent on eligible purchases. Excludes fuel, insurance, utilities, cash transactions, and POS EMI conversions. Redeemable for travel partners, vouchers, and catalog rewards.',
    airportLoungeAccess:
      'Domestic: Up to 12 complimentary visits per calendar year (capped at 3 visits per quarter) via partner domestic airport lounges in India. International: Complimentary digital Priority Pass membership (US$99 annual fee waived) with 2 complimentary visits per calendar year outside India.',
    complimentaryMemberships:
      'ALL Accor+ Explorer (or Traveller subject to active partner tier), Taj Epicure, and EazyDiner Prime memberships.',
    insuranceCoverage:
      'Air Accident Insurance up to ₹1 Crore (for Basic Cardmember when air ticket is purchased on the card; underwritten by partner insurer such as ICICI Lombard), Purchase Protection up to ₹2,00,000 (fire/burglary/natural calamity at home), and Zero Lost Card Liability.',
    emiAvailability:
      'Available on eligible transactions of ₹5,000+ via Merchant/POS EMI (SafeKey online and in-store) and post-purchase PayFlex conversion over 3, 6, 9, 12, 18, or 24 months (approx. 1.17%–1.33%/month interest; processing fees may apply).',
    fuelSurchargeWaiver:
      'HPCL: 0% surcharge on fuel transactions below ₹5,000; 1% fee on ₹5,000 and above. BPCL & IOCL: 1% convenience fee (min. ₹10 + GST). Other private fuel stations: 2.5% (min. ₹10 + GST).',
  },
];
