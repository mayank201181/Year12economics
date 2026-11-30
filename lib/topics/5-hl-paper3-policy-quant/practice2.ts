import type { MarkBand, Paper } from "../../types.ts";

const BANDS_6: MarkBand[] = [
  {
    band: "0",
    marks: [0, 0],
    descriptor: "The response does not reach a standard described by the descriptors below.",
  },
  {
    band: "1–2",
    marks: [1, 2],
    descriptor:
      "Limited understanding of the quantitative or policy mechanism; assertions are made without economic transmission or analytical depth.",
    indicators: [
      "States a direction of change or generic point without explaining the underlying causal chain or model.",
    ],
  },
  {
    band: "3–4",
    marks: [3, 4],
    descriptor:
      "Sound explanation of the relevant economic theory and quantitative relationships, though evaluation or synthesis of constraints is partial.",
    indicators: [
      "Accurately traces economic mechanisms and numerical logic with clear Paper 3 terminology.",
    ],
  },
  {
    band: "5–6",
    marks: [5, 6],
    descriptor:
      "Thorough, well-structured analysis integrating exact quantitative/diagrammatic logic with balanced evaluation of trade-offs, assumptions, and constraints.",
    indicators: [
      "Explicitly weighs competing mechanisms, lags, elasticities, fiscal/external constraints, and stakeholder impacts to reach a reasoned judgement.",
    ],
  },
];

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Micro & Macro Quantitative Interpretation & Policy (10 Qs)
  // ===========================================================================
  {
    id: "5-hl-paper3-policy-quant-p3",
    title: "Written Paper 3: Micro & Macro Quantitative Interpretation & Policy",
    level: "HL",
    questions: [
      {
        id: "5-hl-paper3-policy-quant-p3-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "p3-micro-quantitative",
        marks: 2,
        question:
          "Using inverse supply algebra, explain why imposing a specific indirect tax {{t}} changes linear supply {{Q_s = c + dP}} to {{Q_s' = c + d(P - t)}} rather than {{Q_s' = (c - t) + dP}}. [2 marks]",
        modelAnswer:
          "Inverting the supply curve expresses marginal cost in the price direction as P = −c/d + (1/d)Q; levying a per-unit tax raises marginal cost vertically by t at every output level, giving P = −c/d + t + (1/d)Q. Rearranging back for quantity produces Qs' = c + d(P − t) = (c − dt) + dP, so the constant shifts by −dt because producers receive only (P − t), whereas subtracting t directly from c merely moves the curve horizontally leftward by t units instead of upward by $t.",
        markScheme: [
          {
            point:
              "Inverts supply to P = −c/d + (1/d)Q and shows a specific tax shifts marginal cost vertically upward by +t (producers keep P − t).",
            keywords: ["marginal cost", "vertically", "inverting", "p - t"],
          },
          {
            point:
              "Shows rearranging back shifts the constant term by −dt (not −t), noting that subtracting t from c wrongly shifts quantity horizontally.",
            keywords: ["-dt", "horizontally", "c - dt"],
          },
        ],
        hints: [
          "Solve Qs = c + dP for P first so you can add +t vertically to marginal cost.",
          "Rearrange your vertical-shifted equation back to Qs' and compare the constant change (−dt) against −t.",
        ],
        commonError:
          "Subtracting t straight from constant c (writing c − t + dP), which shifts the quantity axis horizontally instead of shifting the price axis vertically by $t.",
        strategy: "Prove the P-direction shift algebraically via inverse marginal-cost form",
      },
      {
        id: "5-hl-paper3-policy-quant-p3-q02",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "p3-micro-quantitative",
        marks: 2,
        question:
          "Explain why equilibrium **producer surplus** forms a **trapezoid** rather than a triangle whenever a linear supply curve {{Q_s = c + dP}} has a strictly positive constant {{c > 0}}. [2 marks]",
        modelAnswer:
          "When c is positive, setting P = 0 shows the supply curve cuts the horizontal quantity axis at Q = c rather than the vertical price axis, meaning those first c units have a zero minimum acceptable price and generate a full rectangular surplus of c × Pe. Adding this base rectangle to the right-angled triangular surplus above the upward-sloping supply segment from c to Qe creates a trapezoid of total area 1/2 × (c + Qe) × Pe.",
        markScheme: [
          {
            point:
              "Identifies that setting P = 0 puts the horizontal axis intercept at Q = c, creating a rectangular base surplus of c × Pe on the first c units.",
            keywords: ["horizontal quantity axis", "rectangular", "base rectangle", "zero minimum"],
          },
          {
            point:
              "Combines the base rectangle with the upper triangle between c and Qe to yield trapezoid area 1/2 × (c + Qe) × Pe.",
            keywords: ["1/2", "c + qe", "trapezoid of total area", "triangular surplus"],
          },
        ],
        hints: [
          "Check where Qs = c + dP meets the axes when P = 0 and c > 0.",
          "Decompose the shaded area below Pe and above supply into a rectangle (0 to c) plus a triangle (c to Qe).",
        ],
        commonError:
          "Blindly applying the triangle formula 1/2 × Qe × Pe when c > 0, which omits the entire rectangular producer surplus on units 0 through c.",
        strategy: "Always check the sign of constant c before selecting triangle vs trapezoid PS",
      },
      {
        id: "5-hl-paper3-policy-quant-p3-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        marks: 4,
        question:
          "A bottled-water market is modelled by {{Q_d = 200 - 4P}} and {{Q_s = -40 + 8P}} ({{Q}} in thousands of bottles, {{P}} in $; initial {{P_e = $20}}, {{Q_e = 120}} thousand). Showing full working for a **$6 per-bottle subsidy** to producers, calculate: (a) the post-subsidy supply equation, (b) consumer price {{P_c}} and producer price {{P_p}}, (c) total government subsidy expenditure, and (d) overproduction deadweight welfare loss. [4 marks]",
        modelAnswer:
          "(a) Because firms receive (P + 6) per bottle, substituting into supply gives Qs' = −40 + 8(P + 6) = −40 + 8P + 48 = 8 + 8P. (b) Equating 200 − 4Pc = 8 + 8Pc yields 12Pc = 192, so consumer price falls to Pc = $16 and producers receive Pp = $16 + $6 = $22, while expanded output reaches Qsub = 200 − 4(16) = 136 thousand bottles (verified by 8 + 8[16] = 136). (c) Total treasury subsidy outlay equals $6 × 136 thousand = $816 thousand. (d) Assuming no positive externalities, overproduction deadweight loss equals the triangle 1/2 × $6 × (136 − 120) thousand = $48 thousand.",
        markScheme: [
          {
            point: "Correctly derives post-subsidy supply Qs' = 8 + 8P via substituting (P + 6).",
            keywords: ["8 + 8p", "p + 6"],
          },
          {
            point: "Solves accurately for Pc = $16, Pp = $22, and Qsub = 136 thousand bottles.",
            keywords: ["$16", "$22", "136"],
          },
          {
            point: "Calculates government subsidy expenditure = $6 × 136k = $816 thousand.",
            keywords: ["$816", "816 thousand"],
          },
          {
            point: "Calculates overproduction deadweight loss = 1/2 × $6 × 16k = $48 thousand.",
            keywords: ["$48", "48 thousand"],
          },
        ],
        hints: [
          "Replace P with (P + 6) in Qs = −40 + 8P to get the shifted supply equation before equating to Qd.",
          "Multiply the $6 subsidy by the NEW expanded quantity (Qsub), and apply 1/2 × s × (Qsub − Qe) for DWL.",
        ],
        commonError:
          "Multiplying the $6 subsidy by the original quantity (120k → $720k) instead of the new expanded quantity (136k → $816k), or forgetting the $ thousand scale.",
        strategy: "Execute the four-step linear subsidy chain cleanly and retain exact scale units",
      },
      {
        id: "5-hl-paper3-policy-quant-p3-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "p3-micro-quantitative",
        marks: 4,
        question:
          "A perfectly competitive manufacturer faces a market price of **$16**. At its {{MC = MR}} output of **80 units**, {{AC = $21}} and {{AVC = $14}}. Explain quantitatively why continuing to operate in the short run minimises losses compared with shutting down immediately, and state the price rule that tells the firm when to shut down. [4 marks]",
        modelAnswer:
          "First, fixed costs are sunk in the short run and equal TFC = (AC − AVC) × Q = ($21 − $14) × 80 = $560; shutting down immediately forces the manufacturer to suffer this entire $560 loss with zero revenue. By continuing to produce 80 units at P = $16, total revenue ($1,280) exceeds total variable cost ($1,120) by $160 ($2 per unit), contributing $160 toward fixed overheads. This shrinks the firm's economic loss from $560 down to (P − AC) × Q = −$400 ($1,280 − $1,680). Therefore, the firm should only shut down in the short run if market price drops below average variable cost, strictly below minimum AVC (where TR < TVC at every output and operating adds uncovered variable losses on top of fixed costs). Because MC ($16) exceeds AVC ($14) at 80 units, AVC is already rising there, so minimum AVC, the exact shut-down price, lies somewhat below $14.",
        markScheme: [
          {
            point: "Computes sunk total fixed cost TFC = ($21 − $14) × 80 = $560 as the immediate shut-down loss.",
            keywords: ["$560", "sunk"],
          },
          {
            point: "Shows TR ($1,280) exceeds TVC ($1,120), generating a $160 ($2/unit) contribution toward fixed costs.",
            keywords: ["$1,280", "$1,120", "$160", "contribution"],
          },
          {
            point: "Demonstrates that operating limits total short-run loss to $400 rather than $560.",
            keywords: ["-$400", "$400"],
          },
          {
            point: "Identifies the short-run shut-down rule as P < AVC (price below minimum AVC, which here lies below $14), where TR < TVC.",
            keywords: ["below average variable cost", "tr < tvc", "p < avc", "minimum avc"],
          },
        ],
        hints: [
          "Calculate TFC = (AC − AVC) × Q to find how much the firm still loses if output drops to zero.",
          "Compare the shut-down loss ($560) against the operating loss (P − AC) × Q, and link the rule to P vs AVC.",
        ],
        commonError:
          "Recommending immediate shut-down whenever P < AC ($16 < $21), falsely assuming a shut-down firm escapes its sunk short-run fixed costs.",
        strategy: "Always compare short-run operating loss against unavoidable TFC using P ≥ AVC",
      },
      {
        id: "5-hl-paper3-policy-quant-p3-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "p3-micro-quantitative",
        marks: 4,
        question:
          "Explain why an imperfectly competitive firm shifting from **profit maximisation ({{MC = MR}})** to **revenue maximisation ({{MR = 0}})** expands output and lowers price while sacrificing abnormal profit, and explain one strategic reason managers might choose this objective. [4 marks]",
        modelAnswer:
          "For a firm facing a downward-sloping demand curve with positive marginal cost, profit maximisation occurs where MC = MR while MR is still strictly positive. Expanding output beyond that point until MR reaches zero moves down the demand curve, increasing quantity sold and lowering selling price so total revenue peaks. However, because every additional unit produced between the MC = MR output and the MR = 0 output incurs marginal cost exceeding marginal revenue (MC > MR), each extra unit trims net earnings and reduces abnormal profit below its peak. Managers may nevertheless pursue sales-revenue maximisation under principal–agent separation because executive bonuses, corporate prestige, market-share dominance, or deterrence of rival entry often scale closely with turnover rather than pure shareholder profit.",
        markScheme: [
          {
            point: "Explains that since MC > 0, MR is still positive at MC = MR, so reaching MR = 0 requires expanding output further.",
            keywords: ["positive marginal cost", "strictly positive", "reaches zero"],
          },
          {
            point: "Links higher output along downward-sloping demand to a lower selling price and peak total revenue.",
            keywords: ["downward-sloping", "total revenue peaks", "lower selling price", "lowering selling price"],
          },
          {
            point: "Proves why abnormal profit falls: over the expanded range, MC exceeds MR so extra units erode net profit.",
            keywords: ["mc > mr", "marginal cost exceeding marginal revenue", "erode", "trims net earnings"],
          },
          {
            point: "Explains a valid strategic motive (principal–agent executive pay tied to turnover, market-share growth, or entry deterrence).",
            keywords: ["principal-agent", "executive bonuses", "market-share", "deterrence"],
          },
        ],
        hints: [
          "Compare the horizontal output positions of MC = MR (where MR > 0) and MR = 0 on a monopoly diagram.",
          "Explain what happens to profit on each extra unit when MC > MR, then give one managerial motive such as executive incentives or market share.",
        ],
        commonError:
          "Claiming that maximising total revenue also maximises profit, which is only true in the unrealistic special case where marginal cost equals zero.",
        strategy: "Contrast MC = MR against MR = 0 using marginal comparisons and managerial incentives",
      },
      {
        id: "5-hl-paper3-policy-quant-p3-q06",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "p3-macro-quantitative",
        marks: 3,
        question:
          "Using a concrete numerical illustration (such as CPI rising from **120** to **126**), explain why subtracting raw CPI index points misstates annual inflation whenever the starting year is not the base year. [3 marks]",
        modelAnswer:
          "Annual inflation measures the percentage rise in the price level relative to the immediately preceding period's cost of living: [(CPI2 − CPI1) / CPI1] × 100%. When CPI climbs from 120 to 126, the 6-point gain is divided by the starting index of 120 rather than 100, giving (6 / 120) × 100 = 5.0% true inflation. Taking raw index differences (126 − 120 = 6.0%) implicitly treats the denominator as 100, which works only when starting from the base year itself and systematically overstates inflation whenever prior cumulative inflation has lifted CPI above 100.",
        markScheme: [
          {
            point: "States exact inflation formula [(CPI2 − CPI1) / CPI1] × 100% anchored to the initial period's index.",
            keywords: ["cpi2 - cpi1", "immediately preceding", "starting index"],
          },
          {
            point: "Computes the exact numerical contrast: (6 / 120) × 100 = 5.0% versus raw subtraction 6.0%.",
            keywords: ["5.0%", "6 / 120", "6.0%"],
          },
          {
            point: "Explains that raw subtraction implicitly uses denominator 100, overstating inflation whenever CPI1 > 100.",
            keywords: ["denominator as 100", "overstates inflation", "above 100"],
          },
        ],
        hints: [
          "Write down the exact percentage-change formula with CPI1 in the denominator.",
          "Contrast 5.0% against 6.0% and explain why denominator 100 fails once CPI has moved past the base year.",
        ],
        commonError:
          "Treating index-point differences (e.g. 126 − 120 = 6) as percentage inflation without dividing by the starting year's CPI.",
        strategy: "Always show the explicit non-base denominator in CPI inflation proofs",
      },
      {
        id: "5-hl-paper3-policy-quant-p3-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "p3-macro-quantitative",
        marks: 4,
        question:
          "Explain why a flat-rate **Value Added Tax (VAT/GST)** is classified as **regressive** even though all consumers pay the exact same statutory percentage at checkout, supporting your explanation with an original numerical example and one corrective policy adjustment. [4 marks]",
        modelAnswer:
          "Tax equity classification depends on tax paid as a proportion of gross income rather than the statutory checkout rate or total dollars paid. Lower-income households exhibit a much higher average propensity to consume (APC) because necessities absorb almost all of their pay, whereas affluent households save a large fraction of earnings untaxed by VAT. For instance, under a flat 10% VAT, a family earning $20,000 that spends $18,000 pays $1,800 (9.0% of gross income), whereas a household earning $100,000 that spends $50,000 pays $5,000 (only 5.0% of gross income) — confirming the effective burden falls as income rises. Governments can mitigate this regressivity by zero-rating essential groceries and medicines or funding targeted lump-sum cash rebates for low-income families.",
        markScheme: [
          {
            point: "Clarifies that regressivity is judged by indirect tax paid as a percentage of gross income, not statutory rate or raw dollars.",
            keywords: ["proportion of gross income", "percentage of gross income", "statutory checkout rate"],
          },
          {
            point: "Links regressivity to higher Average Propensity to Consume (APC) among lower-income households vs higher saving among wealthier earners.",
            keywords: ["average propensity to consume", "apc", "save a large fraction"],
          },
          {
            point: "Provides an accurate numerical comparison showing a strictly higher % of gross income paid by the poorer household (e.g. 9.0% vs 5.0%).",
            keywords: ["9.0%", "5.0%", "$1,800", "$5,000"],
          },
          {
            point: "Proposes a valid equity mitigator such as zero-rating staple essentials or targeted low-income transfers/rebates.",
            keywords: ["zero-rating", "cash rebates", "essential groceries", "lump-sum"],
          },
        ],
        hints: [
          "Anchor your argument in Average Propensity to Consume (APC) and tax paid divided by gross income.",
          "Build a clean two-household 10% VAT calculation and finish with one realistic equity mitigator.",
        ],
        commonError:
          "Calling a flat 10% VAT proportional because every shopper sees the same 10% rate on the receipt, or progressive because wealthy households pay more total dollars.",
        strategy: "Connect APC + two-household arithmetic + a targeted Paper 3 equity fix",
      },
      {
        id: "5-hl-paper3-policy-quant-p3-q08",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "p3-macro-quantitative",
        marks: 4,
        question:
          "Using an original numerical illustration, explain how **discouraged workers** artificially lower the official unemployment rate during a prolonged downturn, and explain why Paper 3 analysts examine the **labour-force participation rate (LFPR)** alongside unemployment. [4 marks]",
        modelAnswer:
          "Official labour statistics count a working-age person as unemployed only if they are actively seeking work. When discouraged job-seekers abandon their search, they drop out of BOTH the unemployed numerator and the labour-force denominator. Because the same number is subtracted from a smaller numerator and a much larger denominator, the measured ratio declines: for example, if 100,000 workers leave an economy with 600,000 unemployed out of a 6.0 million labour force (10.0%), measured unemployment drops to 500,000 / 5.9 million = 8.47% despite zero new jobs being created. Examining LFPR (Labour Force / Working-Age Population) alongside the headline rate exposes this hidden labour-market slack: a falling LFPR reveals that lower headline unemployment reflects labour-force exit rather than genuine hiring recovery.",
        markScheme: [
          {
            point: "Explains that discouraged workers stop actively searching and therefore exit BOTH the unemployed count and the labour force.",
            keywords: ["actively seeking", "both the unemployed", "numerator", "denominator"],
          },
          {
            point: "Explains why subtracting equally from smaller numerator and larger denominator mathematically pulls the ratio down.",
            keywords: ["smaller numerator", "larger denominator", "ratio declines"],
          },
          {
            point: "Illustrates accurately with numbers (e.g. 600k / 6.0m = 10.0% falling to 500k / 5.9m = 8.47% with zero hiring).",
            keywords: ["8.47%", "5.9 million", "zero new jobs"],
          },
          {
            point: "Explains how tracking a declining LFPR distinguishes discouraged-worker exits from true employment expansion.",
            keywords: ["hidden labour-market slack", "falling lfpr", "labour-force exit", "working-age population"],
          },
        ],
        hints: [
          "Show how discouraged workers affect BOTH the numerator (Unemployed) and denominator (Labour Force).",
          "Pick clean numbers (e.g. 600k out of 6.0m losing 100k) and connect directly to LFPR = Labour Force / Working-Age Population.",
        ],
        commonError:
          "Keeping the labour-force denominator fixed when discouraged workers leave, or assuming a falling unemployment rate automatically proves employment rose.",
        strategy: "Pair exact numerator/denominator algebra with LFPR diagnostic interpretation",
      },
      {
        id: "5-hl-paper3-policy-quant-p3-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "p3-macro-quantitative",
        marks: 6,
        markbands: BANDS_6,
        question:
          "Evaluate the usefulness of **Real GDP per capita growth** as the primary quantitative indicator for assessing improvements in a country's living standards on HL Paper 3. [6 marks]",
        modelAnswer:
          "Real GDP per capita growth provides an essential starting point for measuring material living standards because deflating Nominal GDP by the GDP deflator strips out pure price-level inflation, while dividing by population adjusts for demographic expansion to capture average real output and income per resident. Rising Real GDP per capita typically correlates with stronger tax capacity to fund schools, clinics, and sanitation, and offers standardised cross-country comparability across time.\n\nHowever, relying exclusively on Real GDP per capita suffers severe analytical blind spots. First, as a mean figure, it hides income inequality: rapid growth concentrated among top earners can coexist with a rising Gini coefficient and stagnant median wages. Second, national accounts exclude non-market activity — such as unpaid domestic caregiving, informal-sector output, and leisure hours — potentially understating welfare in developing nations or overstating gains achieved through gruelling overtime. Third, GDP counts defensive outlays and ignores negative externalities such as air pollution and resource depletion, while treating military hardware identically to healthcare or clean water.\n\nOverall, Real GDP per capita growth remains indispensable for tracking average material capacity on Paper 3, yet sound policy evaluation must pair it with distributional metrics (Gini, quintile shares), composite human-development indicators (HDI), and environmental sustainability data.",
        markScheme: [
          {
            point: "Explains core strength: deflating removes price inflation and dividing by population tracks average real output/income per resident.",
            keywords: ["strips out", "demographic expansion", "gdp deflator", "average real output"],
          },
          {
            point: "Notes practical usefulness: correlates with fiscal capacity for public services and enables standardised comparisons across time/countries.",
            keywords: ["standardised", "tax capacity", "comparability"],
          },
          {
            point: "Evaluates distributional blind spot: mean growth hides worsening income inequality (Gini / stagnant median wages).",
            keywords: ["income inequality", "gini", "median wages"],
          },
          {
            point: "Evaluates measurement omissions: excludes unpaid care work, informal-sector output, and leisure quality.",
            keywords: ["unpaid", "informal-sector", "leisure"],
          },
          {
            point: "Evaluates externalities and composition of output (environmental degradation, resource depletion, military vs healthcare).",
            keywords: ["negative externalities", "resource depletion", "composition", "military"],
          },
          {
            point: "Reaches a balanced reasoned judgement advocating pairing Real GDP per capita with Gini, HDI, and sustainability metrics.",
            keywords: ["indispensable", "hdi", "sustainability"],
          },
        ],
        hints: [
          "Start with WHY economists convert Nominal GDP → Real GDP → Real GDP per capita (two concrete distortions removed).",
          "Develop 3 distinct limitations (distribution/Gini, non-market/informal/leisure, externalities/output composition) and finish with a balanced verdict.",
        ],
        commonError:
          "Listing only limitations without first explaining why deflating and adjusting for population makes Real GDP per capita far superior to Nominal GDP.",
        strategy: "Balance precision strengths against distribution, non-market, and sustainability limits",
      },
      {
        id: "5-hl-paper3-policy-quant-p3-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Discuss",
        guideRef: "p3-ten-mark-policy",
        marks: 6,
        markbands: BANDS_6,
        question:
          "Discuss the relative merits of closing a recessionary deflationary gap through a **direct public-infrastructure spending injection ({{Delta G}})** versus an **equivalent lump-sum personal income tax cut ({{Delta T}})** in an open economy. [6 marks]",
        modelAnswer:
          "Algebraically, direct government spending delivers a strictly larger Aggregate Demand shift per treasury dollar than an equivalent tax cut. Every dollar of ΔG enters domestic demand immediately in round one, generating a full k × ΔG expansion (where k = 1 / [MPS + MPT + MPM]). By contrast, when households receive a lump-sum tax cut ΔT, they immediately leak fraction MPW into savings, taxes, and imports, injecting only MPCd × ΔT in round one and achieving a smaller total AD impact of k × MPCd × ΔT. Furthermore, channelling ΔG into productive grids, transport, or technical training expands long-run productive capacity (shifting LRAS rightwards) alongside short-run AD.\n\nNonetheless, personal income tax cuts carry major operational advantages. Infrastructure outlays face lengthy 12–36 month planning, tendering, and construction lags — risking arriving after the economy has already recovered and stoking demand-pull inflation — whereas payroll tax cuts reach household paychecks within weeks and avoid public procurement waste. Moreover, in an open economy with high MPM or tight bond markets, large debt-financed infrastructure packages can leak heavily into imported machinery (shrinking realised k) and trigger partial interest-rate crowding out, whereas tax cuts targeted toward lower-income brackets (with high MPCd) narrow the multiplier gap substantially.\n\nIn conclusion, direct capital spending dominates when the economy faces a deep, prolonged slump with low public debt and clear infrastructure bottlenecks, whereas targeted low-income tax relief is preferable when rapid short-run cushioning is the top priority.",
        markScheme: [
          {
            point: "Contrasts multiplier algebra: ΔG injects 100% in round one (k × ΔG), whereas ΔT leaks MPW immediately so AD rises only by k × MPCd × ΔT.",
            keywords: ["round one", "mpcd", "strictly larger"],
          },
          {
            point: "Identifies supply-side advantage of productive infrastructure ΔG shifting LRAS rightwards alongside AD.",
            keywords: ["lras rightwards", "productive capacity", "transport"],
          },
          {
            point: "Contrasts implementation time lags: 12–36 month infrastructure delays vs fast-acting payroll tax cuts avoiding procurement waste.",
            keywords: ["tendering", "construction lags", "paychecks", "procurement"],
          },
          {
            point: "Evaluates open-economy leakages (imported capital goods lifting MPM) and bond-market crowding out.",
            keywords: ["imported machinery", "crowding out", "shrinking realised k"],
          },
          {
            point: "Notes how targeting tax cuts toward lower-income households (higher MPCd) reduces round-one leakage.",
            keywords: ["lower-income brackets", "high mpcd", "narrow the multiplier gap"],
          },
          {
            point: "Delivers a contextual judgement linking choice to slump depth, debt headroom, and urgency of short-run relief.",
            keywords: ["in conclusion", "slump", "bottlenecks", "short-run cushioning"],
          },
        ],
        hints: [
          "Anchor paragraph 1 in the exact Paper 3 multiplier difference between k × ΔG and k × MPCd × ΔT plus LRAS benefits.",
          "Weigh construction lags, procurement risk, import leakages, crowding out, and targeted low-income MPCd before concluding.",
        ],
        commonError:
          "Claiming that a $10 billion tax cut and a $10 billion government spending rise produce identical $10bn × k shifts in Aggregate Demand.",
        strategy: "Synthesise multiplier algebra directly with SLAP lags, leakages, and LRAS effects",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Global Trade, Forex-BoP & D-A-T-E-C Policy Synthesis (10 Qs)
  // ===========================================================================
  {
    id: "5-hl-paper3-policy-quant-p4",
    title: "Written Paper 4: Global Trade, Forex-BoP & D-A-T-E-C Policy Synthesis",
    level: "HL",
    questions: [
      {
        id: "5-hl-paper3-policy-quant-p4-q01",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Distinguish",
        guideRef: "p3-global-quantitative",
        marks: 2,
        question:
          "Distinguish between calculating the opportunity cost of **1 unit of Good X** from an **output table** versus an **input (labour-hours) table**. [2 marks]",
        modelAnswer:
          "An output table lists maximum quantities producible with a fixed bundle of resources, so producing 1 extra unit of Good X sacrifices Max Y / Max X units of Good Y (other good divided by target good). By contrast, an input table specifies the labour hours needed per single unit, so diverting Hours(X) to make 1 unit of X foregoes Hours(X) / Hours(Y) units of Good Y (target good's input divided by the other good's input).",
        markScheme: [
          {
            point: "Defines output-table rule correctly: OC(1 X) = Max Y / Max X (other good ÷ target good).",
            keywords: ["max y / max x", "fixed bundle", "other good divided by"],
          },
          {
            point: "Defines input-table rule correctly: OC(1 X) = Hours(X) / Hours(Y) (hours for X ÷ hours for Y).",
            keywords: ["hours(x) / hours(y)", "target good's input", "diverting"],
          },
        ],
        hints: [
          "State the exact numerator and denominator for an output table (maximum units produced).",
          "Invert the ratio logic carefully for an input table (hours required per single unit).",
        ],
        commonError:
          "Using Max Y / Max X automatically on an input labour-hours table, which flips both countries' opportunity costs upside down and reverses comparative advantage.",
        strategy: "Always check table headers ('max output' vs 'hours per unit') before dividing",
      },
      {
        id: "5-hl-paper3-policy-quant-p4-q02",
        kind: "written",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Explain",
        guideRef: "p3-global-quantitative",
        marks: 3,
        question:
          "Explain why mutually beneficial **Terms of Trade (ToT)** between two specialising countries must lie strictly **between** their two domestic opportunity costs. [3 marks]",
        modelAnswer:
          "For trade to lift both nations beyond their domestic production possibilities curves, the exporter of Good X must obtain strictly more units of Good Y per unit of X from abroad than it could produce by shifting resources at home (ToT > exporter's domestic opportunity cost). Simultaneously, the importer of Good X will only buy from abroad if it pays strictly fewer units of Good Y per unit of X than its own internal sacrifice (ToT < importer's domestic opportunity cost). If the exchange ratio hits either endpoint exactly, one country gains zero surplus over autarky, so strict mutual gains require an exchange ratio inside the open interval between both domestic opportunity costs.",
        markScheme: [
          {
            point: "Explains the lower bound: exporter of X must receive strictly MORE Y per X than its own domestic opportunity cost.",
            keywords: ["strictly more", "exporter", "domestic opportunity cost"],
          },
          {
            point: "Explains the upper bound: importer of X must pay strictly FEWER Y per X than its own internal production cost.",
            keywords: ["strictly fewer", "importer", "internal sacrifice"],
          },
          {
            point: "Notes why hitting either boundary fails strict mutual gain (one trading partner captures zero surplus over autarky).",
            keywords: ["endpoint", "zero surplus", "autarky", "open interval"],
          },
        ],
        hints: [
          "Check the minimum price acceptable to the exporter and the maximum price acceptable to the importer.",
          "Explain what happens if the Terms of Trade equals one country's domestic opportunity cost exactly.",
        ],
        commonError:
          "Treating boundary ratios (equal to one country's opportunity cost) as strictly mutually beneficial, or checking only the exporter's gain while forgetting the importer.",
        strategy: "Verify BOTH inequalities: OC_exporter < ToT < OC_importer",
      },
      {
        id: "5-hl-paper3-policy-quant-p4-q03",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "p3-global-quantitative",
        marks: 4,
        question:
          "With reference to tariff welfare areas **a, b, c, and d** (from world price {{P_w}} to {{P_w + t}}), explain why an import tariff generates **two separate deadweight welfare loss triangles** and verify how total Consumer Surplus loss splits across all four areas. [4 marks]",
        modelAnswer:
          "Raising domestic price from Pw to Pw + t expands domestic supply from Q1 to Q3 and cuts domestic demand from Q2 to Q4. First, between Q1 and Q3, domestic supply lies above Pw, meaning high-cost local producers consume scarce resources exceeding the world price to replace cheaper imports — generating production inefficiency deadweight loss triangle b = 1/2(Q3 − Q1)t. Second, between Q4 and Q2, domestic demand lies above Pw, pricing out consumers whose marginal benefit exceeded the true world cost — creating consumption welfare loss triangle d = 1/2(Q2 − Q4)t. Meanwhile, total Consumer Surplus loss forms the full trapezoid 1/2(Q2 + Q4)t, which breaks down cleanly into domestic producer surplus gain a = 1/2(Q1 + Q3)t, government tariff revenue c = (Q4 − Q3)t, and unrecovered deadweight losses b + d (so CS Loss = a + b + c + d).",
        markScheme: [
          {
            point: "Explains production DWL triangle b = 1/2(Q3 − Q1)t: inefficient domestic firms with MC > Pw displace cheaper world output.",
            keywords: ["production inefficiency", "1/2(q3 - q1)t", "high-cost local", "cheaper imports"],
          },
          {
            point: "Explains consumption DWL triangle d = 1/2(Q2 − Q4)t: consumers whose MB > Pw are priced out of the market.",
            keywords: ["consumption welfare loss", "1/2(q2 - q4)t", "marginal benefit", "priced out"],
          },
          {
            point: "Identifies transfers a (producer trapezoid 1/2[Q1 + Q3]t) and c (government tariff revenue [Q4 − Q3]t).",
            keywords: ["1/2(q1 + q3)t", "(q4 - q3)t", "tariff revenue"],
          },
          {
            point: "Verifies exact welfare accounting identity: total CS Loss trapezoid 1/2(Q2 + Q4)t = a + b + c + d.",
            keywords: ["1/2(q2 + q4)t", "a + b + c + d", "trapezoid"],
          },
        ],
        hints: [
          "Explain the economic waste inside triangle b (Q1 → Q3) separately from triangle d (Q4 → Q2).",
          "Show how redistributed areas a and c combine with lost triangles b and d to equal total Consumer Surplus loss.",
        ],
        commonError:
          "Reporting only one deadweight loss triangle, or treating producer surplus gain a as a full rectangle Q3 × t (which double-counts triangle b).",
        strategy: "Explain the economic intuition behind every single area a, b, c, and d",
      },
      {
        id: "5-hl-paper3-policy-quant-p4-q04",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "p3-global-quantitative",
        marks: 4,
        question:
          "Explain why central bank **accumulation** of official foreign-exchange reserves enters the Balance of Payments Financial Account with a **minus (−) sign**, whereas **drawing down (selling)** reserves enters with a **plus (+) sign**, linking your explanation to the fundamental BoP identity. [4 marks]",
        modelAnswer:
          "Balance of Payments accounting tracks the direction of financial money flows across borders: outflows (purchases of foreign assets) are recorded as debits (−), whereas inflows (sales of foreign assets) enter as credits (+). When a central bank accumulates foreign exchange reserves — for instance buying US Treasury bonds or euros — domestic funds flow outward to acquire overseas assets, producing a negative (−) Financial Account entry. Conversely, drawing down and selling foreign reserves brings foreign currency inflows back into the domestic ledger to finance an external shortfall, producing a positive (+) credit. Under the zero-sum identity CA + KA + FA + NEO = 0, a country with a Current Account surplus (+$10 bn) and zero other flows balances cleanly when its central bank buys $10 bn of foreign reserves (−$10 bn in FA), summing to zero.",
        markScheme: [
          {
            point: "States BoP sign principle: cross-border money outflows buying foreign assets are debits (−), while inflows selling assets are credits (+).",
            keywords: ["debits", "credits", "money flows", "outflows"],
          },
          {
            point: "Explains reserve accumulation (−): buying foreign currencies/bonds sends funds outward to acquire foreign reserve assets.",
            keywords: ["treasury", "acquire overseas assets", "negative", "accumulates foreign"],
          },
          {
            point: "Explains reserve drawdown (+): selling foreign reserves brings external funds in to finance a deficit/support the currency.",
            keywords: ["selling foreign reserves", "external shortfall", "positive"],
          },
          {
            point: "Demonstrates reconciliation via CA + KA + FA + NEO = 0 (e.g. +$10 bn CA surplus offset by −$10 bn reserve purchase = 0).",
            keywords: ["ca + ka + fa + neo = 0", "zero-sum", "+$10 bn", "-$10 bn"],
          },
        ],
        hints: [
          "Focus on whether acquiring a foreign asset causes money to flow OUT (−) or IN (+).",
          "Check the sign using a simple Current Account surplus example inside CA + KA + FA + NEO = 0.",
        ],
        commonError:
          "Recording reserve accumulation with a plus (+) sign because the country's reserve stock got bigger — confusing an asset stock increase with a BoP credit inflow.",
        strategy: "Always test BoP signs with a +$10 bn CA surplus in CA + KA + FA + NEO = 0",
      },
      {
        id: "5-hl-paper3-policy-quant-p4-q05",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        marks: 4,
        question:
          "Country Z's exchange rate moves from **1 USD = 2.50 ZRD** to **1 USD = 2.00 ZRD**. Over the same year, its external accounts record: **Trade in goods −$22 bn**, **Trade in services +$15 bn**, **Net primary income −$4 bn**, **Net secondary income +$3 bn**, **Capital account +$1.2 bn**, and **Net errors & omissions −$0.2 bn**. Showing full working, calculate: (a) `%ΔUSD`, (b) `%ΔZRD`, (c) the **Current Account** balance, and (d) the **Financial Account** balance. [4 marks]",
        modelAnswer:
          "(a) For the base currency USD, %ΔUSD = [(2.00 − 2.50) / 2.50] × 100 = −20.0% (the USD depreciates by 20.0%). (b) For the quote currency ZRD, inverting gives 1 ZRD rising from $0.40 USD to $0.50 USD, or [(2.50 / 2.00) − 1] × 100 = +25.0% (the ZRD appreciates by 25.0%, illustrating bilateral asymmetry). (c) Summing all four Current Account rows yields CA = −$22 bn + $15 bn − $4 bn + $3 bn = −$8.0 billion deficit. (d) Substituting into CA + KA + FA + NEO = 0 gives −8.0 + 1.2 + FA − 0.2 = 0, so −7.0 + FA = 0 and Financial Account = +$7.0 billion surplus.",
        markScheme: [
          {
            point: "Calculates USD depreciation = [(2.00 − 2.50) / 2.50] × 100 = −20.0%.",
            keywords: ["-20.0%", "depreciates by 20.0%"],
          },
          {
            point: "Calculates asymmetric ZRD appreciation = [(2.50 / 2.00) − 1] × 100 = +25.0% (1 ZRD: $0.40 → $0.50).",
            keywords: ["+25.0%", "appreciates by 25.0%", "$0.40", "$0.50"],
          },
          {
            point: "Calculates Current Account balance = −22 + 15 − 4 + 3 = −$8.0 billion.",
            keywords: ["-$8.0", "-8.0"],
          },
          {
            point: "Solves −8.0 + 1.2 + FA − 0.2 = 0 to obtain Financial Account = +$7.0 billion.",
            keywords: ["+$7.0", "7.0 billion"],
          },
        ],
        hints: [
          "Invert both quotes into USD per 1 ZRD ($0.40 → $0.50) before calculating %ΔZRD.",
          "Include BOTH Capital Account (+$1.2 bn) and NEO (−$0.2 bn) when solving CA + KA + FA + NEO = 0.",
        ],
        commonError:
          "Assuming ZRD appreciates by +20.0% just because USD fell 20.0%, or forgetting to include Capital Account and NEO so FA is wrongly reported as +$8.0 billion.",
        strategy: "Invert quote currencies explicitly and carry every BoP account sign carefully",
      },
      {
        id: "5-hl-paper3-policy-quant-p4-q06",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "p3-ten-mark-policy",
        marks: 4,
        question:
          "Explain how the **Tinbergen Principle** justifies pairing **one primary policy** with **one targeted complementary measure** on HL Paper 3's 10-mark Policy Recommendation, and contrast this with a Band 3–4 'shopping-list' response. [4 marks]",
        modelAnswer:
          "The Tinbergen Principle states that achieving multiple independent economic goals typically requires at least as many distinct policy instruments, because a single intervention rarely secures efficiency, equity, and macroeconomic stability simultaneously without unintended side effects. On HL Paper 3, committing decisively to one primary policy targets the core problem revealed by the data, while adding one tightly matched complementary measure neutralises its sharpest limitation — for example, pairing a Pigouvian carbon tax (cutting negative externalities) with targeted lump-sum low-income rebates (offsetting the tax's regressive burden). By contrast, a Band 3–4 shopping-list response lists three or four disconnected policies with equal weight and shallow theory, signalling indecisiveness and preventing deep transmission or evaluation. Focused primary-plus-complement synthesis therefore earns Band 9–10 credit while thinking like an applied treasury economist.",
        markScheme: [
          {
            point: "Explains the Tinbergen Principle: hitting multiple goals (efficiency, equity, stability) requires matching instruments because one tool creates side effects.",
            keywords: ["independent economic goals", "distinct policy instruments", "side effects"],
          },
          {
            point: "Explains the role of ONE primary policy plus ONE targeted complement directly neutralising the primary tool's main flaw.",
            keywords: ["neutralises", "sharpest limitation", "tightly matched"],
          },
          {
            point: "Illustrates concretely (e.g. Pigouvian carbon tax paired with lump-sum low-income rebates to offset regressivity).",
            keywords: ["carbon tax", "rebates", "regressive"],
          },
          {
            point: "Contrasts sharply with a Band 3–4 shopping list of 3–4 disconnected equal options lacking commitment or deep evaluation.",
            keywords: ["disconnected", "indecisiveness", "band 9-10", "shallow theory"],
          },
        ],
        hints: [
          "Define the economic intuition behind the Tinbergen Principle (multiple objectives vs one instrument).",
          "Use a concrete Paper 3 primary + complement example, then contrast it directly with a Band 3–4 shopping list.",
        ],
        commonError:
          "Adding three unrelated secondary policies at the end of a 10-mark answer, turning a disciplined complement back into an unfocused shopping list.",
        strategy: "Use ONE primary instrument + ONE specific mitigator grounded in the Tinbergen Principle",
      },
      {
        id: "5-hl-paper3-policy-quant-p4-q07",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "p3-ten-mark-policy",
        marks: 4,
        question:
          "Explain how briefly **rejecting a competing policy alternative** using stimulus figures strengthens a **Band 9–10** HL Paper 3 Policy Recommendation without weakening commitment to one primary policy. [4 marks]",
        modelAnswer:
          "Top-band Paper 3 evaluation asks examiners to reward comparative judgement showing not only how the recommended policy works, but why it outperforms the most obvious rival instrument in that specific country's data. Devoting two or three sharp sentences early in the rationale to ruling out a mismatched alternative — for instance dismissing expansionary monetary policy when base interest rates already sit near a 0.5% zero lower bound amid weak business confidence, or rejecting debt-funded fiscal stimulus when debt exceeds 90% of GDP and MPM is high — proves sophisticated quantitative synthesis. Crucially, keeping the rejection brief and explicitly subordinate preserves decisive commitment to one primary recommendation, avoiding the trap of writing a balanced multi-policy Paper 1 essay that hedges between equal options.",
        markScheme: [
          {
            point: "Explains that top-band synthesis requires demonstrating why the chosen policy outperforms an obvious competing alternative.",
            keywords: ["outperforms", "comparative judgement", "rival instrument"],
          },
          {
            point: "Gives a concrete data-anchored rejection example (e.g. ruling out monetary easing at 0.5% zero lower bound or debt-funded stimulus at >90% debt / high MPM).",
            keywords: ["zero lower bound", "0.5%", "90%", "mpm"],
          },
          {
            point: "Specifies concise execution (2–3 crisp sentences) so the rejected policy remains clearly subordinate.",
            keywords: ["two or three", "subordinate", "brief"],
          },
          {
            point: "Contrasts this with hedging between equal choices, showing it preserves decisive commitment to one primary policy.",
            keywords: ["hedges", "decisive commitment", "multi-policy"],
          },
        ],
        hints: [
          "Focus on WHY comparing against one obvious rival improves Band 9–10 justification.",
          "Include a concrete stimulus constraint example (like a 0.5% interest rate or 90% debt) and explain how to keep the contrast concise.",
        ],
        commonError:
          "Spending half the answer analysing an alternative policy as equally viable, which dilutes commitment and drags marks down into Band 3–4.",
        strategy: "Use a crisp 2–3 sentence data-backed rejection to sharpen commitment without hedging",
      },
      {
        id: "5-hl-paper3-policy-quant-p4-q08",
        kind: "written",
        level: "HL",
        difficulty: "core",
        commandTerm: "Outline",
        guideRef: "p3-ten-mark-policy",
        marks: 4,
        question:
          "Outline how a candidate should apply all four dimensions of the **SLAP** evaluation framework when evaluating a recommended economic policy on HL Paper 3. [4 marks]",
        modelAnswer:
          "First, **Stakeholders (S)** examines distributional winners and losers — such as low-income households hit by regressive indirect taxes versus domestic exporters or taxpayers — weighing equity against efficiency. Second, **Lags & Short-Run vs Long-Run conflicts (L)** assesses timing gaps, such as multi-year infrastructure construction lags or short-run J-curve trade deterioration before long-run competitiveness gains materialise. Third, **Assumptions & Elasticities (A)** tests sensitivity to numerical parameters from earlier sub-parts, such as inelastic fuel PED limiting emission drops or higher actual MPM shrinking the realised Keynesian multiplier below its textbook estimate. Fourth, **Priorities & Fiscal/External Constraints (P)** evaluates real-world limits including budget deficits, sovereign debt ceilings, opportunity cost against healthcare/education, and WTO retaliation risks.",
        markScheme: [
          {
            point: "Outlines S — Stakeholders: distributional winners/losers and equity-vs-efficiency conflicts across households, firms, and taxpayers.",
            keywords: ["stakeholders", "distributional", "winners and losers", "equity"],
          },
          {
            point: "Outlines L — Lags & SR vs LR conflicts: implementation/construction delays or J-curve short-run vs long-run trade-offs.",
            keywords: ["j-curve", "construction lags", "short-run", "long-run"],
          },
          {
            point: "Outlines A — Assumptions & Elasticities: testing sensitivity to PED, information failure, or higher MPM shrinking k.",
            keywords: ["elasticities", "assumptions", "ped", "mpm"],
          },
          {
            point: "Outlines P — Priorities & Constraints: opportunity costs, sovereign debt/deficit limits, and WTO retaliation risks.",
            keywords: ["opportunity cost", "debt ceilings", "wto retaliation", "budget deficits"],
          },
        ],
        hints: [
          "Unpack all four letters S-L-A-P explicitly with one concise Paper 3 example for each letter.",
          "Tie at least two letters directly back to quantitative Paper 3 parameters (PED, MPM, J-curve, debt-to-GDP).",
        ],
        commonError:
          "Writing generic evaluation statements ('it depends on the economy') without specifying concrete stakeholders, lags, elasticities, or fiscal constraints.",
        strategy: "Map every evaluation paragraph directly onto 2–3 distinct SLAP dimensions",
      },
      {
        id: "5-hl-paper3-policy-quant-p4-q09",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "p3-global-quantitative",
        marks: 6,
        markbands: BANDS_6,
        question:
          "Evaluate the effectiveness of **managed currency depreciation** as a policy to narrow a persistent Current Account deficit in a small, import-dependent developing economy. [6 marks]",
        modelAnswer:
          "A managed depreciation lowers the foreign-currency price of domestic exports while raising the domestic-currency price of imports, triggering expenditure switching toward home-produced goods. Provided the Marshall–Lerner condition holds (|PEDx| + |PEDm| > 1), rising export volumes and falling import volumes expand net exports (X − M), narrowing the Current Account deficit while simultaneously shifting Aggregate Demand rightwards to support domestic employment without requiring direct fiscal outlay.\n\nHowever, in a small, import-dependent developing economy, severe constraints limit effectiveness. First, short-run trade elasticities are typically price inelastic due to fixed supply contracts and scarce local substitutes (|PEDx| + |PEDm| < 1), causing the Current Account to worsen initially along the downward leg of the J-curve as import bills jump faster than volumes adjust. Second, higher local prices for essential imported food, fuel, and capital machinery trigger imported cost-push inflation (shifting SRAS leftwards), which erodes real export competitiveness and hits poorer households hardest. Third, if public or corporate debt is denominated in US dollars, depreciation inflates domestic-currency debt-servicing costs, while deliberate currency weakening risks trading-partner retaliation.\n\nOverall, managed depreciation is rarely sufficient on its own in an import-reliant economy; it delivers sustainable Current Account improvement only when paired with anti-inflationary discipline and supply-side export diversification that gradually raises long-run trade elasticities.",
        markScheme: [
          {
            point: "Explains expenditure-switching transmission: cheaper exports in foreign currency and dearer imports improve (X − M) and boost AD/jobs.",
            keywords: ["expenditure switching", "foreign-currency price", "net exports"],
          },
          {
            point: "Applies Marshall–Lerner condition accurately (|PEDx| + |PEDm| > 1 required for Current Account improvement).",
            keywords: ["marshall-lerner", "|pedx| + |pedm| > 1", "greater than 1"],
          },
          {
            point: "Evaluates short-run inelasticity and J-curve worsening due to fixed contracts and scarce domestic substitutes.",
            keywords: ["j-curve", "fixed supply contracts", "worsen initially"],
          },
          {
            point: "Evaluates imported cost-push inflation on essential food/fuel/machinery (SRAS shifting leftwards, eroding competitiveness and equity).",
            keywords: ["cost-push inflation", "sras leftwards", "capital machinery"],
          },
          {
            point: "Evaluates foreign-currency debt burden amplification or competitive currency retaliation risks.",
            keywords: ["denominated in us dollars", "debt-servicing", "retaliation"],
          },
          {
            point: "Reaches a balanced conclusion pairing depreciation with inflation control and supply-side export diversification.",
            keywords: ["diversification", "anti-inflationary", "rarely sufficient"],
          },
        ],
        hints: [
          "Anchor your transmission in expenditure switching and the exact Marshall–Lerner inequality |PEDx| + |PEDm| > 1.",
          "Develop three sharp developing-economy risks: J-curve lag, imported cost-push inflation (SRAS left), and foreign-denominated debt burden.",
        ],
        commonError:
          "Assuming currency depreciation improves the Current Account immediately, or checking whether |PEDx| and |PEDm| are each above 1 individually instead of checking their sum.",
        strategy: "Pair Marshall–Lerner & J-curve geometry with SRAS inflation and FX-debt evaluation",
      },
      {
        id: "5-hl-paper3-policy-quant-p4-q10",
        kind: "written",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        marks: 6,
        markbands: BANDS_6,
        question:
          "Evaluate the effectiveness of recommending a **targeted interventionist supply-side policy** (such as clean-grid infrastructure and vocational retraining) for a high-debt economy experiencing **cost-push stagflation**. [6 marks]",
        modelAnswer:
          "Cost-push stagflation — simultaneously combining high inflation, contracting real output, and rising unemployment — traps demand-side tools in an acute policy conflict: expansionary fiscal or monetary stimulus fuels existing inflation further, whereas tight monetary policy deepens the recession. Targeted interventionist supply-side investment in clean-energy grid upgrades and vocational retraining resolves this dilemma directly by lowering business energy bottlenecks and skills mismatches, shifting SRAS and LRAS rightwards to simultaneously ease cost-push inflation, raise potential real GDP, and cut structural unemployment.\n\nNevertheless, four major SLAP limitations constrain execution in a high-debt economy. First, large grid builds and retraining pipelines entail severe 2–5 year implementation lags, offering minimal immediate relief while stagflation squeezes households today. Second, high existing public debt restricts deficit financing, risking elevated bond yields, crowding out, and steep opportunity costs against healthcare unless funded via budget-neutral reallocation (such as phasing out inefficient subsidies). Third, importing specialist turbines or grid equipment raises MPM and widens the Current Account deficit, while public planners face government failure and forecasting errors when choosing which vocational skills industries will demand. Fourth, short-run construction spending itself injects AD before new capacity comes online, risking temporary inflationary pressure.\n\nIn judgement, targeted budget-neutral interventionist supply-side reform remains the strongest structural anchor against cost-push stagflation, provided it is paired with fast-acting market-based deregulation (e.g. faster energy permitting) and means-tested energy rebates to cushion vulnerable families during construction lags.",
        markScheme: [
          {
            point: "Explains why demand-side tools face a policy conflict under stagflation (AD expansion fuels inflation; AD contraction deepens slump).",
            keywords: ["policy conflict", "fuels existing inflation", "deepens the recession"],
          },
          {
            point: "Traces rightward SRAS and LRAS shifts lowering unit costs/bottlenecks while raising potential output and easing structural unemployment.",
            keywords: ["sras and lras rightwards", "energy bottlenecks", "skills mismatches"],
          },
          {
            point: "Evaluates 2–5 year implementation lags failing to relieve immediate stagflationary hardship.",
            keywords: ["2-5 year", "implementation lags", "immediate relief"],
          },
          {
            point: "Evaluates high-debt fiscal constraint (crowding out, bond yields, opportunity cost) and need for budget-neutral funding.",
            keywords: ["bond yields", "budget-neutral", "opportunity costs", "crowding out"],
          },
          {
            point: "Evaluates import leakage (higher MPM), government failure/skills-forecasting errors, or temporary short-run AD inflation.",
            keywords: ["government failure", "forecasting errors", "mpm", "temporary inflationary"],
          },
          {
            point: "Concludes with a balanced judgement adding a fast-acting complement (permitting deregulation / means-tested rebates) to bridge lags.",
            keywords: ["in judgement", "permitting", "means-tested", "deregulation"],
          },
        ],
        hints: [
          "Explain upfront WHY neither expansionary AD nor contractionary AD cleanly resolves cost-push stagflation.",
          "Contrast rightward SRAS/LRAS shifts against 2–5 year lags, high-debt crowding out, government failure, and finish with a fast-acting complement.",
        ],
        commonError:
          "Treating interventionist supply-side investment as free of short-run AD inflation or ignoring how high public debt constrains funding unless budget-neutral.",
        strategy: "Show why supply-side resolves the stagflation dilemma, then rigorously apply SLAP + C",
      },
    ],
  },
];
