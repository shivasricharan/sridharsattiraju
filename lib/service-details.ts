/** Long-form service guides. Educational only: no products, returns or recommendations. */
export type ServiceDetail = {
  slug: string;
  summary: string;
  howItWorks: string[];
  costs: string[];
  risks: string[];
  questions: string[];
  documents: string[];
  notFor: string[];
  related: string[];
};

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "mutual-funds",
    summary:
      "A mutual fund collects money from many investors and invests it in line with a stated objective. You own units, and the value of each unit, the Net Asset Value (NAV), moves with the market value of what the fund holds.",
    howItWorks: [
      "An asset management company (AMC) launches schemes, each with an objective, such as growth over the long term or regular income, and a fund manager who follows it.",
      "You invest a lump sum or a fixed amount at regular intervals through a Systematic Investment Plan (SIP). Units are allotted at the NAV of the day your money is accepted.",
      "Each scheme carries a risk-o-meter, a regulator-mandated label from Low to Very High, which describes the scheme's risk as classified by the AMC.",
      "You can redeem units on any business day for open-ended schemes, though an exit load or tax may apply, and closed-ended schemes work differently.",
    ],
    costs: [
      "Expense ratio: an annual charge, shown as a percentage of the scheme's assets, taken inside the NAV. You never see a separate bill.",
      "Exit load: a fee some schemes charge if you redeem within a stated period.",
      "Regular plans include distribution commission paid by the AMC out of the expense ratio. Direct plans do not, and usually have a lower expense ratio.",
      "Taxes on gains depend on the scheme type and how long you hold it. The rules change, so confirm the current position with a qualified tax professional.",
    ],
    risks: [
      "Market risk: the NAV can fall, sometimes sharply, and you can get back less than you put in.",
      "Credit and interest-rate risk in debt schemes: borrowers can default, and prices of bonds move when interest rates change.",
      "Behaviour risk: selling in a panic or chasing whatever did well recently often hurts more than the market itself.",
      "Past performance does not tell you what will happen next.",
    ],
    questions: [
      "What is this scheme's stated objective, and does it match what my money is for?",
      "What does the risk-o-meter say, and how would I feel if the value fell by a fifth?",
      "What is the expense ratio, and is there an exit load?",
      "What is the difference in cost between the regular and direct plan, and what service do I receive for it?",
      "When might I need this money back?",
    ],
    documents: [
      "KYC completed once with a SEBI-registered intermediary, generally valid across fund houses",
      "PAN, and a bank account in your own name, submitted only through authorised KYC and transaction channels, never through this website",
      "Nomination details, or a declaration if you choose not to nominate",
    ],
    notFor: [
      "Money you may need within the next few months.",
      "Anyone looking for a guaranteed or fixed outcome.",
      "Anyone who would be unable to leave an investment alone through a long, uncomfortable fall.",
    ],
    related: ["what-is-a-mutual-fund", "regular-vs-direct-plans", "expense-ratio-and-exit-load", "understanding-the-risk-o-meter"],
  },
  {
    slug: "nps",
    summary:
      "The National Pension System is a voluntary, long-term retirement savings scheme regulated by the Pension Fund Regulatory and Development Authority (PFRDA). Contributions are invested, and the account is meant to be used for retirement.",
    howItWorks: [
      "You open a Permanent Retirement Account Number (PRAN). It stays with you across jobs and cities.",
      "You contribute regularly or occasionally. Your contributions are invested through professional pension fund managers, in the mix of asset classes the scheme rules allow.",
      "Tier I is the retirement account with restrictions on withdrawal. Tier II is a separate, more flexible account with no retirement lock-in.",
      "At exit, the rules decide how much can be taken as a lump sum and how much must be used to buy an annuity, a regular pension from an insurer. These rules have been revised over time.",
    ],
    costs: [
      "NPS has account opening, annual maintenance and fund management charges, set by the regulator and the intermediaries.",
      "Annuity purchase at exit has its own pricing, set by the annuity provider.",
      "Tax treatment of contributions, growth and withdrawal depends on your circumstances and the current rules.",
    ],
    risks: [
      "Returns are market-linked and not guaranteed, even though the account is for retirement.",
      "Money in Tier I is largely locked in until retirement, so it is a poor place for short-term needs.",
      "Rules on withdrawal, annuity and taxation can change.",
      "The annuity you eventually buy depends on rates at that time.",
    ],
    questions: [
      "How long until I plan to retire, and can I truly leave this money alone until then?",
      "What happens at exit under the rules in force today?",
      "How does the lock-in affect my emergency savings?",
      "Which of the available choices, such as active or auto, would I understand well enough to explain to someone else?",
    ],
    documents: [
      "KYC documents through the process of the registered intermediary",
      "Bank account details in your own name",
      "Nomination details",
    ],
    notFor: [
      "Money you might need before retirement age.",
      "Anyone who has not yet built emergency savings.",
    ],
    related: ["nps-basics-explained", "thinking-about-retirement", "planning-retirement-income"],
  },
  {
    slug: "etfs",
    summary:
      "An exchange-traded fund (ETF) is a fund whose units are bought and sold on a stock exchange during trading hours, like a share. Many ETFs follow an index, a commodity or a similar benchmark.",
    howItWorks: [
      "You need a demat account and a trading account. You place an order at the price you see on the exchange.",
      "The market price can differ slightly from the fund's underlying value, because it depends on buyers and sellers at that moment.",
      "Most ETFs aim to follow their benchmark rather than beat it. How closely they manage that is called tracking error.",
      "Units are held in your demat account, not in a fund-house folio.",
    ],
    costs: [
      "Expense ratio: an annual charge on the fund, usually low for plain index ETFs.",
      "Brokerage, taxes and other charges when you buy or sell on the exchange.",
      "The spread between buy and sell prices, which is wider when few people trade the ETF.",
    ],
    risks: [
      "Market risk: an ETF falls when its benchmark falls.",
      "Liquidity risk: some ETFs trade rarely, so selling quickly at a fair price can be hard.",
      "Tracking difference: the ETF may trail its benchmark by more than its stated costs.",
      "Easy trading can tempt people into frequent, emotional decisions.",
    ],
    questions: [
      "What benchmark does this ETF follow, and what is in it?",
      "How much trading happens daily, and how wide is the spread?",
      "What is the total cost, including brokerage and taxes?",
      "Do I want to place my own exchange orders, or would a fund purchased directly from the AMC suit me better?",
    ],
    documents: [
      "A demat and trading account with a registered broker",
      "KYC and bank details in your own name",
    ],
    notFor: [
      "Anyone uncomfortable placing orders on an exchange.",
      "Anyone who would trade often because prices are visible all day.",
    ],
    related: ["etf-basics", "types-of-mutual-fund-categories", "understanding-investment-risk"],
  },
  {
    slug: "bonds",
    summary:
      "A bond is a loan. You lend money to a government or company, and they promise to pay interest, called the coupon, and return the principal on a stated date.",
    howItWorks: [
      "Each bond has a face value, a coupon rate, a maturity date and an issuer. Interest is paid at stated intervals.",
      "Credit rating agencies assign ratings that estimate how likely the issuer is to repay. A higher rating means lower estimated credit risk, not zero risk.",
      "Bonds can be bought when issued, or afterwards on the secondary market, where prices move with interest rates and perceptions of the issuer.",
      "Yield to maturity describes the annualised return if you hold to maturity and every payment is made as promised.",
    ],
    costs: [
      "Platform, brokerage or dealing charges, which vary.",
      "Taxes on interest and on any gain or loss when you sell.",
      "Bid-offer spreads on the secondary market, which can be large for bonds that rarely trade.",
    ],
    risks: [
      "Credit risk: the issuer may delay or fail to pay.",
      "Interest-rate risk: when market rates rise, existing bond prices generally fall.",
      "Liquidity risk: you may be unable to sell before maturity, or only at a discount.",
      "A high coupon often signals higher risk, not a bargain.",
    ],
    questions: [
      "Who is the issuer, and what do independent ratings and filings say about it?",
      "Is the bond secured, and what happens if the issuer cannot pay?",
      "What happens if I need to sell before maturity?",
      "What portion of my savings would one issuer represent?",
    ],
    documents: [
      "Demat account, KYC and bank details",
      "The offer document or term sheet for the specific bond, read in full before investing",
    ],
    notFor: [
      "Anyone who cannot afford a delay in repayment.",
      "Anyone who has not read the offer document.",
    ],
    related: ["bonds-basics", "understanding-investment-risk", "how-to-spot-investment-fraud"],
  },
  {
    slug: "fixed-deposits",
    summary:
      "A fixed deposit places a lump sum with a bank or company for a set term at an agreed interest rate, on that issuer's terms.",
    howItWorks: [
      "You choose an issuer, an amount and a term. Interest is paid out regularly or added to the deposit and paid at maturity.",
      "Rates differ between issuers, terms and depositor categories.",
      "Withdrawing before maturity is usually allowed, often with a penalty on the interest.",
      "Safety depends on who holds the money. Deposits with banks are insured by the Deposit Insurance and Credit Guarantee Corporation up to ₹5 lakh per depositor per bank. Company deposits are not insured.",
    ],
    costs: [
      "Premature withdrawal penalties.",
      "Tax on interest, which is added to your income and taxed at your slab rate.",
      "The opportunity cost of locking money in at a rate that may later look low, or high.",
    ],
    risks: [
      "Issuer risk: higher for company deposits than for banks, and not covered by deposit insurance.",
      "Inflation risk: interest may not keep pace with rising prices after tax.",
      "Reinvestment risk: at maturity, rates may be lower than when you started.",
      "A rate noticeably above the rest of the market deserves questions, not excitement.",
    ],
    questions: [
      "Who is the issuer, and what is its rating and track record?",
      "Is this deposit insured, and up to what amount?",
      "What is the penalty if I need the money early?",
      "Is the issuer registered or regulated for taking deposits?",
    ],
    documents: ["KYC and bank details in your own name", "The issuer's application form and terms"],
    notFor: [
      "Anyone who may need the full amount back before the term ends.",
      "Anyone chasing a rate far above what banks offer.",
    ],
    related: ["fixed-deposit-safety-checklist", "how-to-spot-investment-fraud", "emergency-fund-basics"],
  },
  {
    slug: "pms",
    summary:
      "Portfolio Management Services are offered by SEBI-registered portfolio managers who manage a portfolio of securities for an individual client, for a fee. SS Works is not a portfolio manager.",
    howItWorks: [
      "The portfolio manager invests your money in listed securities, in your own name, under an agreed strategy.",
      "Regulations set a minimum investment, currently ₹50 lakh for most investors. Check the current figure.",
      "The manager reports your holdings, transactions and performance to you, usually with a disclosure document that explains the strategy and its risks.",
      "Under a discretionary service the manager decides what to buy and sell. Other service types give you more say.",
    ],
    costs: [
      "Management fees, which may be fixed, linked to performance, or a mix.",
      "Brokerage, custody and other operating expenses.",
      "Exit loads in the first years, and taxes on every sale made inside your portfolio.",
    ],
    risks: [
      "Concentration: portfolios often hold relatively few stocks, so one wrong call matters more.",
      "Market risk: values can fall significantly, and returns are never assured.",
      "Manager risk: results depend on one team's choices.",
      "Cost drag: fees and taxes reduce what you keep.",
    ],
    questions: [
      "What is the strategy, and how has the manager behaved in falling markets?",
      "What are all the fees, including performance fees and how they are calculated?",
      "How is performance measured and reported, and over which period?",
      "What proportion of my wealth would this represent?",
    ],
    documents: [
      "The portfolio manager's disclosure document, read in full",
      "KYC, bank details and the manager's agreement and risk profile forms",
    ],
    notFor: [
      "Anyone who does not meet the regulatory minimum.",
      "Anyone who would be unsettled by a portfolio concentrated in a few holdings.",
    ],
    related: ["pms-what-to-know", "mutual-funds-pms-aif-sif-compared", "aif-basics", "sif-basics", "how-to-spot-investment-fraud"],
  },
];

export const serviceDetail = (slug: string) => serviceDetails.find((s) => s.slug === slug);
