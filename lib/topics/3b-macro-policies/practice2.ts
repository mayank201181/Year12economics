import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: MONETARY POLICY, REAL RATES & FISCAL BUDGETS (10 Qs)
  // ===========================================================================
  {
    id: "3b-macro-policies-p3",
    title: "Written Paper 3 · Monetary Policy, Real Rates & Fiscal Budgets",
    level: "SL",
    questions: [
      {
        id: "3b-macro-policies-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "monetary-policy-banking",
        marks: 2,
        question:
          "Define **inflation targeting** and state one reason why operational independence of the central bank strengthens its effectiveness.",
        hints: [
          "Mention both the public commitment to an explicit CPI rate (typically around 2%) and its role in guiding expectations.",
          "Consider why elected politicians might hesitate to hike rates right before an election.",
        ],
        modelAnswer:
          "Inflation targeting is a monetary framework in which a central bank publicly commits to maintaining CPI inflation at an explicit, typically symmetric rate such as 2% (or within a narrow band like 1–3%) to anchor wage and price expectations. Operational independence strengthens this framework by insulating rate-setting from electoral politics, enabling officials to raise interest rates when inflation climbs without fearing voter backlash.",
        markScheme: [
          {
            point: "Defines inflation targeting as a central bank publicly committing to an explicit CPI rate (e.g. ~2% or 1–3%) to anchor expectations.",
            keywords: ["publicly commits", "symmetric", "anchor wage"],
          },
          {
            point: "Explains that independence insulates rate-setting from electoral politics so unpopular anti-inflation hikes remain credible.",
            keywords: ["insulating", "electoral politics", "voter backlash"],
          },
        ],
        commonError:
          "Defining inflation targeting merely as 'keeping inflation low' without mentioning an explicit, publicly announced target rate or anchoring expectations.",
      },
      {
        id: "3b-macro-policies-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "monetary-policy-banking",
        marks: 3,
        question:
          "Outline **three** core institutional functions of a national **central bank** (aside from setting base interest rates) and explain how its overall objective differs from that of private **commercial banks**.",
        hints: [
          "Recall the central bank's roles as banker to the government, banker to commercial banks (lender of last resort), sole issuer of legal tender, and financial regulator.",
          "Contrast public macroeconomic stability with private profit-seeking deposit taking and lending.",
        ],
        modelAnswer:
          "Beyond steering base interest rates, a national central bank serves as banker to the government by managing sovereign accounts and national debt issuance, acts as banker to commercial banks by holding their reserves and stepping in as lender of last resort during financial panics, and operates as sole issuer of legal tender and regulator of financial stability. Whereas private commercial banks take customer deposits and make loans primarily to generate shareholder profit, the central bank is a public institution mandated to preserve price stability and systemic financial resilience.",
        markScheme: [
          {
            point: "Explains the role of banker to the government (managing sovereign accounts and national debt issuance).",
            keywords: ["sovereign accounts", "debt issuance"],
          },
          {
            point: "Explains the role of banker to commercial banks (holding reserves and acting as lender of last resort) and/or sole issuer of legal tender and financial regulator.",
            keywords: ["lender of last resort", "legal tender", "holding their reserves"],
          },
          {
            point: "Contrasts commercial banks' profit-seeking objective from deposits/loans against the central bank's public stability mandate.",
            keywords: ["shareholder profit", "price stability", "systemic financial"],
          },
        ],
        commonError:
          "Claiming that a central bank takes retail savings deposits from households or directly sets income tax rates (confusing it with commercial banks or the finance ministry).",
      },
      {
        id: "3b-macro-policies-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "monetary-policy-banking",
        marks: 4,
        question:
          "Explain how **contractionary monetary policy** reduces demand-pull inflation through the **consumption**, **investment**, and **exchange-rate** transmission channels, noting the resulting AD/AS shift.",
        hints: [
          "Start with the central bank hiking its base policy interest rate.",
          "Trace each of the three AD components (`C↓`, `I↓`, `(X − M)↓`) explicitly before stating the leftward AD shift.",
        ],
        modelAnswer:
          "Under tight monetary policy, the central bank raises its base interest rate, passing higher borrowing costs through retail banks across three channels. First, household consumption (`C`) falls because mortgages, car loans, and credit cards become costlier, saving yields higher returns, and declining house or equity prices produce a negative wealth effect. Second, business investment (`I`) contracts as fewer capital projects earn expected returns exceeding the steeper financing cost. Third, elevated domestic yields draw in foreign hot-money inflows, appreciating the domestic currency so exports grow pricier abroad and imports turn cheaper at home, lowering net exports `(X − M)`. Together, falling `C`, `I`, and `(X − M)` shift Aggregate Demand leftwards (`AD₁ → AD₂`), cooling demand-pull inflation at the trade-off of slower Real GDP growth and higher cyclical unemployment.",
        markScheme: [
          {
            point: "Explains the consumption channel (`C↓`): pricier mortgages/credit, higher return to saving, and negative wealth effect.",
            keywords: ["mortgages", "negative wealth effect", "higher returns"],
          },
          {
            point: "Explains the investment channel (`I↓`): higher financing costs make fewer capital projects profitable.",
            keywords: ["fewer capital projects", "steeper financing", "business investment"],
          },
          {
            point: "Explains the exchange-rate channel (`(X − M)↓`): hot-money inflows appreciate the currency, hurting exports and lifting imports.",
            keywords: ["hot-money inflows", "appreciating", "exports grow pricier"],
          },
          {
            point: "Concludes that Aggregate Demand shifts leftwards (`AD₁ → AD₂`), lowering the average price level while slowing short-run output.",
            keywords: ["shift aggregate demand leftwards", "ad₁", "cyclical unemployment"],
          },
        ],
        commonError:
          "Claiming that higher domestic interest rates cause the currency to depreciate instead of appreciate, or omitting the exchange-rate channel entirely.",
      },
      {
        id: "3b-macro-policies-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "monetary-policy-banking",
        marks: 4,
        question:
          "[HL] Explain why bond prices and bond yields move **inversely**, illustrating with a bond paying a fixed `$50` annual coupon whose market price rises from `$1,000` to `$1,250`, and link this mechanism to **Quantitative Easing (QE)**.",
        hints: [
          "Compute the annual yield at both prices: `($50 / $1,000) × 100%` versus `($50 / $1,250) × 100%`.",
          "Explain how central-bank QE purchases bid up long-term bond prices, lowering long-term yields across mortgages and corporate debt.",
        ],
        modelAnswer:
          "Because a sovereign bond pays a fixed nominal coupon each year regardless of its trading price, a higher purchase price shrinks the percentage return earned by buyers, creating an inverse price–yield link. Specifically, a `$50` annual coupon provides a `5%` yield at a `$1,000` bond price (`50 / 1,000`), but drops to a `4%` yield when market bidding raises the price to `$1,250` (`50 / 1,250`). During Quantitative Easing at the zero lower bound, the central bank creates electronic reserves to buy large volumes of long-term government and corporate bonds from pension funds and banks. This surge in demand bids bond prices upwards, pushing long-term yields downwards, lifting wider asset values (wealth effect), and encouraging commercial lenders to expand private credit.",
        markScheme: [
          {
            point: "Explains the inverse mechanism: a fixed annual coupon divided by a higher market price yields a lower percentage return.",
            keywords: ["fixed nominal coupon", "percentage return", "inverse price"],
          },
          {
            point: "Accurately calculates the yield falling from `5%` (`50 / 1,000`) to `4%` (`50 / 1,250`).",
            keywords: ["5%", "4%"],
          },
          {
            point: "Explains that under QE the central bank creates electronic reserves to purchase long-term bonds at the ZLB.",
            keywords: ["electronic reserves", "zero lower bound", "pension funds"],
          },
          {
            point: "Links higher bond prices and lower long-term yields to broader wealth effects and commercial lending expansion.",
            keywords: ["long-term yields downwards", "wealth effect", "private credit"],
          },
        ],
        commonError:
          "Describing QE as 'printing cash and handing it directly to households', or wrongly claiming that rising bond prices cause interest yields to rise.",
      },
      {
        id: "3b-macro-policies-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "monetary-policy-banking",
        marks: 4,
        question:
          "[HL] Bank A receives a fresh deposit of `$4,000` when the statutory minimum reserve ratio is `20%` (`0.20`). Assuming full lending and zero cash drain, calculate (i) the theoretical credit multiplier, (ii) the maximum total deposit expansion, and (iii) the maximum **new broad money** created, and state one real-world reason actual creation is smaller.",
        hints: [
          "Compute `1 / r = 1 / 0.20 = 5`, then multiply by `$4,000` for total deposits.",
          "Subtract the original `$4,000` deposit to find *new* broad money created, and cite cash drain, excess reserves, or weak borrower demand.",
        ],
        modelAnswer:
          "First, the theoretical credit multiplier equals `1 / r = 1 / 0.20 = 5`. Second, multiplying the initial `$4,000` deposit by `5` gives a maximum total deposit expansion of `$20,000`. Third, subtracting the original `$4,000` customer deposit shows that commercial-bank lending creates up to `$16,000` of new broad money. In reality, actual money creation falls short of this maximum because households withdraw physical cash outside the banking system (cash drain), cautious banks retain voluntary excess reserves during uncertainty, or creditworthy borrowers choose not to take out loans.",
        markScheme: [
          {
            point: "Calculates the theoretical credit multiplier accurately: `1 / 0.20 = 5`.",
            keywords: ["1 / 0.20 = 5", "multiplier equals"],
          },
          {
            point: "Calculates maximum total deposits accurately: `$4,000 × 5 = $20,000`.",
            keywords: ["$20,000", "20,000"],
          },
          {
            point: "Subtracts the initial deposit to find maximum new broad money created: `$16,000`.",
            keywords: ["$16,000", "16,000"],
          },
          {
            point: "Identifies a valid real-world constraint (cash drain, voluntary excess reserves, or weak creditworthy loan demand).",
            keywords: ["cash drain", "voluntary excess reserves", "creditworthy borrowers"],
          },
        ],
        commonError:
          "Reporting `$20,000` as the new broad money created without subtracting the initial `$4,000` deposit, or multiplying `$4,000 × 0.20 = $800` instead of dividing by `0.20`.",
      },
      {
        id: "3b-macro-policies-p3-q06",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "fiscal-policy-budgets",
        marks: 3,
        question:
          "Distinguish between **direct taxes**, **indirect taxes**, and **privatisation / SOE sales** as sources of government revenue, giving one clear example of each.",
        hints: [
          "Focus on *what* each revenue source taxes or sells: incomes/profits vs spending on goods/services vs state assets/enterprise output.",
          "Include an exact example for every category (e.g. personal income tax, VAT/excise duty, selling a state utility).",
        ],
        modelAnswer:
          "Direct taxes are levied straight on incomes, business profits, or wealth — for example, personal income tax or corporate profit tax — and are typically progressive. Indirect taxes are levied on expenditure on goods and services, such as Value-Added Tax (VAT/GST) or excise duties on fuel and tobacco, which tend to be regressive. Finally, revenue from state-owned enterprises (SOEs) and privatisation comprises fees from public utilities or one-off cash receipts earned by selling state assets like a national airline or telecom firm to private investors.",
        markScheme: [
          {
            point: "Defines direct taxes as levies on income, profits, or wealth with an accurate example (e.g. personal income or corporate tax).",
            keywords: ["personal income tax", "corporate profit tax", "wealth"],
          },
          {
            point: "Defines indirect taxes as levies on expenditure/goods and services with an accurate example (e.g. VAT/GST or fuel/tobacco excise).",
            keywords: ["expenditure", "vat", "excise duties"],
          },
          {
            point: "Explains SOE revenue / privatisation as income from public utilities or one-off asset sales (e.g. national airline/telecom).",
            keywords: ["state-owned enterprises", "one-off cash receipts", "public utilities"],
          },
        ],
        commonError:
          "Misclassifying corporate profit tax as an indirect tax simply because businesses pay it, when IB classifies corporate profit tax strictly as a direct tax.",
      },
      {
        id: "3b-macro-policies-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "fiscal-policy-budgets",
        marks: 4,
        question:
          "Explain how **policy time lags** and **political asymmetry** can weaken the effectiveness of **discretionary fiscal policy** over the business cycle.",
        hints: [
          "Break time lags into recognition, legislative (parliamentary debate), and implementation (tendering/construction) delays — and show the pro-cyclical timing hazard.",
          "Explain why elected governments find expansionary fiscal measures far easier politically than contractionary tightening during booms.",
        ],
        modelAnswer:
          "Discretionary fiscal policy suffers three sequential delays: a recognition lag while statisticians confirm a recession, a legislative lag while parliament debates tax and budget bills, and an implementation lag while ministries tender public construction contracts. Because these delays stretch across many months, stimulus funds often reach the economy only after private spending has already rebounded near full employment, acting pro-cyclically and fuelling demand-pull inflation rather than smoothing the cycle. Simultaneously, political asymmetry biases budgets across elections: cutting taxes and launching public projects win votes during slumps, whereas raising taxes or trimming public services during booms is electorally unpopular. Consequently, governments frequently fail to run boom-time surpluses, allowing structural budget deficits and national debt-servicing costs to ratchet upward over successive cycles.",
        markScheme: [
          {
            point: "Identifies recognition, legislative (parliamentary debate), and implementation (project tendering) lags delaying fiscal action.",
            keywords: ["recognition lag", "legislative lag", "tendering"],
          },
          {
            point: "Explains the pro-cyclical timing risk: delayed stimulus arrives after recovery begins, overheating `AD` and sparking inflation.",
            keywords: ["pro-cyclically", "already rebounded", "demand-pull inflation"],
          },
          {
            point: "Explains political asymmetry: tax cuts/spending boosts win votes in slumps, whereas tightening in booms is electorally unpopular.",
            keywords: ["win votes", "electorally unpopular", "trimming public services"],
          },
          {
            point: "Explains the long-run consequence: failure to build boom surpluses drives persistent deficits and rising debt-servicing burdens.",
            keywords: ["boom-time surpluses", "ratchet upward", "debt-servicing"],
          },
        ],
        commonError:
          "Confusing fiscal legislative/implementation lags with monetary policy's 12–18 month transmission lag, or forgetting to explain *why* late arrival turns stimulus pro-cyclical.",
      },
      {
        id: "3b-macro-policies-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "fiscal-policy-budgets",
        marks: 4,
        question:
          "At the start of a year, Country K has national debt of `$450 billion` and nominal GDP of `$750 billion`. During the year, tax revenue is `$240 billion`, total expenditure is `$270 billion`, and nominal GDP grows to `$800 billion`. Calculate (a) the starting Debt-to-GDP ratio, (b) the annual budget deficit, and (c) the year-end Debt-to-GDP ratio, commenting on fiscal sustainability.",
        hints: [
          "Compute initial Debt-to-GDP `= (450 / 750) × 100%` and the deficit `= $270bn − $240bn`.",
          "Add the deficit to `$450bn` to get year-end debt, divide by `$800bn`, and compare the starting and ending ratios.",
        ],
        modelAnswer:
          "First, Country K's starting Debt-to-GDP ratio is `($450bn / $750bn) × 100% = 60.0%`. Second, because total outlays (`$270bn`) surpass revenue (`$240bn`), the government runs an annual budget deficit of `$30 billion` (a `−$30bn` balance). Third, adding this `$30bn` borrowing increases national debt to `$480 billion`; divided by the expanded `$800 billion` GDP, the year-end Debt-to-GDP ratio equals `($480bn / $800bn) × 100% = 60.0%`. Because nominal GDP growth (`+6.67%`) matched the percentage growth of public debt (`+6.67%`), Country K kept its Debt-to-GDP burden stable and sustainable despite running a modest deficit.",
        markScheme: [
          {
            point: "Calculates starting Debt-to-GDP accurately: `($450bn / $750bn) × 100% = 60.0%`.",
            keywords: ["60.0%", "450bn / $750bn"],
          },
          {
            point: "Calculates annual budget deficit accurately: `$30 billion` (`$270bn − $240bn`).",
            keywords: ["$30 billion", "-$30bn"],
          },
          {
            point: "Computes year-end debt (`$480bn`) and year-end Debt-to-GDP accurately: `($480bn / $800bn) × 100% = 60.0%`.",
            keywords: ["$480 billion", "480bn / $800bn"],
          },
          {
            point: "Comments accurately on sustainability: the ratio stayed stable because nominal GDP growth matched debt growth (`+6.67%`).",
            keywords: ["stable and sustainable", "+6.67%", "matched"],
          },
        ],
        commonError:
          "Dividing the new `$480bn` debt by the *old* `$750bn` GDP (wrongly getting 64%), or assuming any budget deficit automatically increases the Debt-to-GDP ratio.",
      },
      {
        id: "3b-macro-policies-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "fiscal-policy-budgets",
        marks: 6,
        question:
          "During a sharp recession, a finance minister can allocate `$10 billion` either to **emergency cash transfers** for low-income households or to building a **new national electric rail network**. Contrast the short-run and long-run macroeconomic impacts of both options and justify which is preferable in an urgent downturn.",
        hints: [
          "Classify both options accurately: transfers enter `C` (high `MPC`, fast payout, pro-equity) whereas electric rail is capital expenditure (`G` now + `LRAS` later, but long tendering lags).",
          "Weigh short-run rescue speed versus long-run productivity payoff, and offer a clear justified conclusion (or phased blend).",
        ],
        modelAnswer:
          "Emergency cash transfers do not enter `G` directly, yet they lift low-income households' disposable income almost instantaneously with minimal administrative lag. Because low-income recipients have a very high marginal propensity to consume (`MPC`), transfers flow swiftly into consumption (`C↑`), shifting `AD` rightwards rapidly to halt cyclical layoffs while improving income equity — though transfers leave productive capacity (`LRAS`) largely unchanged once spent. By contrast, a `$10 billion` electric rail network represents capital expenditure (`G↑`) with a powerful dual effect: construction boosts `AD` and creates engineering jobs while completed low-carbon rail cuts national logistics costs and shifts `LRAS` rightwards for non-inflationary long-run growth. However, rail megaprojects face severe planning, environmental-review, and tendering lags of 18–36 months, risking stimulus arriving too late (pro-cyclical timing) while failing to relieve immediate household distress. Therefore, in an *urgent* severe downturn, front-loading emergency cash transfers is preferable to arrest collapsing demand and protect vulnerable families immediately, ideally paired later with shovel-ready rail upgrades once design approvals are complete.",
        markScheme: [
          {
            point: "Explains transfers accurately: excluded from `G`, enter `C` rapidly via high `MPC` of low-income groups with minimal lag.",
            keywords: ["minimal administrative lag", "high marginal propensity", "consumption"],
          },
          {
            point: "Notes equity strength AND long-run limitation of transfers (limited permanent shift in `LRAS`).",
            keywords: ["income equity", "largely unchanged"],
          },
          {
            point: "Classifies electric rail as capital expenditure (`G↑`) with dual short-run `AD` and long-run `LRAS` productivity gains.",
            keywords: ["capital expenditure", "dual effect", "logistics costs"],
          },
          {
            point: "Evaluates rail's major drawback: 18–36 month planning/tendering lags risking pro-cyclical arrival after recovery.",
            keywords: ["tendering lags", "pro-cyclical timing", "too late"],
          },
          {
            point: "Contrasts immediate social protection versus long-term sustainable growth trade-off.",
            keywords: ["immediate household distress", "non-inflationary long-run"],
          },
          {
            point: "Delivers a justified judgement prioritising fast transfers for urgent rescue (optionally sequenced with shovel-ready rail).",
            keywords: ["front-loading", "arrest collapsing demand", "shovel-ready"],
          },
        ],
        commonError:
          "Stating that cash transfers enter `G` directly, or praising rail construction without recognising that multi-year tendering lags make it too slow to rescue an immediate slump.",
      },
      {
        id: "3b-macro-policies-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "monetary-policy-banking",
        marks: 6,
        question:
          "Evaluate the effectiveness of **central-bank operational independence** and **inflation targeting**, supporting your response with real-world evidence such as the **2022–2023 US Federal Reserve / Bank of England** rate hikes or the **Bank of Japan's** experience.",
        hints: [
          "Weigh core strengths: anti-inflation credibility, anchoring ~2% expectations, fast 4–6 week decisions, and insulating rate hikes from electoral interference.",
          "Balance against sharp limitations: 12–18 month transmission lags, mortgage-cost pain, zero lower bound / weak confidence (Bank of Japan), and impotence against cost-push shocks.",
        ],
        modelAnswer:
          "Operational independence paired with explicit ~2% inflation targeting provides major institutional strengths. Insulated from election cycles, central banks can hike interest rates decisively to anchor wage and price expectations; for instance, when CPI inflation surged above 9% in 2022, the independent US Federal Reserve (lifting rates to 5.25–5.50%) and Bank of England (to 5.25%) acted swiftly across incremental 4–6 week meetings, cooling inflation substantially by 2024 without directly adding to public debt. Nevertheless, this framework faces severe practical constraints. First, 12–18 month transmission lags mean aggressive hikes risk overshooting and inflict painful mortgage-cost spikes on borrowers. Second, when rates collide with the zero lower bound and weak confidence, independent targeting loses traction — demonstrated by the Bank of Japan's decade (2013–2024) of near-zero rates and massive Quantitative Easing struggling to revive sluggish inflation and spending. Third, central-bank rate hikes cannot resolve cost-push stagflation without deepening unemployment, while critics note unelected governors lack direct democratic accountability. Overall, independent inflation targeting is highly effective at anchoring inflation during normal demand booms, yet must be supplemented by fiscal and supply-side policy during ZLB slumps or supply shocks.",
        markScheme: [
          {
            point: "Explains institutional strengths: electoral insulation, anchored expectations, fast incremental rate decisions, no direct public debt.",
            keywords: ["insulated from election", "anchor wage", "4–6 week"],
          },
          {
            point: "Integrates accurate real-world anti-inflation evidence (e.g. 2022–2023 Fed 5.25–5.50% / BoE 5.25% cooling 9%+ CPI by 2024).",
            keywords: ["5.25–5.50%", "2024", "bank of england"],
          },
          {
            point: "Evaluates 12–18 month transmission lags, overshoot risk, and distributional mortgage-cost pain.",
            keywords: ["12–18 month", "overshooting", "mortgage-cost"],
          },
          {
            point: "Integrates accurate ZLB / confidence limitation evidence (e.g. Bank of Japan 2013–2024 near-zero rates & QE).",
            keywords: ["zero lower bound", "2013–2024", "quantitative easing"],
          },
          {
            point: "Identifies inability to cure cost-push stagflation painlessly or notes democratic-accountability critique.",
            keywords: ["cost-push stagflation", "democratic accountability"],
          },
          {
            point: "Reaches nuanced judgement: strong in normal demand booms, requires fiscal/supply-side support in ZLB recessions or supply shocks.",
            keywords: ["supplemented by fiscal", "normal demand booms"],
          },
        ],
        commonError:
          "Writing purely theoretical pros and cons with zero specific real-world evidence, or forgetting that central banks cannot fix ZLB confidence collapses or cost-push shocks alone.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: MULTIPLIERS [HL], CROWDING OUT & SUPPLY-SIDE POLICY (10 Qs)
  // ===========================================================================
  {
    id: "3b-macro-policies-p4",
    title: "Written Paper 4 · Multipliers [HL], Crowding Out & Supply-Side Policy",
    level: "HL",
    questions: [
      {
        id: "3b-macro-policies-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "multiplier-crowding-out-hl",
        marks: 2,
        question:
          "[HL] Explain why `MPC + MPS + MPT + MPM` always equals `1`, and define the **Marginal Propensity to Withdraw (`MPW`)**.",
        hints: [
          "Account for every possible destination of an extra dollar (`ΔY`) of national income.",
          "Express `MPW` as the sum of the three circular-flow leakages (`MPS + MPT + MPM`).",
        ],
        modelAnswer:
          "Every additional dollar of national income (`ΔY`) must be allocated across exactly four exhaustive destinations: domestic consumption (`MPC`), financial saving (`MPS`), government taxation (`MPT`), or foreign imports (`MPM`), so these four fractions always account for 100% (or `1`). The Marginal Propensity to Withdraw (`MPW`) is the combined fraction of extra income that leaks out of the domestic circular flow at each spending round, defined as `MPW = MPS + MPT + MPM = 1 − MPC`.",
        markScheme: [
          {
            point: "Explains that every extra dollar of income goes exhaustively into domestic consumption, saving, taxes, or imports, summing to 100% (`1`).",
            keywords: ["exhaustive", "domestic consumption", "100%"],
          },
          {
            point: "Defines `MPW` accurately as the combined leakage fraction leaving the domestic circular flow (`MPS + MPT + MPM = 1 − MPC`).",
            keywords: ["combined fraction", "leaks out", "1 − mpc"],
          },
        ],
        commonError:
          "Omitting `MPT` or `MPM` (writing only `MPC + MPS = 1`) in an open economy with a government sector.",
      },
      {
        id: "3b-macro-policies-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        marks: 4,
        question:
          "[HL] An open economy with spare capacity has `MPS = 0.10`, `MPT = 0.20`, and `MPM = 0.20`. Autonomous public capital spending increases by `$30 billion`. Calculate (a) the Keynesian multiplier `k`, (b) the maximum final increase in Real GDP, and (c) the total induced increase in tax revenue (`ΔT`), explaining why total leakages eventually equal `$30 billion`.",
        hints: [
          "Sum `MPW = 0.10 + 0.20 + 0.20`, compute `k = 1 / MPW`, and multiply by `$30bn`.",
          "Compute `ΔT = MPT × ΔY` and verify that `ΔS + ΔT + ΔM = $30bn` restores circular-flow equilibrium.",
        ],
        modelAnswer:
          "Summing all three leakages yields `MPW = 0.10 + 0.20 + 0.20 = 0.50`, so the Keynesian multiplier is `k = 1 / 0.50 = 2.0`. Multiplying the `$30 billion` injection by `2.0` gives a maximum Real GDP expansion of `$60 billion`. Out of this `$60 billion` income gain, induced tax collections rise by `ΔT = MPT × ΔY = 0.20 × $60bn = $12 billion`. Expansion halts precisely at `$60 billion` because total induced withdrawals (`ΔS = $6bn`, `ΔT = $12bn`, `ΔM = $12bn`) sum to `$30 billion`, matching the initial `$30 billion` injection and restoring circular-flow equilibrium.",
        markScheme: [
          {
            point: "Calculates `MPW = 0.50` and Keynesian multiplier `k = 2.0` accurately.",
            keywords: ["0.50", "k = 1 / 0.50 = 2.0"],
          },
          {
            point: "Calculates maximum final Real GDP gain accurately: `2.0 × $30bn = $60 billion`.",
            keywords: ["$60 billion", "60 billion"],
          },
          {
            point: "Calculates total induced tax revenue accurately: `0.20 × $60bn = $12 billion`.",
            keywords: ["$12 billion", "12 billion"],
          },
          {
            point: "Explains circular-flow convergence: induced savings (`$6bn`), taxes (`$12bn`), and imports (`$12bn`) sum to `$30bn = ΔG`.",
            keywords: ["$6bn", "circular-flow equilibrium", "matching the initial"],
          },
        ],
        commonError:
          "Calculating induced taxes on Round 1 alone (`0.20 × $30bn = $6bn`) instead of applying `MPT` to the full multiplied `$60 billion` GDP increase.",
      },
      {
        id: "3b-macro-policies-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "multiplier-crowding-out-hl",
        marks: 4,
        question:
          "[HL] An economy faces a `$90 billion` deflationary gap (`Y_actual = $510bn`, `Y_fe = $600bn`) with `MPS = 0.15`, `MPT = 0.10`, and `MPM = 0.15`. Calculate the exact initial increase in government spending (`ΔG`) needed to close the gap cleanly, and explain what occurs if the treasury mistakenly injects the entire `$90 billion`.",
        hints: [
          "Compute `MPW = 0.15 + 0.10 + 0.15 = 0.40`, find `k = 1 / 0.40 = 2.5`, then divide the `$90bn` gap by `k`.",
          "Compute `2.5 × $90bn` to quantify how severely injecting the entire gap overshoots `Y_fe`.",
        ],
        modelAnswer:
          "Total marginal leakages are `MPW = 0.15 + 0.10 + 0.15 = 0.40`, yielding a spending multiplier of `k = 1 / 0.40 = 2.5`. To close the `$90 billion` deflationary gap without overshooting, the required initial injection is `ΔG = Gap / k = $90bn / 2.5 = $36 billion`. If policymakers mistakenly spent `$90 billion` upfront, induced consumption rounds would amplify total Aggregate Demand by `2.5 × $90bn = $225 billion`, overshooting full-employment capacity (`$600bn`) by `$135 billion` and igniting severe demand-pull inflation and unnecessary public debt along the vertical AS range.",
        markScheme: [
          {
            point: "Computes `MPW = 0.40` and multiplier `k = 2.5` accurately.",
            keywords: ["0.40", "2.5"],
          },
          {
            point: "Calculates exact required injection accurately: `ΔG = $90bn / 2.5 = $36 billion`.",
            keywords: ["$36 billion", "36 billion"],
          },
          {
            point: "Quantifies the overshoot from spending `$90bn`: total AD shifts by `2.5 × $90bn = $225 billion` (`$135bn` past `Y_fe`).",
            keywords: ["$225 billion", "$135 billion"],
          },
          {
            point: "Explains the resulting macroeconomic damage: severe demand-pull inflation along vertical AS and unnecessary sovereign debt.",
            keywords: ["demand-pull inflation", "unnecessary public debt", "vertical as"],
          },
        ],
        commonError:
          "Multiplying `$90bn × 2.5 = $225bn` instead of dividing `$90bn / 2.5`, or assuming the government must spend `$90bn` dollar-for-dollar to close a `$90bn` gap.",
      },
      {
        id: "3b-macro-policies-p4-q04",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare and contrast",
        guideRef: "multiplier-crowding-out-hl",
        marks: 5,
        question:
          "[HL] Contrast the severity of **crowding out** under a **Monetarist** full-employment regime versus a **Keynesian** deep recession, explaining how **crowding in** can emerge during a severe slump.",
        hints: [
          "Compare availability of idle savings and how steeply real interest rates jump in each regime.",
          "Explain how rising orders and sales revive depressed business confidence ('animal spirits') to trigger private investment (`crowding in`).",
        ],
        modelAnswer:
          "The severity of crowding out depends decisively on how close the economy operates to full employment. Under a Monetarist regime near potential output (`Y ≈ Y_p`), private savings are already fully utilised, so extra government bond issuance intensifies competition for scarce loanable funds, sharply spiking real interest rates and causing severe or complete crowding out of private investment (`I↓`) — leaving mostly inflation and a smaller private sector. By contrast, during a deep Keynesian recession with wide spare capacity, private borrowing is depressed and abundant idle savings sit unused in commercial banks, so public deficit borrowing barely nudges interest rates upward and crowding out is minimal or zero. Indeed, fiscal expansion can reverse into 'crowding in': direct government contracts boost household incomes and corporate sales, reviving pessimistic business confidence ('animal spirits') and persuading private firms to launch new capital investment alongside public spending. Thus Monetarists favour supply-side reform near `Y_p`, whereas Keynesians endorse discretionary fiscal stimulus in deep slumps.",
        markScheme: [
          {
            point: "Explains Monetarist full-employment conditions: savings already utilised, so deficit borrowing spikes real interest rates sharply.",
            keywords: ["fully utilised", "scarce loanable funds", "sharply spiking"],
          },
          {
            point: "Identifies severe/complete crowding out near `Y_p`, producing inflation and displacing private investment (`I↓`).",
            keywords: ["complete crowding out", "smaller private sector"],
          },
          {
            point: "Explains Keynesian recession conditions: abundant idle savings and weak private credit demand keep interest rates low (minimal crowding out).",
            keywords: ["idle savings", "barely nudges", "minimal or zero"],
          },
          {
            point: "Explains 'crowding in': rising public orders and sales revive business confidence ('animal spirits'), spurring extra private investment.",
            keywords: ["animal spirits", "business confidence", "launch new capital"],
          },
          {
            point: "Draws contrasting policy verdicts (supply-side focus near `Y_p` versus potent fiscal stimulus in a deep slump).",
            keywords: ["supply-side reform", "potent", "discretionary fiscal stimulus"],
          },
        ],
        commonError:
          "Treating crowding out as equally severe at every phase of the business cycle, rather than distinguishing full employment (scarce savings) from deep recessions (idle savings).",
      },
      {
        id: "3b-macro-policies-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "monetary-policy-banking",
        marks: 4,
        question:
          "[HL] Explain why the **money supply (`M_s`)** curve is drawn vertical and the **money demand (`M_d`)** curve slopes downwards in the Money Market diagram, and trace how a boom in Real GDP affects the equilibrium interest rate if `M_s` stays constant.",
        hints: [
          "State who controls `M_s` (central bank) and link downward-sloping `M_d` to the opportunity cost of holding liquid cash instead of bonds.",
          "Shift `M_d` rightwards when higher Real GDP boosts transactions demand, and trace excess money demand driving `i` up.",
        ],
        modelAnswer:
          "In the Money Market diagram (`interest rate` versus `quantity of money`), the money supply curve (`M_s`) is drawn strictly vertical — perfectly inelastic with respect to the interest rate — because the central bank fixes the stock of money as a policy instrument regardless of prevailing market rates. Conversely, money demand (`M_d`) slopes downwards because holding liquid cash sacrifices interest earned on bonds; when interest rates fall, that opportunity cost declines, so households and firms hold more money. During a Real GDP boom, rising incomes and spending increase transaction demand for cash, shifting `M_d₁` rightwards to `M_d₂`. Against a fixed vertical `M_s`, excess demand for money emerges at the initial rate `i₁`, prompting agents to sell bonds for liquidity, lowering bond prices and pushing the equilibrium interest rate upwards from `i₁` to `i₂`.",
        markScheme: [
          {
            point: "Explains vertical `M_s`: perfectly inelastic because the central bank fixes money supply independently of `i`.",
            keywords: ["perfectly inelastic", "policy instrument", "strictly vertical"],
          },
          {
            point: "Explains downward-sloping `M_d`: lower interest rates cut the opportunity cost of holding liquid cash versus interest-bearing bonds.",
            keywords: ["opportunity cost", "liquid cash", "sacrifices interest"],
          },
          {
            point: "Identifies that a Real GDP boom increases transaction demand for money, shifting `M_d` rightwards (`M_d₁ → M_d₂`).",
            keywords: ["transaction demand", "m_d₁", "m_d₂"],
          },
          {
            point: "Explains excess demand at `i₁` triggering bond sales, lower bond prices, and a higher equilibrium interest rate (`i₁ → i₂`).",
            keywords: ["excess demand", "sell bonds", "i₂"],
          },
        ],
        commonError:
          "Drawing an upward-sloping `M_s` curve like a standard product supply curve, or shifting `M_s` instead of `M_d` when Real GDP expands.",
      },
      {
        id: "3b-macro-policies-p4-q06",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "supply-side-policies",
        marks: 3,
        question:
          "Explain how **trade liberalisation** and **anti-monopoly competition regulation** operate as **market-based supply-side policies** to shift `LRAS` rightwards.",
        hints: [
          "Show how cutting tariffs/quotas affects both competitive pressure and imported input prices.",
          "Show how banning cartels and blocking anti-competitive mergers keeps domestic industries contestable and productively efficient.",
        ],
        modelAnswer:
          "Trade liberalisation removes tariffs, quotas, and non-tariff barriers, exposing domestic firms to international rivals so they must innovate and cut waste to survive while also lowering the cost of imported raw materials and machinery. Anti-monopoly competition laws prohibit price-fixing cartels and block anti-competitive mergers, keeping markets contestable so no dominant producer can restrict output or ignore efficiency. Together, sharper competitive discipline and cheaper production inputs raise economy-wide productive efficiency and factor quality, shifting Long-Run Aggregate Supply (`LRAS`) rightwards for non-inflationary potential growth.",
        markScheme: [
          {
            point: "Explains trade liberalisation: lowering tariffs/quotas intensifies global rivalry and cuts imported input/capital costs.",
            keywords: ["international rivals", "imported raw materials", "cut waste"],
          },
          {
            point: "Explains anti-monopoly laws: banning cartels and blocking anti-competitive mergers preserves contestable markets.",
            keywords: ["cartels", "mergers", "contestable"],
          },
          {
            point: "Links heightened productive efficiency and lower unit costs to a rightward shift in `LRAS` and non-inflationary growth.",
            keywords: ["productive efficiency", "non-inflationary potential", "lras"],
          },
        ],
        commonError:
          "Treating anti-monopoly legislation as an interventionist policy rather than a market-based competition policy, or overlooking how tariff cuts reduce firms' imported input costs.",
      },
      {
        id: "3b-macro-policies-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "supply-side-policies",
        marks: 4,
        question:
          "Explain why **supply-side policies** can permanently reduce the **natural rate of unemployment (`NRU`)** and strengthen **international export competitiveness**, whereas demand-side stimulus alone cannot.",
        hints: [
          "Distinguish cyclical unemployment (cured by `AD↑`) from structural and frictional unemployment (making up the `NRU`).",
          "Connect rightward shifts in `LRAS` to lower domestic average price levels (`PL₁ → PL₂`) and unit export costs.",
        ],
        modelAnswer:
          "Expansionary demand-side policies only cure cyclical (demand-deficient) unemployment; pushing `AD` beyond full-employment output (`Y_fe`) merely fuels demand-pull inflation without eliminating skills gaps or job-search friction, and higher domestic inflation actually erodes export price competitiveness. By contrast, supply-side measures such as vocational retraining, improved job-matching platforms, and flexible labour markets directly shrink structural and frictional unemployment, permanently lowering the natural rate of unemployment (`NRU`) as vertical `LRAS` shifts rightwards. Simultaneously, investments in modern ports, broadband, R&D, and competition cut firms' unit production costs and exert downward pressure on the domestic average price level (`PL₁ → PL₂`), making domestic goods cheaper and more attractive in global export markets.",
        markScheme: [
          {
            point: "Explains demand-side limit: `AD↑` addresses only cyclical unemployment and sparks inflation if pushed past `Y_fe`.",
            keywords: ["cyclical", "beyond full-employment", "demand-pull inflation"],
          },
          {
            point: "Explains how supply-side reforms directly lower structural and frictional unemployment, cutting `NRU` permanently.",
            keywords: ["structural and frictional", "vocational retraining", "job-matching"],
          },
          {
            point: "Explains how higher productivity, infrastructure, and competition reduce unit production costs and ease domestic `PL` (`LRAS` right).",
            keywords: ["unit production costs", "pl₁", "downward pressure"],
          },
          {
            point: "Connects lower domestic prices/costs to stronger international export price competitiveness (contrasted against AD inflation eroding exports).",
            keywords: ["erodes export", "global export markets", "more attractive"],
          },
        ],
        commonError:
          "Claiming that higher Aggregate Demand permanently eliminates structural unemployment, or failing to connect rightward `LRAS` shifts to downward pressure on domestic export prices.",
      },
      {
        id: "3b-macro-policies-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "supply-side-policies",
        marks: 4,
        question:
          "Following a decade of STEM education expansion and port modernisation, an economy's potential Real GDP (`Y_p`) rises from `$750 billion` to `$825 billion`. Calculate the percentage increase in potential output, and explain why inflation may temporarily **rise** during the construction phase before **falling** once completed.",
        hints: [
          "Compute `[(825 − 750) / 750] × 100%` using the initial `$750 billion` base.",
          "Contrast the short-run `AD` shift (`G↑` during construction) against the long-run `LRAS` shift once ports and skilled graduates enter production.",
        ],
        modelAnswer:
          "Potential Real GDP grows by `[($825bn − $750bn) / $750bn] × 100% = (75 / 750) × 100% = 10%`. During the construction and rollout phase, paying contractors, builders, and educators increases public expenditure (`G↑`), shifting Aggregate Demand rightwards (`AD₁ → AD₂`) long before new ports open or students graduate. If the economy already operates near capacity (`Y_p1`), extra bidding for scarce inputs generates temporary demand-pull inflation (`PL` rises). Once completed years later, faster container logistics and higher-skilled STEM graduates lower business unit costs and expand productive capacity by 10%, shifting `LRAS₁` rightwards to `LRAS₂` and easing long-run price pressure (`PL` falls or stabilises).",
        markScheme: [
          {
            point: "Calculates exact percentage increase in potential output: `[(825 − 750) / 750] × 100% = 10%`.",
            keywords: ["10%", "75 / 750"],
          },
          {
            point: "Explains short-run construction effect: higher `G` shifts `AD` rightwards before capacity comes online.",
            keywords: ["public expenditure", "before new ports", "ad₁"],
          },
          {
            point: "Explains why prices rise temporarily if operating near `Y_p1` (bidding for scarce inputs → demand-pull inflation).",
            keywords: ["scarce inputs", "temporary demand-pull", "near capacity"],
          },
          {
            point: "Explains long-run completion effect: lower logistics costs and skilled labour shift `LRAS` rightwards, easing price pressure.",
            keywords: ["lras₁", "lras₂", "unit costs"],
          },
        ],
        commonError:
          "Dividing `$75bn` by the *new* `$825bn` GDP (`9.09%`) instead of the initial `$750bn`, or claiming supply-side projects have zero short-run impact on `AD`.",
      },
      {
        id: "3b-macro-policies-p4-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "supply-side-policies",
        marks: 6,
        question:
          "Evaluate the macroeconomic effectiveness and stakeholder trade-offs of **market-based labour-market reforms** (such as cutting unemployment benefits, weakening trade unions, and lowering minimum wages), referring to real-world evidence such as **Germany's Hartz reforms** or **Denmark's flexicurity model**.",
        hints: [
          "Analyse the efficiency upside: flexible wages, lower hiring costs, faster job acceptance, lower `NRU`, and low budgetary cost — citing Germany's Hartz reforms (~11% to <4%).",
          "Evaluate severe drawbacks: wider Gini inequality, working poverty, weaker short-run `C` in slumps, and contrast with Denmark's hybrid flexicurity model.",
        ],
        modelAnswer:
          "Market-based labour reforms aim to raise wage flexibility, cut firm hiring costs, and sharpen job-search incentives, shifting `LRAS` rightwards with minimal direct public expenditure. Real-world evidence from Germany's Hartz reforms (2003–2005) — which shortened unemployment benefit durations and expanded flexible 'mini-jobs' — shows structural unemployment falling dramatically from roughly 11% to under 4% over the following decade, bolstering industrial competitiveness. However, these reforms impose steep stakeholder and equity trade-offs: weakening trade unions, trimming welfare safety nets, and cutting minimum wages reduce low-skilled workers' bargaining power and real earnings, expanding low-wage precarious jobs and widening the Gini coefficient (a key criticism of Germany's post-Hartz labour market). Moreover, cutting wages and benefits during a cyclical downturn depresses household consumption (`C↓`), potentially worsening a Keynesian recession. Consequently, pure deregulation rarely balances efficiency and equity well; hybrid strategies like Denmark's 'flexicurity' model — pairing flexible hiring and firing with generous temporary unemployment insurance and active state retraining — often achieve lower `NRU` with far less social hardship.",
        markScheme: [
          {
            point: "Explains efficiency/supply-side rationale: greater wage flexibility, lower firm labour costs, stronger work incentives, and low fiscal cost.",
            keywords: ["wage flexibility", "hiring costs", "minimal direct public"],
          },
          {
            point: "Cites accurate real-world success evidence (e.g. Germany's 2003–2005 Hartz reforms lowering structural unemployment from ~11% to <4%).",
            keywords: ["hartz", "11%", "under 4%"],
          },
          {
            point: "Evaluates equity trade-off: lower bargaining power, working poverty/precarious low-wage jobs, and wider Gini inequality.",
            keywords: ["gini coefficient", "precarious", "bargaining power"],
          },
          {
            point: "Notes macroeconomic downside during slumps: lower wages/benefits shrink disposable income and depress short-run `C`.",
            keywords: ["depresses household consumption", "keynesian recession"],
          },
          {
            point: "Contrasts pure market-based deregulation with a hybrid approach such as Denmark's 'flexicurity' (flexibility + welfare + retraining).",
            keywords: ["flexicurity", "temporary unemployment insurance", "active state retraining"],
          },
          {
            point: "Reaches balanced judgement weighing `NRU`/competitiveness gains against equity damage and endorsing blended reform.",
            keywords: ["social hardship", "balances efficiency"],
          },
        ],
        commonError:
          "Evaluating labour-market reforms exclusively through unemployment rates while neglecting equity (Gini), short-run `AD` contraction, or specific real-world examples.",
      },
      {
        id: "3b-macro-policies-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Discuss",
        guideRef: "fiscal-policy-budgets",
        marks: 6,
        question:
          "Using real-world examples such as the **UK September 2022 'Mini-Budget'** and **2020 COVID-19 policy responses**, discuss why macroeconomic stability relies on **coordination** between fiscal policy and monetary policy.",
        hints: [
          "Contrast a *clashing* mix (UK 2022: unfunded tax cuts expanding `AD` while Bank of England hiked rates during 9%+ CPI → gilt yield spike & mortgage shock).",
          "Contrast a *coordinated* mix (2020 COVID-19: US CARES Act / UK Furlough backed by near-zero rates & QE preventing crowding out), while noting limits such as post-crisis inflation and central-bank independence boundaries.",
        ],
        modelAnswer:
          "Because fiscal policy (run by elected finance ministries) and monetary policy (run by independent central banks) both steer Aggregate Demand and interest rates, poor coordination can destabilise markets severely. When the UK government unveiled £45 billion of unfunded tax cuts in September 2022 while CPI exceeded 9% and the Bank of England was raising rates to fight inflation, expansionary fiscal policy clashed directly with contractionary monetary policy. Bond investors demanded sharply higher sovereign gilt yields, triggering financial crowding out, pension-fund stress, and spiking household mortgage rates that forced policy reversal. Conversely, strong coordination amplifies stability during crises: in 2020 during COVID-19, emergency fiscal support (the $2.2 trillion US CARES Act and UK Furlough Scheme) worked alongside central-bank near-zero rates and Quantitative Easing, keeping sovereign borrowing yields low so large deficits avoided crowding out private spending and averted depression. Yet excessive joint stimulus also carries risks — prolonged fiscal–monetary accommodation contributed to surging inflation in 2021–2022 and higher Debt-to-GDP ratios — and coordination must never compromise central-bank operational independence. Overall, aligning fiscal and monetary stances in the same cyclical direction prevents disruptive yield shocks while preserving anti-inflation credibility.",
        markScheme: [
          {
            point: "Explains why coordination matters: both fiscal and monetary policies steer `AD` and sovereign interest rates simultaneously.",
            keywords: ["steer aggregate demand", "destabilise markets"],
          },
          {
            point: "Analyses UK September 2022 clash: £45bn unfunded expansionary tax cuts conflicting with BoE rate hikes during 9%+ CPI.",
            keywords: ["£45 billion", "clashed directly", "9%"],
          },
          {
            point: "Explains financial fallout of policy conflict: surging sovereign gilt yields, crowding out, and spiking mortgage rates.",
            keywords: ["gilt yields", "mortgage rates", "financial crowding out"],
          },
          {
            point: "Analyses 2020 COVID-19 synergy: US CARES Act / UK Furlough paired with near-zero rates & QE kept yields low and avoided crowding out.",
            keywords: ["cares act", "furlough", "averted depression"],
          },
          {
            point: "Evaluates risks/limits of over-coordination: post-crisis 2021–2022 inflation, high Debt-to-GDP, and protecting central-bank independence.",
            keywords: ["2021–2022", "operational independence", "debt-to-gdp"],
          },
          {
            point: "Concludes with a balanced judgement: cyclical alignment avoids yield shocks while safeguarding independent inflation credibility.",
            keywords: ["same cyclical direction", "yield shocks"],
          },
        ],
        commonError:
          "Suggesting the government should abolish central-bank independence to force coordination, rather than preserving operational independence while keeping fiscal budgets consistent with the inflation target.",
      },
    ],
  },
];
