"""One-off generator for the first batch of educational articles (all pending owner review)."""
import pathlib

OUT = pathlib.Path(__file__).resolve().parent.parent / "content" / "articles"

ARTICLES = [
("regular-vs-direct-plans", "Regular and direct plans: what is the difference?", "Same scheme, same portfolio, different cost and different help.", "Mutual Fund Basics", ["costs", "plans"], "2026-12-10",
"""Most mutual fund schemes come in two versions of the same portfolio: a **regular plan** and a **direct plan**.

## What is the same

Both invest in exactly the same securities, run by the same fund manager. The scheme's objective and risk-o-meter are identical.

## What is different

- **Regular plan:** bought through a distributor. The scheme's expense ratio includes a commission paid to the distributor.
- **Direct plan:** bought straight from the fund house or a platform that does not take commission. There is no distribution commission, so the expense ratio is lower.

Because the costs differ, the two plans have different NAVs and, over time, different returns, even though the portfolio is the same.

## What the extra cost pays for

A distributor can help you understand categories, complete KYC and forms, make transactions, and handle service requests. If you are comfortable doing these yourself, a direct plan may be sufficient. If you would value the help, a regular plan is how that help is paid for.

## Questions worth asking

- What does the regular plan cost compared with the direct plan, in percentage terms?
- What service will I get for the difference?
- How is the distributor paid, and could that influence what is suggested?

## Key points

- Same portfolio, different cost.
- Neither plan is right for everyone.
- Always ask how the person helping you is paid. See [how SS Works is paid](/how-i-am-paid)."""),

("expense-ratio-and-exit-load", "Expense ratio and exit load, explained", "Two costs inside every mutual fund, and how to find them.", "Mutual Fund Basics", ["costs"], "2026-12-11",
"""Mutual funds do not send you a bill, so their costs are easy to overlook. Two are worth knowing.

## Expense ratio

The expense ratio is the yearly cost of running a scheme, shown as a percentage of the money in it. It covers fund management, administration, marketing and distribution commission in regular plans.

You never pay it separately. It is deducted from the scheme's assets every day, which means it is already reflected in the NAV you see.

A small difference matters over long periods. A scheme that costs one percentage point more each year takes that amount out of your money every year, whether the market rises or falls.

## Exit load

Some schemes charge an **exit load** if you redeem within a stated period, for example within a year of investing. It is a percentage of the amount you take out. After the stated period, there is usually none.

## Where to find them

- The scheme's factsheet and the Scheme Information Document show the expense ratio and exit load.
- Fund houses publish the current expense ratio on their websites.

## Questions worth asking

- What is the current expense ratio of the plan I am looking at?
- Is there an exit load, and for how long?
- If I might need the money early, what would leaving cost me?

## Key points

- Costs reduce your outcome every year.
- Compare costs between similar schemes, not across different types of scheme.
- Low cost does not mean good, and high cost does not mean bad. It is one input among several."""),

("understanding-the-risk-o-meter", "Understanding the risk-o-meter", "What the label on every mutual fund scheme does and does not tell you.", "Understanding Risk", ["risk"], "2026-12-12",
"""Every mutual fund scheme carries a **risk-o-meter**, a dial that the regulator requires fund houses to show on scheme documents and advertisements.

## The six levels

The levels run from **Low**, **Low to Moderate**, **Moderate**, **Moderately High**, **High** to **Very High**. The fund house assesses each scheme on factors such as the kinds of securities it holds and how risky they are, and the label is reviewed regularly.

## What it tells you

It gives a quick sense of how much a scheme's value might swing and how much credit and liquidity risk it carries, relative to other schemes.

## What it does not tell you

- **Whether the scheme suits you.** A scheme labelled High can be reasonable for one person and wrong for another with a short horizon.
- **What will happen next.** It describes risk, not outcomes.
- **That a low label means no loss.** Even the lowest level is not a guarantee.

## Your own risk is not only the scheme's risk

How long you can stay invested, whether you have emergency savings and how you react when values fall matter as much as the label.

## Questions worth asking

- What does the label say, and why has the fund house assigned it?
- If this scheme fell by a fifth, what would I do?
- Is this money for a goal that is close or far away?

## Key points

- Read the label before any scheme, every time.
- It is a starting point for a conversation, not a verdict.
- Risk is never zero."""),

("types-of-mutual-fund-categories", "Mutual fund categories in plain words", "Equity, debt, hybrid and others, without the jargon.", "Mutual Fund Basics", ["categories"], "2026-12-13",
"""SEBI groups mutual fund schemes into broad categories so investors can compare like with like. Knowing the broad families helps you ask better questions.

## Equity schemes

These invest mainly in company shares. Their value can move a great deal in the short term and they are generally meant for long horizons. Within equity there are further groups, for example by company size or by theme.

## Debt schemes

These invest mainly in bonds and other loans to governments and companies. They can be less volatile than equity, but they carry credit risk (a borrower fails to pay) and interest-rate risk (prices fall when rates rise). The range is wide, from very short-term schemes to long-term ones.

## Hybrid schemes

These mix equity and debt in different proportions, and some shift between them by a stated approach.

## Solution-oriented and other schemes

Some schemes are built around a goal such as retirement or a child's future, often with a lock-in. Others follow an index, or invest in other funds. ETFs and index funds are examples.

## How to use this

Do not start by choosing a category. Start with the goal, the time you have and how much movement you can bear. Then ask which kinds of scheme could even be relevant, and read each scheme's documents.

## Key points

- Category names describe what a scheme invests in, not whether it is safe.
- The risk-o-meter and Scheme Information Document tell you more than the name.
- No category is right for everyone."""),

("how-to-read-a-factsheet", "How to read a mutual fund factsheet", "A monthly one-page summary, and the parts worth your attention.", "Mutual Fund Basics", ["documents"], "2026-12-14",
"""Every scheme publishes a **factsheet** each month. It is a short summary, and it is more useful once you know what to look for.

## Section by section

- **Objective and category:** what the scheme says it will do.
- **Risk-o-meter:** the scheme's risk level.
- **Benchmark:** the index it is compared with.
- **Fund manager:** who runs it, and for how long.
- **Portfolio:** the largest holdings and sector spread. Check whether a few holdings dominate.
- **Expense ratio and exit load:** the costs.
- **Performance table:** returns over past periods against the benchmark.
- **Portfolio turnover and other ratios:** how actively the manager trades.

## A caution on performance

Past returns are shown because rules require them, but they describe a period that has ended. Look at different periods, not only the best, compare against the scheme's own benchmark and category, and remember that conditions change.

## Three questions to leave with

1. Does the scheme do what its objective says?
2. Is the portfolio concentrated in ways I am comfortable with?
3. Do I understand the costs?

## Key points

- The factsheet is a summary. Read the Scheme Information Document for the full picture.
- Do not choose on a single number.
- Be careful of anyone who highlights only the best-looking period."""),

("sip-myths", "Five things people get wrong about SIPs", "A Systematic Investment Plan is a method, not a guarantee.", "Financial Habits", ["sip", "myths"], "2026-12-15",
"""A Systematic Investment Plan (SIP) is a way of investing a fixed amount at regular intervals. It is useful for building a habit. It is also surrounded by myths.

## Myth 1: A SIP is a product

A SIP is a method of investing. What you invest in, and its risk, decides what happens to your money.

## Myth 2: A SIP removes risk

A SIP spreads your purchases over time, which can reduce the effect of buying at one unlucky moment. It does not remove market risk, and your investment can lose value.

## Myth 3: A SIP guarantees a good result

Outcomes depend on the underlying scheme and the period. A SIP into a falling market shows a loss for a while.

## Myth 4: You must never stop

A SIP can be paused or stopped. What matters is why. Stopping because your goal or circumstances changed is sensible. Stopping out of panic during a fall is a common regret.

## Myth 5: Bigger is always better

The right amount is the one you can keep up through a difficult month, alongside emergency savings and repayments.

## Key points

- Choose an amount you can sustain.
- Review it once or twice a year, not every week.
- Use our [SIP calculator](/calculators#sip) to see the arithmetic with your own assumptions. It illustrates sums and predicts nothing."""),

("staying-calm-when-markets-fall", "Staying calm when markets fall", "Why the hardest part of investing is behaviour.", "Understanding Risk", ["behaviour"], "2026-12-16",
"""Market prices fall from time to time. That is part of how markets work, and it still feels uncomfortable every time.

## What tends to go wrong

- **Selling after a fall,** which turns a temporary drop into a permanent loss.
- **Following the crowd** into whatever has done well recently.
- **Checking constantly,** which makes every small move feel larger.

## Things that can help

- **Know why you invested.** A goal ten years away is not changed by this month's news.
- **Check your emergency savings.** If you have money set aside, you are less likely to be forced to sell at a bad time.
- **Decide in advance.** Write down what would make you change your plan, such as a change in your own circumstances, and what would not.
- **Reduce noise.** Looking at values less often can reduce anxiety.
- **Talk first.** A conversation with someone who is not panicking can help you separate what you can control from what you cannot.

## When a change makes sense

Selling can be right if your goal or timeline has changed, or if you realise an investment never matched your comfort level. The test is whether your circumstances changed, not whether the news is frightening.

## Key points

- Falls happen, and nobody can predict their timing.
- Your plan should be built so that you can live with them.
- If a fall keeps you awake, it is worth discussing before you act."""),

("emergency-fund-basics", "Emergency savings: the foundation under everything else", "Why this comes before almost any investment.", "Financial Habits", ["emergency fund"], "2026-12-17",
"""An emergency fund is money set aside for the unexpected: a medical bill, a lost job, an urgent repair. It is not an investment for growth. It exists so you never have to sell investments, or borrow, at a bad time.

## How much

A commonly cited rule of thumb is three to six months of essential expenses. Your own number depends on how steady your income is, who depends on you and what insurance you have. Treat it as a starting point for thought.

## Where it can sit

The priorities are access and safety, not return. People often use savings accounts or short-term deposits. The right choice depends on how quickly you may need it. A safe-looking product that you cannot access in a week does not do the job.

## Keep it separate

Money for emergencies should be mentally and practically separate from money for goals. Mixing them is how a long-term investment ends up sold in a crisis.

## Build it gradually

If you have none, a small monthly amount into a separate account is a sound start. Many people build the fund first and begin long-term investing alongside it.

## Key points

- Emergency savings protect your other investments.
- Optimise for access, not return.
- Revisit the amount when your life changes."""),

("annual-money-review", "A calm annual money review", "One short sit-down a year beats constant checking.", "Financial Habits", ["review"], "2026-12-18",
"""Many people either never look at their finances or look constantly. A yearly review sits between the two.

## Choose a date

Pick a date that is easy to remember and not tied to market news, such as your birthday or the start of a financial year.

## Questions to work through

1. **Life:** Has anything changed in your family, work or health?
2. **Goals:** Are your goals the same, and are their dates and costs still right?
3. **Costs:** Do you know what each investment costs you each year?
4. **Emergency savings:** Is the fund still enough?
5. **Records:** Are nominations, contact details and KYC current?
6. **Behaviour:** Did you stay with your plan, or react to headlines?

## Decide, then write it down

Make any changes deliberately and note the reasons. When markets move later, you can look back at why you chose what you did.

## What a review is not

It is not a hunt for last year's best performer. Judging a plan on one year is unreliable.

Our [annual review checklist](/checklists#annual) turns these questions into a printable list.

## Key points

- Once a year is usually enough.
- Review your situation first, then your investments.
- Write down decisions and the reasons."""),

("goal-buckets-short-medium-long", "Sorting goals by time: short, medium and long", "Why when you need the money matters as much as how much.", "Goal Planning", ["goals", "time horizon"], "2026-12-19",
"""A useful first step in planning is to sort what you want into buckets by when you will need the money.

## Short term: within about three years

Examples: a holiday, a vehicle, an appliance, a deposit. If the money will be needed soon, large swings in value are hard to absorb, so many people prefer options where the value is steadier and access is easy. No option removes risk altogether.

## Medium term: roughly three to seven years

Examples: a down payment, a child's school costs. There is time to recover from some movement but not unlimited time, so people often balance steadiness and growth potential.

## Long term: seven years and beyond

Examples: retirement, a child's higher education many years away. A longer horizon can accommodate more ups and downs, though it never guarantees a result.

## How to use the buckets

1. List each goal and when you need the money.
2. Put a rough cost on each, today, and allow for inflation.
3. Ask what level of ups and downs each goal can tolerate.
4. Keep emergency savings outside all buckets.

These dividing lines are rules of thumb, not rules. Your situation may differ, which is the point of a conversation.

## Key points

- Time horizon shapes how much movement a goal can tolerate.
- Goals that overlap in time compete for the same money.
- Revisit buckets as dates approach."""),

("planning-for-education-costs", "Planning for education costs", "Why the cost of tomorrow's course is not today's.", "Goal Planning", ["education", "inflation"], "2026-12-20",
"""Education is a goal where the date is usually fixed and the cost tends to rise.

## Start with the date

If a child is ten, the year they start a degree is about eight years away. That date is hard to move, which affects how much risk the money can take as it approaches.

## Allow for rising costs

Education costs have tended to rise faster than general prices, though this varies and cannot be predicted. When you estimate a future cost, choose an inflation assumption you can defend and test a higher one too.

Our [inflation calculator](/calculators#inflation) shows how a present cost grows at a rate you enter. The rate is your assumption, not a forecast.

## Consider the whole picture

- Tuition and living costs, which may be in different places or currencies.
- Whether study abroad is possible, and how currency movements could matter.
- Whether loans or scholarships might play a part.
- Whether your retirement savings are protected. Education goals should not quietly use them up.

## As the date nears

Many families reduce risk in the last few years so that a fall close to the date does not derail the plan. How and when depends on the family.

## Key points

- Fixed date, uncertain cost.
- Test more than one inflation assumption.
- Protect retirement savings from being spent on other goals."""),

("understanding-investment-risk-diversification", "What diversification can and cannot do", "Spreading money around reduces some risks, not all.", "Understanding Risk", ["diversification"], "2026-12-21",
"""Diversification means not putting all your money in one place. The saying is old for a good reason.

## What it helps with

If one company, sector, issuer or product runs into trouble, the damage to the whole is smaller when your money is spread out. It reduces the risk that a single event decides your outcome.

## What it does not do

- **It does not stop losses.** In a broad market fall, many investments fall together.
- **It does not guarantee gains.** Holding more things does not make any one of them better.
- **It is not the same as owning many products.** Ten schemes holding the same shares are not diversified.

## Different kinds of spread

- Across asset types, such as shares, bonds and deposits.
- Within an asset type, across many issuers.
- Over time, by investing in instalments.
- Across goals, with money set apart for different needs.

## Too much of a good thing

Owning too many similar investments adds complexity and cost without much protection, and makes records harder to keep.

## Key points

- Diversification lowers the chance of a single point of failure.
- Look at what you actually hold, not how many items you hold.
- It is one tool, alongside time horizon and emergency savings."""),

("why-nomination-matters", "Why nomination matters, and how to review it", "A small form that can save a family months of difficulty.", "Tax and Documentation", ["nomination", "documents"], "2026-12-22",
"""A **nominee** is the person you name to receive your investments if you die. Adding one is quick, and not adding one can cause real difficulty.

## What nomination does

It gives your fund house or account provider a clear person to deal with. Without it, your family may need extra documents and legal steps to claim the money, which can take a long time.

## Rules to be aware of

Regulators have required investors to either nominate or sign a declaration choosing not to. Deadlines and details have changed more than once, so check what applies to each account.

## A nominee is not always the final heir

A nominee receives the holding, and legal heirs may still have claims under succession law. A will can set out your wishes more fully. For both, consider speaking to a qualified legal professional.

## A short review routine

- Check each folio, account and policy for a nominee.
- Make sure the details are correct and the person is still your choice.
- Tell your family where records are kept.
- Review after marriage, children or other changes.

Our [records checklist](/checklists#records) can help.

## Key points

- Nominate on every account, or record a deliberate choice not to.
- Review when life changes.
- Nomination and a will serve different purposes."""),

("reading-your-account-statement", "Reading your consolidated account statement", "One document that can show most of what you own.", "Tax and Documentation", ["statements", "records"], "2026-12-23",
"""A **Consolidated Account Statement (CAS)** brings together your mutual fund holdings, and in some forms your demat holdings, in one place. It is issued by the registrar agencies and depositories, not by us, and is tied to your PAN.

## What it usually shows

- Each folio or account and the schemes in it.
- The units you hold and the latest NAV.
- Your transactions in the period.
- The cost of your holding and its current value.

## Why read it

- You see everything at once, not scheme by scheme.
- You can spot anything you do not recognise.
- It helps you check that your contact details and nominations are right.

## Safe habits

- Request statements only from official sources.
- Statements can be password-protected. Never share a password or OTP with anyone who calls to help.
- If something looks wrong, contact the fund house or registrar directly.

## Using it in a conversation

A recent statement helps you get a clear picture of what you own. You do not need to send it to us ahead of a first conversation. Please do not email or upload it through this website.

## Key points

- A CAS is a view of your holdings across providers.
- Keep a copy somewhere your family can find.
- Report anything unfamiliar immediately."""),

("how-to-spot-investment-fraud", "How to spot investment fraud", "The warning signs, and what to do if you recognise them.", "Understanding Risk", ["fraud", "safety"], "2026-12-24",
"""Investment fraud affects people of every background. The tricks change, but the warning signs are consistent.

## Warning signs

- **Promised or assured returns.** Genuine investments carry risk, and nobody can guarantee a result.
- **Returns far above the market.** If it sounds too good to be true, it usually is.
- **Pressure to act now.** Genuine opportunities survive a night's sleep.
- **Requests for OTPs, passwords or card details.** No genuine adviser or fund house needs them from you.
- **Payments to a personal account or an unfamiliar link.**
- **Messaging groups and apps** offering tips, "insider" information or guaranteed profits.
- **Unverified registration.** Anyone who sells investments or gives advice should hold the relevant registration.

## What to check

- Distributors of mutual funds hold an ARN, which can be verified on the AMFI website.
- Investment advisers, portfolio managers and other intermediaries are listed by SEBI.
- Banks and deposit-takers are regulated by the RBI.

## If something feels wrong

1. Stop. Do not send any more money or information.
2. Contact your bank immediately if you have shared banking details.
3. Report financial cyber fraud on the national helpline **1930** or at cybercrime.gov.in.
4. For complaints about regulated intermediaries, use SEBI SCORES.

## A reminder from us

SS Works and Sridhar Sattiraju will never request passwords, OTPs, bank credentials, or transaction credentials through unsolicited calls, messages, or email.

## Key points

- Assured returns are a red flag, always.
- Verify before you trust.
- Report quickly. Speed helps."""),

("nps-basics-explained", "NPS basics: how the National Pension System works", "A regulated retirement account, with rules worth understanding first.", "Retirement", ["nps", "retirement"], "2026-12-25",
"""The National Pension System (NPS) is a regulated scheme for retirement saving, overseen by PFRDA.

## The basic idea

You open a Permanent Retirement Account Number (PRAN) and make contributions over the years. They are invested through pension fund managers, and you build a balance meant for retirement.

## Two kinds of account

- **Tier I** is the retirement account. Withdrawals before retirement are restricted.
- **Tier II** is an optional, more flexible account with no retirement lock-in.

## Choices you may be asked to make

Investors can usually choose how their money is allocated across asset classes, either by choosing themselves or through an automatic option that changes over time. Understand what you choose.

## At exit

The rules say how much you can take as a lump sum and how much must buy an annuity, a regular pension. These rules have been revised and may be again. Check the current position before relying on any figure.

## Things to weigh

- **Lock-in:** money in Tier I is meant to stay until retirement. Keep emergency savings elsewhere.
- **Market-linked:** returns are not guaranteed.
- **Charges:** NPS has its own set of costs.
- **Tax:** treatment depends on your situation and changes over time.

## Key points

- NPS suits money that can truly stay put for decades.
- Read the exit rules before you start.
- Availability and eligibility of facilitation by SS Works are subject to applicable regulations and approved business scope."""),

("planning-retirement-income", "Retirement is about income, not only a number", "Thinking in monthly terms, and in decades.", "Retirement", ["retirement", "income"], "2026-12-26",
"""People often ask, "How big a corpus do I need?" A better first question is, "How much income will I need each month, and for how long?"

## Start with your life

- At what age might work become optional?
- What does a normal month cost today?
- Which costs may fall, such as commuting, and which may rise, such as healthcare?

## Time works on both sides

You may spend thirty years or more in retirement. Prices rise over that period, so a monthly figure that looks comfortable today will not stretch as far later. Our [retirement estimator](/calculators#retirement) lets you try different inflation and return assumptions. It shows arithmetic, not predictions.

## Sources of income

Make a list of what you may have: pension or provident fund balances, NPS, savings, rental income, other investments. Note what is certain and what depends on markets.

## Risks to keep in mind

- **Living longer than planned.**
- **Inflation,** especially in healthcare.
- **Sequence of returns:** falls early in retirement hurt more than falls later.
- **Family needs** that arise unexpectedly.

## Review regularly

Retirement estimates made decades ahead are rough. Revisit them as your life changes, rather than treating any number as final.

## Key points

- Think monthly income, not only a lump sum.
- Plan for a long retirement.
- No estimate is a promise."""),

("bonds-basics", "Bonds: lending money, and what to check first", "How bonds work and why a high rate is not always good news.", "Other Products", ["bonds"], "2026-12-27",
"""A bond is a loan. You lend money to a government or company, and they agree to pay interest and return your principal on a set date.

## The vocabulary

- **Face value:** the amount repaid at maturity.
- **Coupon:** the interest rate paid on the face value.
- **Maturity:** the date the loan ends.
- **Yield:** the return based on the price you pay, which can differ from the coupon.
- **Rating:** an agency's opinion of the issuer's ability to pay.

## Where the risk lies

- **Credit risk:** the issuer may not pay, or may pay late.
- **Interest-rate risk:** if market rates rise, existing bond prices tend to fall.
- **Liquidity risk:** selling before maturity may be hard, or only at a loss.

## About high rates

When a bond offers a much higher rate than others, it is usually because investors see more risk. A high coupon is a reason to read more carefully, not a reason to hurry.

## What to read

The offer document or term sheet. Check the issuer, security, ranking in case of default, and what happens if you want to sell.

## Key points

- Bonds are loans, not savings accounts.
- Ratings are opinions, not promises.
- Do not let one issuer be too large a part of your savings.
- Availability and facilitation are subject to applicable regulations and approved business scope."""),

("fixed-deposit-safety-checklist", "A safety checklist for fixed deposits", "Questions to ask before placing money with any issuer.", "Other Products", ["fixed deposits", "safety"], "2026-12-28",
"""A fixed deposit looks simple. The main question is not the rate but who holds your money.

## Checklist

1. **Who is the issuer?** A bank, a finance company, or a company you have not heard of.
2. **Is it regulated for deposits?** Check the relevant regulator's list.
3. **Is it insured?** Bank deposits are covered by deposit insurance up to ₹5 lakh per depositor per bank. Company deposits are not.
4. **What is its rating and record?** Look at independent ratings and how long it has operated.
5. **What does the rate imply?** A rate well above banks signals higher risk.
6. **What if you need the money early?** Find the penalty and notice terms.
7. **How is interest taxed?** It is generally added to your income. Check current rules.
8. **Is the paperwork genuine?** Pay only to the issuer's official account, never to a person, and keep the receipt.

## Spread your deposits

Keeping all your savings with one issuer concentrates risk. Many people keep each deposit within the insured limit where practical.

## Key points

- Safety first, rate second.
- Insurance cover has limits and does not apply to every issuer.
- If an offer makes you feel rushed, stop and verify."""),

("etf-basics", "ETF basics: funds that trade like shares", "What an exchange-traded fund is, and the practical points to know.", "Other Products", ["etf"], "2026-12-29",
"""An **exchange-traded fund (ETF)** is a fund whose units are bought and sold on a stock exchange throughout the trading day. Many follow an index or a commodity.

## How it works

You buy units through a broker, using a demat account, at the price shown on the exchange. The ETF aims to follow its benchmark rather than outperform it.

## Useful terms

- **Tracking error:** how far the ETF strays from its benchmark.
- **Spread:** the gap between buy and sell prices, wider when few people trade.
- **iNAV:** an indicative value of the fund during the day, to compare with its market price.

## Practical points

- **Costs:** an expense ratio, plus brokerage and taxes on every trade.
- **Liquidity:** some ETFs trade rarely, which can make selling at a fair price harder.
- **Behaviour:** being able to trade all day can encourage frequent changes that rarely help.

## ETF or index fund?

An index fund also follows a benchmark but is bought from the fund house rather than on an exchange. You do not need a demat account for it. Both are market-linked and neither is risk-free.

## Key points

- Check what the ETF follows, how much it trades and the total cost.
- Easy trading is a feature and a temptation.
- Availability and facilitation are subject to applicable regulations and approved business scope."""),

("pms-what-to-know", "PMS: what to know before considering it", "A service for larger investors, with its own costs and risks.", "Other Products", ["pms"], "2026-12-30",
"""**Portfolio Management Services (PMS)** are offered by SEBI-registered portfolio managers who invest on behalf of individual clients. SS Works is not a portfolio manager.

## How it differs from a mutual fund

- Your securities are generally held in your own name, not pooled in a fund.
- There is a regulatory minimum investment, currently ₹50 lakh for most investors. Check the current figure.
- Strategies are often more concentrated, with fewer holdings.
- Fees and reporting differ, and taxes apply to the trades made in your portfolio.

## The costs to understand

- Management fees, fixed or linked to performance, or both.
- Brokerage and other expenses.
- Exit loads in the early years.

Ask for a worked example showing what you would pay in a good year and a poor one.

## The risks

- Concentration: fewer holdings means each matters more.
- Market risk: values can fall significantly.
- Manager risk: outcomes depend on one team's choices.

## Read the disclosure document

Portfolio managers must provide a disclosure document that sets out strategy, fees and risks. Read it in full, and ask about anything unclear.

## Key points

- PMS is a regulated service with a high minimum.
- Costs and concentration deserve close attention.
- Availability and facilitation are subject to applicable regulations and approved business scope."""),
]

for slug, title, desc, topic, tags, date, body in ARTICLES:
    tag_list = ", ".join(f'"{t}"' for t in tags)
    text = (
        "---\n"
        f'title: "{title}"\n'
        f'description: "{desc}"\n'
        f'topic: "{topic}"\n'
        f"tags: [{tag_list}]\n"
        "author: sridhar-sattiraju\n"
        f"date: {date}\n"
        "reviewStatus: pending-owner-review\n"
        "---\n"
        f"{body}\n"
    )
    (OUT / f"{slug}.mdx").write_text(text)
    print(slug, len(body.split()), "words")
