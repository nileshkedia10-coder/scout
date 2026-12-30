const PRONTO_CASE = {
  "id": "pronto",
  "name": "Pronto",
  "theme": "Instant home services / consumer marketplace",
  "stage": "Series B extension reported May 2026",
  "verdict": "Prioritise diligence",
  "thesis": "Recurring household help could improve paid-shift utilisation and reduce dispatch costs. Test whether mature hubs can earn positive local contribution at normal prices while retaining customers and workers. Growth alone does not prove this thesis.",
  "site": "https://www.withpronto.com/",
  "location": "India (Bengaluru / NCR / Mumbai)",
  "model": "homehelp",
  "inputs": [
    8,
    5,
    160,
    20,
    650,
    100
  ],
  "sources": [
    {
      "date": "28 Dec 2026 (accessed)",
      "label": "Pronto official website",
      "url": "https://www.withpronto.com/",
      "fact": "Pronto advertises instant (within 15 minutes), scheduled and recurring household help from trained, background-checked professionals, with app-based pricing. It lists 11 cities. These are company claims, not verified service levels.",
      "type": "Company"
    },
    {
      "date": "11 Aug 2025",
      "label": "General Catalyst investment thesis",
      "url": "https://www.generalcatalyst.com/stories/seeding-the-future-with-pronto",
      "fact": "General Catalyst announced co-leading Pronto funding and described a hyperlocal hub-led operating model, task-based worker training and recurring bookings. The investor describes founder Anjali Sardana’s focus on informal labour markets.",
      "type": "Investor"
    },
    {
      "date": "March 2026 (round date)",
      "label": "Pronto company announcement on LinkedIn",
      "url": "https://www.linkedin.com/posts/withpronto_we-just-raised-25m-in-a-new-round-led-by-activity-7434551359825338369-Z_Zz",
      "fact": "Pronto announced a USD 25m round led by Epiq Capital. Founder Anjali Sardana reported over 18,000 daily bookings and 3,000 professionals at the time; definitions and profitability were not disclosed.",
      "type": "Company"
    },
    {
      "date": "7 May 2026",
      "label": "Reuters: Series B extension",
      "url": "https://www.reuters.com/world/india/indian-instant-home-services-startup-pronto-raises-20-million-valuation-doubles-2026-05-07/",
      "fact": "Reuters reported a USD 20m Series B extension from Lachy Groom, following the USD 25m March tranche, at a reported USD 200m valuation. CEO reported more than 26,000 daily bookings and a 55% reduction in burn per booking during the preceding quarter; both are historical founder claims.",
      "type": "Reporting"
    },
    {
      "date": "16 Oct 2026",
      "label": "Urban Company Q2 FY27 issuer results",
      "url": "https://uc-investor-reports.s3.ap-southeast-1.amazonaws.com/Urban_Company_Q2%20FY27_results_Press_release.pdf",
      "fact": "Urban Company reported INR 174 crore of adjusted EBITDA investment/loss in InstaHelp for the September 2026 quarter; its stated loss per order improved from INR 346 to INR 279 quarter-on-quarter. These are competitor metrics, not Pronto metrics.",
      "type": "Company"
    },
    {
      "date": "28 Dec 2026 (accessed)",
      "label": "Lightspeed portfolio: Snabbit",
      "url": "https://www.lsvp.com/companies/snabbit",
      "fact": "Lightspeed publicly lists Snabbit as a portfolio company backed since 2025.",
      "type": "Investor"
    },
    {
      "date": "28 Dec 2026 (accessed)",
      "label": "Snabbit official website",
      "url": "https://www.snabbit.com/about",
      "fact": "Snabbit advertises on-demand household help around 10 minutes, trained and verified workers, hourly pricing and company-reported availability across 11 cities.",
      "type": "Company"
    },
    {
      "date": "24 Nov 2026",
      "label": "Moneycontrol: reported Provision Labs restructuring",
      "url": "https://www.moneycontrol.com/news/business/startup/pronto-to-become-provision-labs-subsidiary-as-anjali-sardana-pivots-to-physical-ai-eyes-50-million-fundraise-14087550.html",
      "fact": "Moneycontrol reported discussions about a possible Pronto restructuring under Provision Labs and proposed fundraising. Founder disputed a common ownership structure, stated both brands would remain independent and denied a change in Pronto strategy. No completed restructuring or fundraise is established.",
      "type": "Reporting"
    },
    {
      "date": "28 Dec 2026 (accessed)",
      "label": "Pronto Assured public FAQ",
      "url": "https://www.withpronto.com/frequently-asked-questions/",
      "fact": "Pronto describes optional premium session recording for dispute handling, consent requirements and anonymisation. The FAQ does not establish rights to reuse data for model training, monetisation or any transfer to Provision Labs.",
      "type": "Company"
    },
    {
      "date": "2026 (ministry letter; rules notified 8 May 2026)",
      "label": "Ministry of Labour & Employment",
      "url": "https://www.labour.gov.in/static/uploads/2026/06/bf984f1f8dcb851e941d487da0961dd1.pdf",
      "fact": "Ministry says the Social Security Code became effective 21 Nov 2025; under Rule 48(2) of the 2026 rules aggregators must transmit platform-worker details to the designated portal. Verify exact applicability and compliance for Pronto.",
      "type": "Regulator"
    },
    {
      "date": "13 Nov 2025",
      "label": "MeitY: DPDP Act commencement notification",
      "url": "https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf#page=2",
      "fact": "Gazette prescribes phased commencement of Digital Personal Data Protection Act provisions. Assess relevant obligations and dates, especially consent, retention and data use; do not assume all provisions are already in effect.",
      "type": "Regulator"
    }
  ],
  "peers": [
    {
      "name": "Snabbit",
      "reason": "Direct instant domestic-help competitor and disclosed Lightspeed portfolio company; compare supply density, reliability and repeat usage, not valuation without comparable data."
    },
    {
      "name": "Urban Company (InstaHelp)",
      "reason": "Listed incumbent with disclosed segment economics; compare subsidy intensity and route to sustainability, not directly to Pronto margins."
    },
    {
      "name": "Independent domestic workers",
      "reason": "Existing scheduled local alternatives; test reliability, total price, continuity and worker economics through permitted public or direct research."
    }
  ],
  "hypotheses": [
    "Dense recurring customer cohorts may improve paid-shift utilisation and reduce dispatch costs without compromising service quality or worker earnings.",
    "Durable advantage may come from local supply reliability and repeat bookings rather than a faster arrival promise alone.",
    "Optional physical AI data may create incremental value only if rights, consent, cost and ownership are independently established; value it at zero in a standalone consumer scenario."
  ],
  "questions": [
    "What are 30/90/180-day repeat, full-price retention and contribution by city, hub and acquisition cohort after subsidies?",
    "How many paid versus billable hours per professional per shift, and how do guarantee pay, cancellations, transit and attrition change hub contribution?",
    "What is the gross customer receipt-to-net revenue reconciliation and true CAC payback after refunds, payment costs, compliance, training and central overhead?",
    "What are actual worker net earnings per total hour, safety incident rates, rebooking/fill rates, and supply retention? How does the business meet platform-worker social security obligations?",
    "What is the current cap table and cash runway? How are Provision Labs ownership, management time, IP, consent and commercial data rights structured? Obtain current legal documentation before attribution."
  ],
  "baseline": "2026-12-28",
  "gates": [
    {
      "id": "retention",
      "name": "Demand without discounts",
      "question": "Do customers keep booking at ordinary prices after introductory offers expire?",
      "challenge": "Weak full-price repeat by 90 days or cohorts that only return when discounted.",
      "needed": "30/90/180-day repeat and paid order frequency by acquisition cohort and promo exposure."
    },
    {
      "id": "economics",
      "name": "Profitable local density",
      "question": "Can a mature hub fill paid shifts enough to cover worker pay and local costs?",
      "challenge": "Mature hubs remain contribution-negative at ordinary prices, even at high utilisation.",
      "needed": "Paid versus billable hours, net receipts per hour, worker pay, dispatch costs and mature-hub P&L."
    },
    {
      "id": "supply",
      "name": "Reliable and sustainable supply",
      "question": "Can Pronto retain professionals and consistently deliver service quality as it scales?",
      "challenge": "High worker attrition or falling net earnings per total hour, low fill rates, or rising safety incidents.",
      "needed": "Worker retention, earnings, cancellations, fill rates, safety and applicable gig-worker compliance."
    },
    {
      "id": "governance",
      "name": "Ownership, capital and data rights",
      "question": "Is the consumer business independently underwritable, without speculative AI value?",
      "challenge": "Unclear cap table, cash runway, founder bandwidth or rights to sensitive household data.",
      "needed": "Current entity structure, cap table, runway, data use and consent policies. The Nov 2026 reported restructuring is disputed by the founder."
    }
  ]
};

// Concise, source-linked screening synthesis; exact evidence snapshots invalidate stale summaries.
PRONTO_CASE.memoHighlights = [
  ["Pronto advertises 15-minute arrival, instant, scheduled and recurring home help in 11 cities. These are company claims, not measured service levels.", [0]],
  ["Pronto announced USD 25m in March 2026; Reuters reported a USD 20m extension in May at a reported USD 200m valuation. Historical founder booking claims are not audited paid orders.", [2,3]],
  ["Urban Company reported INR 174 crore of Q2 FY27 InstaHelp adjusted EBITDA investment/loss, with loss per order falling to INR 279 from INR 346. These are competitor results, not Pronto metrics.", [4]],
  ["Moneycontrol reported possible Provision Labs restructuring in November 2026. The founder disputed common ownership and a strategy change. No transaction is confirmed.", [7]]
].map(([text,indices])=>({text,urls:indices.map(i=>PRONTO_CASE.sources[i].url),facts:indices.map(i=>PRONTO_CASE.sources[i].fact)}));
