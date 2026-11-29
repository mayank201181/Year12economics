import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER 1: CORE MONETARY & FISCAL POLICY (SL & HL)
  // answerIndex spread: 0×4, 1×4, 2×4, 3×3
  // ===========================================================================
  {
    id: "3b-macro-policies-m1",
    title: "Paper 1 · Monetary Policy, Central Banking & Fiscal Budgets",
    level: "SL",
    questions: [
      {
        id: "3b-macro-policies-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "monetary-policy-banking",
        question:
          "Which macroeconomic institution is primarily responsible for setting base interest rates and maintaining price stability through inflation targeting?",
        options: [
          "An independent national central bank",
          "The elected national finance ministry",
          "Private commercial retail banks",
          "The World Trade Organization secretariat",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish monetary policy (interest rates and money supply) from fiscal policy (taxes and government spending).",
          "In modern economies, this institution operates independently of day-to-day electoral politics.",
        ],
        explanation:
          "An independent national central bank (such as the Federal Reserve or Bank of England) conducts monetary policy by setting policy interest rates and pursuing inflation targets. The finance ministry conducts fiscal policy, commercial banks are profit-seeking lenders, and the WTO oversees international trade rules.",
      },
      {
        id: "3b-macro-policies-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "monetary-policy-banking",
        question:
          "When a central bank lowers its base interest rate during a slowdown, how does the exchange-rate transmission channel affect Aggregate Demand, ceteris paribus?",
        options: [
          "Foreign capital inflows strengthen the currency, raising import volumes and lowering AD",
          "Domestic savers buy more government bonds, cutting export supply and lowering AD",
          "Hot-money outflows depreciate the currency, making exports cheaper and raising net exports",
          "Higher export tariffs offset cheaper domestic loans, leaving net exports completely unchanged",
        ],
        answerIndex: 2,
        hints: [
          "Think about what international financial investors ('hot money') do when domestic interest rates fall relative to foreign rates.",
          "Trace the chain: lower domestic rate → capital outflow → weaker exchange rate → effect on `(X − M)`.",
        ],
        explanation:
          "Lower domestic interest rates make domestic savings less attractive to international investors, triggering hot-money outflows that depreciate the domestic currency. Depreciation makes exports cheaper in foreign currencies and imports costlier domestically, boosting `(X − M)` and shifting `AD` rightwards.",
      },
      {
        id: "3b-macro-policies-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "monetary-policy-banking",
        question:
          "Why is operational independence from elected politicians widely regarded as a major strength of modern central banks?",
        options: [
          "It allows central banks to eliminate all transmission time lags in the economy",
          "It prevents governments from keeping interest rates artificially low before elections",
          "It guarantees that nominal interest rates can never reach the zero lower bound",
          "It enables central banks to set progressive personal income tax brackets directly",
        ],
        answerIndex: 1,
        hints: [
          "Consider the political business cycle: why might a politician dislike raising interest rates right before a general election?",
          "Independent central banks can take unpopular anti-inflation decisions, building long-term credibility.",
        ],
        explanation:
          "Elected politicians face strong pressure to keep interest rates low ahead of elections to stimulate short-term growth and employment, risking higher inflation later. Operational independence insulates rate-setting from electoral interference and anchors inflation expectations. Transmission lags and the zero lower bound still remain constraints.",
      },
      {
        id: "3b-macro-policies-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "monetary-policy-banking",
        question:
          "If a country's central bank holds the nominal policy interest rate at 3.0% while annual CPI inflation rises to 5.5%, what is the approximate real interest rate?",
        options: [
          "+8.5% per year",
          "+2.5% per year",
          "−1.8% per year",
          "−2.5% per year",
        ],
        answerIndex: 3,
        hints: [
          "Use the Fisher approximation linking nominal interest rates, inflation, and real interest rates.",
          "Subtract the inflation rate from the nominal interest rate: `3.0% − 5.5%`.",
        ],
        explanation:
          "The approximate real interest rate equals `nominal interest rate − inflation rate = 3.0% − 5.5% = −2.5%`. Adding the two figures (`+8.5%`) or reversing the subtraction (`+2.5%`) gives the wrong sign and misstates the true purchasing-power cost of borrowing.",
      },
      {
        id: "3b-macro-policies-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] In the Money Market diagram, what is the immediate effect of the central bank selling government bonds to commercial banks via open-market operations?",
        options: [
          "The vertical money supply curve shifts leftwards and the equilibrium interest rate rises",
          "The vertical money supply curve shifts rightwards and the equilibrium interest rate falls",
          "The downward-sloping money demand curve shifts rightwards and the interest rate falls",
          "Both money supply and money demand shift rightwards, leaving the interest rate unchanged",
        ],
        answerIndex: 0,
        hints: [
          "When the central bank *sells* bonds, commercial banks pay for them using reserves — does money in the banking system rise or fall?",
          "A contraction in bank reserves shifts vertical `M_s` to the left along downward-sloping `M_d`.",
        ],
        explanation:
          "Selling government bonds drains reserves from commercial banks, shifting the vertical money supply curve (`M_s`) leftwards. At the original interest rate there is excess demand for money, driving the equilibrium interest rate upwards (contractionary monetary policy). Buying bonds — not selling them — shifts `M_s` rightwards.",
      },
      {
        id: "3b-macro-policies-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] Which statement most accurately describes Quantitative Easing (QE) when nominal base interest rates are constrained by the zero lower bound?",
        options: [
          "The government cuts income taxes and mails rebate cheques directly to households",
          "The central bank creates electronic reserves to buy long-term bonds and lower long-term yields",
          "Commercial banks raise their statutory minimum reserve ratios to curb risky private lending",
          "The central bank sells foreign currency reserves to appreciate the domestic exchange rate",
        ],
        answerIndex: 1,
        hints: [
          "QE is an unconventional *monetary* tool run by the central bank, not a fiscal policy.",
          "Think about which assets the central bank purchases and what happens to bond prices and long-term yields.",
        ],
        explanation:
          "Under Quantitative Easing, the central bank creates electronic reserves to purchase large quantities of long-term government and corporate bonds from financial institutions. Higher demand bids up bond prices, lowers long-term yields, boosts asset prices, and encourages lending. Tax rebates are fiscal policy, not QE.",
      },
      {
        id: "3b-macro-policies-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] A central bank buys $25 million of government bonds from commercial banks when the minimum reserve ratio is 10%. Assuming banks lend all excess reserves with no cash drain, what is the maximum total expansion in the money supply?",
        options: [
          "$2.5 million",
          "$27.5 million",
          "$250 million",
          "$2,500 million",
        ],
        answerIndex: 2,
        hints: [
          "First find the theoretical credit (money) multiplier using `1 / minimum reserve ratio`.",
          "With `r = 0.10`, the credit multiplier is `1 / 0.10 = 10`. Multiply this by `$25 million`.",
        ],
        explanation:
          "The theoretical money multiplier is `1 / r = 1 / 0.10 = 10`. Multiplying the $25 million reserve injection by 10 yields a maximum money-supply expansion of `$250 million`. Multiplying `$25 million` by `0.10` gives `$2.5 million`, which is merely the first round's required reserve.",
      },
      {
        id: "3b-macro-policies-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "monetary-policy-banking",
        question:
          "Why is expansionary monetary policy often ineffective during a severe recession characterised by very low business and consumer confidence?",
        options: [
          "Households and firms remain reluctant to borrow and spend even when interest rates are near zero",
          "Lower interest rates automatically force the government to cut public capital expenditure",
          "Commercial banks are legally prohibited from issuing loans whenever CPI inflation is below 2%",
          "Cutting interest rates causes rapid currency appreciation that immediately collapses export sales",
        ],
        answerIndex: 0,
        hints: [
          "Think of the classic phrase 'pushing on a string': a central bank can make credit cheap, but can it *force* borrowing?",
          "Consider how expectations of falling sales or job losses affect investment (`I`) and consumption (`C`).",
        ],
        explanation:
          "If firms expect weak demand and households fear job losses, cheap credit alone will not persuade them to take on new debt — a core Keynesian critique of monetary policy in deep slumps. Lower rates actually tend to depreciate (not appreciate) the currency, and banks are not barred from lending when inflation is low.",
      },
      {
        id: "3b-macro-policies-m1-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "fiscal-policy-budgets",
        question:
          "Which government spending item is classified as **capital expenditure** rather than current expenditure or transfer payments?",
        options: [
          "Monthly salary payments to public-school teachers",
          "Weekly unemployment insurance benefits for jobseekers",
          "Annual interest payments on existing sovereign bonds",
          "Construction of a new high-speed intercity rail network",
        ],
        answerIndex: 3,
        hints: [
          "Capital expenditure creates durable physical or productive assets that expand future `LRAS`.",
          "Salaries are recurring current expenditure, while unemployment benefits are transfer payments.",
        ],
        explanation:
          "Building a high-speed rail network is **capital expenditure** because it creates a long-lived productive asset that increases both short-run `AD` and long-run `LRAS`. Teacher salaries and debt servicing are current outlays, while unemployment benefits are transfer payments.",
      },
      {
        id: "3b-macro-policies-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "fiscal-policy-budgets",
        question:
          "Why are government transfer payments such as state pensions and unemployment benefits excluded from the `G` component of `GDP = C + I + G + (X − M)`?",
        options: [
          "They are funded exclusively by private commercial banks rather than taxpayers",
          "They redistribute income without any direct exchange for newly produced goods or services",
          "They are always spent on imported goods and therefore cancel out inside net exports",
          "They represent capital depreciation rather than active public-sector cash outflows",
        ],
        answerIndex: 1,
        hints: [
          "Recall what GDP measures: the value of *newly produced* final goods and services in a given period.",
          "How do transfer payments eventually enter `AD` once households receive them?",
        ],
        explanation:
          "Transfer payments shift purchasing power from taxpayers to recipients without the government purchasing newly produced output in return, so counting them in `G` and again when spent in `C` would double-count GDP. Instead, transfers affect `AD` indirectly by boosting household consumption (`C`).",
      },
      {
        id: "3b-macro-policies-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "fiscal-policy-budgets",
        question:
          "A government reduces its annual budget deficit from $80 billion last year to $35 billion this year. What happens to the country's national debt over this year, ceteris paribus?",
        options: [
          "National debt falls by $45 billion because the deficit was more than halved",
          "National debt stays completely unchanged until the budget reaches zero balance",
          "National debt still rises by $35 billion, though at a slower annual rate than before",
          "National debt falls by $35 billion because tax revenue now exceeds total spending",
        ],
        answerIndex: 2,
        hints: [
          "Remember the flow vs stock distinction: a budget deficit is an annual flow, whereas national debt is a cumulative stock.",
          "Whenever `G > T` (any deficit above zero), does the government have to borrow *more* money this year?",
        ],
        explanation:
          "Because the government still spends $35 billion more than it collects in tax revenue, it must borrow an additional $35 billion, increasing the cumulative stock of national debt by $35 billion (at a slower pace than last year's $80 billion jump). National debt only falls in dollar terms when the government runs a budget *surplus*.",
      },
      {
        id: "3b-macro-policies-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fiscal-policy-budgets",
        question:
          "In a fiscal year, a government collects $310 billion in revenue, spends $355 billion, and the economy's nominal GDP is $900 billion. What is the budget balance as a percentage of GDP?",
        options: [
          "A budget surplus of 5.0% of GDP",
          "A budget deficit of 3.5% of GDP",
          "A budget surplus of 4.5% of GDP",
          "A budget deficit of 5.0% of GDP",
        ],
        answerIndex: 3,
        hints: [
          "Compute `Budget Balance = Revenue − Expenditure = $310bn − $355bn`.",
          "Divide the $45bn shortfall by nominal GDP ($900bn) and multiply by 100%.",
        ],
        explanation:
          "Since expenditure ($355bn) exceeds revenue ($310bn), there is a budget deficit of `$45 billion`. Expressed relative to nominal GDP, `(45 / 900) × 100% = 5.0%` of GDP. Reversing the sign wrongly calls a deficit a surplus.",
      },
      {
        id: "3b-macro-policies-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "fiscal-policy-budgets",
        question:
          "How do **automatic stabilizers** dampen an economic boom without requiring any new parliamentary legislation?",
        options: [
          "Progressive tax receipts rise faster than incomes while unemployment benefit outlays fall automatically",
          "Central banks automatically raise reserve requirements whenever real GDP grows above 3% per year",
          "Parliament passes emergency consumption taxes and cancels capital projects within one week",
          "Corporate subsidies expand automatically as unemployment falls, boosting aggregate supply",
        ],
        answerIndex: 0,
        hints: [
          "Think of the two classic automatic stabilizers: progressive income taxes and unemployment benefits.",
          "In a boom, incomes rise and unemployment falls — what happens automatically to `T` and welfare transfers?",
        ],
        explanation:
          "During a boom, rising incomes push earners into higher progressive tax brackets ('fiscal drag'), while falling unemployment reduces welfare outlays. Both automatically reduce household disposable income relative to gross output, restraining `C` and dampening inflationary pressure with zero legislative delay.",
      },
      {
        id: "3b-macro-policies-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "fiscal-policy-budgets",
        question:
          "Compared with monetary policy, what is a key comparative **strength** of discretionary fiscal policy during a deep recession?",
        options: [
          "Fiscal changes can be reversed overnight by an independent committee without parliamentary votes",
          "Fiscal expansion eliminates national debt automatically by lowering sovereign borrowing costs",
          "Direct government spending injects demand immediately even when interest rates are stuck near zero",
          "Fiscal policy avoids all recognition and implementation lags across infrastructure projects",
        ],
        answerIndex: 2,
        hints: [
          "Think about what happens in a liquidity trap / zero lower bound when monetary policy stalls.",
          "Unlike monetary policy, which relies on private willingness to borrow, government expenditure (`G`) enters `AD` directly.",
        ],
        explanation:
          "In a severe slump where interest rates hit the zero lower bound and private confidence collapses, direct government spending (`G↑`) and targeted transfers to high-MPC households inject Aggregate Demand directly. Monetary policy — not fiscal policy — enjoys faster overnight flexibility and political independence.",
      },
      {
        id: "3b-macro-policies-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "fiscal-policy-budgets",
        question:
          "Why might a discretionary cut in personal income tax fail to deliver a strong recovery in Aggregate Demand during a severe economic downturn?",
        options: [
          "Lower income taxes automatically push the central bank to raise base interest rates sharply",
          "Anxious households may save much of their tax windfall or pay down debt rather than spend it",
          "Personal income tax cuts always shift the LRAS curve leftwards by reducing labour incentives",
          "Lower income taxes legally require governments to cut unemployment benefits by an equal amount",
        ],
        answerIndex: 1,
        hints: [
          "Think about how weak consumer confidence alters the marginal propensity to save (`MPS`) vs consume (`MPC`).",
          "If families worry about future layoffs, do they spend every extra dollar of disposable income?",
        ],
        explanation:
          "When consumer confidence is depressed, households often treat income tax cuts cautiously — raising precautionary savings (`MPS↑`) or repaying existing debts rather than spending on domestic goods. That is why direct government spending (`G↑`) or transfers to cash-constrained low-income households often pack a stronger punch in recessions.",
      },
      {
        id: "3b-macro-policies-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "monetary-policy-banking",
        question:
          "During a financial panic in which otherwise solvent commercial banks face sudden depositor withdrawals, which central-bank function prevents a wider banking collapse?",
        options: [
          "Raising personal income taxes to fund emergency household deposit rebates",
          "Setting statutory maximum retail prices across commercial energy utilities",
          "Requiring commercial banks to halt all domestic business lending permanently",
          "Acting as lender of last resort by supplying emergency liquidity to banks",
        ],
        answerIndex: 3,
        hints: [
          "Recall the central bank's role as banker to commercial banks during financial instability.",
        ],
        explanation:
          "As **lender of last resort**, the central bank provides emergency short-term liquidity to solvent commercial banks facing sudden runs, preserving confidence and financial stability. A common trap is assigning tax policy to the central bank, which actually belongs to the elected finance ministry under fiscal policy.",
      },
      {
        id: "3b-macro-policies-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "monetary-policy-banking",
        question:
          "Why do most modern central banks announce an explicit, symmetric CPI inflation target (typically around 2%) rather than keeping their inflation objective undisclosed?",
        options: [
          "A public target legally forbids commercial banks from altering mortgage rates",
          "A credible target anchors wage demands and price-setting expectations reliably",
          "Announcing a target eliminates all 12–18 month monetary transmission lags",
          "A 2% target guarantees that fiscal budget deficits automatically become surpluses",
        ],
        answerIndex: 1,
        hints: [
          "Think about how workers negotiating wages and firms setting next year's prices respond when they trust the central bank.",
          "When inflation expectations stay anchored near 2%, controlling inflation becomes far less costly in lost output.",
        ],
        explanation:
          "An explicit, credible inflation target anchors household wage claims and firm price-setting expectations near ~2%, preventing self-fulfilling wage–price spirals and making inflation cheaper to control. Students often fall for the trap that targeting removes transmission lags, which still remain 12–18 months.",
      },
      {
        id: "3b-macro-policies-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "fiscal-policy-budgets",
        question:
          "Which source of government revenue is classified as an **indirect tax** rather than a direct tax or non-tax revenue?",
        options: [
          "Value-Added Tax (VAT) and excise duties levied on fuel and tobacco sales",
          "Progressive personal income tax deducted from workers' monthly salaries",
          "Corporate profit tax levied annually on domestic firms' net earnings",
          "One-off privatisation receipts from selling a state-owned national airline",
        ],
        answerIndex: 0,
        hints: [
          "Indirect taxes are levied on expenditure on goods and services rather than directly on incomes, profits, or wealth.",
        ],
        explanation:
          "VAT/GST and fuel or tobacco excise duties are **indirect taxes** because they are levied on spending on goods and services. Students sometimes misclassify corporate profit tax or personal income tax as indirect, even though both are **direct taxes** on income and profits, while airline sales are privatisation revenue.",
      },
      {
        id: "3b-macro-policies-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "fiscal-policy-budgets",
        question:
          "How do built-in **automatic stabilizers** cushion household disposable income during a sudden recession with zero new parliamentary legislation?",
        options: [
          "Parliament immediately passes emergency infrastructure tenders and corporate grants",
          "Central banks automatically cut statutory minimum reserve requirements overnight",
          "Indirect VAT rates automatically drop to zero whenever Real GDP contracts",
          "Workers drop into lower progressive tax brackets while unemployment payouts rise",
        ],
        answerIndex: 3,
        hints: [
          "Trace what happens automatically to both tax brackets and welfare eligibility when incomes fall and layoffs occur.",
          "Distinguish built-in fiscal rules from discretionary parliamentary votes or central-bank actions.",
        ],
        explanation:
          "During a downturn, falling incomes automatically move earners into lower **progressive income tax** brackets while rising joblessness automatically triggers higher **unemployment benefit** outlays, cushioning disposable income and `C`. A frequent error is confusing automatic stabilizers with discretionary emergency infrastructure bills or monetary reserve cuts.",
      },
      {
        id: "3b-macro-policies-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "monetary-policy-banking",
        question:
          "When a central bank raises its base interest rate to cool demand-pull inflation, how does the exchange-rate transmission channel reinforce contractionary monetary policy?",
        options: [
          "Higher rates prompt hot-money outflows, depreciating the currency and lifting exports",
          "Higher rates force foreign central banks to cut tariffs on domestic manufactured goods",
          "Higher rates attract hot-money inflows, appreciating the currency and reducing net exports",
          "Higher rates leave exchange rates fixed while raising government transfer outlays",
        ],
        answerIndex: 2,
        hints: [
          "Ask whether foreign financial investors move funds *into* or *out of* domestic assets when domestic interest rates rise.",
          "Trace the full chain: higher rate → capital inflow → stronger currency → effect on export competitiveness and `(X − M)`.",
        ],
        explanation:
          "Higher domestic interest rates attract foreign 'hot-money' inflows seeking better returns, increasing demand for the domestic currency and causing it to **appreciate**. Appreciation makes exports pricier abroad and imports cheaper at home, reducing `(X − M)` and shifting `AD` leftwards. Reversing the flow direction (claiming higher rates cause depreciation) is a classic exam trap.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 2: KEYNESIAN MULTIPLIER [HL], CROWDING OUT & SUPPLY-SIDE POLICIES
  // answerIndex spread: 0×4, 1×4, 2×3, 3×4
  // ===========================================================================
  {
    id: "3b-macro-policies-m2",
    title: "Paper 2 · Multiplier [HL], Crowding Out & Supply-Side Reforms",
    level: "SL",
    questions: [
      {
        id: "3b-macro-policies-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] In an open economy with a government sector, `MPS = 0.10`, `MPT = 0.20`, and `MPM = 0.10`. What is the value of the Marginal Propensity to Consume domestically (`MPC`)?",
        options: [
          "0.40",
          "0.60",
          "0.70",
          "0.90",
        ],
        answerIndex: 1,
        hints: [
          "Use the fundamental identity: `MPC + MPS + MPT + MPM = 1`.",
          "Add all three leakages first (`0.10 + 0.20 + 0.10 = 0.40`), then subtract from `1`.",
        ],
        explanation:
          "Total marginal leakages (`MPW`) equal `0.10 + 0.20 + 0.10 = 0.40`. Since `MPC + MPW = 1`, `MPC = 1 − 0.40 = 0.60`. Choosing `0.40` confuses the total leakage rate (`MPW`) with `MPC`.",
      },
      {
        id: "3b-macro-policies-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] An economy has a Marginal Propensity to Consume domestically (`MPC`) of `0.75`. What is the value of its Keynesian spending multiplier (`k`)?",
        options: [
          "0.75",
          "1.33",
          "3.00",
          "4.00",
        ],
        answerIndex: 3,
        hints: [
          "Recall the Keynesian multiplier formula: `k = 1 / (1 − MPC)`.",
          "Be careful not to compute `1 / MPC`! Divide `1` by `1 − 0.75 = 0.25`.",
        ],
        explanation:
          "Using `k = 1 / (1 − MPC) = 1 / (1 − 0.75) = 1 / 0.25 = 4.00`. The common trap `1.33` comes from erroneously dividing `1` by `MPC` (`1 / 0.75`) instead of `1 − MPC`.",
      },
      {
        id: "3b-macro-policies-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] An economy operating with substantial spare capacity has `MPS = 0.15`, `MPT = 0.25`, and `MPM = 0.10`. If autonomous export spending rises by $14 billion, what is the maximum resulting increase in Real GDP?",
        options: [
          "$28 billion",
          "$14 billion",
          "$21 billion",
          "$70 billion",
        ],
        answerIndex: 0,
        hints: [
          "Sum the three leakages: `MPW = MPS + MPT + MPM`.",
          "Compute `k = 1 / MPW`, then calculate `ΔReal GDP = k × ΔX`.",
        ],
        explanation:
          "`MPW = 0.15 + 0.25 + 0.10 = 0.50`, giving a Keynesian multiplier of `k = 1 / 0.50 = 2`. An autonomous export injection of `$14 billion` therefore generates `2 × $14 billion = $28 billion` in final Real GDP. Forgetting `MPT` and `MPM` wrongly inflates the multiplier.",
      },
      {
        id: "3b-macro-policies-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] An economy faces a deflationary gap of $120 billion and has `MPC = 0.80`. Assuming constant prices on the flat Keynesian AS section and no crowding out, what initial increase in government spending (`ΔG`) closes the gap exactly?",
        options: [
          "$120 billion",
          "$96 billion",
          "$24 billion",
          "$15 billion",
        ],
        answerIndex: 2,
        hints: [
          "First find the multiplier `k = 1 / (1 − 0.80)`.",
          "Divide the $120 billion deflationary gap by `k` so you do not overshoot full employment.",
        ],
        explanation:
          "With `MPC = 0.80`, the multiplier is `k = 1 / 0.20 = 5`. To lift Real GDP by `$120 billion`, the government needs an initial injection of `ΔG = $120bn / 5 = $24 billion`. Spending `$120bn` directly would create `$600bn` of demand and ignite severe inflation.",
      },
      {
        id: "3b-macro-policies-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] Which mechanism best explains how the **crowding-out effect** reduces the effectiveness of deficit-financed expansionary fiscal policy?",
        options: [
          "Higher tax rates shrink disposable income and lower household consumption automatically",
          "Central banks reduce reserve requirements, causing commercial banks to stop issuing mortgages",
          "Rising domestic imports immediately lower domestic interest rates and reduce private saving",
          "Higher government borrowing raises real interest rates, discouraging private investment and consumption",
        ],
        answerIndex: 3,
        hints: [
          "Trace what happens in the loanable funds market when the government sells bonds to finance a larger budget deficit.",
          "What happens to interest rates (`i`), and how does private investment (`I`) respond?",
        ],
        explanation:
          "To finance deficit spending, the government borrows more in the loanable funds market, pushing up real interest rates. Higher borrowing costs make private investment projects less profitable (`I↓`) and deter interest-sensitive consumption (`C↓`), partially or completely offsetting the fiscal stimulus.",
      },
      {
        id: "3b-macro-policies-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] Country A and Country B both have `MPS = 0.10` and `MPT = 0.10`, but Country A is a small open economy with `MPM = 0.30` while Country B has `MPM = 0.10`. How do their Keynesian multipliers compare?",
        options: [
          "Country A has a smaller multiplier (2.0) than Country B (3.33) because more income leaks into imports",
          "Country A has a larger multiplier (5.0) than Country B (3.33) because open trade expands domestic spending",
          "Both economies share an identical multiplier (5.0) because imports do not affect domestic consumption",
          "Country B has a smaller multiplier (2.0) than Country A (3.33) because lower imports reduce tax revenues",
        ],
        answerIndex: 0,
        hints: [
          "Compute `MPW = MPS + MPT + MPM` for both countries separately.",
          "Remember that a larger leakage denominator produces a *smaller* multiplier `k = 1 / MPW`.",
        ],
        explanation:
          "For Country A, `MPW = 0.10 + 0.10 + 0.30 = 0.50`, so `k = 1 / 0.50 = 2.0`. For Country B, `MPW = 0.10 + 0.10 + 0.10 = 0.30`, so `k = 1 / 0.30 ≈ 3.33`. Small open economies with high import propensities experience faster circular-flow leakage and smaller fiscal multipliers.",
      },
      {
        id: "3b-macro-policies-m2-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] Why do Keynesian economists argue that crowding out is minimal — and may even reverse into 'crowding in' — during a deep recession?",
        options: [
          "Governments always finance recessionary deficits solely by raising corporate tax rates",
          "Idle savings keep interest rates low while stronger demand revives business confidence and private investment",
          "The vertical Monetarist LRAS curve shifts instantaneously rightwards whenever deficits grow",
          "Private firms are legally required to match every dollar of public infrastructure expenditure",
        ],
        answerIndex: 1,
        hints: [
          "Compare borrowing conditions when an economy is at full employment versus when banks hold abundant idle funds.",
          "Think about how rising sales and optimism ('animal spirits') affect firms' willingness to invest (`I`).",
        ],
        explanation:
          "In a deep slump, private credit demand is depressed and idle savings are plentiful, so public borrowing barely pushes up interest rates. Meanwhile, rising orders and stronger consumer spending restore business confidence, encouraging firms to increase private investment ('crowding in').",
      },
      {
        id: "3b-macro-policies-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] Even without crowding out, why does a fiscal injection of `ΔG` increase **Real GDP** by *less* than `k × ΔG` when the economy operates on the upward-sloping section of the Keynesian AS curve?",
        options: [
          "Because the marginal propensity to consume drops immediately to zero above full employment",
          "Because commercial banks automatically raise minimum reserve ratios as output climbs",
          "Because tax revenues decline whenever nominal national income expands",
          "Because rising resource bottlenecks push up the average price level, absorbing part of the AD increase",
        ],
        answerIndex: 3,
        hints: [
          "Look at an AD/AS diagram when `AD` shifts right along an upward-sloping `AS` curve.",
          "Does all of the horizontal shift in `AD` turn into Real GDP, or does some turn into higher prices?",
        ],
        explanation:
          "As spare capacity shrinks along the upward-sloping AS curve, bidding for scarce labour and inputs pushes up the average price level. Because part of the nominal AD shift (`k × ΔG`) is absorbed by inflation, the actual gain in Real GDP is smaller than `k × ΔG`.",
      },
      {
        id: "3b-macro-policies-m2-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "supply-side-policies",
        question:
          "Which macroeconomic outcome is the primary long-run goal of shifting the Long-Run Aggregate Supply (`LRAS`) curve rightwards?",
        options: [
          "Raising short-run consumer borrowing to eliminate a temporary cyclical slump",
          "Increasing tariff barriers to shield domestic producers from foreign rivals",
          "Achieving non-inflationary potential output growth and a lower natural rate of unemployment",
          "Maintaining a permanently balanced government budget regardless of the business cycle",
        ],
        answerIndex: 2,
        hints: [
          "Trace the Monetarist AD/LRAS diagram when `LRAS₁` shifts right to `LRAS₂`.",
          "What happens simultaneously to potential Real GDP (`Y_p`) and the average price level (`PL`)?",
        ],
        explanation:
          "Shifting `LRAS` rightwards raises potential output (`Y_p1 → Y_p2`), exerts downward pressure on the average price level (`PL₁ → PL₂`), and lowers structural and frictional unemployment (`NRU`), generating sustainable non-inflationary growth.",
      },
      {
        id: "3b-macro-policies-m2-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "supply-side-policies",
        question:
          "Which pair consists **exclusively** of **market-based** supply-side policies?",
        options: [
          "Deregulating telecom licensing and reducing personal income tax rates",
          "Funding public vocational colleges and privatising the state railway",
          "Expanding public R&D grants and building high-speed rail networks",
          "Subsidising rural healthcare clinics and strengthening anti-monopoly laws",
        ],
        answerIndex: 0,
        hints: [
          "Market-based policies reduce state intervention (deregulation, privatisation, trade liberalisation, labour-market reforms, direct tax cuts).",
          "Check each pair carefully to eliminate any option containing public spending on education, healthcare, R&D, or infrastructure.",
        ],
        explanation:
          "Deregulation (encouraging competition) and cutting personal income taxes (strengthening work incentives) are both classic market-based supply-side measures. Public colleges, R&D grants, high-speed rail, and healthcare clinics are interventionist supply-side policies.",
      },
      {
        id: "3b-macro-policies-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "supply-side-policies",
        question:
          "Which government initiative is an **interventionist** supply-side policy targeted specifically at reducing **structural unemployment**?",
        options: [
          "Lowering the statutory national minimum wage to reduce firm payroll costs",
          "Funding national STEM retraining and vocational apprenticeship schemes for displaced workers",
          "Selling state-owned ports to private equity investors to sharpen profit incentives",
          "Abolishing licensing rules and environmental permits for manufacturing startups",
        ],
        answerIndex: 1,
        hints: [
          "Structural unemployment arises from skills mismatches when industries decline or automate.",
          "Choose the policy involving active public investment in human capital rather than deregulation or wage cuts.",
        ],
        explanation:
          "Publicly funded retraining and apprenticeship programmes are interventionist human-capital investments that directly close skills mismatches, improving occupational mobility and lowering structural unemployment. Lowering minimum wages, privatisation, and deregulation are market-based reforms.",
      },
      {
        id: "3b-macro-policies-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "supply-side-policies",
        question:
          "A government invests $30 billion in upgrading national fibre broadband and clean-energy electricity grids. How does this policy affect `AD` and `LRAS` over time?",
        options: [
          "It shifts `LRAS` leftwards in the short run and shifts `AD` leftwards in the long run",
          "It shifts `LRAS` rightwards immediately while leaving `AD` completely unaffected in both periods",
          "It shifts `AD` rightwards in the short run via `G↑` and shifts `LRAS` rightwards in the long run",
          "It shifts `AD` leftwards in the short run due to construction delays and never changes `LRAS`",
        ],
        answerIndex: 2,
        hints: [
          "Remember the dual effect of interventionist capital expenditure!",
          "Which curve moves first while engineers and builders are paid, and which curve moves once firms use cheaper energy and faster internet?",
        ],
        explanation:
          "Public infrastructure investment raises `G` immediately during construction, shifting `AD` rightwards in the short run. Once completed, faster broadband and cheaper, reliable energy lower production costs across the economy, shifting `LRAS` rightwards in the long run.",
      },
      {
        id: "3b-macro-policies-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "supply-side-policies",
        question:
          "Which limitation is most commonly associated with **market-based labour-market reforms** such as cutting unemployment benefits, reducing union power, and lowering minimum wages?",
        options: [
          "Massive increases in public capital expenditure that double the national debt",
          "Immediate hyperinflation caused by an abrupt leftward shift of the LRAS curve",
          "Complete elimination of private-sector profit incentives across manufacturing",
          "Worsening income inequality, reduced job security, and higher risk of working poverty",
        ],
        answerIndex: 3,
        hints: [
          "Evaluate market-based labour reforms through the IB Key Concept of **Equity**.",
          "Who bears the immediate cost when welfare support, union bargaining power, and wage floors are cut?",
        ],
        explanation:
          "While market-based labour reforms can increase wage flexibility and reduce firms' labour costs, they often weaken worker bargaining power, cut social safety nets, and widen the Gini coefficient — creating a classic efficiency-versus-equity trade-off.",
      },
      {
        id: "3b-macro-policies-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "supply-side-policies",
        question:
          "Why does privatising a state-owned natural monopoly (such as water distribution pipes) often fail to achieve allocative efficiency unless paired with strict regulation?",
        options: [
          "Private shareholders automatically lower prices below marginal cost to maximise market share",
          "Without competition, the private firm can exploit monopoly power to raise prices and restrict output",
          "Privatisation immediately eliminates all economies of scale in utility infrastructure",
          "Private firms are banned from investing in new capital equipment under competition law",
        ],
        answerIndex: 1,
        hints: [
          "Recall from Unit 2B what happens when a single profit-maximising firm controls an essential service with huge barriers to entry.",
          "Does changing ownership from public to private automatically create rival competitors in a natural monopoly?",
        ],
        explanation:
          "Because duplicating water pipes or power grids is inefficient, privatising a natural monopoly simply swaps a public monopoly for a private one. Without price caps or an independent regulator, the private monopolist restricts output and charges `P > MC`, causing allocative inefficiency and hurting low-income consumers.",
      },
      {
        id: "3b-macro-policies-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "supply-side-policies",
        question:
          "Using the Keynesian AD/AS model, why is a pure market-based supply-side policy (such as deregulation) ineffective on its own at curing a deep recession?",
        options: [
          "Expanding full-employment capacity when AD lies on the horizontal AS section does not raise actual Real GDP",
          "Deregulation always raises firms' unit production costs and shifts the Keynesian AS curve upwards",
          "Keynesian theory assumes that labour productivity can never rise in response to private investment",
          "Deregulation forces the central bank to hike interest rates sharply to prevent currency depreciation",
        ],
        answerIndex: 0,
        hints: [
          "Picture the Keynesian AS curve with `AD₁` intersecting way back on the flat horizontal recession section.",
          "If the vertical `Y_fe` wall shifts further right while `AD₁` stays put, what happens to equilibrium output `Y₁`?",
        ],
        explanation:
          "In a deep Keynesian recession with abundant idle factories and unemployed workers, actual output is constrained by deficient Aggregate Demand — not productive capacity. Shifting `Y_fe` further right leaves equilibrium Real GDP (`Y₁`) stuck unchanged unless demand-side stimulus also shifts `AD` rightwards.",
      },
      {
        id: "3b-macro-policies-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] An economy operating with substantial spare capacity has `MPC = 0.60`. If a downturn abroad reduces autonomous export spending by `$12 billion`, what is the maximum resulting fall in Real GDP?",
        options: [
          "$7.2 billion",
          "$20.0 billion",
          "$30.0 billion",
          "$48.0 billion",
        ],
        answerIndex: 2,
        hints: [
          "The Keynesian multiplier works in reverse for negative autonomous shocks too: first compute `k = 1 / (1 − 0.60)`.",
          "Multiply `k = 2.5` by the `$12 billion` drop in autonomous exports.",
        ],
        explanation:
          "With `MPC = 0.60`, total leakages are `1 − 0.60 = 0.40`, giving `k = 1 / 0.40 = 2.5`. Applying the multiplier in reverse to the `$12 billion` export contraction yields `2.5 × $12bn = $30.0 billion`. A common student trap is using `1 / MPC` (`1 / 0.60 = 1.67`), which wrongly produces `$20.0 billion`, or multiplying `$12bn × 0.60 = $7.2bn`.",
      },
      {
        id: "3b-macro-policies-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] Why does the Keynesian multiplier process eventually converge after an initial `$10 billion` government injection rather than expanding Real GDP infinitely?",
        options: [
          "Induced leakages into savings, taxes, and imports eventually accumulate to `$10 billion`",
          "Commercial banks automatically freeze all lending after three spending rounds",
          "The domestic marginal propensity to consume drops immediately to zero in Round 2",
          "Governments always raise indirect taxes by `$10 billion` during the same quarter",
        ],
        answerIndex: 0,
        hints: [
          "Think about equilibrium in the circular flow of income: injections versus withdrawals.",
          "Each round of extra income sends fraction `MPW = MPS + MPT + MPM` out of the domestic circular flow until total new leakages equal `ΔG`.",
        ],
        explanation:
          "At each round of spending, fraction `MPW = MPS + MPT + MPM` leaks out into savings, taxes, and imports. Expansion stops once total induced withdrawals equal the initial injection (`ΔS + ΔT + ΔM = $10bn`), restoring circular-flow equilibrium (`MPW × ΔY = ΔG`). Assuming `MPC` drops to zero in Round 2 confuses shrinking successive rounds with a sudden halt.",
      },
      {
        id: "3b-macro-policies-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "supply-side-policies",
        question:
          "How does **trade liberalisation** (lowering tariffs, quotas, and non-tariff barriers) operate as a **market-based supply-side policy** for the domestic economy?",
        options: [
          "It increases public capital expenditure on ports and raises domestic customs revenue",
          "It guarantees higher statutory minimum wages across protected manufacturing sectors",
          "It allows the central bank to fix commercial mortgage rates below CPI inflation",
          "It sharpens global competition for domestic firms and lowers imported input costs",
        ],
        answerIndex: 3,
        hints: [
          "Consider both how domestic firms respond to rival foreign producers and what happens to the cost of imported raw materials and machinery.",
          "Trade liberalisation reduces state barriers rather than expanding government spending.",
        ],
        explanation:
          "Removing tariffs and quotas exposes domestic producers to international competition (driving productive efficiency and innovation) while reducing the price of imported components and capital goods, shifting `LRAS` rightwards. A common misconception is confusing trade liberalisation with interventionist spending on ports or claiming it raises customs revenue.",
      },
      {
        id: "3b-macro-policies-m2-q19",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "supply-side-policies",
        question:
          "Why is expanding public funding for **preventative healthcare** and hospitals classified as an **interventionist supply-side policy**?",
        options: [
          "It removes licensing rules so private insurers can set unrestricted medical prices",
          "It lowers central-bank interest rates by increasing commercial bank reserves directly",
          "A healthier workforce reduces absenteeism and lifts labour productivity, shifting LRAS right",
          "It cuts progressive income tax brackets to incentivise longer weekly working hours",
        ],
        answerIndex: 2,
        hints: [
          "Link public healthcare expenditure to the quality and productivity of human capital (`LRAS`).",
        ],
        explanation:
          "State investment in healthcare improves **human capital**: healthier workers suffer less absenteeism, stay productive longer, and raise potential output (`LRAS` shifts rightwards). Students often forget that healthcare sits alongside education and retraining as an interventionist human-capital pillar, confusing it with market-based deregulation or tax cuts.",
      },
      {
        id: "3b-macro-policies-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "supply-side-policies",
        question:
          "A government enacts large cuts to personal income and corporate profit taxes while the economy is already operating close to full employment (`Y_fe`). What dual macroeconomic outcome is most likely?",
        options: [
          "LRAS shifts rightwards instantaneously, causing deflation with no shift in AD",
          "Higher C and I shift AD rightwards immediately, sparking short-run inflation before LRAS moves",
          "AD shifts leftwards as tax cuts shrink disposable income, pushing the economy into recession",
          "Both AD and LRAS remain permanently fixed because direct taxes affect neither C nor I",
        ],
        answerIndex: 1,
        hints: [
          "Remember the dual effect of market-based direct tax cuts: which curve reacts within months, and which reacts over years?",
          "Check what happens when `AD` shifts right near the vertical `Y_fe` range of AS.",
        ],
        explanation:
          "Cuts to personal income and corporate profit taxes boost disposable income (`C↑`) and retained earnings (`I↑`), shifting **`AD` rightwards immediately**. Near full employment, this triggers **demand-pull inflation** long before incentive-driven gains in work effort or capital stock can shift `LRAS` rightwards. Assuming tax cuts shift `LRAS` instantly with zero `AD` impact is a classic IB exam mistake.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 3: APPLIED POLICY MIX, TRADE-OFFS & HL QUANTITATIVE SYNTHESIS
  // answerIndex spread: 0×3, 1×4, 2×4, 3×4
  // ===========================================================================
  {
    id: "3b-macro-policies-m3",
    title: "Paper 3 · Policy Mixes, Trade-Offs & HL Quantitative Synthesis",
    level: "HL",
    questions: [
      {
        id: "3b-macro-policies-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "monetary-policy-banking",
        question:
          "An economy is hit by a severe oil-price shock that creates **stagflation** (rising cost-push inflation alongside rising unemployment). Why do demand-side policies face a painful dilemma?",
        options: [
          "Contractionary policies always raise inflation further, while expansionary policies eliminate unemployment instantly",
          "Central banks are legally barred from changing interest rates during supply-side price shocks",
          "Tightening AD curbs inflation only by worsening unemployment, whereas boosting AD cuts unemployment by worsening inflation",
          "Demand-side policies shift LRAS immediately to the left whenever energy prices rise",
        ],
        answerIndex: 2,
        hints: [
          "Sketch a leftward shift of `SRAS` creating both higher `PL` and lower Real GDP.",
          "Now test shifting `AD` left versus shifting `AD` right — can either shift fix *both* problems at once?",
        ],
        explanation:
          "Stagflation combines higher inflation with falling output. Tightening `AD` (via higher interest rates or fiscal austerity) fights inflation only by pushing Real GDP down further, whereas stimulating `AD` lowers unemployment at the cost of even faster inflation. Supply-side reforms are needed to shift `SRAS`/`LRAS` back rightwards.",
      },
      {
        id: "3b-macro-policies-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "fiscal-policy-budgets",
        question:
          "In September 2022, the UK government announced large unfunded tax cuts while CPI inflation exceeded 9% and the Bank of England was raising interest rates. What macroeconomic problem did this policy clash illustrate?",
        options: [
          "Expansionary fiscal policy conflicted with contractionary monetary policy, driving up bond yields and mortgage rates",
          "Contractionary fiscal policy reinforced Quantitative Easing, driving inflation rapidly below zero",
          "Automatic stabilizers failed because progressive income tax brackets were abolished overnight",
          "Expansionary monetary policy crowded out public infrastructure investment during full employment",
        ],
        answerIndex: 0,
        hints: [
          "Were fiscal policy (unfunded tax cuts) and monetary policy (rate hikes) pulling `AD` in the same direction or opposite directions?",
          "Think about how bond investors reacted to sudden extra government borrowing during high inflation.",
        ],
        explanation:
          "Unfunded tax cuts were strongly expansionary at a moment of high inflation, clashing directly with the Bank of England's contractionary rate hikes. Investors demanded sharply higher yields on UK government bonds (gilts), raising mortgage costs and illustrating real-world financial crowding out and poor fiscal–monetary coordination.",
      },
      {
        id: "3b-macro-policies-m3-q03",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] The government increases capital spending by `$20 billion` (`Round 1`) in an economy with `MPC = 0.60`. What is the induced domestic consumption occurring specifically in **Round 3** of the multiplier cascade?",
        options: [
          "$12.0 billion",
          "$50.0 billion",
          "$4.32 billion",
          "$7.2 billion",
        ],
        answerIndex: 3,
        hints: [
          "Round 1 is `$20bn`. Round 2 is `MPC × $20bn`.",
          "Round 3 is `MPC × Round 2 = 0.60 × $12bn`.",
        ],
        explanation:
          "Round 1 adds `$20bn` (`ΔG`). Round 2 induced domestic consumption is `0.60 × $20bn = $12.0bn`. Round 3 induced domestic consumption is `0.60 × $12.0bn = $7.2 billion`. (`$50bn` is the infinite sum across all rounds, and `$4.32bn` is Round 4.)",
      },
      {
        id: "3b-macro-policies-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] Which unwanted side effect is most frequently cited when evaluating prolonged Quantitative Easing (QE) by central banks such as the Federal Reserve and Bank of England?",
        options: [
          "Sharp increases in statutory corporate tax rates that discourage technological innovation",
          "Rising equity and housing prices that disproportionately benefit wealthier asset owners, widening wealth inequality",
          "Immediate collapse of commercial bank reserves below statutory minimum requirements",
          "Chronic currency appreciation that eliminates manufacturing export competitiveness",
        ],
        answerIndex: 1,
        hints: [
          "QE pushes up prices of financial assets like bonds, shares, and property via portfolio rebalancing.",
          "Which households own the bulk of shares and real estate — low-income renters or wealthy asset holders?",
        ],
        explanation:
          "By bidding up bond prices and lowering yields, QE encourages investors to shift into equities and real estate, inflating asset values. Because wealthier households own a far larger share of financial and property assets, prolonged QE can worsen **wealth inequality** (an equity trade-off).",
      },
      {
        id: "3b-macro-policies-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "supply-side-policies",
        question:
          "A finance minister must choose between cutting the top marginal income tax rate (market-based) and funding public preschool and STEM vocational training (interventionist). Which comparison is most accurate?",
        options: [
          "Tax cuts improve income equity more rapidly, whereas education spending lowers short-run AD",
          "Education spending has zero fiscal cost, whereas cutting income taxes takes 15 years to affect AD",
          "Education spending promotes equity and boosts short-run AD via `G`, but has high fiscal costs and long LRAS lags",
          "Both policies leave the government budget balance unchanged while shifting LRAS rightwards within one quarter",
        ],
        answerIndex: 2,
        hints: [
          "Compare both policies across four criteria: equity, short-run AD impact, fiscal cost, and LRAS time lag.",
          "Education lifts human capital across lower-income families (`equity↑`) and adds to `G`, yet takes many years to raise productivity.",
        ],
        explanation:
          "Public preschool and STEM training are pro-equity and immediately boost `AD` via `G↑`, but impose heavy budgetary/opportunity costs and take years to expand `LRAS`. Top-rate income tax cuts also boost `AD` quickly and carry revenue costs, yet tend to widen income inequality.",
      },
      {
        id: "3b-macro-policies-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] If a central bank cuts the statutory minimum reserve ratio from 20% to 10%, how does the theoretical commercial-bank credit (money) multiplier change?",
        options: [
          "It halves from 10 to 5",
          "It falls from 20 to 10",
          "It rises from 2 to 10",
          "It doubles from 5 to 10",
        ],
        answerIndex: 3,
        hints: [
          "Use the money multiplier formula `1 / r` with `r` written as a decimal (`0.20` and `0.10`).",
          "Compare `1 / 0.20` before the cut with `1 / 0.10` after the cut.",
        ],
        explanation:
          "At a 20% reserve ratio (`0.20`), the theoretical credit multiplier is `1 / 0.20 = 5`. Cutting the ratio to 10% (`0.10`) raises the multiplier to `1 / 0.10 = 10` — doubling the theoretical lending capacity per dollar of central-bank reserves.",
      },
      {
        id: "3b-macro-policies-m3-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] Why does a $15 billion increase in direct government infrastructure spending (`ΔG`) typically generate a **larger** total rise in Real GDP than a $15 billion lump-sum income tax cut (`ΔT`)?",
        options: [
          "Because the multiplier `k` cannot be calculated for tax cuts in open economies",
          "Because all $15 billion of `ΔG` enters domestic spending in Round 1, whereas part of a tax cut leaks into savings and imports immediately",
          "Because lump-sum tax cuts force the central bank to sell government bonds immediately",
          "Because government spending carries zero import content while tax cuts are spent 100% on imports",
        ],
        answerIndex: 1,
        hints: [
          "Compare Round 1 of each policy carefully!",
          "With `ΔG = $15bn`, Round 1 spending is `$15bn`. With a `$15bn` tax cut, households only consume `MPC × $15bn` in Round 1.",
        ],
        explanation:
          "Direct government spending injects the entire `$15 billion` into domestic production in Round 1 (`ΔY = k × ΔG`). By contrast, when households receive a `$15 billion` tax cut, they immediately leak `(1 − MPC) × $15bn` into savings and imports before Round 1 spending even begins (`ΔC₁ = MPC × $15bn`), resulting in a smaller total expansion.",
      },
      {
        id: "3b-macro-policies-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "monetary-policy-banking",
        question:
          "Why is an economy's central bank often cautious about hiking interest rates too aggressively to fight inflation?",
        options: [
          "Because monetary transmission lags of 12–18 months mean excessive hikes can accidentally trigger a deep recession later",
          "Because raising interest rates causes the domestic currency to depreciate rapidly, worsening imported inflation",
          "Because higher interest rates directly increase transfer payments and automatically expand the money supply",
          "Because higher interest rates eliminate automatic stabilizers such as progressive income taxation",
        ],
        answerIndex: 0,
        hints: [
          "Think about the 'long and variable lags' of monetary policy.",
          "If a rate hike made today takes 12–18 months to hit mortgage resets and investment plans, what happens if the central bank keeps hiking based only on today's inflation?",
        ],
        explanation:
          "Because base-rate hikes take 12–18 months to feed fully through fixed-rate mortgages, corporate refinancing, and wage negotiations, aggressive tightening risks overshooting and tipping the economy into an avoidable recession months later. Higher rates appreciate (not depreciate) the currency.",
      },
      {
        id: "3b-macro-policies-m3-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fiscal-policy-budgets",
        question:
          "At the start of a year, a country's national debt is $600 billion and nominal GDP is $1,000 billion (Debt-to-GDP = 60%). During the year, the government runs a $50 billion budget deficit while nominal GDP grows by 10% to $1,100 billion. What happens to the Debt-to-GDP ratio?",
        options: [
          "It rises to 65.0% because any budget deficit always raises Debt-to-GDP",
          "It stays unchanged at exactly 60.0% because the deficit equals 5% of initial GDP",
          "It falls slightly to approximately 59.1% because nominal GDP grew faster than the stock of debt",
          "It falls sharply to 50.0% because economic growth automatically cancels existing sovereign bonds",
        ],
        answerIndex: 2,
        hints: [
          "Find the new National Debt: `$600bn + $50bn = $650bn`.",
          "Compute the new Debt-to-GDP ratio: `(650 / 1100) × 100%` and compare it to 60.0%.",
        ],
        explanation:
          "New national debt is `$650 billion` (up 8.33%), while nominal GDP grew 10% to `$1,100 billion`. Therefore Debt-to-GDP `= (650 / 1100) × 100% ≈ 59.1%`, falling below 60%! This proves an essential fiscal-sustainability insight: modest deficits can coexist with a falling Debt-to-GDP ratio when economic growth outpaces debt growth.",
      },
      {
        id: "3b-macro-policies-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "supply-side-policies",
        question:
          "Which macroeconomic policy combination best tackles **both** an urgent deep recession today *and* weak long-run productivity growth over the next decade?",
        options: [
          "Contractionary monetary policy paired with higher corporate profit taxes",
          "Strict fiscal austerity paired with higher statutory minimum reserve ratios",
          "Cutting public infrastructure spending while raising tariffs on imported machinery",
          "Expansionary demand-side stimulus paired with targeted capital investment in infrastructure and training",
        ],
        answerIndex: 3,
        hints: [
          "An urgent recession needs immediate `AD` support; weak productivity needs rightward `LRAS` shifts.",
          "Look for a policy mix that delivers both short-run demand recovery and long-run supply expansion.",
        ],
        explanation:
          "Pairing expansionary demand-side support with public investment in infrastructure and training lifts `AD` immediately to reduce cyclical unemployment while building the physical and human capital that shifts `LRAS` rightwards over the long run. Austerity or rate hikes would deepen the recession.",
      },
      {
        id: "3b-macro-policies-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] Suppose households respond to heightened economic uncertainty by increasing their Marginal Propensity to Save (`MPS`) from `0.10` to `0.25`, while `MPT = 0.15` and `MPM = 0.10` remain unchanged. How does the Keynesian multiplier change?",
        options: [
          "It rises from 2.00 to 2.86 because higher savings fund greater bank lending",
          "It falls from 2.86 to 2.00 because a larger fraction of income leaks out each round",
          "It remains unchanged at 2.50 because only taxes and imports count as withdrawals",
          "It falls from 4.00 to 1.67 because `MPC` rises when savings increase",
        ],
        answerIndex: 1,
        hints: [
          "Calculate `MPW₁ = 0.10 + 0.15 + 0.10 = 0.35`, then `k₁ = 1 / 0.35`.",
          "Now calculate `MPW₂ = 0.25 + 0.15 + 0.10 = 0.50`, then `k₂ = 1 / 0.50`.",
        ],
        explanation:
          "Initially `MPW = 0.35`, so `k = 1 / 0.35 ≈ 2.86`. When `MPS` rises to `0.25`, `MPW` rises to `0.50`, shrinking the multiplier to `k = 1 / 0.50 = 2.00`. Higher precautionary saving accelerates leakages from the circular flow and weakens fiscal stimulus (the Keynesian 'paradox of thrift').",
      },
      {
        id: "3b-macro-policies-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] An economy's actual Real GDP is `$520 billion` while full-employment Real GDP (`Y_fe`) is `$600 billion`. Given `MPS = 0.10`, `MPT = 0.15`, and `MPM = 0.15`, what initial injection `ΔG` is required to close the deflationary gap?",
        options: [
          "$32 billion",
          "$40 billion",
          "$80 billion",
          "$200 billion",
        ],
        answerIndex: 0,
        hints: [
          "First compute the deflationary gap: `$600bn − $520bn = $80bn`.",
          "Next find `k = 1 / (0.10 + 0.15 + 0.15) = 1 / 0.40 = 2.5`, then divide the gap by `k`.",
        ],
        explanation:
          "The deflationary gap is `$80 billion`, and total leakages are `MPW = 0.10 + 0.15 + 0.15 = 0.40`, giving `k = 1 / 0.40 = 2.5`. Dividing the gap by the multiplier yields `ΔG = $80bn / 2.5 = $32 billion`. Multiplying `80 × 2.5 = $200bn` applies the multiplier in reverse.",
      },
      {
        id: "3b-macro-policies-m3-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "supply-side-policies",
        question:
          "Why can excessive **deregulation** in financial or environmental sectors undermine long-term economic well-being despite lowering short-run business compliance costs?",
        options: [
          "Deregulation permanently shifts the AD curve leftwards by raising direct income taxes",
          "Deregulation forces governments to nationalise private banks and energy firms",
          "Weak oversight can encourage negative externalities, pollution, or systemic financial crises",
          "Deregulation eliminates international trade by raising tariffs on imported components",
        ],
        answerIndex: 2,
        hints: [
          "Recall the 2008 Global Financial Crisis and industrial pollution externalities.",
          "Evaluate deregulation through the IB Key Concepts of **Sustainability** and **Market Failure**.",
        ],
        explanation:
          "Removing vital prudential or environmental regulations reduces short-term compliance costs for firms, but can trigger severe market failures — such as reckless bank risk-taking (2008 financial crisis), workplace safety abuses, or unchecked carbon emissions — damaging long-term sustainability and well-being.",
      },
      {
        id: "3b-macro-policies-m3-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] Why does commercial-bank credit creation in the real world almost always expand the money supply by **less** than the theoretical formula `Initial Reserve Injection × (1 / r)`?",
        options: [
          "Because central banks forbid commercial banks from lending to private corporations",
          "Because the minimum reserve ratio `r` is always greater than 1.0 in modern economies",
          "Because households spend 100% of every bank loan on government sovereign bonds",
          "Because households hold physical cash outside banks and banks often keep voluntary excess reserves",
        ],
        answerIndex: 3,
        hints: [
          "Think about the strict assumptions behind `1 / r`: zero cash drain, zero excess reserves, and infinite willing creditworthy borrowers.",
          "If people withdraw cash or banks hold extra liquidity during uncertainty, less gets re-lent each round.",
        ],
        explanation:
          "The formula `1 / r` assumes every dollar lent is re-deposited into banks and fully re-lent. In reality, cash withdrawals by households (cash drain), precautionary excess reserves held by cautious banks, and limited demand from creditworthy borrowers all reduce actual money creation below the theoretical maximum.",
      },
      {
        id: "3b-macro-policies-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "fiscal-policy-budgets",
        question:
          "A government slashes spending and hikes taxes sharply during a recession in order to lower its Debt-to-GDP ratio ('austerity'). Under what condition might this policy perversely cause the Debt-to-GDP ratio to **rise** instead?",
        options: [
          "If lower taxes cause the central bank to immediately ban commercial bank lending",
          "If sharp fiscal contraction shrinks nominal GDP proportionally faster than it slows debt growth",
          "If automatic stabilizers increase government tax revenues during a severe recession",
          "If austerity immediately shifts the LRAS curve rightwards and eliminates all structural unemployment",
        ],
        answerIndex: 1,
        hints: [
          "Look at the fraction `Debt / Nominal GDP`: austerity tries to slow the numerator (`Debt`), but what can it accidentally do to the denominator (`Nominal GDP`)?",
          "Recall how a large Keynesian multiplier magnifies cuts in `G` during a slump.",
        ],
        explanation:
          "In a deep recession where the fiscal multiplier is large, aggressive cuts in `G` and tax hikes can contract `AD` and shrink nominal GDP sharply (reducing the denominator of `Debt / GDP`) while simultaneously lowering tax revenues via automatic stabilizers — causing the Debt-to-GDP ratio to rise, as seen in parts of Southern Europe after 2010.",
      },
      {
        id: "3b-macro-policies-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "monetary-policy-banking",
        question:
          "An economy enters deflation with annual CPI changing by `−1.5%` while the central bank holds its nominal base interest rate at `0.5%`. What is the approximate real interest rate, and what does it imply?",
        options: [
          "+2.0%, meaning real borrowing costs are elevated despite the near-zero nominal rate",
          "−1.0%, meaning borrowing is subsidised in real terms because prices are falling",
          "−2.0%, meaning savers automatically lose purchasing power on cash bank deposits",
          "+1.0%, meaning nominal rates must fall below −2.0% before lending can restart",
        ],
        answerIndex: 0,
        hints: [
          "Substitute carefully into `r_real ≈ r_nominal − inflation rate`, remembering that subtracting a negative number adds it!",
          "Compute `0.5% − (−1.5%)` and consider how falling prices affect the real burden of repaying fixed nominal debts.",
        ],
        explanation:
          "Using `r_real ≈ r_nominal − inflation rate = 0.5% − (−1.5%) = +2.0%`. Deflation raises the real purchasing-power value of debt repayments, keeping real borrowing costs tight even when nominal rates sit near zero. Adding `0.5% + (−1.5%) = −1.0%` is a classic sign-error trap that reverses the impact of deflation.",
      },
      {
        id: "3b-macro-policies-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] An open economy with spare capacity has `MPS = 0.10`, `MPT = 0.20`, and `MPM = 0.20`. If the government increases capital spending by `$25 billion`, how much additional induced **tax revenue (`ΔT`)** does the full multiplier expansion generate?",
        options: [
          "$5.0 billion",
          "$25.0 billion",
          "$12.5 billion",
          "$10.0 billion",
        ],
        answerIndex: 3,
        hints: [
          "First compute `MPW = 0.10 + 0.20 + 0.20 = 0.50`, find `k = 1 / MPW`, and calculate `ΔReal GDP = k × $25bn`.",
          "Then multiply the final rise in Real GDP by `MPT = 0.20` to find total induced tax revenue `ΔT`.",
        ],
        explanation:
          "Total marginal leakages are `MPW = 0.10 + 0.20 + 0.20 = 0.50`, so `k = 1 / 0.50 = 2.0` and `ΔReal GDP = 2.0 × $25bn = $50 billion`. Induced tax receipts equal `MPT × ΔY = 0.20 × $50bn = $10.0 billion` (partially offsetting the initial `$25bn` outlay). Computing `0.20 × $25bn = $5.0 billion` is a common trap that captures only Round 1 taxes and ignores induced GDP.",
      },
      {
        id: "3b-macro-policies-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] A government bond pays a fixed annual coupon of `$60`. When central-bank bond purchases push the bond's market price up from `$1,200` to `$1,500`, how does its annual yield change?",
        options: [
          "It rises from 4.0% to 5.0%",
          "It stays fixed at 5.0%",
          "It falls from 5.0% to 4.0%",
          "It falls from 6.0% to 4.5%",
        ],
        answerIndex: 2,
        hints: [
          "Compute annual yield as `(Fixed Annual Coupon / Market Bond Price) × 100%` before and after the price rise.",
          "Remember that bond prices and bond yields move **inversely**.",
        ],
        explanation:
          "At `$1,200`, the yield is `($60 / $1,200) × 100% = 5.0%`. When central-bank buying bids the price up to `$1,500`, the yield drops to `($60 / $1,500) × 100% = 4.0%`. Students often fall into the trap of assuming higher bond prices mean higher yields (reversing the direction to `4.0% → 5.0%`), overlooking the fixed coupon numerator.",
      },
      {
        id: "3b-macro-policies-m3-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "supply-side-policies",
        question:
          "Which risk illustrates a classic **government failure** when policymakers pursue interventionist industrial policies such as targeted state subsidies for strategic industries?",
        options: [
          "Imperfect information and lobbying can cause funds to misallocate toward uncompetitive firms",
          "Removing all industry regulation eliminates every positive externality in vocational education",
          "Targeted R&D grants immediately shrink aggregate demand and deepen cyclical unemployment",
          "Industrial subsidies automatically eliminate national debt by raising short-run VAT receipts",
        ],
        answerIndex: 0,
        hints: [
          "Think about the classic critique known as 'picking winners' versus 'picking losers' in industrial policy.",
          "Contrast government failure under interventionist policies with market failure under deregulation.",
        ],
        explanation:
          "Interventionist industrial policies carry **government failure** risk: officials lack perfect foresight about future winning technologies and face political lobbying, potentially channelling public funds to inefficient firms ('picking losers') at high opportunity cost. Blaming deregulation confuses market-based risks with interventionist government failure.",
      },
      {
        id: "3b-macro-policies-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] In a Monetarist economy already operating at full-employment output (`Y_p`), what occurs under **complete crowding out** if the government borrows `$15 billion` to expand current public spending?",
        options: [
          "Private investment rises by `$15 billion` as surging bond yields boost business optimism",
          "Higher real interest rates displace `$15 billion` of private spending, leaving AD and Real GDP unchanged",
          "The real Keynesian multiplier doubles as idle savings flood into sovereign bond markets",
          "The LRAS curve shifts rightwards by `$15 billion`, eliminating all short-run inflationary pressure",
        ],
        answerIndex: 1,
        hints: [
          "Recall how Monetarist theory models loanable funds when savings are already fully utilised at `Y_p`.",
          "Under *complete* crowding out, does `AD₃` stay to the right of `AD₁`, or return all the way back to `AD₁`?",
        ],
        explanation:
          "Near or at `Y_p`, savings are fully utilised, so `$15 billion` of extra government borrowing sharply raises real interest rates and displaces `$15 billion` of private investment and interest-sensitive consumption dollar-for-dollar (`AD₁ → AD₂ → AD₁`), leaving net Real GDP unchanged while shrinking the private sector. Expecting private investment to rise confuses Monetarist full employment with Keynesian 'crowding in' during a deep slump.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 4: MONETARY MECHANICS, REAL RATES & BANKING [SL & HL] (20 Qs)
  // answerIndex spread: 0×5, 1×5, 2×5, 3×5
  // ===========================================================================
  {
    id: "3b-macro-policies-m4",
    title: "MCQ Paper 4 · Monetary Mechanics, Real Rates & Banking",
    level: "SL",
    questions: [
      {
        id: "3b-macro-policies-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "monetary-policy-banking",
        question:
          "What fundamentally distinguishes a national **central bank** from a private **commercial bank** in a modern economy?",
        options: [
          "Central banks maximise shareholder profits from mortgages, while commercial banks set inflation targets",
          "Central banks legislate progressive tax brackets, while commercial banks issue national legal tender",
          "Central banks manage monetary stability and issue legal tender, while commercial banks seek lending profits",
          "Central banks lend directly to retail shoppers, while commercial banks regulate nationwide financial stability",
        ],
        answerIndex: 2,
        hints: [
          "Compare the public macroeconomic mandate of institutions like the ECB or Federal Reserve with retail banking goals.",
        ],
        explanation:
          "A central bank holds a public mandate — issuing legal tender, regulating financial stability, acting as banker to the government and commercial banks, and conducting monetary policy — whereas commercial banks take deposits and issue loans to earn profit. Students sometimes confuse central banks with finance ministries by assigning tax legislation to them.",
      },
      {
        id: "3b-macro-policies-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "monetary-policy-banking",
        question:
          "When a central bank raises its base interest rate by 2 percentage points, why does private business investment (`I`) typically fall?",
        options: [
          "Higher borrowing costs mean fewer capital projects earn an expected return above the financing cost",
          "Higher interest rates force governments to abolish corporate profit taxes and shrink public schools",
          "Higher rates make machinery cheaper to finance, encouraging firms to delay buying new equipment",
          "Higher rates legally bar commercial banks from renewing short-term loans to manufacturing firms",
        ],
        answerIndex: 0,
        hints: [
          "Compare a firm's expected rate of return on a new factory against the interest rate it must pay to borrow.",
        ],
        explanation:
          "Firms undertake capital projects only when the expected rate of return exceeds the cost of borrowing (or the opportunity cost of using retained funds). Raising base interest rates lifts borrowing costs across the economy, making marginal projects unprofitable so `I` falls. Claiming higher rates make machinery cheaper to finance reverses the cost-of-credit mechanism.",
      },
      {
        id: "3b-macro-policies-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "monetary-policy-banking",
        question:
          "How does the **wealth effect** reinforce the consumption (`C`) channel of expansionary monetary policy?",
        options: [
          "Lower interest rates directly raise statutory minimum wages across all service industries",
          "Lower interest rates cut transfer payments, forcing retired households to spend their pensions faster",
          "Lower interest rates depress property values, prompting homeowners to save a higher share of income",
          "Lower interest rates lift house and share prices, making asset-owning households feel wealthier and spend more",
        ],
        answerIndex: 3,
        hints: [
          "Think about how cheaper mortgages and lower bond yields influence demand for real estate and equities.",
          "When households see their home and share portfolios rise in value, how does their consumption (`C`) respond?",
        ],
        explanation:
          "Lower interest rates make mortgages cheaper and fixed-income savings less attractive, lifting demand and prices for housing and shares. Rising asset values create a positive **wealth effect**, encouraging asset-owning households to boost consumption (`C↑`). Assuming lower rates depress property values reverses the relationship between mortgage affordability and house prices.",
      },
      {
        id: "3b-macro-policies-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "monetary-policy-banking",
        question:
          "Country Alpha sets a nominal base interest rate of `4.5%` while CPI inflation is `6.0%`, whereas Country Beta sets a nominal base rate of `3.0%` while CPI inflation is `0.5%`. Which country has the tighter **real** monetary stance?",
        options: [
          "Country Alpha, because its 4.5% nominal base rate is 1.5 percentage points higher than Beta's",
          "Country Beta, because its real interest rate (+2.5%) is much higher than Alpha's (−1.5%)",
          "Both countries have an identical real stance because inflation cancels out nominal rates",
          "Country Alpha, because higher inflation automatically raises the real cost of repaying loans",
        ],
        answerIndex: 1,
        hints: [
          "Compute `r_real ≈ r_nominal − inflation` separately for both Country Alpha and Country Beta.",
          "Judge monetary tightness by the **real** interest rate, never by the raw nominal rate alone.",
        ],
        explanation:
          "Country Alpha's real interest rate is `4.5% − 6.0% = −1.5%` (very loose), whereas Country Beta's real rate is `3.0% − 0.5% = +2.5%` (significantly tighter). Comparing only nominal rates (`4.5% > 3.0%`) is a classic student trap that ignores purchasing-power erosion from inflation.",
      },
      {
        id: "3b-macro-policies-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "monetary-policy-banking",
        question:
          "A central bank judges that cooling an inflationary gap requires an approximate **real interest rate** of `+2.0%`. If annual CPI inflation is currently `4.2%`, what nominal base interest rate should it set?",
        options: [
          "6.2%",
          "2.2%",
          "−2.2%",
          "8.4%",
        ],
        answerIndex: 0,
        hints: [
          "Rearrange `r_real ≈ r_nominal − inflation rate` to solve for `r_nominal`.",
          "Add the desired real interest rate (`2.0%`) and the current CPI inflation rate (`4.2%`).",
        ],
        explanation:
          "Rearranging `r_real ≈ r_nominal − inflation` yields `r_nominal ≈ r_real + inflation = 2.0% + 4.2% = 6.2%`. Subtracting instead of adding (`4.2% − 2.0% = 2.2%`) is a frequent mistake that would actually produce a negative real interest rate of `−2.0%`, fuelling inflation further.",
      },
      {
        id: "3b-macro-policies-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "monetary-policy-banking",
        question:
          "When annual CPI inflation persists at `6.0%` while nominal loan and savings rates remain at `4.0%`, how does the resulting `−2.0%` real interest rate redistribute purchasing power?",
        options: [
          "Savers gain 2.0% real purchasing power annually while borrowers face steeper real repayments",
          "Both borrowers and savers gain 2.0% real purchasing power because nominal rates stay positive",
          "Borrowers are effectively subsidised in real terms while cash savers lose purchasing power",
          "Neither group is affected because real purchasing power depends only on the nominal rate",
        ],
        answerIndex: 2,
        hints: [
          "Compare the 4.0% nominal return earned on bank deposits against the 6.0% rise in consumer prices.",
          "Think about whether repaying a fixed loan in dollars worth 6% less each year helps the borrower or the lender.",
        ],
        explanation:
          "With a `−2.0%` real interest rate, bank deposits grow slower than consumer prices, eroding savers' real purchasing power, while borrowers repay loans in money worth less in real terms — effectively subsidising borrowing. Thinking a positive `+4.0%` nominal rate protects savers is a classic money-illusion trap.",
      },
      {
        id: "3b-macro-policies-m4-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] In the IB Money Market diagram, why is the **money supply (`M_s`)** curve drawn strictly **vertical**?",
        options: [
          "Because households always demand the exact same amount of cash at every interest rate",
          "Because the central bank fixes the total money supply independently of the interest rate",
          "Because commercial banks are legally forbidden from creating deposits through lending",
          "Because nominal interest rates cannot move once the economy reaches full employment",
        ],
        answerIndex: 1,
        hints: [
          "Ask which economic actor controls `M_s` and whether its quantity automatically increases when market interest rates rise.",
        ],
        explanation:
          "The money supply curve (`M_s`) is vertical (perfectly inelastic with respect to `i`) because the central bank controls the total money supply as a policy variable independent of the prevailing interest rate. Drawing an upward-sloping `M_s` curve — like a normal goods supply curve — is one of the most penalised HL diagram mistakes.",
      },
      {
        id: "3b-macro-policies-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] Why does the **money demand (`M_d`)** curve slope **downwards** from left to right against the interest rate (`i`) in the Money Market diagram?",
        options: [
          "Higher interest rates force households to carry more cash for routine grocery transactions",
          "Lower interest rates raise bond yields, persuading investors to swap cash into sovereign bonds",
          "Higher interest rates reduce the central bank's statutory minimum reserve requirement automatically",
          "Lower interest rates reduce the opportunity cost of holding liquid cash instead of interest-bearing bonds",
        ],
        answerIndex: 3,
        hints: [
          "Think of the interest rate `i` as the return you sacrifice by keeping wealth in zero-interest liquid cash rather than bonds.",
          "When `i` falls, is holding liquid money cheaper or costlier in foregone interest?",
        ],
        explanation:
          "Holding liquid money means foregoing interest paid on bonds and savings deposits. As the interest rate falls, that **opportunity cost** declines, so households and firms hold a larger quantity of money (`M_d` slopes downwards). Claiming lower interest rates raise bond yields reverses the basic relationship between interest rates and returns.",
      },
      {
        id: "3b-macro-policies-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] Suppose rapid Real GDP growth increases transaction demand for money, shifting `M_d` rightwards while the central bank keeps vertical `M_s` unchanged. What happens in the Money Market?",
        options: [
          "Excess demand for money at the initial rate pushes the equilibrium interest rate upwards",
          "Excess supply of money at the initial rate drives the equilibrium interest rate downwards",
          "Vertical `M_s` automatically shifts leftwards, leaving the equilibrium interest rate unchanged",
          "Both `M_s` and `M_d` become horizontal so the quantity of money expands infinitely",
        ],
        answerIndex: 0,
        hints: [
          "Sketch vertical `M_s` and shift downward-sloping `M_d1` to the right (`M_d2`).",
          "Read off the new intersection height on the vertical interest-rate axis (`i`).",
        ],
        explanation:
          "When `M_d` shifts rightwards against a fixed vertical `M_s`, there is excess demand for money at the old interest rate `i₁`. Households and firms sell bonds to obtain cash, pushing bond prices down and driving the equilibrium interest rate **upwards** (`i₁ → i₂`). Expecting rates to fall confuses a rightward shift of `M_d` with a rightward shift of `M_s`.",
      },
      {
        id: "3b-macro-policies-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] How does lowering the **central bank minimum lending rate** (discount / bank rate) work as an expansionary monetary instrument?",
        options: [
          "It lowers statutory personal income tax brackets for commercial bank employees immediately",
          "It forces pension funds to sell corporate shares and hold government cash reserves instead",
          "It raises the statutory fraction of customer deposits that banks must lock inside vaults",
          "It cuts the cost for commercial banks to borrow emergency reserves, encouraging broader lending",
        ],
        answerIndex: 3,
        hints: [
          "Recall what the discount / minimum lending rate actually prices: central-bank loans to commercial banks.",
          "When commercial banks can borrow backup reserves more cheaply, how do their lending willingness and retail rates respond?",
        ],
        explanation:
          "The central bank minimum lending rate (discount/bank rate) is the interest rate charged to commercial banks borrowing emergency reserves from the central bank. Cutting this rate lowers banks' funding costs and risk of reserve shortfalls, encouraging more private lending and lowering retail rates across the economy. Confusing the bank rate with statutory reserve ratios mixes up two distinct HL tools.",
      },
      {
        id: "3b-macro-policies-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] Why do central banks rely far more frequently on **open-market operations (OMOs)** than on changing **minimum reserve requirements** to manage liquidity?",
        options: [
          "Minimum reserve requirements have zero theoretical impact on commercial bank credit creation",
          "Open-market operations require parliamentary approval, giving them stronger democratic legitimacy",
          "Sudden shifts in statutory reserve ratios can abruptly squeeze liquidity and destabilise banks",
          "Open-market operations shift LRAS rightwards immediately without affecting short-run interest rates",
        ],
        answerIndex: 2,
        hints: [
          "Compare a gentle, daily bond purchase or sale with abruptly forcing every bank in the country to lock up a higher percentage of deposits.",
          "Recall from the guide why minimum reserve requirements are 'rarely changed frequently'.",
        ],
        explanation:
          "Small changes in the statutory reserve ratio cause huge, abrupt swings in the credit multiplier (`1 / r`) and can abruptly squeeze commercial banks' liquidity, risking financial instability. OMOs are preferred because they are smooth, flexible, and reversible daily. Claiming reserve ratios have zero impact overlooks how powerfully `1 / r` changes.",
      },
      {
        id: "3b-macro-policies-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] Bank A receives a fresh deposit of `$2,000` when the statutory minimum reserve ratio is `20%` (`0.20`). Assuming full lending and zero cash drain, how much **new broad money** is created through commercial-bank lending across the system?",
        options: [
          "$10,000",
          "$8,000",
          "$1,600",
          "$400",
        ],
        answerIndex: 1,
        hints: [
          "First find total deposits using `Initial Deposit × (1 / r) = $2,000 × (1 / 0.20)`.",
          "Careful! Subtract the original `$2,000` initial deposit to isolate the **new broad money** created by bank loans.",
        ],
        explanation:
          "With `r = 0.20`, the money multiplier is `1 / 0.20 = 5`, so total deposits expand up to `$2,000 × 5 = $10,000`. Subtracting the initial `$2,000` deposit leaves **`$8,000` of new broad money** created by commercial-bank lending. Answering `$10,000` is the classic trap of reporting total deposits instead of *newly created* money, while `$1,600` counts only Bank A's first loan.",
      },
      {
        id: "3b-macro-policies-m4-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] Bank A receives a new `$5,000` customer deposit when the statutory minimum reserve ratio is `20%`. Bank A retains required reserves and lends the excess, which is fully deposited into Bank B. Assuming full lending, how much does **Bank B** lend out?",
        options: [
          "$4,000",
          "$1,000",
          "$800",
          "$3,200",
        ],
        answerIndex: 3,
        hints: [
          "Trace Bank A first: it keeps `20%` of `$5,000` (`$1,000`) and lends the remaining `$4,000` into Bank B.",
          "Now apply the `20%` reserve requirement to Bank B's `$4,000` deposit to find Bank B's excess reserves lent out.",
        ],
        explanation:
          "Bank A holds `20% × $5,000 = $1,000` in reserve and lends `$4,000`, which becomes a `$4,000` deposit at Bank B. Bank B then holds `20% × $4,000 = $800` in reserve and lends the remaining **`$3,200`**. Answering `$4,000` reports Bank A's loan rather than Bank B's, while `$800` is Bank B's required reserve rather than its loan.",
      },
      {
        id: "3b-macro-policies-m4-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] The statutory minimum reserve ratio is `10%`, but amid financial uncertainty commercial banks voluntarily hold an *extra* `15%` of deposits as excess reserves (effective reserve ratio = `25%`). With no cash drain, how does the maximum money expansion from a `$30 million` OMO reserve injection change?",
        options: [
          "It falls from $300 million to $120 million",
          "It falls from $300 million to $200 million",
          "It rises from $120 million to $300 million",
          "It falls from $150 million to $75 million",
        ],
        answerIndex: 0,
        hints: [
          "Calculate the theoretical expansion at `r = 0.10`: `$30m × (1 / 0.10)`.",
          "Now recalculate using the total effective reserve ratio `r_eff = 0.10 + 0.15 = 0.25`: `$30m × (1 / 0.25)`.",
        ],
        explanation:
          "At the statutory `10%` ratio, the multiplier is `1 / 0.10 = 10`, giving a theoretical expansion of `$30m × 10 = $300 million`. When banks hold an extra `15%` voluntarily (`25%` total), the effective multiplier shrinks to `1 / 0.25 = 4`, cutting maximum expansion to `$30m × 4 = $120 million`. Using `1 / 0.15 = 6.67` (`$200 million`) wrongly ignores the `10%` statutory minimum.",
      },
      {
        id: "3b-macro-policies-m4-q15",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "monetary-policy-banking",
        question:
          "Why is the central bank's ability to adjust interest rates in small 25 basis-point (`0.25%`) steps every 4–6 weeks regarded as a major strength of monetary policy?",
        options: [
          "It guarantees that cost-push oil shocks can be eliminated with zero rise in unemployment",
          "It enables incremental fine-tuning and swift reversal without slow parliamentary legislation",
          "It permanently lowers the natural rate of unemployment by expanding public vocational colleges",
          "It keeps commercial banks from ever holding voluntary excess reserves during recessions",
        ],
        answerIndex: 1,
        hints: [
          "Contrast the implementation speed and reversibility of central-bank rate meetings with annual fiscal budget bills.",
        ],
        explanation:
          "Because central-bank committees convene every 4–6 weeks and can adjust rates overnight in small `0.25%` increments, monetary policy enjoys a **fast implementation lag** and high **incremental precision and reversibility**. Claiming it painlessly cures cost-push shocks confuses monetary flexibility with resolving stagflation.",
      },
      {
        id: "3b-macro-policies-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "monetary-policy-banking",
        question:
          "Compared with debt-financed expansionary fiscal policy, what key budgetary strength does expansionary monetary policy offer during a mild cyclical slowdown?",
        options: [
          "Lower interest rates automatically increase corporate tax rates to generate budget surpluses",
          "Cutting base interest rates forces parliament to cancel all current expenditure immediately",
          "Cutting base interest rates stimulates private AD without directly adding to national debt",
          "Monetary policy expands physical rail infrastructure faster than public capital budgets",
        ],
        answerIndex: 2,
        hints: [
          "Compare how fiscal stimulus (`G↑` or `T↓`) affects `G − T` versus how a central bank's base-rate cut affects sovereign borrowing.",
          "Think about which policy avoids directly widening the annual fiscal deficit.",
        ],
        explanation:
          "Cutting base interest rates encourages private consumption (`C`), investment (`I`), and net exports (`X − M`) without requiring the government to borrow and expand the **national debt** (indeed, lower yields can ease public debt-servicing costs). Claiming monetary policy directly builds physical infrastructure confuses it with interventionist capital fiscal spending.",
      },
      {
        id: "3b-macro-policies-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "monetary-policy-banking",
        question:
          "What core constraint on monetary policy is best illustrated by the **Bank of Japan's** experience between 2013 and 2024?",
        options: [
          "Raising nominal rates rapidly above 10% immediately caused runaway demand-pull inflation",
          "Near-zero rates and huge QE can struggle to revive spending when domestic confidence stays weak",
          "Operational independence prevented the Bank of Japan from buying any government bonds",
          "Automatic stabilizers completely eliminated deflation without any central-bank intervention",
        ],
        answerIndex: 1,
        hints: [
          "Recall the real-world case study of Japan's prolonged zero/negative rates and massive Quantitative Easing.",
          "Connect the zero lower bound (ZLB) with weak household and firm 'animal spirits'.",
        ],
        explanation:
          "Despite holding base rates near or below 0% and purchasing massive volumes of government bonds and ETFs under QE, the Bank of Japan struggled for years to spark sustained domestic spending and inflation — demonstrating the real-world limits of the **zero lower bound** and depressed confidence. Claiming independence banned bond purchases contradicts Japan's extensive QE programme.",
      },
      {
        id: "3b-macro-policies-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "fiscal-policy-budgets",
        question:
          "How does a central bank carry out its role as **banker to the government** while keeping monetary policy distinct from fiscal policy?",
        options: [
          "It votes on annual national tax rates and decides public-school teacher salaries directly",
          "It funds all permanent government deficits by abolishing commercial banking nationwide",
          "It sets statutory welfare benefit levels whenever cyclical unemployment exceeds 6%",
          "It manages sovereign accounts and bond issuance while elected ministries set tax and spending plans",
        ],
        answerIndex: 3,
        hints: [
          "Distinguish administrative banking services (holding treasury accounts and conducting bond auctions) from setting `T` and `G`.",
          "Remember which body has constitutional authority over taxation and public spending.",
        ],
        explanation:
          "As **banker to the government**, the central bank holds treasury accounts and manages the operational issuance of sovereign debt, while elected ministries and parliaments decide tax rates (`T`) and expenditure (`G`) under fiscal policy. Attributing tax or welfare decisions to the central bank is a classic exam mistake.",
      },
      {
        id: "3b-macro-policies-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "monetary-policy-banking",
        question:
          "[HL] A government bond pays a fixed annual coupon of `$40`. When contractionary open-market bond sales drive the bond's market price down from `$1,000` to `$800`, how does its annual yield change?",
        options: [
          "It falls from 5.0% to 4.0%",
          "It remains unchanged at 4.0%",
          "It rises from 4.0% to 5.0%",
          "It rises from 4.0% to 8.0%",
        ],
        answerIndex: 2,
        hints: [
          "Compute `($40 / $1,000) × 100%` before the OMO sale and `($40 / $800) × 100%` after the price drops.",
          "Selling bonds increases bond supply, pushes bond prices down, and pushes yields *up*.",
        ],
        explanation:
          "Before the sale, yield is `($40 / $1,000) × 100% = 4.0%`. After central-bank bond sales push the price down to `$800`, the fixed `$40` coupon yields `($40 / $800) × 100% = 5.0%` — illustrating how contractionary OMOs raise market interest rates via the inverse price–yield link. Thinking lower bond prices mean lower yields (`5.0% → 4.0%`) reverses the inverse relationship.",
      },
      {
        id: "3b-macro-policies-m4-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "monetary-policy-banking",
        question:
          "Over one year, a central bank raises its nominal base interest rate from `2.0%` to `3.5%`, while annual CPI inflation jumps from `2.0%` to `5.0%`. How has the **real** monetary policy stance changed?",
        options: [
          "It has loosened, as the approximate real interest rate fell from 0.0% to −1.5%",
          "It has tightened, because the nominal base rate was raised by 1.5 percentage points",
          "It is unchanged, because both nominal rates and inflation increased over the year",
          "It has tightened, because the real interest rate climbed from +4.0% to +8.5%",
        ],
        answerIndex: 0,
        hints: [
          "Calculate the starting real rate (`2.0% − 2.0%`) and the ending real rate (`3.5% − 5.0%`).",
          "Compare the two real rates: did the true real cost of borrowing rise or fall?",
        ],
        explanation:
          "Initially `r_real = 2.0% − 2.0% = 0.0%`. By year-end `r_real = 3.5% − 5.0% = −1.5%`. Because inflation accelerated faster (`+3.0pp`) than nominal rates (`+1.5pp`), the real interest rate **fell**, making monetary policy looser in real terms. Assuming any nominal rate hike automatically tightens policy — or adding nominal rate and inflation (`+8.5%`) — are classic traps.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 5: FISCAL POLICY, MULTIPLIERS [HL] & DEBT DYNAMICS (20 Qs)
  // answerIndex spread: 0×5, 1×5, 2×5, 3×5
  // ===========================================================================
  {
    id: "3b-macro-policies-m5",
    title: "MCQ Paper 5 · Fiscal Policy, Multipliers [HL] & Debt Dynamics",
    level: "HL",
    questions: [
      {
        id: "3b-macro-policies-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "fiscal-policy-budgets",
        question:
          "Which government outlay is classified as **current expenditure** that enters `G` directly in `AD = C + I + G + (X − M)`?",
        options: [
          "Monthly old-age state pension payments deposited into retirees' bank accounts",
          "Recurring salaries for public-hospital nurses and routine clinical medical supplies",
          "Constructing a new deep-water container port and electrified freight railway",
          "Weekly jobseeker unemployment benefits paid to displaced factory employees",
        ],
        answerIndex: 1,
        hints: [
          "Current expenditure covers recurring day-to-day running costs of public services rather than physical assets or welfare transfers.",
        ],
        explanation:
          "Public-hospital nurse salaries and routine clinical supplies are recurring **current expenditure**, entering `G` directly. A common error is picking state pensions or unemployment benefits (which are **transfer payments** entering `C`, not `G`) or deep-water ports (which are long-lived **capital expenditure**).",
      },
      {
        id: "3b-macro-policies-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fiscal-policy-budgets",
        question:
          "At the start of Year 1, Country P has a national debt of `$500 billion` and nominal GDP of `$1,000 billion`. During Year 1, government revenue is `$340 billion` and expenditure is `$310 billion`, while nominal GDP stays `$1,000 billion`. What is Country P's new **Debt-to-GDP ratio**?",
        options: [
          "53.0%",
          "50.0%",
          "44.0%",
          "47.0%",
        ],
        answerIndex: 3,
        hints: [
          "Compare revenue (`$340bn`) and expenditure (`$310bn`): is Country P running a surplus or a deficit?",
          "Subtract the `$30 billion` budget surplus from the `$500 billion` starting debt, then divide by `$1,000 billion`.",
        ],
        explanation:
          "Since tax revenue (`$340bn`) exceeds spending (`$310bn`), Country P achieves a `$30 billion` **budget surplus**, enabling debt repayment from `$500bn` down to `$470bn`. Dividing by nominal GDP gives `($470bn / $1,000bn) × 100% = 47.0%`. Adding `$30bn` to reach `53.0%` is a common sign trap that mistakes a surplus for a deficit.",
      },
      {
        id: "3b-macro-policies-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "fiscal-policy-budgets",
        question:
          "Why does a **progressive** income tax act as a stronger **automatic stabilizer** during an economic boom than a flat (proportional) income tax?",
        options: [
          "Rising incomes push earners into higher marginal tax brackets, absorbing a larger share of extra spending",
          "Progressive tax rates are automatically cut by parliament whenever CPI inflation exceeds 2%",
          "Flat-rate taxes exclude corporate profits and apply exclusively to retired pension recipients",
          "Progressive taxation eliminates the need for an independent central bank to target inflation",
        ],
        answerIndex: 0,
        hints: [
          "Compare what happens to total tax receipts when gross incomes grow by 10% under progressive brackets versus a single flat tax rate.",
          "Recall the mechanism called 'fiscal drag' in the guide.",
        ],
        explanation:
          "Under a **progressive** income tax, a 10% jump in boom incomes pushes workers into higher marginal tax brackets ('fiscal drag'), so tax receipts rise by *more* than 10% and automatically siphon off excess spending power faster than a flat tax. Confusing progressive taxes with discretionary parliamentary tax changes overlooks the automatic bracket mechanism.",
      },
      {
        id: "3b-macro-policies-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "fiscal-policy-budgets",
        question:
          "What does the **political asymmetry** limitation of discretionary fiscal policy refer to?",
        options: [
          "Central banks raise interest rates faster during election years than finance ministries do",
          "Automatic stabilizers operate during recessions only and shut down completely during booms",
          "Elected governments willingly cut taxes and raise spending in slumps but resist tightening in booms",
          "Capital infrastructure projects are legally limited to opposition-held parliamentary districts",
        ],
        answerIndex: 2,
        hints: [
          "Think about how voters react to tax cuts and new public spending versus tax hikes and service cuts.",
          "Consider why many democracies accumulate persistent structural budget deficits across business cycles.",
        ],
        explanation:
          "**Political asymmetry** means expansionary fiscal measures (tax cuts, higher public spending) are electorally popular during slumps, whereas contractionary fiscal tightening (raising taxes or cutting services) during booms is politically toxic — biasing budgets toward persistent deficits and rising debt. Blaming automatic stabilizers confuses built-in rules with electoral politics.",
      },
      {
        id: "3b-macro-policies-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "fiscal-policy-budgets",
        question:
          "How can long recognition, legislative, and implementation lags turn well-intended expansionary fiscal policy into a **pro-cyclical** problem?",
        options: [
          "Slow parliamentary votes automatically double the Keynesian multiplier before funds are spent",
          "Delayed tax cuts force households to spend 100% of their savings on imported luxury goods",
          "Lengthy tendering guarantees that infrastructure budgets automatically become budget surpluses",
          "Stimulus funds may arrive after private recovery has begun, overheating AD and fuelling inflation",
        ],
        answerIndex: 3,
        hints: [
          "Trace the timeline of passing a budget bill, tendering bridge contracts, and paying contractors.",
          "What happens if that wave of `G↑` hits the economy 18 months later once private `C` and `I` have already recovered?",
        ],
        explanation:
          "Because recognising a downturn, debating budgets in parliament, and tendering capital projects take many months, fiscal stimulus can arrive *after* the economy is already recovering near `Y_fe`. Instead of smoothing the cycle (counter-cyclical), the late boost pushes `AD` too far and sparks **demand-pull inflation** (pro-cyclical timing). Thinking delays somehow raise the multiplier misunderstands timing risk.",
      },
      {
        id: "3b-macro-policies-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "fiscal-policy-budgets",
        question:
          "During a sharp recession, why do emergency cash transfers targeted at low-income households often lift short-run consumption (`C`) more effectively than broad upper-income tax cuts?",
        options: [
          "Cash transfers count directly inside `G`, whereas income tax cuts are subtracted from GDP",
          "Low-income households have a higher MPC and spend almost all extra cash rapidly on essentials",
          "Wealthy households are legally barred from spending tax savings during cyclical downturns",
          "Emergency transfers shift vertical LRAS rightwards immediately without shifting AD at all",
        ],
        answerIndex: 1,
        hints: [
          "Compare the marginal propensity to consume (`MPC`) of cash-constrained low-income families versus high-income savers.",
          "Remember also how transfer payments enter `AD` (`C`, not `G`)!",
        ],
        explanation:
          "Low-income households face immediate spending needs and therefore have a very high **`MPC`**, spending emergency transfers quickly on domestic food, utilities, and essentials while also improving **equity**. High-income households save a larger share of tax cuts (`MPS↑`). Claiming transfers count directly inside `G` is a classic national-accounting trap.",
      },
      {
        id: "3b-macro-policies-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "fiscal-policy-budgets",
        question:
          "What major long-term fiscal **opportunity cost** arises when a government runs large budget deficits year after year?",
        options: [
          "The central bank loses its legal power to set base interest rates or conduct open-market operations",
          "All private commercial banks must immediately raise their statutory minimum reserve ratio to 50%",
          "Growing sovereign debt-servicing interest payments divert future tax revenue from public services",
          "Progressive personal income tax brackets automatically flatten into a single regressive rate",
        ],
        answerIndex: 2,
        hints: [
          "Every extra billion dollars of national debt requires annual coupon interest payments to bondholders.",
          "Ask what else future governments could have funded with those rising interest outlays.",
        ],
        explanation:
          "Persistent deficits expand the stock of national debt, increasing annual **debt-servicing interest payments** that must be paid out of future budgets — creating a heavy **opportunity cost** by diverting tax revenue away from healthcare, schools, and productive infrastructure. Claiming debt strips the central bank of rate-setting power confuses fiscal sustainability with monetary independence.",
      },
      {
        id: "3b-macro-policies-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "fiscal-policy-budgets",
        question:
          "When a government cuts public spending (`G↓`) and raises personal income taxes (`T↑`) to close an inflationary gap, what short-run macroeconomic trade-off is most likely?",
        options: [
          "Demand-pull inflation cools as AD shifts leftwards, but short-run growth slows and cyclical unemployment rises",
          "Both inflation and cyclical unemployment drop rapidly as vertical LRAS shifts rightwards immediately",
          "Real GDP expands rapidly because lower public spending instantly doubles household disposable income",
          "Average price levels keep accelerating because contractionary fiscal policy shifts AD further rightwards",
        ],
        answerIndex: 0,
        hints: [
          "Sketch `AD₁ → AD₂` shifting leftwards along an upward-sloping Keynesian or SRAS curve.",
          "Read off the simultaneous movements in `Average Price Level` and `Real GDP`.",
        ],
        explanation:
          "Contractionary fiscal policy (`G↓`, `T↑`) reduces Aggregate Demand (`AD₁ → AD₂`), successfully easing **demand-pull inflation**, but at the short-run trade-off of slower Real GDP growth and higher **cyclical unemployment**. Claiming it lowers both inflation and unemployment simultaneously confuses demand tightening with a rightward `LRAS` shift.",
      },
      {
        id: "3b-macro-policies-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "fiscal-policy-budgets",
        question:
          "Under what macroeconomic condition can a government maintain a stable or gradually falling **Debt-to-GDP ratio** even while running modest annual primary deficits?",
        options: [
          "When annual CPI deflation lowers nominal GDP faster than sovereign interest rates fall",
          "When nominal GDP grows faster than the interest rate paid on the government's public debt",
          "When the central bank raises statutory reserve requirements to halt commercial-bank lending",
          "When government transfer payments exceed 50% of total nominal gross domestic product",
        ],
        answerIndex: 1,
        hints: [
          "Examine the numerator (`National Debt`) versus denominator (`Nominal GDP`) growth rates over time.",
          "Recall the debt-sustainability condition from the guide linking nominal GDP growth and the interest rate on public debt.",
        ],
        explanation:
          "When **nominal GDP grows faster than the interest rate on public debt**, the denominator of `Debt / Nominal GDP` expands quickly enough to keep the Debt-to-GDP ratio stable or falling despite modest primary deficits. Expecting deflation to help is a trap: deflation shrinks nominal GDP, raising the real burden of existing fixed nominal debt.",
      },
      {
        id: "3b-macro-policies-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "fiscal-policy-budgets",
        question:
          "Why is selling state-owned enterprises (**privatisation proceeds**) an unreliable way to fix a persistent structural budget deficit?",
        options: [
          "Privatisation receipts are excluded from government accounts by international statistical rules",
          "Selling state assets forces the government to abolish all direct and indirect taxation permanently",
          "Asset sales yield only one-off cash while permanently forfeiting future state-enterprise profits",
          "Privatised firms are legally prohibited from paying corporate profit tax to the national treasury",
        ],
        answerIndex: 2,
        hints: [
          "Contrast a recurring annual tax stream against selling a physical asset once.",
          "Think about what happens to the budget next year once the state utility or airline has already been sold.",
        ],
        explanation:
          "Privatisation generates a **one-off** capital windfall that temporarily lowers borrowing in one year, yet cannot close an ongoing structural shortfall between recurring expenditure and revenue — and forfeits any future profit stream from the enterprise. Claiming privatised firms never pay corporate tax is false.",
      },
      {
        id: "3b-macro-policies-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] In an economy with spare capacity and constant prices, an autonomous `$12 billion` surge in private investment raises final Real GDP by `$48 billion`. What are the Keynesian spending multiplier (`k`) and domestic `MPC`?",
        options: [
          "`k = 4.0` and `MPC = 0.75`",
          "`k = 4.0` and `MPC = 0.25`",
          "`k = 3.0` and `MPC = 0.67`",
          "`k = 0.25` and `MPC = 0.75`",
        ],
        answerIndex: 0,
        hints: [
          "First compute `k = ΔReal GDP / ΔInjection = $48bn / $12bn`.",
          "Now substitute `k` into `k = 1 / (1 − MPC)` to solve for `1 − MPC` (which is `MPW`) and then `MPC`.",
        ],
        explanation:
          "The multiplier is `k = $48bn / $12bn = 4.0`. Since `k = 1 / (1 − MPC)`, we get `1 − MPC = 1 / 4 = 0.25`, giving `MPC = 1 − 0.25 = 0.75`. Reporting `MPC = 0.25` is the classic trap of stopping at total leakages (`MPW = 0.25`) instead of subtracting from `1`.",
      },
      {
        id: "3b-macro-policies-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] An open economy operating on the flat Keynesian AS section has `MPS = 0.10`, `MPT = 0.15`, and `MPM = 0.25`. If the government injects `$20 billion` of new capital spending, how much extra **import expenditure (`ΔM`)** is induced once the multiplier concludes?",
        options: [
          "$5.0 billion",
          "$20.0 billion",
          "$40.0 billion",
          "$10.0 billion",
        ],
        answerIndex: 3,
        hints: [
          "Sum all leakages (`MPW = 0.10 + 0.15 + 0.25 = 0.50`) to find `k = 2.0` and total `ΔReal GDP = $40bn`.",
          "Multiply the total rise in Real GDP (`$40bn`) by `MPM = 0.25` to find total induced imports `ΔM`.",
        ],
        explanation:
          "`MPW = 0.10 + 0.15 + 0.25 = 0.50`, giving `k = 1 / 0.50 = 2.0` and a total GDP expansion of `2.0 × $20bn = $40 billion`. Total induced imports equal `MPM × ΔY = 0.25 × $40bn = $10.0 billion` (worsening the trade balance). Calculating `0.25 × $20bn = $5.0 billion` is a common trap that counts only Round 1 import leakage.",
      },
      {
        id: "3b-macro-policies-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] Suppose a tax reform lowers an economy's Marginal Propensity to Tax (`MPT`) from `0.25` to `0.15`, while `MPS = 0.15` and `MPM = 0.10` remain unchanged. How does the Keynesian spending multiplier (`k`) change?",
        options: [
          "It falls from 2.50 to 2.00",
          "It rises from 1.67 to 2.00",
          "It rises from 2.00 to 2.50",
          "It stays unchanged at 2.00",
        ],
        answerIndex: 2,
        hints: [
          "Compute old `MPW₁ = 0.15 + 0.25 + 0.10 = 0.50` and `k₁ = 1 / 0.50`.",
          "Compute new `MPW₂ = 0.15 + 0.15 + 0.10 = 0.40` and `k₂ = 1 / 0.40`.",
        ],
        explanation:
          "Before the reform, `MPW₁ = 0.50` so `k₁ = 1 / 0.50 = 2.00`. Lowering `MPT` to `0.15` shrinks total leakages to `MPW₂ = 0.40`, raising the multiplier to `k₂ = 1 / 0.40 = 2.50`. Smaller tax leakages keep more income circulating domestically each round; assuming `k` falls confuses a smaller denominator with a smaller quotient.",
      },
      {
        id: "3b-macro-policies-m5-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] An economy with spare capacity and `MPC = 0.75` suffers an autonomous `$18 billion` plunge in private investment (`ΔI = −$18bn`), while the government launches `$10 billion` in new public projects (`ΔG = +$10bn`). Assuming constant prices and no crowding out, what is the **net** final change in Real GDP?",
        options: [
          "Real GDP falls by $8 billion",
          "Real GDP falls by $32 billion",
          "Real GDP falls by $72 billion",
          "Real GDP rises by $40 billion",
        ],
        answerIndex: 1,
        hints: [
          "Find the net autonomous change in injections: `ΔI + ΔG = −$18bn + $10bn = −$8bn`.",
          "Multiply the net injection by `k = 1 / (1 − 0.75) = 4`.",
        ],
        explanation:
          "With `MPC = 0.75`, `k = 1 / 0.25 = 4`. Combining the two autonomous shifts yields a net contraction of `−$18bn + $10bn = −$8 billion`. Applying the multiplier gives `4 × (−$8bn) = −$32 billion` (a `$32 billion` net fall in Real GDP). Answering a `$8 billion` fall forgets to apply `k = 4`, while `$72 billion` ignores the `$10bn` fiscal offset.",
      },
      {
        id: "3b-macro-policies-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] What is the effective **real** Keynesian multiplier when an economy is already operating on the strictly vertical (`Y_fe`) range of the Keynesian AS curve?",
        options: [
          "Equal to `1 / (1 − MPC)`, because spare capacity does not alter real output gains",
          "Greater than `1 / MPW`, because rising inflation multiplies physical production capacity",
          "Equal to `1.0`, because every dollar of government spending raises Real GDP by one dollar",
          "Effectively zero, because extra AD raises average price levels with no gain in Real GDP",
        ],
        answerIndex: 3,
        hints: [
          "Picture `AD₁` shifting right to `AD₂` along the vertical wall at `Y_fe` on a Keynesian AD/AS diagram.",
          "Compare the horizontal change in Real GDP versus the vertical jump in the Average Price Level.",
        ],
        explanation:
          "At vertical `Y_fe`, all factors of production are fully employed, so a rightward shift in `AD` produces pure **demand-pull inflation** (`PL₁ → PL₂`) with zero expansion in Real GDP — making the **real** multiplier effectively zero. Applying the raw formula `1 / (1 − MPC)` at full employment is one of the most frequent HL Paper 3 errors.",
      },
      {
        id: "3b-macro-policies-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] On a **loanable funds market** diagram, how is the onset of **crowding out** shown when the government borrows heavily to finance a budget deficit?",
        options: [
          "Demand for loanable funds shifts rightwards, raising the real interest rate and displacing private borrowing",
          "Supply of loanable funds shifts rightwards, pushing the real interest rate down toward zero",
          "Demand for loanable funds shifts leftwards, lowering bond yields and stimulating corporate investment",
          "Both supply and demand shift leftwards equally, leaving the equilibrium real interest rate fixed",
        ],
        answerIndex: 0,
        hints: [
          "When the treasury sells sovereign bonds to cover `G > T`, is the government a *demander* or *supplier* of loanable funds?",
          "Trace the resulting movement in the equilibrium real interest rate (`i₁ → i₂`).",
        ],
        explanation:
          "Deficit financing puts the government into the loanable funds market as an extra borrower, shifting the **demand for loanable funds** rightwards. This pushes up the equilibrium real interest rate (`i₁ → i₂`), making private loans pricier and displacing private investment (`I↓`). Shifting supply rightwards confuses public borrowing with higher private saving.",
      },
      {
        id: "3b-macro-policies-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] In an open economy with a floating exchange rate, how can higher domestic interest rates caused by government deficit borrowing **intensify** crowding out through the external sector?",
        options: [
          "Higher domestic interest rates trigger hot-money outflows, depreciating the currency and boosting exports",
          "Higher domestic rates automatically lower foreign import tariffs, expanding domestic manufacturing",
          "Higher domestic rates cut household import demand to zero, permanently eliminating MPM",
          "Higher domestic rates attract hot-money inflows, appreciating the currency and reducing net exports",
        ],
        answerIndex: 3,
        hints: [
          "Connect the loanable-funds rate spike (`i↑`) to the exchange-rate transmission mechanism from Section 3.5!",
          "Trace: higher domestic `i` → foreign financial inflows → exchange rate → `(X − M)`.",
        ],
        explanation:
          "Higher domestic real interest rates driven by deficit borrowing attract foreign capital inflows ('hot money'), appreciating the domestic currency. A stronger currency makes exports pricier abroad and imports cheaper at home, lowering **`(X − M)`** and pulling `AD` back even further ('international crowding out'). Reversing capital flows to claim depreciation is a common mistake.",
      },
      {
        id: "3b-macro-policies-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] On an AD/AS diagram, how is **partial crowding out** illustrated after a debt-financed fiscal expansion initially shifts Aggregate Demand from `AD₁` to `AD₂`?",
        options: [
          "Reduced private spending pulls AD back to `AD₃`, positioned between `AD₁` and `AD₂`",
          "Reduced private spending pushes AD even further rightwards to `AD₃`, beyond `AD₂`",
          "Reduced private spending pulls AD completely back to `AD₁`, wiping out 100% of the gain",
          "Lower private borrowing shifts the vertical LRAS curve leftwards while `AD₂` stays unchanged",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish *partial* crowding out (where net AD still rises, though less than intended) from *complete* crowding out.",
          "Locate `AD₃` relative to both `AD₁` (before stimulus) and `AD₂` (full stimulus without crowding out).",
        ],
        explanation:
          "Under **partial crowding out**, higher interest rates reduce private `I` and `C` by *less* than the initial `ΔG`, pulling Aggregate Demand partly back from `AD₂` to `AD₃` (between `AD₁` and `AD₂`), so Real GDP still rises but below the intended full target. Returning all the way to `AD₁` represents *complete* crowding out.",
      },
      {
        id: "3b-macro-policies-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] An open economy has `MPS = 0.15`, `MPT = 0.20`, and `MPM = 0.15`. After an initial `$30 billion` government infrastructure injection (`Round 1`), how much of that Round 1 income **leaks out** of the domestic circular flow before `Round 2` consumption takes place?",
        options: [
          "$4.5 billion",
          "$15.0 billion",
          "$6.0 billion",
          "$60.0 billion",
        ],
        answerIndex: 1,
        hints: [
          "Sum all three marginal leakages (`MPW = MPS + MPT + MPM`) to see what fraction of Round 1 income exits the domestic circular flow.",
          "Multiply `$30 billion` by `MPW = 0.50`.",
        ],
        explanation:
          "Total marginal leakages are `MPW = 0.15 + 0.20 + 0.15 = 0.50`. Out of the `$30 billion` Round 1 income, `0.50 × $30bn = $15.0 billion` leaks immediately into savings (`$4.5bn`), taxes (`$6.0bn`), and imports (`$4.5bn`), leaving `$15.0 billion` for Round 2 domestic consumption. Choosing `$4.5bn` or `$6.0bn` counts only one leakage instead of all three, while `$60bn` is total cumulative GDP.",
      },
      {
        id: "3b-macro-policies-m5-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "fiscal-policy-budgets",
        question:
          "During a recession, a country's annual budget deficit widens from `2.0%` to `6.5%` of GDP even though parliament has passed zero new spending bills or tax-rate cuts. What best explains this deterioration?",
        options: [
          "The central bank cut base interest rates, which automatically counts as government expenditure",
          "Private commercial banks increased minimum reserve ratios, cutting government privatisation revenue",
          "Automatic stabilizers cut tax receipts as incomes fell and raised unemployment benefit payouts",
          "Market-based deregulation forced the finance ministry to double public infrastructure spending",
        ],
        answerIndex: 2,
        hints: [
          "Think about how a downturn automatically changes `T` (progressive income & corporate taxes) and welfare outlays even with zero new laws.",
          "Recognise the difference between a cyclical deficit driven by automatic stabilizers and discretionary stimulus.",
        ],
        explanation:
          "Even without discretionary policy changes, a recession shrinks household and corporate incomes — automatically reducing progressive tax collections (`T↓`) — while rising joblessness automatically pushes up unemployment benefit claims, widening the **cyclical budget deficit**. Mistaking central-bank rate cuts for fiscal expenditure confuses monetary and fiscal accounts.",
      },
    ],
  },

  // ===========================================================================
  // PAPER 6: SUPPLY-SIDE REFORMS & INTEGRATED POLICY EVALUATION (20 Qs)
  // answerIndex spread: 0×5, 1×5, 2×5, 3×5
  // ===========================================================================
  {
    id: "3b-macro-policies-m6",
    title: "MCQ Paper 6 · Supply-Side Reforms & Integrated Policy Evaluation",
    level: "SL",
    questions: [
      {
        id: "3b-macro-policies-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "supply-side-policies",
        question:
          "A finance ministry aims to expand potential output strictly through **interventionist** supply-side measures. Which policy package matches this strategy?",
        options: [
          "Privatising state telecom utilities and cutting personal income tax rates",
          "Deregulating airline licensing rules and funding public hospital expansion",
          "Lowering statutory minimum wages and reducing corporate profit tax rates",
          "Funding public R&D innovation grants and building nationwide fibre broadband",
        ],
        answerIndex: 3,
        hints: [
          "Interventionist policies rely on active public investment in human capital, technology (R&D), infrastructure, or industrial support.",
        ],
        explanation:
          "Government R&D grants (technology) and state-financed fibre broadband (infrastructure) are both **interventionist** supply-side investments correcting market failures. Students often mistakenly pick mixed packages — remember that deregulation, privatisation, minimum-wage cuts, and direct tax cuts are all **market-based** measures.",
      },
      {
        id: "3b-macro-policies-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "supply-side-policies",
        question:
          "Why is **anti-monopoly competition regulation** (banning cartels and blocking anti-competitive mergers) classified as a **market-based** supply-side policy?",
        options: [
          "It replaces private corporations with state-owned monopolies across every major industry",
          "It keeps markets contestable so competitive rivalry improves efficiency, lowers costs, and drives innovation",
          "It lowers central-bank interest rates automatically whenever large firms raise retail prices",
          "It provides direct public cash transfers to low-income households to boost short-run consumption",
        ],
        answerIndex: 1,
        hints: [
          "Recall the first pillar of market-based supply-side policy in the guide: *Encouraging Competition*.",
          "Although enforced by competition authorities, its goal is to ensure competitive market forces work properly.",
        ],
        explanation:
          "Anti-monopoly laws prevent dominant firms from abusing market power, keeping industries contestable so competitive rivalry drives productive efficiency, lower costs, and innovation (`LRAS` right). Students sometimes misclassify it as interventionist because it involves legal rules, yet IB classifies competition policy under **market-based** reforms.",
      },
      {
        id: "3b-macro-policies-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "supply-side-policies",
        question:
          "What is the theoretical market-based rationale for reducing the generosity or duration of **unemployment benefits**?",
        options: [
          "Lower welfare outlays immediately increase household consumption (`C`) during a deep recession",
          "Cutting benefits expands public vocational colleges and improves occupational skills automatically",
          "Widening the gap between wages and welfare incentivises jobseekers to accept work faster, lowering NRU",
          "Reducing welfare benefits forces trade unions to negotiate higher statutory minimum wages",
        ],
        answerIndex: 2,
        hints: [
          "Focus on work incentives and frictional/structural job-search duration in labour-market reform theory.",
          "Remember to distinguish the intended efficiency rationale from its equity drawbacks.",
        ],
        explanation:
          "Reducing unemployment benefits raises the financial incentive for unemployed workers to search actively and accept job offers sooner, aiming to shorten frictional and structural unemployment and lower the **natural rate of unemployment (`NRU`)** (albeit at the risk of greater poverty and inequality). Claiming benefit cuts raise `C` during a recession reverses their short-run AD effect.",
      },
      {
        id: "3b-macro-policies-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "supply-side-policies",
        question:
          "Why can **supply-side policies** permanently lower an economy's **natural rate of unemployment (`NRU`)**, whereas expansionary demand-side stimulus cannot?",
        options: [
          "Supply-side reforms reduce structural skills mismatches and frictional search barriers rather than cyclical shortfalls",
          "Demand-side stimulus is legally prevented from ever affecting cyclical unemployment during recessions",
          "Supply-side policies shift Aggregate Demand leftwards so fewer workers choose to enter the labour force",
          "Demand-side stimulus automatically shifts vertical LRAS leftwards whenever base interest rates are cut",
        ],
        answerIndex: 0,
        hints: [
          "Distinguish the three types of unemployment: cyclical vs structural and frictional (which make up the `NRU`).",
          "Ask what happens if demand-side stimulus tries to push output past `Y_fe`.",
        ],
        explanation:
          "Demand-side stimulus only cures **cyclical** (demand-deficient) unemployment; pushing `AD` past `Y_fe` merely sparks inflation without lowering `NRU`. By contrast, retraining, job-matching services, and labour-market reforms directly tackle **structural** and **frictional** unemployment, shifting `LRAS` rightwards to a lower permanent `NRU`. Claiming demand-side stimulus cannot fix cyclical unemployment is the reverse error.",
      },
      {
        id: "3b-macro-policies-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "supply-side-policies",
        question:
          "Why do economists justify public **R&D subsidies** and university–industry research grants as an interventionist supply-side policy?",
        options: [
          "Private firms always over-invest in basic scientific research, creating excess inflation",
          "Private firms under-invest in R&D because knowledge spillovers generate positive externalities beyond private profits",
          "R&D grants carry zero fiscal cost and shift LRAS rightwards within a single fiscal quarter",
          "R&D subsidies eliminate the need for private competition or intellectual property protection",
        ],
        answerIndex: 1,
        hints: [
          "Connect interventionist supply-side policy back to Unit 2B **market failure**!",
          "When one firm discovers a breakthrough that rivals can imitate, does the private market fund *too much* or *too little* basic R&D?",
        ],
        explanation:
          "Because breakthroughs generate widespread **positive externalities** that other firms benefit from without paying, private markets systematically under-invest in basic R&D. Public subsidies and grants correct this market failure and accelerate technological innovation, shifting `LRAS` rightwards. Assuming R&D grants work within one quarter ignores long 5–15 year innovation lags.",
      },
      {
        id: "3b-macro-policies-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "supply-side-policies",
        question:
          "Following a decade of port upgrades and STEM education expansion, an economy's potential Real GDP (`Y_p`) grows from `$640 billion` to `$720 billion`. What is the percentage increase in potential output?",
        options: [
          "12.5%",
          "11.1%",
          "8.0%",
          "14.5%",
        ],
        answerIndex: 0,
        hints: [
          "Use the standard percentage-change formula: `[(New Y_p − Old Y_p) / Old Y_p] × 100%`.",
          "Divide the `$80 billion` increase by the *initial* potential GDP (`$640 billion`).",
        ],
        explanation:
          "Percentage growth in potential output equals `[($720bn − $640bn) / $640bn] × 100% = (80 / 640) × 100% = 0.125 × 100% = 12.5%`. Dividing by the *new* level (`80 / 720 = 11.1%`) is a classic base-value trap, while taking `8.0%` misreads `$80bn` as `8%`.",
      },
      {
        id: "3b-macro-policies-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "supply-side-policies",
        question:
          "How do successful supply-side investments in modern ports, clean electricity grids, and workforce training strengthen a nation's **international export competitiveness**?",
        options: [
          "They impose steep import tariffs that force trading partners to buy domestic goods",
          "They raise domestic interest rates sharply so the domestic currency appreciates abroad",
          "They increase unit wage costs rapidly so exporters can charge higher global prices",
          "They lower unit production costs and ease domestic price levels, making exports more competitive",
        ],
        answerIndex: 3,
        hints: [
          "Trace the Monetarist AD/LRAS diagram when `LRAS` shifts rightwards: what happens to the domestic Average Price Level (`PL`)?",
          "Connect lower domestic unit production costs to export prices in foreign markets.",
        ],
        explanation:
          "Better logistics, reliable energy, and higher worker productivity lower unit production costs and put downward pressure on domestic prices (`PL₁ → PL₂` as `LRAS` shifts right), making domestic exports more price-competitive globally and supporting `(X − M)`. Claiming currency appreciation boosts export competitiveness reverses how exchange rates affect export prices.",
      },
      {
        id: "3b-macro-policies-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "supply-side-policies",
        question:
          "What core efficiency-versus-equity trade-off is illustrated by **Germany's Hartz labour-market reforms (2003–2005)**?",
        options: [
          "Public infrastructure spending doubled national debt while leaving structural unemployment above 15%",
          "Aggressive Quantitative Easing caused runaway hyperinflation while cutting export competitiveness",
          "Structural unemployment fell sharply over the next decade, but low-wage work and inequality widened",
          "Trade liberalisation closed all domestic car factories while eliminating progressive income taxation",
        ],
        answerIndex: 2,
        hints: [
          "Recall the real-world Hartz reforms case study from the guide: shorter benefit durations, job-centre modernisation, and flexible 'mini-jobs'.",
          "Weigh the unemployment drop (~11% to under 4%) against its impact on low-wage workers.",
        ],
        explanation:
          "Germany's market-based Hartz reforms shortened unemployment benefit durations and expanded flexible 'mini-jobs', helping slash structural unemployment from ~11% in 2005 to under 4% by the late 2010s — yet critics highlighted rising low-wage employment and wider income inequality. Confusing Hartz reforms with Quantitative Easing or public infrastructure mixes up distinct policy toolkits.",
      },
      {
        id: "3b-macro-policies-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "supply-side-policies",
        question:
          "How does Denmark's **flexicurity** labour-market model blend market-based and interventionist supply-side policies?",
        options: [
          "It bans private job contracts while setting a 90% marginal personal income tax rate",
          "It eliminates all unemployment insurance while privatising every public university and hospital",
          "It fixes commercial bank lending rates while imposing strict quotas on manufactured imports",
          "It combines flexible hiring and firing rules with generous temporary welfare and active state retraining",
        ],
        answerIndex: 3,
        hints: [
          "Break apart the word 'flexicurity': *flexibility* (market-based) + *security & retraining* (interventionist).",
          "Think about how pairing both eases the harsh equity trade-off of pure deregulation.",
        ],
        explanation:
          "Denmark's **flexicurity** model combines easy, flexible hiring and firing (market-based labour flexibility) with generous temporary unemployment support and active state-funded retraining (interventionist human capital), maintaining labour mobility while protecting worker equity. Thinking it abolishes all unemployment insurance ignores the 'security' half of the model.",
      },
      {
        id: "3b-macro-policies-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "supply-side-policies",
        question:
          "How do Singapore's **SkillsFuture** retraining credits and **Tuas Mega Port** expansion directly counter the macroeconomic challenge of an ageing population?",
        options: [
          "They lift human-capital productivity and physical-capital efficiency to keep shifting LRAS rightwards",
          "They weaken the domestic currency permanently to eliminate all imported consumer inflation",
          "They abolish progressive income taxes to force retired seniors back into factory work",
          "They raise statutory bank reserve ratios to prevent private firms from investing in automation",
        ],
        answerIndex: 0,
        hints: [
          "When labour-force *quantity* grows slowly due to ageing, how can an economy still expand potential output (`LRAS`)?",
          "Link SkillsFuture (worker skills) and Tuas Mega Port (logistics capital) to factor *quality* and productivity.",
        ],
        explanation:
          "When demographic ageing slows growth in labour *quantity*, raising labour *quality* (lifelong SkillsFuture retraining) and physical-capital productivity (automated Tuas Mega Port logistics) sustains rightward shifts in **`LRAS`** and non-inflationary growth. Claiming these measures work via exchange-rate depreciation confuses supply-side investment with monetary policy.",
      },
      {
        id: "3b-macro-policies-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "supply-side-policies",
        question:
          "Why do heavily indebted governments facing elevated sovereign bond yields often favour **deregulation** and **labour reforms** over large public infrastructure programmes?",
        options: [
          "Deregulation eliminates income inequality faster than public education and healthcare programmes",
          "Deregulation and labour reforms impose minimal upfront budgetary cost compared with public capital spending",
          "Public infrastructure spending shifts LRAS leftwards whenever national debt exceeds 60% of GDP",
          "Deregulation boosts short-run Aggregate Demand more strongly than direct government construction spending",
        ],
        answerIndex: 1,
        hints: [
          "Compare the direct fiscal-budget impact of changing regulatory rules versus borrowing billions to build railways and grids.",
          "Check the Fiscal Cost row of the supply-side evaluation table in the guide.",
        ],
        explanation:
          "Deregulation and labour-market reforms require **very little direct fiscal outlay** (avoiding extra sovereign borrowing and higher debt-servicing costs), whereas interventionist infrastructure and education programmes carry heavy fiscal and opportunity costs. Claiming deregulation improves equity faster or boosts short-run `AD` more than construction spending reverses both trade-offs.",
      },
      {
        id: "3b-macro-policies-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "supply-side-policies",
        question:
          "Why might cutting the **corporate profit tax rate** fail to deliver the intended rightward shift in `LRAS` when business confidence is depressed?",
        options: [
          "Lower corporate tax rates legally prohibit firms from purchasing new machinery or software",
          "Lower corporate taxes automatically raise real interest rates above 10% across commercial banks",
          "Firms may pay out extra retained profits as shareholder dividends or buybacks rather than investing",
          "Lower corporate taxes immediately shift SRAS leftwards by raising firms' imported energy bills",
        ],
        answerIndex: 2,
        hints: [
          "Higher after-tax profit gives firms *funds* to invest, but if expected consumer demand is weak, what else can executives do with that cash?",
          "Consider shareholder payouts versus building new factories.",
        ],
        explanation:
          "If firms expect weak sales, cutting corporate profit taxes may simply increase cash reserves, shareholder **dividends**, or share **buybacks** rather than productive capital investment (`I`), limiting any rightward `LRAS` shift while still cutting government tax revenue and worsening wealth inequality. Claiming tax cuts shift `SRAS` leftwards confuses corporate tax cuts with indirect tax hikes.",
      },
      {
        id: "3b-macro-policies-m6-q13",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "supply-side-policies",
        question:
          "Which ranking correctly orders macroeconomic policies from **shortest implementation lag** to **longest time lag for full productive-capacity impact**?",
        options: [
          "Monetary policy rate changes → Discretionary fiscal budgets → Interventionist education and rail reforms",
          "Interventionist education reforms → Discretionary fiscal budgets → Monetary policy rate changes",
          "Discretionary fiscal budgets → Interventionist education reforms → Monetary policy rate changes",
          "Monetary policy rate changes → Interventionist rail reforms → Automatic fiscal stabilizers",
        ],
        answerIndex: 0,
        hints: [
          "Compare: central-bank committees meet every 4–6 weeks; parliaments debate budgets over months; schools and rail take 5–15 years.",
        ],
        explanation:
          "Central banks implement base-rate adjustments swiftly (committees meet every 4–6 weeks), discretionary fiscal bills take longer due to parliamentary debate and tendering, and interventionist education or rail reforms require **5–15 years** to fully expand `LRAS`. Placing automatic stabilizers last reverses the fact that automatic stabilizers have zero legislative lag.",
      },
      {
        id: "3b-macro-policies-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "supply-side-policies",
        question:
          "Although **trade liberalisation** lowers imported input costs and sharpens efficiency over the long run, what short-run labour-market cost frequently accompanies rapid tariff removal?",
        options: [
          "Immediate hyperinflation across all consumer goods as domestic retail prices skyrocket",
          "Rapid disappearance of all private commercial banking deposits due to falling reserve ratios",
          "A permanent rightward shift of the budget balance into surplus from surging tariff revenues",
          "Shrinkage of previously protected domestic industries, causing localised structural unemployment",
        ],
        answerIndex: 3,
        hints: [
          "Think about domestic firms that previously survived only because high tariffs kept cheaper foreign competitors out.",
          "Which type of unemployment hits workers in declining industries who lack skills for expanding sectors?",
        ],
        explanation:
          "When tariffs and quotas are removed rapidly, less efficient formerly protected domestic producers often lose market share or close, generating painful localised **structural unemployment** until workers retrain and relocate to competitive sectors. Expecting tariff revenues to surge overlooks that cutting tariffs lowers customs duties per unit.",
      },
      {
        id: "3b-macro-policies-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "fiscal-policy-budgets",
        question:
          "Why did governments such as the US (CARES Act) and UK (Furlough Scheme) rely heavily on massive discretionary **fiscal policy** during the 2020 COVID-19 crisis?",
        options: [
          "Because progressive income taxation had been abolished in both economies prior to 2020",
          "Because Debt-to-GDP ratios had already reached zero, eliminating all sovereign borrowing",
          "Because base interest rates were already low and were soon cut to the zero lower bound, requiring direct income support",
          "Because supply-side education reforms could close the lockdown output gap within four weeks",
        ],
        answerIndex: 2,
        hints: [
          "Recall the COVID-19 real-world case study from the guide: where were central-bank policy interest rates in 2020?",
          "Contrast what monetary rate cuts versus direct fiscal transfers can achieve during an immediate lockdown slump.",
        ],
        explanation:
          "With central-bank policy rates already low and swiftly cut to the **zero lower bound** in March 2020, conventional interest-rate cuts had little room left; direct discretionary fiscal packages ($2.2 trillion US CARES Act; UK Furlough Scheme) sustained household incomes and `AD` directly to avert depression (at the cost of higher Debt-to-GDP). Expecting education reforms to fix a lockdown slump ignores 5–15 year supply-side lags.",
      },
      {
        id: "3b-macro-policies-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] During a deep recession, how can a central bank coordinate with the finance ministry to prevent large-scale fiscal borrowing from causing **crowding out**?",
        options: [
          "By hiking base interest rates sharply and selling sovereign bonds to shrink vertical `M_s`",
          "By holding base rates near zero and purchasing government bonds via QE to keep bond yields low",
          "By doubling statutory minimum reserve ratios so commercial banks stop lending to private firms",
          "By raising personal income taxes immediately to match every dollar of public spending",
        ],
        answerIndex: 1,
        hints: [
          "Crowding out happens when sovereign bond issuance spikes real interest rates (`i↑`).",
          "How can accommodative monetary policy keep long-term sovereign yields low while the treasury borrows?",
        ],
        explanation:
          "When the central bank keeps base rates low and conducts **Quantitative Easing** (buying sovereign bonds), it keeps long-term interest yields low despite heavy fiscal issuance, preventing private investment (`I`) from being crowded out — a coordinated mix used widely during 2020. Hiking rates or selling bonds would actively *worsen* crowding out, as occurred during the 2022 UK Mini-Budget clash.",
      },
      {
        id: "3b-macro-policies-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "fiscal-policy-budgets",
        question:
          "Why is raising **indirect taxes** (such as VAT/GST or fuel excise duties) a particularly risky form of contractionary fiscal policy when CPI inflation is already high?",
        options: [
          "Higher indirect taxes automatically lower nominal wages and eliminate structural unemployment",
          "Higher indirect taxes shift vertical LRAS rightwards immediately, creating unwanted deflation",
          "Higher indirect taxes directly lift consumer prices and firm costs, risking short-run cost-push inflation and hurting equity",
          "Higher indirect taxes are counted inside `G`, which shifts Aggregate Demand further rightwards",
        ],
        answerIndex: 2,
        hints: [
          "Think about how a hike in VAT or fuel duty immediately enters retail checkout prices and firms' transport costs (`SRAS` left).",
          "Also evaluate the **equity** impact of expenditure taxes on low-income households.",
        ],
        explanation:
          "Although higher indirect taxes reduce disposable purchasing power over time, they immediately raise checkout prices and firms' energy/logistics costs (`SRAS` shifts left), aggravating short-run **cost-push inflation** — and because indirect taxes are regressive, they hit low-income households hardest. Claiming indirect taxes count inside `G` confuses government revenue (`T`) with spending (`G`).",
      },
      {
        id: "3b-macro-policies-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        question:
          "[HL] An open economy operating on the flat Keynesian AS range has `MPS = 0.10`, `MPT = 0.25`, and `MPM = 0.15`. The government launches `$40 billion` of new capital spending (`ΔG = +$40bn`). After accounting for total induced tax revenue (`ΔT`), by how much does the government's **net annual budget deficit** widen?",
        options: [
          "$40 billion",
          "$20 billion",
          "$30 billion",
          "$60 billion",
        ],
        answerIndex: 1,
        hints: [
          "First compute `MPW = 0.10 + 0.25 + 0.15 = 0.50`, find `k = 1 / 0.50 = 2.0`, and compute total `ΔReal GDP = k × $40bn`.",
          "Next find induced taxes `ΔT = MPT × ΔReal GDP`, and subtract `ΔT` from the `$40 billion` spending outlay.",
        ],
        explanation:
          "Total marginal leakages are `MPW = 0.50`, giving `k = 2.0` and `ΔReal GDP = 2.0 × $40bn = $80 billion`. Total induced tax revenue equals `MPT × ΔY = 0.25 × $80bn = $20 billion`, so the net budget deficit widens by `$40bn − $20bn = $20 billion`. Choosing `$40 billion` ignores induced tax receipts entirely, while `$30 billion` wrongly counts only Round 1 taxes (`0.25 × $40bn = $10bn`).",
      },
      {
        id: "3b-macro-policies-m6-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "supply-side-policies",
        question:
          "How does providing low-interest state-backed credit to **small and medium enterprises (SMEs)** operate as an **interventionist supply-side policy**?",
        options: [
          "It overcomes credit barriers so productive small firms can invest in equipment, innovate, and shift LRAS right",
          "It eliminates all private commercial banks so the central bank can direct corporate wages directly",
          "It removes environmental regulations and minimum wages so small firms cut compliance costs to zero",
          "It raises customs tariffs on imported consumer goods to shield large domestic state monopolies",
        ],
        answerIndex: 0,
        hints: [
          "Recall the fourth pillar of interventionist supply-side policy in the guide: *Industrial Policies*.",
          "Think about why promising SMEs struggle to obtain affordable private bank finance for new machinery or technology.",
        ],
        explanation:
          "Under interventionist **industrial policy**, targeted low-interest credit helps high-potential SMEs overcome private credit-market failures to acquire capital equipment, scale up innovation, and expand productive capacity (`LRAS` right) — though policymakers must guard against government failure ('picking losers'). Claiming it abolishes environmental rules confuses industrial policy with market-based deregulation.",
      },
      {
        id: "3b-macro-policies-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "supply-side-policies",
        question:
          "A government launches a 6-year high-speed rail programme while the economy already operates near full employment (`Y_fe`). Why might inflation temporarily **rise** during years 1–5 before **easing** from year 6 onwards?",
        options: [
          "Railways shrink labour productivity during construction and shift AD leftwards after opening",
          "Central banks always cut interest rates during rail construction and hike rates once trains run",
          "LRAS shifts leftwards during years 1–5 because engineers leave private manufacturing permanently",
          "Construction spending boosts AD immediately along steep AS, while lower logistics costs shift LRAS right later",
        ],
        answerIndex: 3,
        hints: [
          "Apply the dual short-run vs long-run effect of capital infrastructure spending from the guide's worked example!",
          "Compare which curve shifts during years 1–5 (construction `G↑`) versus from year 6 onwards (operational capacity `LRAS↑`).",
        ],
        explanation:
          "During years 1–5, public capital spending (`G↑`) shifts **`AD` rightwards immediately**; near full employment along steep AS, this bids up wages and materials, creating temporary demand-pull inflation. Once trains operate in year 6+, faster, cheaper transport cuts unit business costs and shifts **`LRAS` rightwards**, easing long-run price pressure. Claiming `LRAS` shifts leftwards misreads construction spending as destroying productive capacity.",
      },
    ],
  },
];
