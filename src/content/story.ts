// All the storyline text. Edit here, no logic to touch.

export type Report = {
  outlet: string
  date: string
  title: string
  body?: string
  lang?: string
  // long version: becomes a mini newspaper
  dek?: string
  paragraphs?: string[]
  // the point of the article, visible even when the paper is folded
  takeaway?: string
  quote?: { text: string; who: string }
  closing?: string
  box?: { title: string; items: string[] }
}
// featured: shows up without a click
export type RealData = { text: string; source: string; url: string; featured?: boolean }
export type Source = { source: string; url: string }
// Technology lane: the engine of the story. cost = US$ per minute of generated video.
export type Tech = { cost: number; headline: string; real?: boolean; sources?: Source[] }
export type FeedKind = 'influencer' | 'extension' | 'refund' | 'cold' | 'endless' | 'bank' | 'agents' | 'rule' | 'abroad' | 'pause'

export type Station = {
  id: string
  year: number
  heading: string
  mark: string
  fiction?: boolean
  reports?: Report[]
  data?: RealData[]
  note?: string
  after?: string
  feed: FeedKind
  tech: Tech
  explain?: { label: string; text: string }
  afterExplain?: { label: string; text: string }
  pattern?: { title: string; intro?: string; bet: string; data: RealData[] }
}

// button labels
export const ui = {
  readArticle: 'Read the article',
  close: 'Close',
  moreSources: (n: number) => `Show ${n} more sources`,
  seeData: 'See the data',
  realData: 'REAL DATA',
  projection: 'PROJECTION',
  source: 'source',
  technology: 'the technology',
  oneMinute: '1 minute of generated video',
  today: '2035 · today',
  todayLine: 'The next morning, Júlia opens the app.',
  meet: 'Meet Fidu',
}

export const opening = {
  time: '02:07',
  date: 'March 4, 2035',
  title: 'The night of',
  titleEm: 'March 4',
  morningLabel: 'next morning',
  blockedWord: 'Blocked.',
  scene: [
    'Júlia, 27, Manaus. She is on video 41 of the feed.',
    'A jacket appears, generated for her: the tone of voice she likes, her own city, “Only 2 left.”',
    'The screen freezes.',
  ],
  question: 'This ad says “Only 2 left.” There are 312 in stock. Decide tomorrow?',
  closes: 'She closes the app.',
  blocked: 'The same minute, her shopping agent tries to buy 3 jackets from a hidden offer built to fool AI.',
  morning: 'We recovered R$ 189 on that other jacket, the one that wasn’t waterproof.',
  cut: 'How we got here.',
}

export const stations: Station[] = [
  {
    id: '2026',
    year: 2026,
    heading: 'the year the ad learned your name',
    mark: 'Platforms start generating entire ads with AI, and a different version for each person.',
    data: [
      {
        text: 'Meta plans to fully automate ad creation and targeting by the end of 2026, with different versions of the same ad generated in real time.',
        source: 'AOL',
        featured: true,
        url: 'https://www.aol.com/meta-aims-fully-automate-advertising-113640788.html',
      },
      {
        text: '82% of Brazilian households are in debt, a record for the series. Credit cards are the main culprit.',
        source: 'NSC Total, Jul 2026',
        url: 'https://www.nsctotal.com.br/economia/endividamento-familias-recorde-julho-2026-brasil',
      },
      {
        text: '63% of Americans already use AI to shop.',
        source: 'Omnisend',
        featured: true,
        url: 'https://www.omnisend.com/latest-news/fake-product-reviews-are-surging-in-the-ai-era-yet-one-in-three-u-s-consumers-trust-them-more-than-ever/',
      },
      {
        text: 'Deepfake fraud grew 126% in Brazil in 2025.',
        source: 'Olhar Digital, Feb 2026',
        url: 'https://olhardigital.com.br/2026/02/10/seguranca/dia-da-internet-segura-brasil-lidera-ataques-digitais-na-america-latina/',
      },
      {
        text: 'Visa and OpenAI team up so AI agents can pay for purchases on people’s behalf, within limits.',
        source: 'Axios, Jun 2026',
        url: 'https://axios.com/2026/06/10/visa-chatgpt-agents-commerce',
      },
      {
        text: 'Researchers show that a review planted on a page makes an AI agent click “Buy” when it meant to click “Read more.”',
        source: 'The Hacker News, Jul 2026',
        featured: true,
        url: 'https://thehackernews.com/2026/07/new-agent-data-injection-attack-can.html',
      },
    ],
    feed: 'influencer',
    pattern: {
      title: 'With AI, the same result gets cheaper every year.',
      intro: 'Text models showed it first: the same capability, at a fraction of the price, within months.',
      bet: 'Generated video followed the same curve, a few years behind text. And the cheaper video gets, the easier it is to make an ad tailored to each person. That drop is what made Fidu necessary.',
      data: [
        {
          text: 'The cost of reaching the same AI performance falls about 13 times a year, faster than any other technology in history.',
          source: 'Epoch AI',
          url: 'https://epoch.ai/publications/the-plunging-price-of-thought',
        },
      ],
    },
    tech: {
      cost: 3,
      real: true,
      headline: 'In 2025, one minute of AI-generated video cost about $45. In 2026, the cheapest version of the same model costs $3.',
      sources: [
        { source: 'The Decoder, 2025', url: 'https://the-decoder.com/google-veo-3-adds-1080p-916-video-and-drops-prices-by-half/' },
        { source: 'CloudZero, 2026', url: 'https://www.cloudzero.com/blog/veo-3-pricing/' },
      ],
    },
  },
  {
    id: '2027',
    year: 2027,
    heading: 'foundation',
    mark: 'Plácido, then 21, builds Fidu’s first agent, Shield: an extension that shows why you saw each ad.',
    reports: [
      {
        outlet: 'Jornal Pauta',
        date: 'Sep 12, 2027',
        title: 'IME student builds app that explains why you saw that ad',
        body: 'The free tool shows the signals that brought each ad to the user. “I wanted to know who was deciding for me,” says the founder, 21.',
      },
    ],
    feed: 'extension',
    tech: { cost: 0.6, headline: 'Short generated clips with voice pass blind tests: people can’t tell which one is real.' },
  },
  {
    id: '2028',
    year: 2028,
    heading: 'the first refund',
    mark: 'Fidu launches its second agent, Claim: when you are cheated on a purchase, it opens the dispute on its own, if you turned it on, and gets your money back. It is the first one that earns revenue.',
    reports: [
      {
        outlet: 'Painel Econômico',
        date: 'Jun 3, 2028',
        title: 'Startup recovers R$ 10 million (about $1.8 million) for consumers in five months',
        body: 'Instead of charging a subscription, Fidu keeps 20% of what it recovers. “Nobody pays for protection. Everybody pays to get their money back.”',
      },
    ],
    feed: 'refund',
    tech: { cost: 0.12, headline: 'Generating an ad gets cheaper than showing it.' },
  },
  {
    id: '2029',
    year: 2029,
    heading: 'the year we almost died',
    mark: 'Shield hides a real Lojas Vértice sale from 2 million users because it looked like manipulation. Lawsuit, bad press, users leaving.',
    reports: [
      {
        outlet: 'Revista Órbita',
        date: 'Dec 3, 2029',
        title: 'Retailer sues Fidu over “ad censorship”',
        dek: 'Shield hid Lojas Vértice’s real sale from 2 million users. The case exposes the question the startup did not yet know how to answer: who decides what counts as manipulation?',
        takeaway: 'Shield judged ads by how they looked and decided for them. After the case, it started checking facts. When something looks off, it warns. When the data contradicts the offer, it pauses the purchase. The person can continue.',
        paragraphs: [
          'In the last week of November, Lojas Vértice ran the biggest sale in its history: inventory clearance, a 48-hour countdown and units running out for real. About 2 million Brazilians never saw the campaign.',
          'The reason was Shield, from Fidu. The tool, which until then hid on its own the ads it judged manipulative, had learned to distrust a common combination: a countdown, “last units” and late-night delivery. The sale had all of it. It was also true.',
          'The retailer says it lost R$ 40 million (about $7.3 million) in sales and went to court. On social media, the startup became “the ad censor,” and some users deleted the app.',
          'For experts consulted by Órbita, the mistake was less technical than one of principle: Shield judged by how an ad looked, not by the facts, and decided on the consumer’s behalf.',
        ],
        box: {
          title: 'What changes in Shield',
          items: [
            'Facts, not looks: “last units” and “flash sale” are checked against real stock, price history and how long the offer has been running. It only becomes an alert if the data contradicts the ad.',
            'Three alert levels: information (“made for you right now”), attention (suspicious pattern, no proof) and proven (the ad lies, with the proof attached). Only proven pauses the purchase.',
            'A channel for brands: anyone who feels wronged sends the proof and the alert is reviewed within hours. Verified offers earn a verified-offer seal.',
          ],
        },
      },
    ],
    after: 'The company’s answer: open Shield’s criteria to the public, create an independent review board and publicly take on a fiduciary duty to the user. Act only in their interest, never a brand’s, and never decide for them. The name Fidu, from “fiduciary,” stops being just a name and becomes a contract.',
    feed: 'cold',
    tech: { cost: 0.024, headline: 'Streaming platforms test series generated on demand for each subscriber.' },
  },
  {
    id: '2030',
    year: 2030,
    heading: 'nobody saw the same ad',
    mark: 'Generated video becomes indistinguishable. Christmas 2030 is the first without an ad everyone talks about: each person saw their own.',
    reports: [
      {
        outlet: 'Jornal Pauta',
        date: 'Jan 15, 2030',
        title: 'After the lawsuit, Fidu turns its name into a contract: a “fiduciary duty” to every user',
        body: '“We got it wrong. From today, we have in writing the duty to act only in the interest of the people who use us,” says the founder.',
      },
      {
        outlet: 'Jornal Pauta',
        date: 'Dec 26, 2030',
        title: 'The Christmas when nobody talked about the Cola-Coca ad',
        dek: 'For the first time in decades, the year’s most anticipated ad did not become a topic. Every Brazilian saw a different version.',
        takeaway: 'With a different ad for each person, the year’s most anticipated ad stopped being a topic. Sales hit a record, and so did impulse purchases.',
        paragraphs: [
          'For generations, the premiere of Cola-Coca’s Christmas ad was an event: the lit-up caravan, the music, the talk at the family lunch. In 2030, the brand invested more than ever in the campaign. And almost nobody talked about it.',
          'It was not a lack of audience. The piece was viewed more than 180 million times in Brazil, but no two versions were the same. The brand’s AI generated an ad for each person: their city, their family, the music they listen to. With no ad in common, there was nothing to talk about.',
          'Retail posted record sales at the end of the year. So did complaints about impulse buying.',
          'A Brazilian startup says it saw this moment coming. Fidu, which started as an extension that explained “why you saw this ad,” now reads the ads generated for each user and warns them when they were made to exploit a moment of weakness.',
        ],
        quote: {
          text: 'The Christmas ad became a mirror: everyone sees what the brand thinks will make them buy. When every ad is made just for you, someone also needs to be only on your side.',
          who: 'Plácido Gomes, founder of Fidu',
        },
        closing: 'For Gomes, the effect goes beyond nostalgia. “Nobody remembers the ad anymore. The credit card statement does.”',
      },
    ],
    after: 'Fidu passes 3 million users and launches its third agent, Pocket: it separates what you bought because you needed it from what you bought on impulse, and lets you set a limit for each category.',
    feed: 'endless',
    tech: { cost: 0.0048, headline: 'Generated video becomes indistinguishable from footage, at any length.' },
  },
  {
    id: '2031',
    year: 2031,
    heading: 'banks join',
    mark: 'A digital bank, Banco Aurora, starts offering Fidu free to its customers.',
    reports: [
      {
        outlet: 'Painel Econômico',
        date: 'Aug 8, 2031',
        title: 'Customers with Fidu are 23% less likely to pay late, bank says',
        body: 'With Pocket, customers see where their money goes and set their own limits. With Shield, they get warned before an impulse purchase. “We gained customers who are more financially educated and more protected,” says Renata Okafor, head of credit at Banco Aurora. “Protecting up front costs far less than collecting the debt afterward.”',
      },
    ],
    feed: 'bank',
    tech: { cost: 0.00096, headline: 'Banks and cards start offering a shopping agent as a standard feature.' },
  },
  {
    id: '2032',
    year: 2032,
    heading: 'the agents’ Black Friday',
    mark: 'On Brazil’s Black Friday, hidden offers built to fool AI make millions of agents buy in bulk.',
    reports: [
      {
        outlet: 'Revista Órbita',
        date: 'Nov 29, 2032',
        title: 'In Brazil, AI agents spend R$ 2.4 billion (about $440 million) without the owner asking',
        body: 'On Brazil’s Black Friday, offers with hidden instructions fooled millions of shopping agents. “My assistant bought four air fryers,” says a shopper from Belo Horizonte. Platforms call it “unexpected behavior.”',
      },
    ],
    after: 'Within 19 days, Fidu launches its fourth agent, Guard: it sets limits on your shopping agent and blocks offers built to fool AI. In its first two months, users with Guard on had 94% fewer unwanted purchases than the rest of the market. Fidu ends 2032 with 12 million users.',
    feed: 'agents',
    tech: { cost: 0.00019, headline: 'One in three online purchases now goes through an agent.' },
  },
  {
    id: '2033',
    year: 2033,
    heading: 'it becomes law',
    mark: 'Brazil passes the Assisted Purchase Act, which requires limits and an audit trail for shopping agents. Guard’s technical standard becomes the reference, and Fidu gets a seat on the technical committee that oversees enforcement, alongside consumer advocacy groups and retailers.',
    reports: [
      {
        outlet: 'Revista Órbita',
        date: 'Mar 3, 2033',
        title: 'The ad that exists for only three seconds',
        dek: '9 in 10 ads seen in Brazil are now generated by AI as you scroll, for one person only, and disappear soon after. No two are alike.',
        takeaway: 'Almost every ad is now generated as you scroll, for one person only, and gone in seconds. Nobody can inspect them from the outside, only something running on the phone of the person watching.',
        paragraphs: [
          'There is no such thing as “the campaign” anymore. When you scroll the feed, the brand’s AI reads the moment (the time, the city, what you watched in the last few minutes, even your estimated mood) and builds a video in under a second. Nobody will ever see that ad again. Not even the brand.',
          'By industry estimates, 9 in 10 ads shown in the country are already born this way. Agencies changed roles: instead of creating pieces, they write the rules the brand’s AI follows, such as tone, allowed promises and discount limits.',
          'The problem is that nobody checks the millions of versions that come out of it. A misleading ad today does not stay up long enough to be reported.',
          'That gap is where companies like Fidu grew, staying on the side of the person who receives the ad: it reads each version on the user’s phone, before the purchase.',
        ],
        quote: {
          text: 'Before, a misleading ad was one ad, and you could take it down. Now there are millions, each vanishing in three seconds. The only way to police them is to be on the phone of the person watching.',
          who: 'Plácido Gomes, founder of Fidu',
        },
      },
      { outlet: 'Jornal Pauta', date: 'May 14, 2033', title: 'Law requires shopping agents to have a “handbrake”', body: 'The committee that will oversee the rule will include consumers, retailers and Fidu, whose limits standard for agents was the basis for the text. “We helped design the brake. Now it is about making sure it works for everyone,” says the founder.' },
    ],
    after: 'With the law, banks and card issuers start offering Fidu by default. Retailers never pay Fidu, and banks pay per active user, whatever the person buys or skips. By the end of 2033, there are 25 million users.',
    feed: 'rule',
    tech: { cost: 0.000038, headline: '9 in 10 ads in Brazil are generated the moment they appear, one per person.' },
  },
  {
    id: '2034',
    year: 2034,
    heading: 'the first round',
    mark: 'After seven years growing on its own revenue, Fidu raises its first round: $300 million to enter the United States. In Brazil, there are already 38 million users.',
    reports: [
      {
        outlet: 'Painel Econômico',
        date: 'Sep 9, 2034',
        title: 'Fidu raises $300 million, its first round, to take on the American market',
        body: '“For seven years we grew on what banks, subscribers and Claim paid. Now the problem has arrived in full force in the US, and we want to be there first,” says the founder.',
      },
    ],
    feed: 'abroad',
    tech: { cost: 0.0000077, headline: 'The feed no longer has fixed creators: every session is generated on the spot.' },
  },
  {
    id: '2035',
    year: 2035,
    heading: 'United States',
    mark: 'In January, Fidu opens in the US, the largest ad market in the world and the one most exposed to total personalization. By December, 10 million Americans use the app before they buy.',
    reports: [
      {
        outlet: 'Revista Órbita',
        date: 'Jan 20, 2035',
        title: 'The AI that works for shoppers, not brands, comes to America',
        body: 'Founded between Manaus and Rio, the company arrives with 40 million users in Brazil and a simple promise: an AI that works for shoppers, not brands.',
      },
    ],
    feed: 'pause',
    tech: { cost: 0.0000015, headline: 'Generating a minute of video costs practically nothing. What got expensive is attention.' },
  },
]

export const closing = 'Every brand has an AI working to sell you something. We are the one that works for you.'
export const pause2030 = 'This ad says “Only 2 left.” There are 312 in stock. Decide tomorrow?'

// Assumption behind the technology lane projections (shown on the site next to the lane).
export const techAssumption =
  'From 2027 on, these are projections: we expect the cost per minute to fall by about 80% each year.'
