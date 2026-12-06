// Fidu Research 2035: fictional internal data. Format inspired by research reports published by startups.
// Reais are converted to dollars at a fixed rate of $1 = R$ 5.50.

export const report = {
  kicker: 'Fidu Research 2035 · published December 12, 2035',
  title: 'Offers verified by Fidu',
  titleEm: 'converted at more than twice the rate of other offers.',
  sub: 'Among Fidu users, the conversion rate was 6.3% on verified offers and 3% on the rest. It is one of the findings of a year that ended with 60 million users in December, an estimated 8.4 billion ads analyzed a day and our arrival in the United States.',
  headline: [
    { value: '60M', label: 'people protected in Brazil and the US, as of December 2035' },
    { value: '8.4B', label: 'estimated ads analyzed per day as of Dec. 12' },
    { value: 'R$ 36B', label: 'in purchases paused and not resumed within 30 days (about $6.5 billion)' },
    { value: '6.3%', label: 'conversion on verified offers (3% on the rest)' },
  ],
  adsPerDay: {
    title: 'How many ads does a person see per day?',
    lead: 'In 2027, our users averaged 38 generated ads a day. In 2035, it is 140. And 34% of them show up between 10 p.m. and 3 a.m., when people are most tired.',
    caption: 'Average number of AI-generated ads shown per day to each Fidu user.',
    data: [['2027', 38], ['2029', 61], ['2031', 92], ['2033', 121], ['2035', 140]] as [string, number][],
  },
  levels: {
    title: 'What did Shield find in the ads?',
    lead: 'Since 2029, Shield sorts every generated ad it analyzes into three levels. When something looks off, it warns you. When the data contradicts the offer, it pauses the purchase. You can continue.',
    caption: 'Breakdown of all generated ads analyzed by Shield in 2035, by level.',
    data: [
      { label: 'Information', pct: 71, note: '“made for you right now”' },
      { label: 'Attention', pct: 24, note: 'suspicious pattern, no proof' },
      { label: 'Proven', pct: 5, note: 'the ad lies, with the proof attached' },
    ],
    insight: '5% sounds small. Since each person sees an average of 140 generated ads a day, that is 7 ads per person, per day, lying about price, stock or delivery time.',
  },
  pause: {
    title: 'What happens when someone pauses?',
    lead: 'When Shield pauses a purchase, the decision stays with the person. This is what happened to purchases paused in 2035:',
    data: [
      { label: 'Did not resume the purchase within 30 days', pct: 46 },
      { label: 'Bought later, after thinking it over', pct: 39 },
      { label: 'Went ahead right away anyway', pct: 15 },
    ],
    insight: 'Of those who resumed later, 81% paid less, on the same product or a similar one. Added up, purchases not resumed within 30 days are worth R$ 36 billion (about $6.5 billion).',
  },
  brands: {
    title: 'And the brands, do they lose out?',
    lead: 'It’s the question brands ask us most. Among Fidu users, verified offers converted at 6.3%. Other offers converted at 3%.',
    caption: 'Conversion rate of verified offers and of other offers among Fidu users in 2035.',
    data: [
      { label: 'Verified offer', pct: 6.3 },
      { label: 'Other offers', pct: 3.0 },
    ],
    insight: '12,000 brands already carry the verified-offer seal.',
  },
  banks: {
    title: 'And the banks?',
    stats: [
      { value: '−23%', label: 'late bill payments among customers with Fidu' },
      { value: '−31%', label: 'of the card limit spent on impulse purchases' },
      { value: '41', label: 'partner banks and fintechs' },
    ],
  },
  usa: {
    title: 'Our first year in the United States',
    lead: 'In January, 40,000 Americans were in the closed beta. By December, 10 million use Fidu before they buy.',
    caption: 'Users in the US in 2035, in thousands (December counted through the 12th).',
    // thousands of users in the US, by month of 2035
    data: [['Jan', 40], ['Feb', 200], ['Mar', 550], ['Apr', 1000], ['May', 1550], ['Jun', 2150], ['Jul', 2850], ['Aug', 3700], ['Sep', 4650], ['Oct', 5750], ['Nov', 8300], ['Dec', 10000]] as [string, number][],
    insight: 'In November, Fidu added 2.55 million users in the US, the biggest jump of the year. It was the month of American Black Friday, when Guard froze $450 million in purchases that agents tried to make without the owner asking. By December, the base had reached 10 million.',
  },
  calc: {
    badge: 'PROJECTION · Brazil + US, 2035',
    market: 400_000_000,
    defaultShare: 15,
    defaultArpu: 5,
    shareLabel: 'People who shop online and use Fidu:',
    arpuLabel: 'Average revenue per user, per month:',
    perYear: 'per year, with',
    millionPeople: 'million people',
    note: 'Base: about 400 million people who shop online in Brazil (150 million) and the US (250 million) in 2035. In December 2035, Fidu has 60 million users, 15% of that, with average revenue near R$ 5 per user. Move the sliders to see how far this can go.',
  },
  partners: ['Banco Aurora', 'Cooperativa Ipê', 'Banco Maré', 'Lumen Card', 'Vela Pay', 'Bluewick CU', 'Harbor & Pine', 'Okaro Bank'],
  method: 'Fidu internal data from January to early December 2035, from users who authorized anonymous use of their information. Shield’s three levels classify all generated ads analyzed, not only those that became alerts. Paused and not resumed purchases: the sum of orders paused by Shield that the person did not place again within the following 30 days, within what Fidu can observe; a purchase made outside Fidu’s reach may not show up, and only pauses whose 30-day window ended before the cutoff date are counted. Offer conversion was measured among Fidu users; the difference between verified and other offers does not, by itself, show that the seal caused the increase. Percentages are rounded. Conversions from reais to dollars use a fixed rate of $1 = R$ 5.50. We estimate daily volume by multiplying the December 12 user count (60 million) by the average number of ads analyzed per user per day (140).',
  fiction: 'This study is part of the fictional narrative of Fidu in 2035. The figures presented for this period are part of the scenario.',
  closing: 'Protecting buyers became the best business for sellers.',
  // labels used by the page
  founderLabel: 'letter from the founder',
  founderSign: 'Plácido Gomes, founder',
  whoPays: 'Who pays for Fidu',
  line: 'plan',
  priceLogic: 'price and logic',
  revenueTitle: 'Revenue 2035',
  howMuch: 'How big this can get',
  trust: 'They trust us',
  trustMore: 'And 33 more banks, fintechs and credit unions.',
  methodTitle: 'Methodology',
  seeFidu: 'See Fidu at work',
}
