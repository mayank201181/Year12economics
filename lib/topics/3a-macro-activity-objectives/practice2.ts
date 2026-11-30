import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: MACROECONOMIC ACCOUNTING, AD/AS & OBJECTIVES (10 Qs)
  // ===========================================================================
  {
    id: "3a-macro-activity-objectives-p3",
    title: "Written Paper 3 · Macroeconomic Accounting, AD/AS & Objectives",
    questions: [
      {
        id: "3a-macro-activity-objectives-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "measuring-macro-activity",
        marks: 2,
        question:
          "Explain why the **output (value-added) approach** to measuring GDP sums gross value added at each production stage rather than adding total sales revenue across firms.",
        modelAnswer:
          "Summing raw gross sales revenues across all producers would commit double counting because intermediate inputs such as raw wheat or milled flour are already embedded inside the selling price of finished bread. By measuring only the gross value added at every primary, secondary, and tertiary stage (stage output minus intermediate input costs), statistical agencies isolate new production so the sum matches the final market value of goods and services.",
        markScheme: [
          {
            point: "Explains that adding gross sales revenues causes double counting of intermediate inputs across production stages.",
            keywords: ["double counting", "intermediate"],
          },
          {
            point: "Explains that summing gross value added (output minus intermediate costs) isolates new production and equals final market value.",
            keywords: ["final market value", "stage output", "isolates new"],
          },
        ],
        commonError:
          "Summing the full sales receipts of every firm along a supply chain (e.g. wheat + flour + bread) instead of subtracting intermediate input costs at each stage.",
        hints: [
          "Think about what happens to the value of flour when you add both the miller's revenue and the baker's revenue.",
          "Connect value added across primary, secondary, and tertiary stages to the final retail value of output.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "measuring-macro-activity",
        marks: 3,
        question:
          "Using country patterns such as **Ireland** and **the Philippines**, explain why a nation's **GDP** and **GNI** can diverge substantially.",
        modelAnswer:
          "GDP tracks location-based production within geographic borders regardless of factor ownership, whereas GNI tracks ownership-based income earned by national residents via GNI = GDP + Net Property Income from Abroad. In host hubs for large foreign multinationals like Ireland, substantial corporate profit repatriation sent overseas produces negative net factor income, leaving GNI far lower than GDP. Conversely, economies with major overseas investments or large diaspora worker inflows such as the Philippines receive positive net factor earnings from abroad, making GNI exceed GDP.",
        markScheme: [
          {
            point: "Contrasts border-based GDP with ownership/resident-based GNI linked via Net Property Income from Abroad.",
            keywords: ["geographic borders", "ownership-based", "net property income"],
          },
          {
            point: "Explains multinational profit repatriation creating negative net inflows so GNI falls below GDP (e.g. Ireland).",
            keywords: ["repatriation", "multinationals", "lower than gdp"],
          },
          {
            point: "Explains overseas factor earnings or diaspora remittances creating positive net inflows so GNI exceeds GDP (e.g. the Philippines).",
            keywords: ["diaspora", "overseas investments", "exceed gdp"],
          },
        ],
        commonError:
          "Confusing Net Property Income from Abroad (factor incomes like profits, dividends, and wages) with Net Exports (X − M) of traded goods and services.",
        hints: [
          "Recall the exact identity linking GDP and GNI through Net Property Income from Abroad.",
          "Show both directions: when outflows to foreign owners dominate (Ireland) vs when inflows earned abroad dominate (the Philippines).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "measuring-macro-activity",
        marks: 4,
        question:
          "Explain how **Nominal GDP**, **Real GDP**, and the **GDP deflator** are related, and calculate Real GDP when Nominal GDP is **$690 billion** and the GDP deflator is **115** (base year = 100).",
        modelAnswer:
          "Nominal GDP values domestic output at current-year market prices, combining changes in physical quantities with price-level inflation. Real GDP values output at constant base-year prices to isolate genuine volume changes across time. The GDP deflator strips out price inflation through the identity Real GDP = (Nominal GDP / GDP Deflator) × 100. Substituting the given figures yields (690 / 115) × 100 = 6 × 100 = $600 billion in constant base-year prices.",
        markScheme: [
          {
            point: "Defines Nominal GDP as output valued at current-year prices (includes inflation).",
            keywords: ["current-year", "current prices", "physical quantities"],
          },
          {
            point: "Defines Real GDP as output valued at constant base-year prices (isolates true volume changes).",
            keywords: ["constant base-year", "constant prices", "volume changes"],
          },
          {
            point: "States the accurate deflator formula: Real GDP = (Nominal GDP / GDP Deflator) × 100.",
            keywords: ["strips out", "690 / 115", "deflator) × 100"],
          },
          {
            point: "Accurately computes Real GDP = $600 billion with clear working.",
            keywords: ["$600 billion", "600 billion"],
          },
        ],
        commonError:
          "Multiplying Nominal GDP by 1.15 instead of dividing by the GDP deflator (producing $793.5 billion), or merely subtracting 15 from $690 billion.",
        hints: [
          "Contrast current-year prices against constant base-year prices before stating the deflator formula.",
          "Since the GDP deflator is 115 (15% above base year 100), Real GDP must be lower than $690 billion.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "measuring-macro-activity",
        marks: 4,
        question:
          "Explain the **four phases** of the business cycle around the long-term potential output trend, identifying where **inflationary** and **deflationary** output gaps arise.",
        modelAnswer:
          "Actual Real GDP fluctuates cyclically around a rising potential trend through four distinct phases. During an expansion (recovery or boom), real output climbs, confidence improves, and cyclical unemployment falls. At the peak, actual output reaches a local maximum above potential GDP, creating a positive (inflationary) output gap where over-stretched resources generate upward price pressure. During a contraction (recession — technically two consecutive quarters of negative real GDP growth), real output declines and cyclical layoffs increase. Finally, at the trough, output bottoms out beneath potential GDP, opening a negative (deflationary) output gap characterized by idle spare capacity before recovery resumes.",
        markScheme: [
          {
            point: "Explains expansion phase: rising Real GDP, stronger confidence, and falling cyclical unemployment.",
            keywords: ["expansion", "falling cyclical", "real output climbs"],
          },
          {
            point: "Explains peak above potential trend creating a positive / inflationary output gap with price pressure.",
            keywords: ["peak", "local maximum", "over-stretched"],
          },
          {
            point: "Explains contraction / recession phase (two consecutive quarters of negative real GDP growth) and rising cyclical unemployment.",
            keywords: ["contraction", "two consecutive quarters", "cyclical layoffs"],
          },
          {
            point: "Explains trough below potential trend creating a negative / deflationary output gap with spare capacity.",
            keywords: ["trough", "bottoms out", "spare capacity"],
          },
        ],
        commonError:
          "Calling a slower positive growth rate (for example, Real GDP growth easing from 3.5% to 1.0%) a contraction or recession rather than requiring negative real output growth for two consecutive quarters.",
        hints: [
          "Walk sequentially around the wave: Expansion → Peak → Contraction → Trough.",
          "Explicitly connect Peak to the positive (inflationary) gap and Trough to the negative (deflationary) gap.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adas-models-equilibria",
        marks: 4,
        question:
          "Explain **two** non-price determinants that shift the **Aggregate Demand (AD)** curve to the **left**, clearly linking each determinant to a component of `C + I + G + (X − M)`.",
        modelAnswer:
          "First, a sharp rise in domestic interest rates raises the cost of borrowing and increases the return to saving. Households cut back on credit-financed purchases of durable goods (reducing Consumption, C), while firms cancel or postpone capital projects whose expected returns no longer cover financing costs (reducing Investment, I), shifting AD leftward. Second, a deep recession in major foreign trading partners lowers overseas household incomes and reduces demand for domestic goods abroad, causing Exports (X) and therefore Net Exports (X − M) to decline, again shifting AD to the left and lowering short-run Real GDP and the average price level. (Other valid non-price determinants include falling consumer/business confidence, higher personal or corporate income taxes, declining household wealth, reduced discretionary G, or exchange-rate appreciation.)",
        markScheme: [
          {
            point: "Identifies first valid non-price determinant (e.g. higher interest rates, falling confidence, tax hikes, or wealth drop).",
            keywords: ["interest rates", "confidence", "personal", "wealth"],
          },
          {
            point: "Explains clearly how the first determinant lowers its corresponding AD component (C or I or G) to shift AD leftward.",
            keywords: ["cost of borrowing", "capital projects", "consumption, c", "investment, i"],
          },
          {
            point: "Identifies a second distinct non-price determinant (e.g. foreign recession, currency appreciation, or fiscal cut).",
            keywords: ["trading partners", "appreciation", "discretionary g", "foreign"],
          },
          {
            point: "Traces the second determinant through its AD component (e.g. Exports / Net Exports) shifting AD leftward.",
            keywords: ["net exports", "exports (x)", "shifting ad to the left"],
          },
        ],
        commonError:
          "Naming a higher domestic average price level as a factor that shifts AD to the left — a change in the domestic price level causes an upward movement *along* an unchanged AD curve, never a shift.",
        hints: [
          "Pick two distinct non-price determinants from different components of AD = C + I + G + (X − M).",
          "Trace the exact causal mechanism from the shock → specific AD component falls → entire AD curve shifts left.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adas-models-equilibria",
        marks: 4,
        question:
          "Explain how a steep **depreciation** of a country's exchange rate can create conflicting short-run shifts in **Aggregate Demand (AD)** and **Short-Run Aggregate Supply (SRAS)**.",
        modelAnswer:
          "On the demand side, a weaker domestic currency lowers the foreign-currency price of domestic exports (boosting X) while making foreign finished goods more expensive for local buyers (reducing M). Rising net exports (X − M) shift AD rightward, pulling Real GDP and the price level upward. On the supply side, however, firms reliant on overseas raw materials, fuel, and intermediate components face higher domestic-currency import bills. These elevated economy-wide unit production costs shift SRAS leftward, pushing the price level upward while pulling Real GDP downward. Consequently, depreciation unambiguously adds inflationary pressure (both demand-pull and cost-push), whereas its net effect on Real GDP depends on which shift dominates.",
        markScheme: [
          {
            point: "Explains cheaper exports (X rises) and costlier imports (M falls) boosting net exports (X − M) and shifting AD rightward.",
            keywords: ["net exports", "ad rightward", "weaker domestic currency"],
          },
          {
            point: "Explains costlier imported raw materials, energy, or intermediate components raising firms' unit production costs.",
            keywords: ["intermediate components", "raw materials", "unit production costs"],
          },
          {
            point: "Explains higher input costs shifting SRAS leftward.",
            keywords: ["sras leftward", "shift sras"],
          },
          {
            point: "Synthesizes combined equilibrium outcome: unambiguous upward price-level pressure while Real GDP impacts pull in opposite directions.",
            keywords: ["unambiguously", "inflationary pressure", "which shift dominates"],
          },
        ],
        commonError:
          "Analysing only the net-export boost on AD while overlooking that imported energy and raw-material inputs simultaneously shift SRAS to the left.",
        hints: [
          "Split your answer cleanly into two channels: Demand-side (final X and M) and Supply-side (imported intermediate inputs).",
          "Compare the combined effect on Average Price Level (reinforcing!) versus Real GDP (conflicting!).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "adas-models-equilibria",
        marks: 5,
        question:
          "Using the **Monetarist / New Classical** AD/AS model, analyse the short-run and long-run effects of a sudden surge in consumer and business optimism starting from full employment ({{Y_fe}}).",
        modelAnswer:
          "Initially, the economy sits at long-run equilibrium where AD₁, SRAS₁, and perfectly vertical LRAS intersect at full-employment output Y_fe (with Average Price Level on the vertical axis and Real GDP on the horizontal axis). Stronger consumer and business optimism stimulates household Consumption (C) and corporate Investment (I), shifting AD rightward to AD₂. In the short run, equilibrium moves along SRAS₁ to a higher output level Y₁ > Y_fe and a higher price level, opening an inflationary output gap with unemployment temporarily below the NRU. Because Monetarists assume flexible wages, intense competition among firms for scarce workers bids nominal wages and resource prices upward. Rising unit production costs shift SRAS leftward to SRAS₂ until excess output disappears, automatically restoring Real GDP back to vertical LRAS at Y_fe — only at a permanently higher average price level.",
        markScheme: [
          {
            point: "Establishes initial long-run equilibrium at vertical LRAS (Y_fe) with accurate macro axes (Average Price Level and Real GDP).",
            keywords: ["vertical lras", "average price level", "real gdp"],
          },
          {
            point: "Links heightened optimism to higher C and I, shifting AD rightward.",
            keywords: ["consumption (c)", "investment (i)", "ad rightward"],
          },
          {
            point: "Identifies short-run inflationary gap (Y₁ > Y_fe) with higher average price level and unemployment temporarily below NRU.",
            keywords: ["inflationary output gap", "below the nru", "y₁ > y_fe"],
          },
          {
            point: "Explains flexible upward nominal wages driven by tight labour markets shifting SRAS leftward.",
            keywords: ["flexible wages", "scarce workers", "sras leftward"],
          },
          {
            point: "Concludes automatic self-correction back to Y_fe at a permanently higher average price level.",
            keywords: ["permanently higher", "automatically restoring", "sras₂"],
          },
        ],
        commonError:
          "Labelling AD/AS axes as 'Price' and 'Quantity' instead of 'Average Price Level' and 'Real GDP', or claiming that higher consumer optimism shifts vertical LRAS permanently to the right.",
        hints: [
          "Always state the correct macro diagram axes (PL and Real GDP) and initial equilibrium at vertical LRAS.",
          "Trace the full three-point Monetarist adjustment: initial Y_fe → short-run inflationary gap → flexible wages rise → SRAS shifts left back to Y_fe.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "macro-objectives-phillips-hl",
        marks: 4,
        question:
          "Distinguish between **actual economic growth** and **potential economic growth**, and explain **two** macroeconomic risks associated with rapid actual growth.",
        modelAnswer:
          "Actual economic growth refers to an increase in Real GDP achieved by putting previously idle labour and capital to work — illustrated as a movement from inside a Production Possibilities Curve toward the frontier or a rightward AD shift. Potential economic growth refers to an expansion in the economy's long-run productive capacity through more or better factors of production and innovation — shown by an outward PPC shift or rightward LRAS shift. Rapid actual growth carries significant risks: first, as output approaches or exceeds Y_fe, tightening labour and resource markets trigger demand-pull inflation; second, surging production and energy consumption accelerate carbon emissions, pollution, and resource depletion (reducing Green GDP), while booming domestic incomes can also widen income inequality and draw in a higher import bill.",
        markScheme: [
          {
            point: "Defines actual economic growth as using idle capacity to raise Real GDP (movement toward PPC frontier / AD shift).",
            keywords: ["idle labour", "toward the frontier", "rightward ad"],
          },
          {
            point: "Defines potential economic growth as expanding long-run productive capacity (outward PPC / rightward LRAS).",
            keywords: ["productive capacity", "outward ppc", "rightward lras"],
          },
          {
            point: "Explains first valid risk of rapid actual growth (e.g. demand-pull inflation as output nears/exceeds Y_fe).",
            keywords: ["demand-pull inflation", "tightening labour"],
          },
          {
            point: "Explains second distinct risk (e.g. environmental degradation / lower Green GDP, rising import bills, or widening inequality).",
            keywords: ["green gdp", "resource depletion", "import bill", "inequality"],
          },
        ],
        commonError:
          "Assuming every annual rise in Real GDP represents a rightward shift of LRAS rather than distinguishing capacity utilization (actual growth) from capacity expansion (potential growth).",
        hints: [
          "Link both concepts explicitly to PPC and AD/AS diagrams.",
          "Explain two distinct macroeconomic downsides of overheating actual growth (e.g., inflation plus environmental or equity costs).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "macro-objectives-phillips-hl",
        marks: 4,
        question:
          "Distinguish between **structural unemployment** and **cyclical unemployment**, and explain why reducing each type requires a different macroeconomic policy approach.",
        modelAnswer:
          "Structural unemployment stems from a persistent mismatch between workers' skills or geographic locations and available job vacancies — caused by technological change, industrial decline, offshoring, or labour-market rigidities — and forms part of the Natural Rate of Unemployment even at full output. Cyclical (demand-deficient) unemployment arises from economy-wide layoffs when Aggregate Demand drops during recessions. Reducing cyclical unemployment calls for expansionary fiscal or monetary policy to shift AD rightward and restore spending. By contrast, pure demand stimulus cannot resolve structural skills mismatches and risks sparking demand-pull inflation near Y_fe; lowering structural unemployment instead requires targeted supply-side policies such as vocational retraining, education investment, job-matching platforms, and geographical mobility grants.",
        markScheme: [
          {
            point: "Defines structural unemployment (skills/location mismatch, tech change, or rigidities; part of NRU).",
            keywords: ["mismatch", "technological change", "natural rate"],
          },
          {
            point: "Defines cyclical (demand-deficient) unemployment (recessionary downturn in Aggregate Demand).",
            keywords: ["demand-deficient", "aggregate demand drops", "recessions"],
          },
          {
            point: "Matches cyclical unemployment to expansionary demand-side (fiscal/monetary) policy shifting AD rightward.",
            keywords: ["expansionary fiscal", "monetary policy", "shift ad rightward"],
          },
          {
            point: "Matches structural unemployment to targeted supply-side reforms (retraining, education, mobility) and warns AD stimulus risks inflation.",
            keywords: ["vocational retraining", "supply-side policies", "demand-pull inflation"],
          },
        ],
        commonError:
          "Prescribing expansionary Aggregate Demand stimulus to fix structural unemployment — boosting spending cannot magically retrain displaced workers for technical vacancies and fuels inflation instead.",
        hints: [
          "Identify which unemployment type belongs inside the NRU and which vanishes at Y_fe.",
          "Pair cyclical unemployment with demand-side policy and structural unemployment with targeted supply-side policy.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "macro-objectives-phillips-hl",
        marks: 6,
        question:
          "**Data Scenario:** During a deep recession, Country T runs an annual budget deficit of **5% of GDP** to finance public rail upgrades and worker retraining, raising its national **debt-to-GDP ratio** from **70% to 78%**. Evaluate whether this rise in public debt is necessarily unsustainable.",
        modelAnswer:
          "A budget deficit (G > T) is an annual flow that adds to the accumulated stock of national debt, assessed relative to economic size via the debt-to-GDP ratio. A rapid climb from 70% to 78% carries genuine fiscal risks: rising debt-servicing interest payments carry a growing opportunity cost by crowding out future health or education spending; if lenders worry about solvency, credit-rating downgrades raise sovereign bond yields and shrink fiscal space for future downturns (and external debt creates foreign-currency outflows). However, Country T's borrowing is not automatically unsustainable because its composition and cyclical context matter decisively. First, financing rail infrastructure and worker retraining represents productive capital and human-capital investment that shifts LRAS rightward, raising long-run Real GDP and future tax revenues rather than funding temporary current consumption. Second, debt sustainability depends on the ratio's denominator as well as its numerator: once recovery resumes, if Nominal GDP growth exceeds the effective interest rate on public debt, the debt-to-GDP ratio falls organically, whereas premature austerity during a slump can contract GDP and push the ratio even higher. Overall, provided borrowing stays anchored to high-return capital projects and fiscal consolidation returns once full employment is restored, a temporary rise to 78% is manageable rather than inevitably unsustainable.",
        markScheme: [
          {
            point: "Distinguishes annual budget deficit (flow) from accumulated national debt (stock) evaluated via Debt-to-GDP.",
            keywords: ["annual flow", "accumulated stock", "g > t"],
          },
          {
            point: "Explains fiscal risk 1: higher debt-servicing interest payments imposing opportunity costs on public services.",
            keywords: ["debt-servicing", "opportunity cost", "crowding out"],
          },
          {
            point: "Explains fiscal risk 2: credit-rating downgrades raising borrowing yields, shrinking fiscal space, or external currency drain.",
            keywords: ["credit-rating", "bond yields", "fiscal space"],
          },
          {
            point: "Evaluates spending composition: rail infrastructure and retraining shift LRAS right, boosting long-run output and tax capacity.",
            keywords: ["productive capital", "lras rightward", "tax revenues"],
          },
          {
            point: "Evaluates ratio dynamics & recession context: growth exceeding interest rates lowers Debt-to-GDP organically, while slump austerity can backfire.",
            keywords: ["denominator", "organically", "premature austerity"],
          },
          {
            point: "Reaches a nuanced, justified overall judgement linking sustainability to project returns and post-recovery discipline.",
            keywords: ["overall", "manageable", "not automatically unsustainable"],
          },
        ],
        commonError:
          "Declaring that any increase in national debt or any budget deficit automatically proves fiscal unsustainability without evaluating productive investment returns, the growth-versus-interest differential, or recession timing.",
        hints: [
          "Weigh BOTH sides: debt-servicing opportunity costs & credit yields vs productive LRAS investment & GDP denominator dynamics.",
          "Remember that borrowing for capital infrastructure during a slump differs sharply from structural borrowing for consumption during a boom.",
          "Finish with a clear, reasoned judgement directly answering 'whether it is necessarily unsustainable'.",
        ],
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: INFLATION, [HL] PHILLIPS CURVE, INEQUALITY & EVALUATION (10 Qs)
  // ===========================================================================
  {
    id: "3a-macro-activity-objectives-p4",
    title: "Written Paper 4 · Inflation, [HL] Phillips Curve, Inequality & Policy Evaluation",
    questions: [
      {
        id: "3a-macro-activity-objectives-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "macro-objectives-phillips-hl",
        marks: 3,
        question:
          "Explain **three** limitations of the **Consumer Price Index (CPI)** as an indicator of changes in households' true cost of living.",
        modelAnswer:
          "First, CPI relies on expenditure weights for an average representative household, which misstates actual living-cost changes for specific demographic groups such as pensioners or students who allocate very different shares to heating, rent, or healthcare. Second, fixed basket weights suffer from substitution bias: when one good's price spikes, shoppers switch to cheaper alternatives faster than statistical agencies update weights, causing CPI to overstate true inflation. Third, CPI struggles to account for rapid quality improvements (such as faster smartphones or better medicines), lags when incorporating new products, and excludes asset or property purchase prices.",
        markScheme: [
          {
            point: "Explains unrepresentative average basket across distinct income or demographic groups (e.g. pensioners vs students).",
            keywords: ["representative household", "pensioners", "demographic"],
          },
          {
            point: "Explains substitution bias: fixed basket weights ignore consumers switching toward cheaper substitutes, overstating inflation.",
            keywords: ["substitution bias", "cheaper alternatives", "overstate"],
          },
          {
            point: "Explains a third distinct limitation: uncaptured quality improvements, delays adding new products, or exclusion of property/asset prices.",
            keywords: ["quality improvements", "new products", "property purchase"],
          },
        ],
        commonError:
          "Claiming CPI fails to weight goods at all — CPI *is* expenditure-weighted, so the true limitations are *fixed* weights (substitution bias), *average* weights (unrepresentative for subgroups), and quality/new-product lags.",
        hints: [
          "Focus on three distinct flaws in how a fixed average basket tracks real household shopping.",
          "Mention substitution bias, differences across income/age groups, and quality/new-product or asset-price omissions.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "macro-objectives-phillips-hl",
        marks: 4,
        question:
          "Distinguish between **benign (supply-side) deflation** and **malign (demand-side) deflation**, explaining the AD/AS mechanism behind each.",
        modelAnswer:
          "Deflation is a sustained fall in the general price level reflected by a negative inflation rate, yet its macroeconomic consequences depend on which side of the economy shifts. Benign supply-side deflation occurs when technological innovation, productivity breakthroughs, or cheaper energy shift SRAS and LRAS rightward: the average price level falls while Real GDP and employment expand. By contrast, malign demand-side deflation occurs when weak confidence or credit contraction shifts AD leftward: falling prices coincide with shrinking Real GDP and rising cyclical unemployment. Malign deflation is deeply feared because it risks a self-reinforcing deflationary spiral — households delay purchases expecting lower prices later (further weakening AD), while the real burden of fixed nominal debts climbs, squeezing borrowers and banks (as seen during Japan's post-1990 Lost Decades).",
        markScheme: [
          {
            point: "Defines deflation accurately as a sustained decline in the general price level (negative inflation rate).",
            keywords: ["negative inflation", "sustained fall", "general price level"],
          },
          {
            point: "Explains benign deflation via rightward shift of SRAS/LRAS (productivity/tech/input costs) yielding lower prices alongside higher Real GDP.",
            keywords: ["lras rightward", "productivity", "employment expand"],
          },
          {
            point: "Explains malign deflation via leftward shift of AD yielding lower prices alongside falling Real GDP and higher cyclical unemployment.",
            keywords: ["shifts ad leftward", "shrinking real gdp", "cyclical unemployment"],
          },
          {
            point: "Explains the deflationary spiral mechanism: deferred consumption and rising real value of fixed nominal debts.",
            keywords: ["deflationary spiral", "delay purchases", "real burden"],
          },
        ],
        commonError:
          "Assuming every drop in the average price level is destructive, without separating healthy supply-driven productivity gains from demand-collapse spirals.",
        hints: [
          "Compare a rightward AS shift against a leftward AD shift on the AD/AS diagram.",
          "Highlight why malign deflation becomes self-reinforcing via postponed consumption and rising real debt burdens.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        marks: 4,
        question:
          "[HL] Explain why a **positive supply shock** (such as a major fall in global energy prices) shifts the **Short-Run Phillips Curve (SRPC)** inward, and contrast this with how **contractionary Aggregate Demand policy** appears on the Phillips Curve.",
        modelAnswer:
          "A substantial drop in global energy costs reduces economy-wide production expenses, shifting SRAS rightward along a fixed AD curve. In the short run, Real GDP expands (lowering unemployment) at the exact same time that the average price level eases (lowering inflation). Because inflation and unemployment fall simultaneously — achieving a better combination at every unemployment rate — the entire SRPC shifts inward (to the left). By contrast, contractionary Aggregate Demand policy shifts AD leftward, curbing inflation only at the cost of falling Real GDP and higher cyclical unemployment. Because inflation and unemployment move in opposite directions along an unchanged trade-off, contractionary AD is depicted as a downward-right movement along a fixed SRPC rather than a shift.",
        markScheme: [
          {
            point: "Links falling energy costs to a rightward SRAS shift lowering inflation and unemployment simultaneously.",
            keywords: ["sras rightward", "simultaneously", "production expenses"],
          },
          {
            point: "Explains that simultaneous improvement in both rates shifts the entire SRPC inward / leftward.",
            keywords: ["shifts inward", "to the left", "better combination"],
          },
          {
            point: "Explains contractionary AD policy reduces inflation while increasing cyclical unemployment.",
            keywords: ["shifts ad leftward", "curbing inflation", "higher cyclical"],
          },
          {
            point: "Contrasts AD adjustment accurately as a downward-right movement *along* an unchanged SRPC.",
            keywords: ["downward-right movement", "along a fixed", "opposite directions"],
          },
        ],
        commonError:
          "Drawing a supply shock as a movement along a single SRPC, or shifting the entire SRPC whenever Aggregate Demand contracts.",
        hints: [
          "Apply the golden Phillips Curve rule: AD shocks slide *along* SRPC; AS shocks *shift* SRPC.",
          "Check whether inflation and unemployment move in the same direction (shift!) or opposite directions (movement along!).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        marks: 5,
        question:
          "[HL] Trace how adjusting **inflation expectations** eliminates the short-run unemployment reduction from expansionary AD policy in the **Long-Run Phillips Curve (LRPC)** model, and identify **one** policy that can permanently shift LRPC leftward.",
        modelAnswer:
          "Starting at long-run equilibrium on SRPC₁ at the Natural Rate of Unemployment (NRU), expansionary fiscal or monetary policy raises Aggregate Demand and slides the economy upward and left along SRPC₁: cyclical unemployment drops below the NRU while demand-pull inflation accelerates. However, workers care about real wages rather than nominal wages. Once they observe higher consumer prices eroding their purchasing power, households and unions revise expected inflation upward and bargain for higher nominal pay. Rising wage costs shift SRAS leftward and shift the Short-Run Phillips Curve outward to SRPC₂, pushing unemployment right back to the NRU on vertical LRPC — leaving only permanently higher inflation and confirming there is no long-run trade-off. To permanently shift vertical LRPC leftward, governments must lower the NRU through supply-side reforms such as targeted vocational retraining, job-matching portals, or regional labour-mobility grants that reduce structural and frictional unemployment.",
        markScheme: [
          {
            point: "Shows short-run expansionary AD moving the economy upward and left along SRPC₁ (lower unemployment below NRU, higher inflation).",
            keywords: ["upward and left", "srpc₁", "below the nru"],
          },
          {
            point: "Explains higher inflation eroding real wages, causing workers to raise expected inflation and demand higher nominal wages.",
            keywords: ["real wages", "expected inflation", "nominal pay"],
          },
          {
            point: "Explains higher wage costs shifting SRAS left and SRPC outward to SRPC₂.",
            keywords: ["sras leftward", "outward to srpc₂", "wage costs"],
          },
          {
            point: "Concludes unemployment returns to vertical LRPC at the NRU with permanently higher inflation (no long-run trade-off).",
            keywords: ["vertical lrpc", "permanently higher", "no long-run trade-off"],
          },
          {
            point: "Identifies a valid supply-side policy (e.g. vocational retraining, job-matching, or mobility grants) reducing structural/frictional unemployment to shift LRPC left.",
            keywords: ["vocational retraining", "job-matching", "mobility grants", "structural"],
          },
        ],
        commonError:
          "Stopping at the short-run point below the NRU without explaining *why* workers renegotiate nominal wages (eroded real purchasing power) and *how* that shifts SRPC outward back to vertical LRPC.",
        hints: [
          "Walk through the Monetarist A → B → C sequence clearly: starting at NRU → short-run move along SRPC₁ → expectations adjust → outward shift to SRPC₂.",
          "Remember that shifting vertical LRPC leftward requires shrinking structural, frictional, or seasonal unemployment (the NRU).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p4-q05",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "inequality-lorenz-taxation",
        marks: 3,
        question:
          "Distinguish between **income** and **wealth**, and explain **two** reasons why wealth inequality is almost always far greater than income inequality.",
        modelAnswer:
          "Income is a flow of earnings received over a time period (such as wages, rent, interest, dividends, and transfer payments), whereas wealth is a stock of net assets owned at a point in time (including property, shares, pensions, and savings minus debts). Wealth inequality nearly always exceeds income inequality for two primary reasons: first, high-income households save a much higher fraction of their earnings and earn compounding capital returns on accumulated assets; second, real estate and financial portfolios are transferred across generations through inheritance, concentrating asset ownership over decades.",
        markScheme: [
          {
            point: "Accurately distinguishes income (flow of earnings over a period) from wealth (stock of net assets at a point in time).",
            keywords: ["flow of earnings", "stock of net assets", "point in time"],
          },
          {
            point: "Explains reason 1: affluent households save higher shares of income and earn compounding capital returns.",
            keywords: ["compounding", "save a much higher", "capital returns"],
          },
          {
            point: "Explains reason 2: intergenerational transfer of property and financial assets via inheritance.",
            keywords: ["inheritance", "generations", "asset ownership"],
          },
        ],
        commonError:
          "Treating high annual salaries as 'wealth' instead of distinguishing an annual earning flow from an accumulated net asset stock.",
        hints: [
          "Anchor your distinction in the classic economics contrast: flow per year vs stock at a moment in time.",
          "Think about how savings compound over time and pass from parents to children.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "inequality-lorenz-taxation",
        marks: 4,
        question:
          "Explain how the **Multidimensional Poverty Index (MPI)** improves upon single monetary thresholds such as the World Bank **$3.00/day (2021 PPP)** absolute poverty line.",
        modelAnswer:
          "Monetary lines such as the World Bank's $3.00/day (2021 PPP) threshold capture only whether a household's daily cash income or consumption covers bare physical survival basics, ignoring whether vital public services are actually accessible. By contrast, the Multidimensional Poverty Index is a composite measure tracking acute household deprivations across three core dimensions — Health, Education, and Standard of Living — using ten concrete indicators. These include nutrition and child mortality, years of schooling and school attendance, plus access to clean drinking water, sanitation, electricity, cooking fuel, adequate housing, and basic assets. Measuring overlapping non-income deprivations reveals families earning slightly above $3.00/day who still suffer severe poverty in healthcare, schooling, or sanitation, enabling far better-targeted public policy.",
        markScheme: [
          {
            point: "Identifies limitation of $3.00/day monetary line: tracks only cash income/consumption for bare physical survival while missing non-income needs.",
            keywords: ["bare physical survival", "cash income", "public services"],
          },
          {
            point: "Names all three core MPI dimensions: Health, Education, and Standard of Living (across 10 indicators).",
            keywords: ["health, education", "standard of living", "ten concrete"],
          },
          {
            point: "Provides concrete non-income indicators measured by MPI (e.g. child mortality, schooling, clean water, sanitation, electricity).",
            keywords: ["sanitation", "electricity", "child mortality", "schooling"],
          },
          {
            point: "Explains analytical advantage: uncovers households earning above $3.00/day who still suffer overlapping deprivations, improving policy targeting.",
            keywords: ["overlapping", "slightly above", "targeted"],
          },
        ],
        commonError:
          "Listing macroeconomic figures such as GDP per capita, CPI, or the Gini coefficient as components of the MPI instead of its three household deprivation dimensions.",
        hints: [
          "State what a single daily dollar figure misses about real household deprivation.",
          "Name the 3 dimensions and cite several of the 10 concrete household indicators tracked by the MPI.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "inequality-lorenz-taxation",
        marks: 4,
        question:
          "[HL] Country B levies progressive personal income tax brackets: **0%** on $0–$14,000; **15%** on $14,001–$44,000; and **30%** on income above $44,000. For a worker earning **$64,000**, calculate total income tax paid, the **Marginal Tax Rate (MTR)**, and the **Average Tax Rate (ATR)** (to 2 decimal places), and explain why earning $1 more never reduces net take-home pay.",
        modelAnswer:
          "Apply each bracket rate strictly to its income slice: Slice 1 ($0–$14,000) pays $14,000 × 0% = $0; Slice 2 ($14,001–$44,000, a $30,000 band) pays $30,000 × 15% = $4,500; Slice 3 ($44,001–$64,000, a $20,000 band) pays $20,000 × 30% = $6,000. Total income tax paid = $0 + $4,500 + $6,000 = $10,500. Because the worker's next dollar falls above $44,000, the Marginal Tax Rate (MTR) is 30%. The Average Tax Rate (ATR) is ($10,500 / $64,000) × 100 = 16.41% (notice MTR > ATR, confirming progressivity). Earning one additional dollar never cuts net pay because the 30% marginal rate applies exclusively to that single extra dollar — the worker keeps $0.70 of extra take-home income rather than having prior brackets re-taxed at 30%.",
        markScheme: [
          {
            point: "Accurately calculates slice-by-slice total income tax = $10,500 ($0 + $4,500 + $6,000).",
            keywords: ["$10,500", "10,500", "4,500"],
          },
          {
            point: "Correctly states the Marginal Tax Rate (MTR) = 30%.",
            keywords: ["30%", "mtr) is 30"],
          },
          {
            point: "Correctly computes Average Tax Rate (ATR) = 16.41% (($10,500 / $64,000) × 100).",
            keywords: ["16.41%", "16.41"],
          },
          {
            point: "Explains the marginal-slice rule: only the extra dollar faces 30% tax, leaving $0.70 additional take-home pay without re-taxing earlier slices.",
            keywords: ["exclusively to that", "$0.70", "prior brackets"],
          },
        ],
        commonError:
          "Multiplying the entire $64,000 salary by the top 30% bracket ($19,200) or omitting the $14,000 tax-free personal allowance slice.",
        hints: [
          "Split $64,000 into three slices: $14,000 (0%), $30,000 (15%), and $20,000 (30%).",
          "Divide total tax by total income ($64,000) for ATR, and check that MTR > ATR.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "inequality-lorenz-taxation",
        marks: 4,
        question:
          "[HL] Country C applies a uniform **10% VAT** on consumer goods. Household 1 earns **$20,000** and spends **$18,000** (pre-tax) on VAT-taxable goods; Household 2 earns **$100,000** and spends **$50,000** (pre-tax). Calculate each household's **VAT burden as a percentage of income** and explain why this proves the VAT is **regressive**.",
        modelAnswer:
          "Household 1 pays 10% × $18,000 = $1,800 in VAT, giving an indirect tax burden of ($1,800 / $20,000) × 100 = 9.0% of income. Household 2 pays 10% × $50,000 = $5,000 in VAT, giving an indirect tax burden of ($5,000 / $100,000) × 100 = 5.0% of income. Because a regressive tax is defined by a falling average tax rate as income increases (9.0% dropping to 5.0%), the uniform 10% VAT is mathematically regressive despite Household 2 paying more raw dollars. The underlying reason is that lower-income families spend a much larger proportion of earnings on taxed necessities (90% here) while wealthier households save a far greater share (50% here).",
        markScheme: [
          {
            point: "Computes Household 1 VAT paid ($1,800) and indirect tax burden = 9.0% of income.",
            keywords: ["$1,800", "9.0%"],
          },
          {
            point: "Computes Household 2 VAT paid ($5,000) and indirect tax burden = 5.0% of income.",
            keywords: ["$5,000", "5.0%"],
          },
          {
            point: "Defines regressive tax accurately via falling average tax rate as income rises (9.0% → 5.0%).",
            keywords: ["falling average tax rate", "dropping to 5.0%", "mathematically regressive"],
          },
          {
            point: "Explains underlying consumption-share mechanism: poorer households spend a larger proportion of income while rich households save more.",
            keywords: ["larger proportion", "necessities", "save a far greater"],
          },
        ],
        commonError:
          "Calling a flat 10% VAT 'proportional' because every shopper pays 10% at checkout, or calling it 'progressive' because Household 2 pays $5,000 rather than $1,800.",
        hints: [
          "Find dollar VAT paid (10% of spending) for each household, then divide each amount by that household's *total income*.",
          "Compare the two percentages of income (9.0% vs 5.0%) to classify the tax.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p4-q09",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "inequality-lorenz-taxation",
        marks: 5,
        question:
          "Explain **three** economic consequences of extreme income inequality, and explain why economists still distinguish between **equity** and **equality** when evaluating income differentials.",
        modelAnswer:
          "Extreme income inequality undermines macroeconomic performance in three key ways. First, it restricts aggregate consumption (C) because low-income households have a higher marginal propensity to consume (MPC) than wealthy households, who save a larger share of income. Second, unequal access to quality schooling and healthcare wastes human capital and traps children in low intergenerational mobility, holding back long-run LRAS growth. Third, severe disparities fuel higher crime, social polarization, and political instability, which deter domestic and foreign investment. Nevertheless, economists distinguish equality (identical measurable income shares, a positive concept) from equity (fairness, a normative judgement): moderate income differentials remain economically valuable because they reward effort, skill acquisition, risk-taking, and entrepreneurship rather than requiring every person to earn an identical wage.",
        markScheme: [
          {
            point: "Explains demand-side consequence: lower aggregate consumption because poorer households have a higher MPC than rich households.",
            keywords: ["marginal propensity to consume", "mpc", "aggregate consumption"],
          },
          {
            point: "Explains human-capital consequence: unequal schooling/healthcare wastes talent and traps intergenerational mobility (weaker LRAS).",
            keywords: ["human capital", "intergenerational mobility", "lras"],
          },
          {
            point: "Explains social/institutional consequence: higher crime, polarization, or political instability deterring investment.",
            keywords: ["crime", "political instability", "deter"],
          },
          {
            point: "Distinguishes positive equality (identical outcomes) from normative equity (fairness).",
            keywords: ["positive concept", "normative judgement", "fairness"],
          },
          {
            point: "Explains incentive role of moderate differentials in rewarding effort, investment, and entrepreneurship.",
            keywords: ["entrepreneurship", "reward effort", "risk-taking"],
          },
        ],
        commonError:
          "Treating 'equity' and 'equality' as interchangeable synonyms, or wrongly stating that wealthier households have a higher marginal propensity to consume than poorer households.",
        hints: [
          "Cover three distinct consequences: demand-side (MPC & consumption), supply-side (human capital & mobility), and social stability.",
          "Close by contrasting equality vs equity and explaining the incentive rationale for moderate wage differences.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "inequality-lorenz-taxation",
        marks: 6,
        question:
          "Evaluate the effectiveness of raising the **national minimum wage** and expanding **means-tested transfer payments** to reduce poverty and shift a country's **Lorenz curve** inward.",
        modelAnswer:
          "Raising the national minimum wage directly boosts hourly earnings for employed low-skilled workers, lifting bottom-quintile wage shares with minimal direct fiscal cost to the government budget. Yet its poverty-fighting reach is limited: it provides zero direct relief to households with no employed adults (such as unemployed, disabled, or single-carer families), and if pushed far above labour-market equilibrium it can induce employers to cut low-skilled hours, automate tasks, or pass higher labour costs onto consumer prices. Expanding means-tested transfer payments (such as targeted unemployment benefits or child allowances) addresses that gap by directing cash specifically to the poorest households at much lower budgetary cost than universal schemes like UBI, shifting the post-tax Lorenz curve inward and lowering the Gini coefficient. However, steep withdrawal of means-tested assistance as wages rise creates a poverty trap (high effective marginal clawback discouraging extra work), alongside administrative screening expenses and social stigma. Furthermore, neither policy alone upgrades workers' underlying productivity; pairing targeted transfers with long-run human-capital spending on quality education, vocational retraining, and preventative healthcare promotes equality of opportunity while shifting LRAS rightward. Overall, while a moderate minimum wage and well-tapered means-tested transfers can substantially alleviate short-term poverty, lasting equitable progress requires combining them with progressive taxation and human-capital investment to balance equity gains against efficiency and fiscal trade-offs.",
        markScheme: [
          {
            point: "Explains minimum-wage benefit: lifts hourly pay for employed low-skilled workers at low direct fiscal cost.",
            keywords: ["hourly earnings", "low-skilled workers", "minimal direct fiscal"],
          },
          {
            point: "Evaluates minimum-wage limitations: fails to aid jobless households and risks unemployment / automation / cost-push pressure if set too high.",
            keywords: ["no employed adults", "above labour-market equilibrium", "automate"],
          },
          {
            point: "Explains means-tested transfer benefit: targets poorest households at lower fiscal cost than universal schemes, shifting Lorenz inward / cutting Gini.",
            keywords: ["poorest households", "lower budgetary cost", "lowering the gini"],
          },
          {
            point: "Evaluates means-tested transfer drawbacks: poverty trap from steep benefit withdrawal, administrative costs, and stigma.",
            keywords: ["poverty trap", "withdrawal", "stigma"],
          },
          {
            point: "Integrates complementary long-run policy: targeted human-capital investment (education, retraining, healthcare) promoting equality of opportunity and rightward LRAS.",
            keywords: ["equality of opportunity", "human-capital", "lras rightward"],
          },
          {
            point: "Delivers balanced, justified overall judgement weighing equity gains against efficiency and fiscal trade-offs.",
            keywords: ["overall", "well-tapered", "equity gains against efficiency"],
          },
        ],
        commonError:
          "Assuming a higher minimum wage helps all households in poverty (ignoring unemployed households) or praising means-tested transfers without evaluating poverty-trap disincentives.",
        hints: [
          "Evaluate strengths AND drawbacks of BOTH policies systematically (minimum wage: employed vs jobless & hiring risk; means-tested transfers: targeting vs poverty trap & admin cost).",
          "Bring in complementary supply-side human-capital investment (education, healthcare, retraining) for top-band synthesis.",
          "Conclude with an explicit overall judgement balancing equity and efficiency trade-offs.",
        ],
      },
    ],
  },
];
