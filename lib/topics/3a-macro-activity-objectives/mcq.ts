import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1: MEASURING MACRO ACTIVITY & AD/AS MODELS (20 Qs)
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "3a-macro-activity-objectives-m1",
    title: "MCQ Paper 1 · Measuring Macro Activity & AD/AS Models",
    questions: [
      {
        id: "3a-macro-activity-objectives-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "measuring-macro-activity",
        question:
          "Which transaction is **excluded** when calculating a country's Gross Domestic Product (GDP) using the expenditure approach?",
        options: [
          "State unemployment benefits paid by the government to jobless workers",
          "Construction of a new public hospital funded by the central government",
          "Purchase of new automated machinery by a domestic car manufacturer",
          "Sale of domestically grown coffee beans to cafes in an overseas country",
        ],
        answerIndex: 0,
        explanation:
          "Unemployment benefits are **transfer payments** — they redistribute income without any current good or service being produced in exchange, so they are excluded from G in GDP. Public hospital construction (G), new machinery (I), and coffee exports (X) all represent newly produced domestic final output.",
        hints: [
          "GDP counts only spending on newly produced final goods and services.",
          "Check which item redistributes money without creating new current output.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "measuring-macro-activity",
        question:
          "An economy records the following annual figures (in $ billions): Consumption = 340, Investment = 85, Government purchases of goods and services = 115, State pension transfers = 30, Exports = 90, Imports = 110. What is the economy's **GDP**?",
        options: [
          "$500 billion",
          "$550 billion",
          "$520 billion",
          "$740 billion",
        ],
        answerIndex: 2,
        explanation:
          "Using GDP = C + I + G + (X − M) and excluding pension transfers: 340 + 85 + 115 + (90 − 110) = 540 − 20 = **$520 billion**. Including the $30 billion transfer payment wrongly yields $550 billion, and adding imports instead of subtracting them wrongly yields $740 billion.",
        hints: [
          "Recall the expenditure identity: GDP = C + I + G + (X − M).",
          "Exclude transfer payments (pensions) and remember that net exports (X − M) can be negative.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "measuring-macro-activity",
        question:
          "Country A's Gross Domestic Product (GDP) is $640 billion. Foreign multinational firms operating inside Country A repatriate $55 billion in profits to their home nations, while Country A's residents earn $20 billion in factor income from overseas investments. What is Country A's **Gross National Income (GNI)**?",
        options: [
          "$675 billion",
          "$605 billion",
          "$585 billion",
          "$715 billion",
        ],
        answerIndex: 1,
        explanation:
          "Net property income from abroad = factor income earned overseas ($20 bn) − factor income sent abroad ($55 bn) = −$35 bn. Therefore GNI = GDP + Net Property Income from Abroad = 640 − 35 = **$605 billion**. Adding $35 bn instead of subtracting yields the trap $675 billion.",
        hints: [
          "GNI = GDP + (income earned by residents abroad − income earned by foreigners domestically).",
          "Calculate net property income from abroad carefully: +20 − 55.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "measuring-macro-activity",
        question:
          "Over one year, Country B's Nominal GDP increases by **9.0%**, its GDP deflator rises from **100 to 109**, and its total population grows by **2.0%**. What happens to Country B's Real GDP and Real GDP per capita?",
        options: [
          "Real GDP rises by 9.0% while Real GDP per capita rises by 7.0%",
          "Real GDP rises by 2.0% while Real GDP per capita stays constant",
          "Real GDP falls by 2.0% while Real GDP per capita stays constant",
          "Real GDP stays constant while Real GDP per capita falls slightly",
        ],
        answerIndex: 3,
        explanation:
          "Because the GDP deflator rose by 9.0% (100 → 109), matching the 9.0% rise in Nominal GDP, **Real GDP stays constant** (0% real growth). Dividing unchanged real output across a 2.0% larger population causes **Real GDP per capita to fall** by approximately 2.0%.",
        hints: [
          "Compare the percentage change in Nominal GDP with the percentage change in the GDP deflator.",
          "If real output is flat while population grows, what must happen to output per person?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "measuring-macro-activity",
        question:
          "In 2025, an economy's Nominal GDP is **$560 billion** and its GDP deflator (base year = 100) is **112**. What is its **Real GDP** in constant base-year prices?",
        options: [
          "$448 billion",
          "$627 billion",
          "$500 billion",
          "$490 billion",
        ],
        answerIndex: 2,
        explanation:
          "Real GDP = (Nominal GDP ÷ GDP Deflator) × 100 = (560 ÷ 112) × 100 = 5 × 100 = **$500 billion**. Multiplying by 1.12 instead of dividing gives the inflated trap figure $627 billion, and subtracting 112 gives $448 billion.",
        hints: [
          "Use the deflator formula: Real GDP = (Nominal GDP ÷ GDP Deflator) × 100.",
          "Since prices rose by 12% above the base year, Real GDP must be lower than $560 billion.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "measuring-macro-activity",
        question:
          "Why does converting a lower-income country's GDP per capita using **Purchasing Power Parity (PPP)** generally produce a higher figure than using market exchange rates?",
        options: [
          "Local non-tradable goods and services are significantly cheaper in lower-income countries",
          "Market exchange rates automatically include unpaid household work and informal markets",
          "PPP figures add foreign aid inflows and environmental quality directly into national GDP",
          "Lower-income countries typically experience much higher deflation than wealthy economies",
        ],
        answerIndex: 0,
        explanation:
          "Because labour-intensive non-tradable services (haircuts, local transport, housing, street food) cost much less in lower-income nations, each unit of local currency buys more domestic goods than market exchange rates reflect. PPP adjusts for this lower domestic price level, raising measured purchasing power.",
        hints: [
          "Think about how much a haircut or restaurant meal costs in Vietnam or India compared with Switzerland.",
          "PPP equalizes the cost of a comparable basket of goods and services across countries.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "measuring-macro-activity",
        question:
          "How does **Green GDP** address a major limitation of conventional GDP as a measure of economic well-being?",
        options: [
          "It adds the imputed value of unpaid domestic childcare and volunteer community work",
          "It replaces income figures entirely with national surveys of subjective life satisfaction",
          "It adjusts national output upward whenever households enjoy more weekly leisure hours",
          "It subtracts the estimated monetary costs of environmental degradation and resource depletion",
        ],
        answerIndex: 3,
        explanation:
          "**Green GDP = Conventional GDP − Environmental Degradation & Resource Depletion Costs**. Conventional GDP ignores negative externalities such as deforestation and air pollution (and even counts pollution clean-up as positive output), whereas Green GDP accounts for lost natural capital.",
        hints: [
          "Focus specifically on what 'Green' represents in national income accounting.",
          "Conventional GDP treats environmental destruction as zero cost; Green GDP deducts those costs.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adas-models-equilibria",
        question:
          "Which mechanism correctly explains why the **Aggregate Demand (AD)** curve slopes downward from left to right?",
        options: [
          "Consumers substitute cheaper individual products for more expensive competing brands",
          "A lower average price level raises the real value of money savings, boosting consumption",
          "Lower product prices allow firms to cut wage rates and increase short-run output",
          "Falling average prices automatically cause governments to increase transfer payments",
        ],
        answerIndex: 1,
        explanation:
          "The downward slope of AD reflects the **wealth effect** (lower average price level raises real purchasing power of cash/financial wealth → higher C), the **interest-rate effect**, and the **international-trade effect**. Microeconomic substitution between individual brands does not apply when the *entire* price level changes.",
        hints: [
          "Remember the W-I-N mnemonic: Wealth, Interest-rate, and Net-export effects.",
          "Be careful not to confuse microeconomic demand for one product with macroeconomic Aggregate Demand.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "measuring-macro-activity",
        question:
          "During the **peak** phase of a business cycle, when actual Real GDP lies above the long-term potential output trend, which condition characterizes the economy?",
        options: [
          "A positive inflationary output gap with scarce labour and upward pressure on prices",
          "A negative deflationary output gap with abundant idle capacity and cyclical layoffs",
          "Two consecutive quarters of negative real GDP growth accompanied by falling CPI",
          "Zero frictional and structural unemployment alongside falling aggregate investment",
        ],
        answerIndex: 0,
        explanation:
          "When actual Real GDP exceeds potential full-employment output at a business-cycle peak, resources are over-stretched, producing a **positive (inflationary) output gap**, unemployment below the NRU, and upward wage/price pressure.",
        hints: [
          "Locate the peak on the business-cycle diagram relative to the dashed potential trend line.",
          "When actual output exceeds potential capacity, are resources idle or over-stretched?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "adas-models-equilibria",
        question:
          "A sharp rise in global crude oil and natural gas prices increases energy bills for domestic factories and transport firms. In the short run, what happens in the **AD/SRAS** model?",
        options: [
          "AD shifts rightward, raising Real GDP and increasing the average price level",
          "SRAS shifts rightward, raising Real GDP and lowering the average price level",
          "SRAS shifts leftward, lowering Real GDP and increasing the average price level",
          "AD shifts leftward, lowering Real GDP and reducing the average price level",
        ],
        answerIndex: 2,
        explanation:
          "Higher imported energy prices raise economy-wide unit production costs, shifting **SRAS leftward**. Equilibrium moves up along AD, causing Real GDP to fall (higher unemployment) and the average price level to rise (**cost-push inflation / stagflation**).",
        hints: [
          "Energy is a key production input across almost every industry.",
          "Does higher cost of production shift AD or SRAS, and in which direction?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "adas-models-equilibria",
        question:
          "In the **Monetarist / New Classical** AD/AS model, an economy initially at full employment experiences a surge in consumer confidence, opening a short-run **inflationary gap**. How does the economy self-correct in the long run?",
        options: [
          "Rising unemployment reduces wage demands, shifting SRAS rightward to full employment",
          "Tight labour markets bid up nominal wages, shifting SRAS leftward back to potential GDP",
          "Higher consumer spending permanently shifts vertical LRAS rightward to the new output",
          "Falling interest rates shift AD further rightward until spare capacity is restored",
        ],
        answerIndex: 1,
        explanation:
          "In an inflationary gap (`Y₁ > Y_fe`), intense competition for scarce workers drives **nominal wages upward**. Higher wage costs shift **SRAS leftward**, eliminating the excess output and returning Real GDP to vertical LRAS (`Y_fe`) at a permanently higher average price level.",
        hints: [
          "During an inflationary gap, actual output exceeds full employment, so labour markets are very tight.",
          "What happens to nominal wages and SRAS when firms compete aggressively for scarce workers?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adas-models-equilibria",
        question:
          "According to the **Keynesian** macroeconomic model, why can an economy remain trapped in a persistent deflationary (recessionary) gap below full-employment output?",
        options: [
          "Long-run aggregate supply is always vertical and shifts leftward whenever AD drops",
          "Commercial banks refuse to hold reserves whenever the general price level rises",
          "Export revenues always fall faster than import spending during deep contractions",
          "Nominal wages are sticky downwards due to contracts, unions, and minimum wages",
        ],
        answerIndex: 3,
        explanation:
          "Keynesians argue that **downward wage rigidity** (employment contracts, minimum-wage laws, trade-union resistance, and morale/efficiency-wage concerns) prevents nominal wages from falling swiftly during recessions, blocking automatic Monetarist self-correction.",
        hints: [
          "Compare the Monetarist assumption of flexible wages against the Keynesian assumption.",
          "Why don't workers simply accept immediate 15% nominal pay cuts during a recession?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "adas-models-equilibria",
        question:
          "In the **Keynesian AD/AS model**, an economy is operating deep inside the **horizontal (elastic) section** of its AS curve. What is the effect of a moderate rightward shift in Aggregate Demand?",
        options: [
          "The average price level rises sharply while Real GDP remains completely unchanged",
          "Both the average price level and cyclical unemployment rise at the same time",
          "Real GDP rises substantially while the average price level remains roughly constant",
          "Real GDP falls slightly while structural unemployment drops immediately to zero",
        ],
        answerIndex: 2,
        explanation:
          "In the horizontal section of Keynesian AS, abundant unemployed labour and idle factory capacity allow firms to expand output to meet higher AD without competing for scarce resources — so **Real GDP rises with minimal or zero inflationary pressure**.",
        hints: [
          "Sketch a horizontal AS line and shift a downward-sloping AD curve to the right.",
          "Look at what happens to the intersection's height (Price Level) vs horizontal position (Real GDP).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "adas-models-equilibria",
        question:
          "Which event is most likely to shift **Long-Run Aggregate Supply (LRAS)** (and the vertical section of Keynesian AS) to the **right**?",
        options: [
          "Nationwide investment in STEM education, broadband infrastructure, and AI adoption",
          "A temporary central-bank interest rate cut aimed at stimulating retail borrowing",
          "A one-year government cash rebate boosting household spending on imported electronics",
          "A sudden depreciation of the domestic currency raising the cost of imported fuel",
        ],
        answerIndex: 0,
        explanation:
          "Shifting **LRAS** rightward requires increasing the economy's long-term productive capacity through greater factor quantity, higher human/physical capital quality, or technological innovation. Interest-rate cuts and cash rebates shift **AD**, while currency-driven fuel hikes shift **SRAS** leftward.",
        hints: [
          "Separate demand-side shocks (AD) and short-run input cost shocks (SRAS) from permanent capacity gains (LRAS).",
          "Which option raises worker productivity and potential full-employment output permanently?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "adas-models-equilibria",
        question:
          "Suppose an economy faces a severe deflationary gap and the government launches major deficit-financed infrastructure spending. How do the **Keynesian** and **Monetarist** models differ in predicting the outcome?",
        options: [
          "Keynesians expect pure inflation; Monetarists expect higher Real GDP with zero inflation",
          "Keynesians expect output recovery with low inflation; Monetarists expect higher prices at full employment",
          "Both schools predict that infrastructure spending shifts SRAS left and worsens unemployment",
          "Keynesians expect flexible wage cuts to close the gap; Monetarists advocate higher tax rates",
        ],
        answerIndex: 1,
        explanation:
          "Under Keynesian assumptions (spare capacity + sticky downward wages), AD stimulus closes the recessionary gap smoothly with minimal inflation. Monetarists contend the economy would self-correct to vertical LRAS anyway, so extra AD stimulus risks overheating prices without permanently raising output past Y_fe (unless the infrastructure also boosts LRAS).",
        hints: [
          "Contrast how each model views the economy's starting point and self-correction mechanism.",
          "Who favours active AD intervention in recessions, and who warns about purely inflationary long-run AD boosts?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "measuring-macro-activity",
        question:
          "A domestic farmer sells harvested wheat to a flour mill for **$120**; the mill sells milled flour to a bakery for **$210**; the bakery sells freshly baked bread to households for **$350**. Using the **output (value-added) approach**, what total value do these three stages add to GDP?",
        options: [
          "$680",
          "$230",
          "$560",
          "$350",
        ],
        answerIndex: 3,
        explanation:
          "Summing gross value added at each stage gives $120 + ($210 − $120) + ($350 − $210) = $120 + $90 + $140 = **$350**, matching the final market price of bread. Adding all three gross revenues ($120 + $210 + $350 = $680) commits the classic **double-counting** trap by counting intermediate wheat and flour multiple times.",
        hints: [
          "Compute value added at each stage: Stage Output Value minus Intermediate Input Cost.",
          "Verify that total value added across all stages equals the market value of the final consumer good.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "measuring-macro-activity",
        question:
          "In 2025, an economy generates Nominal GDP of **$792 billion** and Real GDP (valued at base-year prices) of **$660 billion**. What is the economy's **GDP deflator** in 2025?",
        options: [
          "120.0",
          "83.3",
          "132.0",
          "112.0",
        ],
        answerIndex: 0,
        explanation:
          "Rearranging `Real GDP = (Nominal GDP ÷ GDP Deflator) × 100` gives `GDP Deflator = (Nominal GDP ÷ Real GDP) × 100 = (792 ÷ 660) × 100 = 1.20 × 100 =` **120.0**. Inverting the fraction (`660 ÷ 792 × 100`) wrongly yields 83.3, while subtracting `$792 − $660` produces the trap figure 132.0.",
        hints: [
          "Rearrange the Real GDP formula to solve for GDP Deflator = (Nominal GDP ÷ Real GDP) × 100.",
          "Since Nominal GDP exceeds Real GDP, prices rose above the base year, so the deflator must exceed 100.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adas-models-equilibria",
        question:
          "How does the **interest-rate effect** help explain why a lower domestic average price level increases total Aggregate Demand?",
        options: [
          "Lower prices raise central-bank reserve ratios, discouraging household borrowing and investment",
          "Lower prices directly increase foreign exchange reserves, causing domestic interest rates to climb",
          "Lower prices reduce money needed for transactions, lowering interest rates and stimulating C and I",
          "Lower prices guarantee higher nominal corporate profits, automatically boosting government spending",
        ],
        answerIndex: 2,
        explanation:
          "When the average price level falls, households and firms need **less money for everyday transactions**, which reduces money demand and puts downward pressure on **interest rates**, stimulating interest-sensitive **Consumption (C)** and **Investment (I)**. Confusing lower prices with *higher* interest rates reverses the monetary transmission channel.",
        hints: [
          "Think about how much cash or bank deposits people need to hold when average prices are lower.",
          "Follow the chain: lower price level → lower money demand → interest rates fall → impact on borrowing for C and I.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "adas-models-equilibria",
        question:
          "In the **Keynesian three-section AS model**, an economy operates in the **upward-sloping (intermediate) section** as it approaches full employment. What occurs when Aggregate Demand shifts rightward?",
        options: [
          "Real GDP expands rapidly while the average price level remains completely fixed",
          "Both Real GDP and the average price level rise as localized resource bottlenecks emerge",
          "The average price level surges sharply while Real GDP remains strictly unchanged",
          "Real GDP falls slightly while the average price level drops toward base-year levels",
        ],
        answerIndex: 1,
        explanation:
          "In the curved **intermediate section** of Keynesian AS, some industries still have spare capacity while others encounter scarce skilled labour and raw-material **bottlenecks**. Consequently, a rightward AD shift increases **both Real GDP and the average price level**. Constant prices apply only to the flat horizontal zone, and fixed Real GDP applies only to the vertical wall.",
        hints: [
          "Recall the three distinct zones of the Keynesian AS curve: horizontal, curved intermediate, and vertical.",
          "In the curved bottleneck zone, are resources completely idle, completely full, or mixed across industries?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "adas-models-equilibria",
        question:
          "In the **Monetarist / New Classical** AD/AS model, a sharp fall in export demand opens a short-run **deflationary gap** ({{Y < Y_fe}}). How does the economy automatically return to long-run equilibrium?",
        options: [
          "Rising consumer optimism shifts AD rightward without any adjustment in wages or prices",
          "Vertical LRAS shifts permanently leftward to match the lower recessionary level of output",
          "Tight labour shortages force nominal wages upward, shifting SRAS leftward to restore balance",
          "Excess labour supply pushes nominal wages downward, shifting SRAS rightward back to potential output",
        ],
        answerIndex: 3,
        explanation:
          "Monetarist/New Classical theory assumes **flexible wages and input prices**. During a deflationary gap, high cyclical unemployment creates excess labour supply that drives **nominal wages downward**, lowering unit costs and shifting **SRAS rightward** until Real GDP returns to vertical LRAS ({{Y_fe}}) at a lower average price level. Shifting LRAS leftward wrongly treats a temporary demand drop as permanent capacity loss.",
        hints: [
          "When output falls below vertical LRAS, does the labour market face excess supply or excess demand?",
          "Trace how falling nominal wages affect firm production costs and the position of SRAS.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2: MACRO OBJECTIVES, INFLATION & [HL] PHILLIPS CURVE (20 Qs)
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "3a-macro-activity-objectives-m2",
    title: "MCQ Paper 2 · Macro Objectives, CPI, Debt & [HL] Phillips Curve",
    questions: [
      {
        id: "3a-macro-activity-objectives-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "An economy has **18.4 million** employed workers, **1.6 million** unemployed people actively seeking work, and **5.0 million** economically inactive working-age adults. What is the official **unemployment rate**?",
        options: [
          "6.4%",
          "8.0%",
          "8.7%",
          "10.0%",
        ],
        answerIndex: 1,
        explanation:
          "Labour Force = Employed + Unemployed = 18.4 + 1.6 = 20.0 million (inactive adults are excluded). Unemployment Rate = (1.6 ÷ 20.0) × 100 = **8.0%**. Dividing by working-age population (25m) wrongly yields 6.4%, and dividing by employed workers (18.4m) wrongly yields 8.7%.",
        hints: [
          "First find the Labour Force = Employed + Unemployed (exclude economically inactive people).",
          "Unemployment Rate = (Unemployed ÷ Labour Force) × 100.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "During a prolonged recession, 200,000 long-term jobless workers become discouraged and stop actively looking for work, while total employment remains unchanged. What happens to the official **unemployment rate** and **hidden unemployment**?",
        options: [
          "The official unemployment rate rises and hidden unemployment falls sharply",
          "Both the official unemployment rate and hidden unemployment rise together",
          "The official unemployment rate stays constant while hidden unemployment falls",
          "The official unemployment rate falls even though hidden unemployment rises",
        ],
        answerIndex: 3,
        explanation:
          "Discouraged workers leave both the numerator (unemployed) and denominator (labour force) of the ILO unemployment rate, mechanically pushing the **official unemployment rate down** while **hidden unemployment rises** — masking genuine labour-market distress.",
        hints: [
          "Remember the ILO rule: to be counted as officially unemployed, a person must be actively seeking work.",
          "Test with numbers: if 1m/10m = 10% and 0.2m stop searching, the new ratio is 0.8m/9.8m = 8.16%.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Hundreds of bank tellers lose their jobs permanently as customers switch to mobile banking apps, yet local firms simultaneously report severe shortages of cybersecurity engineers. Which type of unemployment does this illustrate?",
        options: [
          "Structural unemployment",
          "Cyclical unemployment",
          "Seasonal unemployment",
          "Frictional unemployment",
        ],
        answerIndex: 0,
        explanation:
          "**Structural unemployment** arises from a long-term mismatch between displaced workers' skills (or locations) and the skills demanded by expanding sectors, often driven by technological change or industrial restructuring.",
        hints: [
          "Notice that job vacancies exist at the same time as layoffs, indicating a skills mismatch rather than a general lack of AD.",
          "Match technological displacement + skills mismatch to the four unemployment types.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Define",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Which combination of unemployment types makes up the **Natural Rate of Unemployment (NRU)** when an economy operates at full-employment output ({{Y_fe}})?",
        options: [
          "Cyclical, structural, and hidden unemployment combined",
          "Cyclical and frictional unemployment with zero structural unemployment",
          "Frictional, seasonal, and structural unemployment combined",
          "Only involuntary part-time and seasonal unemployment combined",
        ],
        answerIndex: 2,
        explanation:
          "At full employment (`Y_fe`), **cyclical (demand-deficient) unemployment is zero**, leaving only equilibrium/supply-side unemployment: **NRU = Frictional + Seasonal + Structural unemployment**.",
        hints: [
          "Which single type of unemployment disappears when Aggregate Demand is sufficient for full employment?",
          "Use the S-F-S-C mnemonic to separate the NRU components from cyclical unemployment.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "A country's CPI basket contains three categories: **Food** (weight 40%, index 110), **Housing** (weight 40%, index 105), and **Transport** (weight 20%, index 120). What is the country's **weighted CPI**?",
        options: [
          "111.7",
          "108.5",
          "112.0",
          "110.0",
        ],
        answerIndex: 3,
        explanation:
          "Weighted CPI = (0.40 × 110) + (0.40 × 105) + (0.20 × 120) = 44.0 + 42.0 + 24.0 = **110.0**. Taking an unweighted simple average `(110 + 105 + 120) ÷ 3` wrongly yields 111.7.",
        hints: [
          "Multiply each category's price index by its decimal weight (0.40, 0.40, 0.20).",
          "Sum the three weighted contributions: 44 + 42 + 24.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "An economy's Consumer Price Index (CPI) rises from **125.0** in 2024 to **130.0** in 2025. What is the **annual inflation rate** in 2025?",
        options: [
          "5.0%",
          "4.0%",
          "3.8%",
          "4.5%",
        ],
        answerIndex: 1,
        explanation:
          "Inflation rate = ((130.0 − 125.0) ÷ 125.0) × 100 = (5.0 ÷ 125.0) × 100 = **4.0%**. Simply subtracting `130 − 125 = 5.0%` is a classic exam error — you must always divide by the earlier year's CPI (125.0), not by 100!",
        hints: [
          "Use the percentage-change formula: ((CPI₂ − CPI₁) ÷ CPI₁) × 100.",
          "Be sure to divide the 5-point increase by 125, not by 100 or 130.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Between 2023 and 2025, an economy's annual CPI inflation rate slows from **6.5%** to **2.0%**. Which term accurately describes this change and its effect on the average price level?",
        options: [
          "Disinflation: average prices are still rising, but at a slower annual pace",
          "Deflation: average prices are falling steadily across consumer baskets",
          "Stagflation: average prices are falling while unemployment surges higher",
          "Reflation: average prices are frozen at their base-year index value",
        ],
        answerIndex: 0,
        explanation:
          "A positive inflation rate declining from 6.5% to 2.0% is **disinflation**: the general price level is *still rising* (+2.0% per year), just less rapidly than before. **Deflation** requires a *negative* inflation rate.",
        hints: [
          "Check the sign of the 2.0% inflation rate: is it positive or negative?",
          "Distinguish carefully between falling inflation *rates* and falling price *levels*.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Why do central banks strongly fear a **malign demand-side deflationary spiral**?",
        options: [
          "Falling prices erode the real value of fixed-rate loans, wiping out household savers",
          "Falling prices stimulate excessive business investment and overheat full-employment capacity",
          "Expectations of lower future prices delay consumption while raising real debt burdens",
          "Falling prices automatically eliminate cyclical unemployment by boosting nominal wages",
        ],
        answerIndex: 2,
        explanation:
          "During demand-side deflation, households postpone big-ticket purchases expecting cheaper prices later, shrinking AD further. Simultaneously, falling prices and incomes **increase the real burden of fixed nominal debts**, squeezing borrowers, cutting profits, and triggering layoffs.",
        hints: [
          "If a new laptop or car is expected to cost 5% less next year, what do consumers do today?",
          "Also consider what happens to a fixed $200,000 mortgage when wages and prices fall.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Which factor causes the **Consumer Price Index (CPI)** to potentially *overstate* the true rise in a household's cost of living?",
        options: [
          "CPI completely omits spending on food, utilities, and rental housing from the basket",
          "CPI includes wholesale factory-gate raw materials rather than retail consumer prices",
          "CPI assigns equal unweighted importance to luxury items and everyday essentials",
          "Fixed basket weights ignore consumers substituting away from items whose prices jump",
        ],
        answerIndex: 3,
        explanation:
          "**Substitution bias** occurs because CPI holds basket weights fixed between surveys; when beef prices soar, real shoppers switch toward cheaper chicken, moderating their actual cost-of-living rise compared with the rigid CPI basket.",
        hints: [
          "Think about how fixed weights behave when one product's price spikes sharply.",
          "Do real consumers keep buying the exact same quantity of a suddenly expensive item?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "A government reduces its annual **budget deficit** from $90 billion in 2024 to $40 billion in 2025. Assuming no other debt adjustments, what happens to the country's **national debt** during 2025?",
        options: [
          "National debt still increases by $40 billion, though at a slower rate than in 2024",
          "National debt decreases by $50 billion because the deficit was cut by $50 billion",
          "National debt decreases by $40 billion because government borrowing declined",
          "National debt stays completely unchanged until tax revenues fall below zero",
        ],
        answerIndex: 0,
        explanation:
          "A **budget deficit** is an annual *flow* (`G > T`), while **national debt** is the cumulative *stock*. Running a smaller $40 billion deficit still requires borrowing $40 billion, so the total **national debt rises by $40 billion**. Debt falls only when the government runs a budget *surplus*.",
        hints: [
          "Distinguish between a flow (annual budget deficit) and a stock (accumulated national debt).",
          "If a bathtub still has water flowing in at a slower rate, does the water level fall or rise more slowly?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "[HL] Starting from equilibrium on a downward-sloping **Short-Run Phillips Curve (SRPC)**, the government cuts income taxes and raises public spending to boost Aggregate Demand. What is the **short-run** effect on the Phillips Curve diagram?",
        options: [
          "SRPC shifts rightward, raising both inflation and unemployment simultaneously",
          "The economy moves upward and left along the existing SRPC (higher inflation, lower unemployment)",
          "The economy moves downward and right along SRPC (lower inflation, higher unemployment)",
          "Vertical LRPC shifts leftward immediately, lowering the natural rate of unemployment",
        ],
        answerIndex: 1,
        explanation:
          "Changes in Aggregate Demand cause **movements along** a given SRPC. Expansionary fiscal policy raises AD, reducing cyclical unemployment while creating upward demand-pull inflation — an **upward-left movement along SRPC**.",
        hints: [
          "Remember: AD shocks slide *along* SRPC; supply shocks and expectations *shift* SRPC.",
          "With higher AD, does unemployment rise or fall, and does inflation rise or fall?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "[HL] A global grain and energy crisis triggers severe cost-push inflation across an economy. How is this **stagflation** shock represented on the **Phillips Curve** diagram?",
        options: [
          "A downward movement along the existing SRPC toward lower inflation",
          "An inward (leftward) shift of SRPC toward lower inflation and lower unemployment",
          "An outward (rightward) shift of SRPC toward higher inflation and higher unemployment",
          "A leftward shift of vertical LRPC with inflation falling to zero",
        ],
        answerIndex: 2,
        explanation:
          "An adverse supply shock shifts SRAS leftward, simultaneously pushing **inflation up and unemployment up** (stagflation). On the Phillips Curve diagram, worse trade-offs at every unemployment rate are shown by an **outward (rightward) shift of SRPC**.",
        hints: [
          "Stagflation means BOTH inflation and unemployment rise together — impossible along a single downward-sloping curve!",
          "Which direction must SRPC shift to produce higher inflation at any given unemployment rate?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "[HL] According to the Monetarist / New Classical **Long-Run Phillips Curve (LRPC)** model, why can expansionary demand-side policy NOT permanently hold unemployment below the Natural Rate of Unemployment (NRU)?",
        options: [
          "Expansionary fiscal policy immediately causes deflation, forcing firms to cut jobs",
          "Central banks always reduce the money supply whenever structural unemployment drops",
          "Workers permanently accept lower real wages even as consumer prices accelerate",
          "Higher inflation expectations lead workers to demand higher nominal wages, shifting SRPC outward back to NRU",
        ],
        answerIndex: 3,
        explanation:
          "Once higher inflation erodes real wages, workers revise their **inflation expectations upward** and bargain for higher nominal wages. Rising wage costs shift SRAS left and **SRPC outward**, returning unemployment to vertical **LRPC at the NRU** — leaving only permanently higher inflation.",
        hints: [
          "Trace the Monetarist A → B → C adjustment process on the Phillips Curve.",
          "What do workers demand once they realize 5% inflation has shrunk the purchasing power of their pay?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Apply",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "[HL] Which government policy is most likely to shift the **Long-Run Phillips Curve (LRPC)** to the **left**?",
        options: [
          "Increasing central-bank money supply growth to push AD above full employment",
          "Funding targeted vocational retraining, job-matching portals, and regional labour mobility grants",
          "Imposing higher import tariffs on industrial machinery and semiconductor components",
          "Cutting personal income taxes for one year solely to boost short-term retail spending",
        ],
        answerIndex: 1,
        explanation:
          "Shifting **LRPC leftward** requires permanently reducing the **Natural Rate of Unemployment (NRU)** — i.e. cutting structural and frictional unemployment. Vocational retraining and job-matching supply-side reforms directly shrink skills and information mismatches.",
        hints: [
          "LRPC sits vertically at the NRU (frictional + seasonal + structural unemployment).",
          "Which policy lowers structural or frictional unemployment rather than temporarily shifting AD?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Country D begins the year with a **Debt-to-GDP ratio of 80%**. Over the year, Country D's total national debt grows by **3.0%** while its Nominal GDP grows by **6.0%**. What happens to Country D's Debt-to-GDP ratio?",
        options: [
          "It falls because Nominal GDP grew faster than total national debt",
          "It rises by 3.0 percentage points because the government ran a deficit",
          "It stays fixed at 80% because both national debt and GDP increased",
          "It rises above 83% because nominal GDP growth adds to debt servicing",
        ],
        answerIndex: 0,
        explanation:
          "Debt-to-GDP is the fraction `National Debt ÷ Nominal GDP`. When the denominator (Nominal GDP, +6.0%) grows faster than the numerator (National Debt, +3.0%), the **Debt-to-GDP ratio falls** (to `80 × 1.03 / 1.06 ≈ 77.7%`). Strong economic growth is therefore crucial for debt sustainability!",
        hints: [
          "Look at the ratio National Debt ÷ Nominal GDP: numerator rises 3%, denominator rises 6%.",
          "Does a fraction get larger or smaller when the denominator grows faster than the numerator?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "A national labour-force survey records **27.0 million** employed workers, **3.0 million** unemployed active job-seekers, and a **Labour Force Participation Rate (LFPR) of 75%**. How many working-age residents are **economically inactive**?",
        options: [
          "7.5 million",
          "13.0 million",
          "10.0 million",
          "3.0 million",
        ],
        answerIndex: 2,
        explanation:
          "First sum the Labour Force = `27.0m + 3.0m = 30.0 million`. Since `LFPR = Labour Force ÷ Working-Age Population = 75%`, total Working-Age Population = `30.0m ÷ 0.75 = 40.0 million`. Therefore economically inactive adults = `40.0m − 30.0m =` **10.0 million**. Taking 25% of the 30.0 million labour force wrongly yields 7.5 million, and treating unemployed job-seekers as inactive wrongly yields 13.0 million.",
        hints: [
          "Step 1: Add employed (27.0m) and unemployed active job-seekers (3.0m) to find the Labour Force.",
          "Step 2: Divide the Labour Force by 0.75 to find the total Working-Age Population, then subtract the Labour Force.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q17",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "A qualified software designer voluntarily leaves an advertising agency to spend four weeks interviewing for better-matched roles at competing technology firms. Which type of unemployment does this illustrate?",
        options: [
          "Frictional unemployment",
          "Structural unemployment",
          "Cyclical unemployment",
          "Seasonal unemployment",
        ],
        answerIndex: 0,
        explanation:
          "**Frictional unemployment** occurs temporarily as workers transition between jobs and gather information about open vacancies — it is a healthy part of the Natural Rate of Unemployment. Unlike **structural unemployment**, the worker's skills already match market demand rather than being obsolete.",
        hints: [
          "Notice the joblessness is brief and voluntary while searching among existing matching vacancies.",
          "Separate temporary job-search gaps from long-term skills mismatches or recession layoffs.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "During a prolonged demand downturn, Country K's consumer basket price index falls from **160.0** to **152.0** over twelve months. What annual **deflation rate** (percentage change in the price level) did Country K experience?",
        options: [
          "−8.0%",
          "−5.3%",
          "+5.0%",
          "−5.0%",
        ],
        answerIndex: 3,
        explanation:
          "Percentage price-level change = `((152.0 − 160.0) ÷ 160.0) × 100 = (−8.0 ÷ 160.0) × 100 =` **−5.0%** (indicating 5.0% deflation). Reporting the raw index-point drop `152.0 − 160.0 = −8.0%` forgets to divide by the starting index (160.0), while dividing by the ending index (152.0) wrongly produces −5.3%.",
        hints: [
          "Compute percentage change relative to the starting index: ((New Index − Old Index) ÷ Old Index) × 100.",
          "Divide the −8.0 index-point decline by 160.0, keeping the negative sign for deflation.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "[HL] To cool overheating demand, a central bank raises interest rates sharply, shifting Aggregate Demand leftward in the short run. How does this immediate adjustment appear on the **Short-Run Phillips Curve (SRPC)**?",
        options: [
          "SRPC shifts rightward, raising both inflation and unemployment simultaneously",
          "Vertical LRPC shifts immediately rightward toward a permanently higher NRU",
          "The economy moves downward and right along the existing SRPC (lower inflation, higher unemployment)",
          "The economy moves upward and left along the existing SRPC (higher inflation, lower unemployment)",
        ],
        answerIndex: 2,
        explanation:
          "Because Aggregate Demand changes slide *along* a fixed SRPC, contractionary monetary policy lowers demand-pull inflation while raising cyclical unemployment — a **downward-right movement along the existing SRPC**. Students often mistakenly shift SRPC outward whenever unemployment rises, forgetting that shifts come from supply shocks or changing inflation expectations.",
        hints: [
          "Apply the mnemonic: AD changes slide *along* SRPC; supply shocks and expectations *shift* SRPC.",
          "When AD falls, does inflation rise or fall, and does cyclical unemployment rise or fall?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Rapid breakthroughs in low-cost renewable energy and industrial robotics shift Aggregate Supply rightward, causing the average price level to fall by **1.5%** while Real GDP expands by **4.0%**. How do economists classify this episode?",
        options: [
          "Malign demand-side deflation triggered by collapsing household consumption",
          "Benign supply-side deflation driven by falling production costs and rising productivity",
          "Disinflation caused by slower positive CPI growth during a demand boom",
          "Stagflation resulting from cost-push shocks raising unemployment and prices",
        ],
        answerIndex: 1,
        explanation:
          "When falling average prices stem from a **rightward shift of Aggregate Supply** (productivity gains and cheaper energy inputs), real output and employment **expand** alongside lower prices — termed **benign supply-side deflation**. Treating all negative inflation as a malign demand-side spiral misses the crucial distinction between supply-driven and demand-driven price declines.",
        hints: [
          "Check BOTH indicators: prices fell (−1.5%), yet Real GDP grew strongly (+4.0%).",
          "Which curve must shift rightward to lower the price level while expanding Real GDP?",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3: INEQUALITY, LORENZ, [HL] TAXATION & SYNTHESIS (20 Qs)
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "3a-macro-activity-objectives-m3",
    title: "MCQ Paper 3 · Inequality, Lorenz, [HL] Taxation & Mixed Synthesis",
    questions: [
      {
        id: "3a-macro-activity-objectives-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Which statement accurately distinguishes **income** from **wealth** in the analysis of economic inequality?",
        options: [
          "Income is a stock of property assets, whereas wealth is an annual flow of wages",
          "Income excludes dividend payments, whereas wealth includes only cash savings",
          "Income is a flow of earnings over time, whereas wealth is a stock of net assets",
          "Income inequality is always more severe than wealth inequality across all countries",
        ],
        answerIndex: 2,
        explanation:
          "**Income** is a *flow* earned over a period (wages, rent, interest, profits, transfers), while **wealth** is a *stock* of net assets held at a point in time (property, shares, savings minus liabilities). Wealth inequality is typically much higher than income inequality due to compounding returns and inheritance.",
        hints: [
          "Recall the classic economics distinction between a flow (per year) and a stock (at a point in time).",
          "Does a house owned outright represent an annual flow or an accumulated stock?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Between 2015 and 2025, Country P's **Lorenz curve** bows noticeably **further away** from the 45° line of perfect equality. What does this shift indicate?",
        options: [
          "Income inequality has widened and Country P's Gini coefficient has increased",
          "Income inequality has narrowed and Country P's Gini coefficient has fallen",
          "Absolute poverty has necessarily risen even if every quintile's real income doubled",
          "Average GDP per capita has fallen because Area B expanded above 0.50",
        ],
        answerIndex: 0,
        explanation:
          "As a Lorenz curve bows further downward from the 45° line of perfect equality, **Area A increases**, causing the **Gini coefficient (`A ÷ (A + B)`) to rise** — indicating a more unequal income distribution. Note that Lorenz curves track *shares*, not absolute income levels.",
        hints: [
          "On a Lorenz diagram, the 45° line represents perfect equality (Gini = 0).",
          "Moving further away from perfect equality makes Area A larger or smaller?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "On a country's Lorenz curve diagram (where total area under the 45° line equals 0.50), the area between the line of perfect equality and the Lorenz curve (**Area A**) is **0.21**, and the area beneath the Lorenz curve (**Area B**) is **0.29**. What is the country's **Gini coefficient**?",
        options: [
          "0.21",
          "0.58",
          "0.72",
          "0.42",
        ],
        answerIndex: 3,
        explanation:
          "Gini equals Area A divided by the combined triangle area (Area A plus Area B): 0.21 ÷ (0.21 + 0.29) = 0.21 ÷ 0.50 = **0.42**. Giving 0.21 forgets to divide by 0.50, while 0.58 wrongly divides Area B by 0.50 and 0.72 divides Area A by Area B.",
        hints: [
          "Recall the Gini formula: Gini = Area A ÷ (Area A + Area B).",
          "Since A + B = 0.50, dividing by 0.50 is identical to multiplying Area A by 2.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "inequality-lorenz-taxation",
        question:
          "In a wealthy economy, every resident earns well above $20/day (PPP), yet 16% of households earn less than 50% of the national median income and struggle to afford internet access, decent housing, or school trips. This situation best illustrates:",
        options: [
          "Widespread absolute poverty measured by the World Bank $3.00/day (2021 PPP) extreme line",
          "Significant relative poverty despite the near-elimination of extreme absolute poverty",
          "Perfect income equality paired with a Gini coefficient close to zero",
          "Severe structural deflation depressing the national median household income",
        ],
        answerIndex: 1,
        explanation:
          "**Absolute poverty** tracks inability to meet physical survival basics (e.g. $3.00/day PPP), whereas **relative poverty** measures falling below a threshold share (often 50% or 60%) of national median income — capturing social exclusion inside affluent nations.",
        hints: [
          "Notice the benchmark mentioned: 50% of national median income.",
          "Which poverty concept is tied to a society's median living standard rather than survival calories?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Which three core dimensions are combined in the **Multidimensional Poverty Index (MPI)** to capture poverty beyond monetary income alone?",
        options: [
          "Health, education, and standard of living",
          "Real GDP per capita, CPI inflation, and national debt",
          "Gini coefficient, corporate tax rates, and trade openness",
          "Wage growth, unemployment rate, and stock-market wealth",
        ],
        answerIndex: 0,
        explanation:
          "The **MPI** assesses acute household-level deprivations across **Health** (nutrition, child mortality), **Education** (years of schooling, attendance), and **Standard of Living** (cooking fuel, sanitation, drinking water, electricity, housing, assets).",
        hints: [
          "MPI shares the same three broad human-development pillars as HDI, measured through 10 deprivation indicators.",
          "Eliminate any option built around purely macroeconomic or financial metrics.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Why is a uniform **15% Value Added Tax (VAT)** on all consumer goods classified as a **regressive** tax?",
        options: [
          "Higher-income earners face a legally lower percentage VAT rate at checkout",
          "VAT revenues automatically decline whenever total consumer expenditure expands",
          "Lower-income households spend a higher proportion of income, so VAT takes a larger share of their income",
          "Firms absorb 100% of indirect taxes, reducing corporate profits rather than consumer prices",
        ],
        answerIndex: 2,
        explanation:
          "Even though the checkout rate is 15% for everyone, poorer households spend a far larger share of their income on necessities (higher APC) while rich households save more. Thus **VAT paid ÷ Income** is higher for low-income households — the exact definition of a **regressive tax**.",
        hints: [
          "Tax classification (progressive/proportional/regressive) always compares total tax paid to total *income*.",
          "Compare the fraction of income spent on consumption by a $20,000 earner vs a $200,000 earner.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "[HL] Country T sets progressive personal income tax brackets as follows: **0%** on $0–$12,000; **15%** on $12,001–$32,000; **30%** on income above $32,000. How much **total income tax** does an individual earning **$52,000** pay?",
        options: [
          "$15,600",
          "$9,000",
          "$12,000",
          "$7,800",
        ],
        answerIndex: 1,
        explanation:
          "Slice income by bracket: First $12,000 × 0% = $0; next $20,000 ($12,001–$32,000) × 15% = $3,000; top $20,000 ($32,001–$52,000) × 30% = $6,000. Total tax = $0 + $3,000 + $6,000 = **$9,000**. Multiplying all $52,000 by 30% wrongly produces $15,600.",
        hints: [
          "Never multiply the entire $52,000 by the top 30% bracket rate!",
          "Compute the tax on each slice: $12,000 at 0%, $20,000 at 15%, and $20,000 at 30%.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "[HL] Under a progressive tax schedule — **0%** on $0–$10,000, **10%** on $10,001–$30,000, and **30%** above $30,000 — a worker earns **$50,000**. What are the worker's **Average Tax Rate (ATR)** and **Marginal Tax Rate (MTR)**?",
        options: [
          "ATR = 30% and MTR = 16%",
          "ATR = 20% and MTR = 30%",
          "ATR = 16% and MTR = 16%",
          "ATR = 16% and MTR = 30%",
        ],
        answerIndex: 3,
        explanation:
          "Total tax = ($10,000 × 0%) + ($20,000 × 10%) + ($20,000 × 30%) = $0 + $2,000 + $6,000 = $8,000. Thus **ATR** = ($8,000 ÷ $50,000) × 100 = **16%**, while **MTR** (the tax rate on the next dollar earned above $30,000) is **30%**. Notice MTR > ATR in a progressive system.",
        hints: [
          "First compute total tax across the three brackets ($0 + $2,000 + $6,000).",
          "ATR = (Total Tax ÷ Total Income) × 100, whereas MTR is the rate on the top bracket slice.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "[HL] A flat **10% sales tax** applies to consumer spending. Worker A earns **$24,000** and spends **$18,000** on taxable goods; Worker B earns **$96,000** and spends **$48,000**. What is each worker's **indirect tax paid as a percentage of income**?",
        options: [
          "10.0% for Worker A and 10.0% for Worker B",
          "5.0% for Worker A and 7.5% for Worker B",
          "7.5% for Worker A and 5.0% for Worker B",
          "13.3% for Worker A and 20.0% for Worker B",
        ],
        answerIndex: 2,
        explanation:
          "Worker A pays 10% × $18,000 = $1,800 → ($1,800 ÷ $24,000) × 100 = **7.5%**. Worker B pays 10% × $48,000 = $4,800 → ($4,800 ÷ $96,000) × 100 = **5.0%**. This proves mathematically that the flat sales tax is **regressive**.",
        hints: [
          "Calculate the dollar sales tax paid by each worker (10% of their spending, not 10% of income).",
          "Divide each worker's sales tax paid by their respective total income and multiply by 100.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "inequality-lorenz-taxation",
        question:
          "How do economists distinguish **equity** from **equality** in macroeconomic policy debates?",
        options: [
          "Equality is a normative judgement about fairness, whereas equity measures exact Gini scores",
          "Equity is a normative concept of fairness, whereas equality is a positive concept of identical distribution",
          "Equity applies only to wealth stocks, whereas equality applies strictly to annual wages",
          "Both concepts require every worker in the economy to receive the exact same post-tax wage",
        ],
        answerIndex: 1,
        explanation:
          "**Equality** is a *positive*, measurable state of equal shares (Gini = 0). **Equity** is a *normative* value judgement concerning fairness (such as equality of opportunity and protecting vulnerable households), which often permits justified wage differentials.",
        hints: [
          "Link each concept back to positive vs normative statements from Unit 1.",
          "Does 'fairness' necessarily mean every person earns the exact same salary?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Which mechanism explains how extreme income inequality can **weaken** a country's macroeconomic growth over time?",
        options: [
          "Low-income households save a higher share of every extra dollar than wealthy households",
          "High inequality automatically triggers hyperinflation by raising wages for unskilled labour",
          "Extreme inequality shifts the Lorenz curve inward, reducing incentives for corporate innovation",
          "Poorer households lack access to education and healthcare, underutilizing human capital while limiting aggregate consumption",
        ],
        answerIndex: 3,
        explanation:
          "Severe inequality prevents low-income children from developing skills and health (**lost human capital**, weakening LRAS growth) and concentrates income among rich households with a lower marginal propensity to consume, restraining **aggregate consumption (C)**.",
        hints: [
          "Consider both the supply side (education/skills of low-income families) and the demand side (who spends a larger share of income?).",
          "Rich households save a larger share of income than poor households, not vice versa.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "What is a central **advantage** and a central **drawback** of a **Universal Basic Income (UBI)** compared with means-tested welfare benefits?",
        options: [
          "Advantage: removes poverty-trap disincentives and screening costs; Drawback: very high fiscal cost",
          "Advantage: targets cash exclusively to the poorest 5%; Drawback: requires expensive income audits",
          "Advantage: eliminates progressive income taxation; Drawback: reduces aggregate demand in recessions",
          "Advantage: guarantees zero structural unemployment; Drawback: lowers minimum-wage compliance",
        ],
        answerIndex: 0,
        explanation:
          "Because **UBI** pays an unconditional sum to every resident regardless of earnings, it avoids bureaucratic means-testing and prevents the **poverty trap** (losing benefits upon taking paid work). Its primary limitation is the **enormous fiscal cost** of paying wealthy and poor citizens alike.",
        hints: [
          "Recall what 'Universal' means: everyone receives the payment without income tests.",
          "Compare administrative simplicity and work incentives against total government budget spending.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "[HL] Over two years, an economy experiences **falling CPI inflation** alongside a **falling unemployment rate**. Which combination of shifts in the AD/AS and Phillips Curve models best explains this outcome?",
        options: [
          "AD shifts rightward while the economy moves up and left along a fixed SRPC",
          "SRAS shifts rightward (positive supply shock) while SRPC shifts inward to the left",
          "SRAS shifts leftward (cost-push shock) while SRPC shifts outward to the right",
          "AD shifts leftward while vertical LRPC shifts outward to a higher NRU",
        ],
        answerIndex: 1,
        explanation:
          "Simultaneously achieving **lower inflation AND lower unemployment** improves the short-run trade-off — caused by a **positive supply shock** (e.g. falling energy costs or productivity surge) shifting **SRAS rightward** and **SRPC inward/leftward**.",
        hints: [
          "Along a fixed downward-sloping SRPC, inflation and unemployment always move in *opposite* directions.",
          "If BOTH inflation and unemployment fall together, which way must SRAS and SRPC shift?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "measuring-macro-activity",
        question:
          "In Year 1, Nominal GDP is **$440 billion** and the GDP deflator is **110**. In Year 2, Nominal GDP is **$504 billion** and the GDP deflator is **120**. What is the **real economic growth rate** between Year 1 and Year 2?",
        options: [
          "14.5%",
          "9.1%",
          "4.5%",
          "5.0%",
        ],
        answerIndex: 3,
        explanation:
          "Year 1 Real GDP = (440 ÷ 110) × 100 = $400 billion. Year 2 Real GDP = (504 ÷ 120) × 100 = $420 billion. Real growth rate = ((420 − 400) ÷ 400) × 100 = (20 ÷ 400) × 100 = **5.0%**. (Nominal growth was 14.5%, while inflation was 9.1%.)",
        hints: [
          "Deflate each year's Nominal GDP separately using Real GDP = (Nominal ÷ Deflator) × 100.",
          "Then compute the percentage increase from Year 1 Real GDP ($400 bn) to Year 2 Real GDP ($420 bn).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Which policy is most likely to achieve **both** a more equitable income distribution (shifting the Lorenz curve inward) **and** higher long-run potential output (shifting LRAS rightward)?",
        options: [
          "Raising a uniform sales tax on basic groceries while cutting top marginal income tax rates",
          "Increasing unconditional cash subsidies for luxury real-estate developers in capital cities",
          "Expanding publicly funded quality education, vocational retraining, and preventative healthcare for low-income families",
          "Imposing strict price ceilings on consumer electronics while freezing infrastructure maintenance",
        ],
        answerIndex: 2,
        explanation:
          "Targeted public investment in **human capital** (education, retraining, healthcare) directly lifts the earning capacity of lower-income households (narrowing inequality over time) while simultaneously improving labour productivity across the whole economy (shifting **LRAS rightward**).",
        hints: [
          "Look for a policy that addresses both equity (lifting bottom quintiles' opportunities) AND supply-side productive capacity (LRAS).",
          "Which investment makes future workers healthier, more skilled, and more productive?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Across almost all modern economies, **wealth inequality** is markedly higher than **income inequality**. Which combination of factors primarily explains this divergence?",
        options: [
          "Wealthy households save more, earn compounding capital returns, and pass estates via inheritance",
          "Low-income households hold more corporate equities while rich households rely solely on wages",
          "Progressive income taxes confiscate all wage income while leaving consumption completely untaxed",
          "Statistical agencies exclude real estate and financial savings when computing wealth distributions",
        ],
        answerIndex: 0,
        explanation:
          "Because affluent households save a larger fraction of annual earnings, invest in assets generating **compounding capital returns** (dividends, rent, capital gains), and transfer accumulated estates across generations through **inheritance**, wealth stocks become far more concentrated than annual income flows. Claiming low-income households hold more equities reverses empirical asset ownership.",
        hints: [
          "Think about how savings accumulate year after year into a stock of net assets.",
          "Consider both the return earned on existing assets and what happens to property across generations.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Country J publishes a **Gini coefficient of 0.44** derived from a unit-square Lorenz diagram whose total area under the 45° diagonal equals **0.50**. What is **Area B** (the region lying underneath Country J's Lorenz curve)?",
        options: [
          "0.22",
          "0.56",
          "0.06",
          "0.28",
        ],
        answerIndex: 3,
        explanation:
          "Because `Gini = Area A ÷ 0.50 = 2A`, we first solve `Area A = 0.44 ÷ 2 = 0.22`. Since `Area A + Area B = 0.50`, subtracting gives `Area B = 0.50 − 0.22 =` **0.28**. Answering 0.22 stops halfway at Area A instead of finding Area B, while `1 − 0.44 = 0.56` forgets that the triangle beneath the diagonal has total area 0.50 rather than 1.00.",
        hints: [
          "First find Area A using Gini = Area A ÷ 0.50 (so Area A = Gini ÷ 2).",
          "Then subtract Area A from the total triangle area (0.50) to find Area B underneath the Lorenz curve.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "inequality-lorenz-taxation",
        question:
          "[HL] Country M applies progressive income tax brackets: **0%** on $0–$20,000; **20%** on $20,001–$50,000; and **35%** on income above $50,000. A worker earning **$50,000** accepts a **$2,000** raise to **$52,000**. What happens to the worker's **net take-home pay**?",
        options: [
          "Net take-home pay falls sharply because the entire $52,000 is now taxed at 35%",
          "Net take-home pay rises by $1,300 because only the $2,000 slice above $50,000 is taxed at 35%",
          "Net take-home pay rises by $1,600 because the previous 20% rate applies to all raises",
          "Net take-home pay stays unchanged because the higher bracket absorbs the full $2,000 raise",
        ],
        answerIndex: 1,
        explanation:
          "In a progressive bracket system, higher rates apply **only to the marginal slice above each threshold**. The extra $2,000 is taxed at 35% (`$2,000 × 0.35 = $700`), leaving `$2,000 − $700 =` **+$1,300** more net take-home pay (rising from $44,000 to $45,300). Believing take-home pay falls upon entering a higher bracket is a classic real-world tax myth!",
        hints: [
          "Remember how marginal tax brackets work: only dollars *above* $50,000 face the 35% rate.",
          "Compute the extra tax on the $2,000 raise (35% of $2,000) and subtract it from $2,000.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Researchers consult citizens and price a detailed basket of food, housing, transport, and social necessities to calculate the lowest household budget needed for a socially acceptable standard of living in a specific nation. Which poverty measure is this?",
        options: [
          "Minimum Income Standards (MIS)",
          "World Bank extreme poverty line",
          "GDP deflator cost index",
          "Gini distribution ratio",
        ],
        answerIndex: 0,
        explanation:
          "**Minimum Income Standards (MIS)** estimates the minimum budget required for a household to attain a socially acceptable standard of living within a specific society — going beyond bare physical survival ($3.00/day (2021 PPP) World Bank extreme line) while grounding poverty in real-world living costs rather than an arbitrary share of median income.",
        hints: [
          "Focus on the phrase 'minimum household budget for a socially acceptable standard of living in a specific society'.",
          "Distinguish this budget-based indicator from the international $3.00/day line and the Gini coefficient.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Country U records a very low **Gini coefficient of 0.25**, yet **70%** of its citizens subsist on less than **$3.00 per day (2021 PPP)**. What key analytical principle does Country U demonstrate?",
        options: [
          "A low Gini coefficient guarantees high Real GDP per capita and minimal deprivation",
          "Absolute poverty automatically disappears whenever a country's Gini falls below 0.30",
          "Low relative income inequality can coexist with widespread absolute poverty when total output is very low",
          "The Gini coefficient is calculated exclusively from absolute survival thresholds rather than income shares",
        ],
        answerIndex: 2,
        explanation:
          "The **Gini coefficient** measures the *relative dispersion* of income shares across the population, not the *level* of income. A very poor nation where almost everyone lives on roughly $1.50–$2.00/day has an equal distribution (low Gini) alongside severe **absolute poverty** — a frequent exam pitfall when students equate a low Gini with high prosperity.",
        hints: [
          "Check what the Lorenz curve and Gini coefficient actually measure: absolute dollar levels or percentage shares?",
          "If every resident earned exactly $1.50 per day, what would the Gini coefficient equal, and would absolute poverty exist?",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4: NATIONAL INCOME ACCOUNTING, BUSINESS CYCLES & AD/AS DYNAMICS (20 Qs)
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "3a-macro-activity-objectives-m4",
    title: "MCQ Paper 4 · National Income Accounting, Business Cycles & AD/AS Dynamics",
    questions: [
      {
        id: "3a-macro-activity-objectives-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "measuring-macro-activity",
        question:
          "Which set of four factor payments is summed when calculating Gross Domestic Product using the **income approach**?",
        options: [
          "Consumption, investment, government purchases, and net exports",
          "Wages, rent, interest, and profit earned by domestic factors of production",
          "Income taxes, indirect sales taxes, state pensions, and corporate subsidies",
          "Primary-sector sales, secondary-sector sales, tertiary sales, and stock dividends",
        ],
        answerIndex: 1,
        explanation:
          "The **income approach** measures GDP by summing all factor incomes earned domestically — **wages** (labour), **rent** (land), **interest** (capital), and **profit** (entrepreneurship). Confusing this with `C + I + G + (X − M)` mixes up the income approach with the expenditure approach.",
        hints: [
          "Match each of the four factors of production (land, labour, capital, entrepreneurship) to its income reward.",
          "Be careful not to pick the components of the expenditure approach.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "measuring-macro-activity",
        question:
          "In the expenditure approach `GDP = C + I + G + (X − M)`, which transaction is officially recorded under **Investment (I)**?",
        options: [
          "A household buying 500 existing shares of a listed airline on the stock exchange",
          "A student purchasing a three-year-old used hatchback directly from its prior owner",
          "A retiree using a monthly state pension payment to purchase weekly supermarket groceries",
          "A family purchasing a newly constructed residential house from a local property builder",
        ],
        answerIndex: 3,
        explanation:
          "In national income accounting, **Investment (I)** comprises spending on new physical capital equipment, business structures, inventory changes, and **newly built residential housing**. Buying existing shares is a purely financial transfer (excluded from GDP), buying a used car is a second-hand resale (excluded), and buying groceries counts under Consumption (C).",
        hints: [
          "Economists define Investment (I) as newly created physical capital — NOT financial stock purchases!",
          "Eliminate financial assets, second-hand resales, and ordinary household consumption.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "measuring-macro-activity",
        question:
          "Why are **Imports (M)** subtracted in the expenditure formula `GDP = C + I + G + (X − M)`?",
        options: [
          "Spending on imported goods is already included inside C, I, and G even though those goods were produced abroad",
          "Imported goods automatically reduce domestic wages and destroy existing domestic factory capacity",
          "Statistical agencies treat imports as unpaid government transfer payments that double-count tax revenues",
          "Subtracting imports guarantees that every country's GDP stays permanently lower than its GNI",
        ],
        answerIndex: 0,
        explanation:
          "When households, firms, or governments buy foreign-made goods, those purchases are counted inside C, I, or G. Because GDP tracks strictly **domestically produced** output, **Imports (M)** must be subtracted to avoid overstating domestic production — a frequent misconception is thinking imports somehow 'subtract' existing domestic output.",
        hints: [
          "If a household buys a $30,000 imported car, C rises by $30,000 even though domestic factories built $0 of it.",
          "How does subtracting M keep the total equal to domestic production only?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "measuring-macro-activity",
        question:
          "In 2025, an economy records the following annual totals (in $ billions): Wages and salaries = **315**, Rent = **45**, Interest = **55**, Corporate and entrepreneurial profits = **85**, and Unemployment welfare benefits = **25**. Using the **income approach**, what is **GDP**?",
        options: [
          "$525 billion",
          "$415 billion",
          "$500 billion",
          "$475 billion",
        ],
        answerIndex: 2,
        explanation:
          "Summing the four factor incomes gives Wages ($315 bn) + Rent ($45 bn) + Interest ($55 bn) + Profit ($85 bn) = **$500 billion**. Unemployment welfare benefits ($25 bn) are **transfer payments** without current factor production and must be excluded — adding them yields the trap figure $525 billion.",
        hints: [
          "Add only the four factor rewards: wages + rent + interest + profit.",
          "Exclude transfer payments (unemployment benefits) because they are not payments for current production.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "measuring-macro-activity",
        question:
          "Country Alpha hosts huge foreign-owned technology multinationals that repatriate billions in profits overseas each year, whereas Country Beta has millions of citizens working abroad sending factor earnings home. How does **GNI** compare with **GDP** in each country?",
        options: [
          "Both Country Alpha and Country Beta record GNI significantly higher than GDP",
          "Country Alpha records GNI above GDP, whereas Country Beta records GNI below GDP",
          "Both Country Alpha and Country Beta record GNI exactly equal to GDP every year",
          "Country Alpha records GNI below GDP, whereas Country Beta records GNI above GDP",
        ],
        answerIndex: 3,
        explanation:
          "Because `GNI = GDP + Net Property Income from Abroad`, heavy foreign profit repatriation creates negative net property income (as in **Ireland**), making **GNI < GDP** in Country Alpha. Large overseas factor earnings and remittances create positive net inflows (as in **the Philippines**), making **GNI > GDP** in Country Beta. Reversing the sign of outflows vs inflows flips the answer.",
        hints: [
          "Recall GNI = GDP + (factor income earned abroad by residents − factor income sent abroad to foreign owners).",
          "Compare Ireland (foreign multinationals repatriating profits) with the Philippines (citizens earning overseas).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "measuring-macro-activity",
        question:
          "Statistical accounts for Country F report inflation-adjusted **Real GDP** of **$500 billion** alongside a **GDP deflator** of **118**. What was Country F's **Nominal GDP** valued at current-year market prices?",
        options: [
          "$423.7 billion",
          "$590.0 billion",
          "$618.0 billion",
          "$518.0 billion",
        ],
        answerIndex: 1,
        explanation:
          "Rearranging `Real GDP = (Nominal GDP ÷ GDP Deflator) × 100` gives `Nominal GDP = Real GDP × (GDP Deflator ÷ 100) = $500 bn × 1.18 =` **$590.0 billion**. Dividing by 1.18 instead of multiplying yields the reverse-formula trap $423.7 billion, while adding 18 gives $518.0 billion.",
        hints: [
          "Because the GDP deflator stands at 118, current-year prices are 18% above base-year prices.",
          "Multiply Real GDP ($500 billion) by (118 ÷ 100) to convert constant prices back into current-year Nominal GDP.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "measuring-macro-activity",
        question:
          "An economy records quarterly Real GDP growth rates of **+0.6%** in Quarter 1, **+0.2%** in Quarter 2, **−0.4%** in Quarter 3, and **−0.3%** in Quarter 4. At the end of which quarter does the economy meet the technical definition of a **recession**?",
        options: [
          "Quarter 4, when two consecutive quarters of negative real GDP growth are completed",
          "Quarter 2, when the positive growth rate slowed down from +0.6% to +0.2%",
          "Quarter 3, as soon as the first single quarter of negative real GDP growth occurs",
          "Neither Quarter 3 nor Quarter 4, because the sum across all four quarters is still slightly positive",
        ],
        answerIndex: 0,
        explanation:
          "A **recession** is technically defined as **two consecutive quarters of negative Real GDP growth** — fulfilled at the end of **Quarter 4** (following −0.4% in Q3 and −0.3% in Q4). Students often mislabel a growth *slowdown* (+0.6% to +0.2% in Q2) as a recession even though Real GDP was still expanding!",
        hints: [
          "Recall the standard macroeconomic rule for identifying a technical recession from quarterly GDP data.",
          "Distinguish slower *positive* growth from *negative* growth across back-to-back quarters.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "measuring-macro-activity",
        question:
          "A parent who previously provided unpaid full-time childcare at home accepts a salaried job paying **$55,000** per year and pays a licensed childcare centre **$20,000** per year. Holding everything else constant, how does measured **GDP** change?",
        options: [
          "Measured GDP stays unchanged because total childcare performed in society did not change",
          "Measured GDP increases by $35,000 after subtracting the $20,000 childcare expense from salary",
          "Measured GDP increases by $75,000 because both the salary and paid childcare enter formal markets",
          "Measured GDP increases by $55,000 because childcare fees are excluded as intermediate services",
        ],
        answerIndex: 2,
        explanation:
          "Unpaid household childcare is **non-marketed output** omitted from GDP. Once the parent enters paid employment ($55,000) and buys formal childcare services ($20,000), both final market transactions are added to GDP — raising measured GDP by **$75,000** even though actual welfare rose by less than $75,000. Subtracting the $20,000 fee wrongly treats a final household service as an intermediate cost.",
        hints: [
          "Remember that GDP counts marketed final goods and services while assigning $0 to unpaid housework or childcare.",
          "Count EVERY newly marketed final service created in this scenario: both the job output and the childcare centre output.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "measuring-macro-activity",
        question:
          "Which set of indicators is combined in the **World Happiness Index** to evaluate national well-being beyond output alone?",
        options: [
          "Subjective life evaluations alongside GDP per capita, social support, healthy life expectancy, freedom, generosity, and low corruption",
          "Nominal GDP growth alongside national debt ratios, exchange-rate stability, trade balances, and tariff rates",
          "Environmental resource depletion subtracted from Real GDP using carbon-pricing valuations and forest inventories",
          "Expenditure-approach GDP adjusted strictly for unpaid household childcare, volunteering, and informal cash wages",
        ],
        answerIndex: 0,
        explanation:
          "The **World Happiness Index** pairs nationally representative surveys of **subjective life evaluations** with six core correlates: GDP per capita, social support, healthy life expectancy, freedom to make life choices, generosity, and absence of corruption. Deducting environmental degradation describes **Green GDP**, not the World Happiness Index.",
        hints: [
          "Recall how the World Happiness Index differs from Green GDP and purely macroeconomic accounts.",
          "Look for subjective life-satisfaction surveys paired with social and institutional well-being factors.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "measuring-macro-activity",
        question:
          "Following a severe coastal oil spill that destroys local marine ecosystems and fisheries, the government and shipping firm spend **$4 billion** on emergency clean-up operations. How do conventional **GDP** and **Green GDP** reflect this event?",
        options: [
          "Conventional GDP automatically subtracts $4 billion, while Green GDP adds the clean-up spending",
          "Both conventional GDP and Green GDP fall identically because emergency clean-up is excluded from national accounts",
          "Both conventional GDP and Green GDP rise by $4 billion because ecological damage carries zero economic cost",
          "Conventional GDP rises from clean-up spending, whereas Green GDP deducts the monetary cost of environmental damage",
        ],
        answerIndex: 3,
        explanation:
          "Paradoxically, conventional GDP counts paid clean-up services as **positive economic output** while ignoring lost natural capital, so conventional GDP rises. **Green GDP** (`GDP − Environmental Costs`) explicitly subtracts the estimated monetary value of ecosystem degradation and resource depletion. Assuming conventional GDP deducts disaster damages is a common misconception.",
        hints: [
          "Ask yourself: are wages paid to clean-up crews and equipment rentals counted in conventional GDP?",
          "Contrast conventional GDP against the formula Green GDP = GDP − Environmental Costs.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "adas-models-equilibria",
        question:
          "When drawing an Aggregate Demand and Aggregate Supply (AD/AS) diagram in an IB Economics examination, how must the **vertical** and **horizontal** axes be labelled?",
        options: [
          "Price (P) on the vertical axis and Quantity (Q) on the horizontal axis",
          "Inflation Rate (%) on the vertical axis and Unemployment Rate (%) on the horizontal axis",
          "Average Price Level (PL) on the vertical axis and Real GDP (Y) on the horizontal axis",
          "Nominal Interest Rate (%) on the vertical axis and Nominal GDP on the horizontal axis",
        ],
        answerIndex: 2,
        explanation:
          "Macroeconomic AD/AS diagrams plot the economy-wide **Average Price Level (PL)** vertically against **Real GDP (Y)** horizontally. Writing microeconomic 'Price (P)' and 'Quantity (Q)' is one of the most frequent mark-losing IB exam errors, while Inflation vs Unemployment belongs on the **Phillips Curve** diagram.",
        hints: [
          "Avoid microeconomic single-market labels on a whole-economy macro diagram!",
          "Match AD/AS axes to economy-wide average prices and inflation-adjusted national output.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adas-models-equilibria",
        question:
          "Holding foreign prices and exchange rates constant, how does the **international trade (net-export) effect** explain the downward slope of the Aggregate Demand curve?",
        options: [
          "A lower domestic price level forces foreign governments to cut tariffs, reducing domestic exports",
          "A lower domestic price level makes exports more competitive and imports relatively costlier, raising net exports",
          "A lower domestic price level increases import spending sharply while leaving domestic export demand unchanged",
          "A lower domestic price level immediately appreciates the exchange rate so net exports fall toward zero",
        ],
        answerIndex: 1,
        explanation:
          "When the domestic average price level falls relative to overseas prices, domestic goods become **cheaper for foreign buyers (X rises)** while foreign goods look relatively **more expensive to domestic buyers (M falls)**, increasing net exports `(X − M)` and Aggregate Demand. Confusing price-level movements with automatic exchange-rate appreciation reverses the net-export effect.",
        hints: [
          "Compare domestic prices against foreign prices when the domestic price level falls.",
          "Determine the direction of Exports (X), Imports (M), and Net Exports (X − M).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "adas-models-equilibria",
        question:
          "An export-oriented nation's largest overseas trading partners enter a prolonged recession, sharply reducing foreign household incomes. In the short run, how does this shock affect the domestic **AD/SRAS** equilibrium?",
        options: [
          "AD shifts leftward through lower exports (X), lowering both Real GDP and the average price level",
          "SRAS shifts leftward through higher wages, lowering Real GDP while raising the average price level",
          "AD shifts rightward through lower imports (M), raising both Real GDP and the average price level",
          "LRAS shifts leftward immediately because foreign recessions destroy domestic physical factories",
        ],
        answerIndex: 0,
        explanation:
          "Foreign national income is a direct non-price determinant of **Exports (X)** inside Aggregate Demand. When trading partners fall into recession, they purchase fewer domestic exports, shifting **AD leftward** and causing domestic Real GDP and the average price level to decline. Shifting SRAS leftward confuses an external demand shock with a domestic production-cost shock.",
        hints: [
          "Which component of AD = C + I + G + (X − M) depends directly on foreign households' incomes?",
          "Trace a fall in that component on an AD/SRAS diagram.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "adas-models-equilibria",
        question:
          "Why does the **Short-Run Aggregate Supply (SRAS)** curve slope upward from left to right?",
        options: [
          "Higher average prices automatically increase household wealth, raising consumption spending across markets",
          "Higher average prices lower domestic interest rates, encouraging firms to build new factories immediately",
          "Higher average prices cause nominal wages to double faster than product prices, shrinking firm output",
          "Nominal wages and certain input prices stay sticky in the short run, so higher output prices widen profit margins",
        ],
        answerIndex: 3,
        explanation:
          "In the short run, **nominal wages and key resource contracts are fixed**, so when the average price level rises, firms receive higher revenues per unit relative to unchanged unit wage costs. Wider **profit margins** incentivize domestic producers to expand short-run real output. Confusing SRAS's slope with wealth or interest-rate effects mixes up AS with AD.",
        hints: [
          "Remember what is held constant in the *short run* when drawing SRAS: nominal wages and key input prices.",
          "If selling prices rise while wage contracts stay temporarily fixed, what happens to firm profitability?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "adas-models-equilibria",
        question:
          "To lower economy-wide operating costs, a government removes indirect taxes on industrial energy inputs and grants broad production subsidies to domestic manufacturers. What is the immediate impact in the **AD/SRAS** model?",
        options: [
          "SRAS shifts leftward, lowering Real GDP while pushing the average price level higher",
          "SRAS shifts rightward, expanding Real GDP while exerting downward pressure on the price level",
          "AD shifts leftward, lowering both Real GDP and the average price level simultaneously",
          "Neither AD nor SRAS shifts because indirect taxes affect only individual microeconomic markets",
        ],
        answerIndex: 1,
        explanation:
          "Cutting business indirect taxes and granting **production subsidies** directly lowers economy-wide unit production costs, shifting **SRAS rightward**. Along a given AD curve, this positive supply shock raises **Real GDP** and eases the **average price level**. Shifting SRAS leftward confuses cost-lowering subsidies with cost-raising indirect tax hikes.",
        hints: [
          "Ask whether lower indirect business taxes and production subsidies raise or lower firms' unit costs.",
          "Trace the resulting SRAS shift on the AD/SRAS diagram to find the changes in Real GDP and PL.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "adas-models-equilibria",
        question:
          "A small industrial nation imports almost all of its crude oil, steel, and microchips. If its domestic currency **depreciates sharply**, what is the direct **supply-side** impact on **SRAS**?",
        options: [
          "SRAS shifts rightward because imported raw materials become cheaper in domestic currency",
          "LRAS shifts rightward immediately because higher import costs accelerate factory productivity",
          "SRAS shifts leftward because imported intermediate inputs become costlier in domestic currency",
          "SRAS stays completely unchanged because exchange-rate movements only influence net exports",
        ],
        answerIndex: 2,
        explanation:
          "Currency **depreciation** makes every unit of imported energy and intermediate components **more expensive in domestic currency**, raising economy-wide production costs and shifting **SRAS leftward** (creating imported cost-push inflation). Ignoring this SRAS cost channel and considering only the export boost on AD is a frequent IB macro oversight.",
        hints: [
          "When the domestic currency weakens, does buying $100 of imported oil require more or fewer domestic currency units?",
          "Connect higher imported-input costs directly to the direction of the SRAS shift.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "adas-models-equilibria",
        question:
          "Under the **Keynesian three-section AS model**, an economy is already operating on the **vertical section** at full-employment output ({{Y_fe}}). If the government unexpectedly increases discretionary public spending (G), what happens?",
        options: [
          "Real GDP expands substantially while the average price level remains completely flat",
          "Both Real GDP and the average price level fall sharply due to downward wage stickiness",
          "Real GDP rises permanently beyond full employment while inflation drops to zero",
          "Real GDP stays fixed at potential output while the average price level rises in pure demand-pull inflation",
        ],
        answerIndex: 3,
        explanation:
          "On the **vertical wall** of Keynesian AS at {{Y_fe}}, all available labour and capital are fully utilized, so firms cannot expand real output further. A rightward AD shift therefore produces **pure demand-pull inflation** with zero gain in Real GDP. Expecting non-inflationary output expansion confuses the vertical full-employment zone with the flat spare-capacity zone.",
        hints: [
          "Sketch a vertical AS segment at Y_fe and shift AD to the right across it.",
          "Observe whether the intersection moves horizontally (Real GDP) or purely vertically (Average Price Level).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "adas-models-equilibria",
        question:
          "Country E has full-employment potential Real GDP ({{Y_fe}}) of **$640 billion**, but falling business confidence leaves actual Real GDP at **$608 billion**. What is Country E's **output gap** as a percentage of potential GDP?",
        options: [
          "−5.0% (a deflationary gap)",
          "+5.0% (an inflationary gap)",
          "−5.26% (a deflationary gap)",
          "−3.2% (a deflationary gap)",
        ],
        answerIndex: 0,
        explanation:
          "Output gap (%) = `((Actual Real GDP − Potential GDP) ÷ Potential GDP) × 100 = ((608 − 640) ÷ 640) × 100 = (−32 ÷ 640) × 100 =` **−5.0%**, signifying a **deflationary (negative) output gap**. Dividing −32 by actual GDP ($608 bn) instead of potential GDP ($640 bn) produces the trap −5.26%, and flipping the sign gives an inflationary gap.",
        hints: [
          "Output gap (%) = ((Actual GDP − Potential GDP) ÷ Potential GDP) × 100.",
          "Be sure to divide the −$32 billion gap by Potential GDP ($640 billion), not by Actual GDP.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "adas-models-equilibria",
        question:
          "Which long-term development is most likely to shift a nation's **Long-Run Aggregate Supply (LRAS)** curve to the **left**?",
        options: [
          "A temporary rise in central-bank interest rates designed to cool housing prices",
          "Mass emigration of skilled engineers and doctors alongside prolonged underinvestment in infrastructure",
          "A brief six-month spike in imported natural gas prices during an unusually cold winter",
          "A fall in household consumer confidence triggered by rising credit-card debt levels",
        ],
        answerIndex: 1,
        explanation:
          "A **leftward shift of LRAS** occurs when the *quantity or quality of factors of production* shrinks permanently — such as severe brain drain (emigration of skilled labour) combined with deteriorating physical capital. Interest-rate hikes and consumer pessimism shift **AD** left, while temporary energy spikes shift **SRAS** left without destroying long-run productive capacity.",
        hints: [
          "Distinguish temporary AD or SRAS shocks from events that shrink the nation's physical or human productive capacity.",
          "Which scenario permanently reduces the economy's labour quality and capital stock?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "adas-models-equilibria",
        question:
          "Domestic logistics and manufacturing firms launch a multi-year wave of spending on automated warehouses and high-speed freight rail terminals. How does this surge in **net capital investment** affect the AD/AS model across time horizons?",
        options: [
          "It shifts AD leftward immediately and shifts LRAS leftward once the projects finish",
          "It shifts SRAS leftward immediately while leaving AD and LRAS completely unchanged",
          "It shifts AD rightward immediately via higher Investment (I) and shifts LRAS rightward over time via greater capital stock",
          "It shifts LRAS rightward immediately while leaving Aggregate Demand completely unaffected in the short run",
        ],
        answerIndex: 2,
        explanation:
          "Net capital investment has a crucial **dual-side effect**: in the short run, constructing warehouses and freight terminals directly raises **Investment (I)** inside `AD = C + I + G + (X − M)`, shifting **AD rightward**; once operational, the enlarged physical capital stock raises productive capacity, shifting **LRAS rightward**. Treating capital investment as purely demand-side or purely supply-side misses half the macroeconomic transmission.",
        hints: [
          "Remember that Investment (I) plays TWO roles in macroeconomics: a spending component today and productive capital tomorrow.",
          "Trace both the short-run AD shift and the long-run LRAS shift.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5: UNEMPLOYMENT, INFLATION, NATIONAL DEBT & [HL] PHILLIPS CURVE (20 Qs)
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "3a-macro-activity-objectives-m5",
    title: "MCQ Paper 5 · Unemployment, Inflation, National Debt & [HL] Phillips Curve",
    questions: [
      {
        id: "3a-macro-activity-objectives-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "How do economists distinguish **actual economic growth** from **potential economic growth**?",
        options: [
          "Actual growth shifts the PPC outward, whereas potential growth moves inside the PPC",
          "Actual growth measures Nominal GDP increases, whereas potential growth measures CPI inflation",
          "Actual growth utilizes idle capacity toward the PPC frontier, whereas potential growth expands capacity outward",
          "Actual growth occurs only through population growth, whereas potential growth occurs only via fiscal deficits",
        ],
        answerIndex: 2,
        explanation:
          "**Actual economic growth** uses previously idle resources to raise Real GDP (moving from inside a PPC toward the frontier / rightward AD shift), whereas **potential economic growth** expands the economy's productive capacity (shifting the PPC outward / shifting LRAS rightward). Reversing the two diagrams is a common exam slip.",
        hints: [
          "Compare moving from an inefficient point inside the PPC to the frontier versus shifting the entire PPC outward.",
          "Connect actual growth to AD utilization and potential growth to LRAS capacity expansion.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Every November, coastal resort lifeguards and vineyard fruit-pickers lose work until summer tourism and spring harvests resume the following year. Which type of unemployment does this illustrate?",
        options: [
          "Seasonal unemployment",
          "Cyclical unemployment",
          "Structural unemployment",
          "Frictional unemployment",
        ],
        answerIndex: 0,
        explanation:
          "**Seasonal unemployment** reflects predictable annual fluctuations in labour demand tied to weather, agricultural harvests, or holiday tourism — and forms part of the Natural Rate of Unemployment (NRU). Unlike **cyclical unemployment**, it recurs regularly even during macroeconomic booms.",
        hints: [
          "Notice that the layoffs follow a predictable calendar pattern every single year.",
          "Match calendar-driven employment swings in tourism and agriculture to the four unemployment types.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Following a severe banking crisis that slashes household consumption and business investment across the entire economy, firms lay off builders, accountants, retail staff, and factory workers simultaneously. Which type of unemployment has surged?",
        options: [
          "Frictional unemployment",
          "Cyclical unemployment",
          "Seasonal unemployment",
          "Structural unemployment",
        ],
        answerIndex: 1,
        explanation:
          "Widespread layoffs across diverse industries caused by a sharp fall in **Aggregate Demand** define **cyclical (demand-deficient) unemployment**. Confusing recession-wide job losses with **structural unemployment** overlooks that the shock stems from insufficient total spending rather than industry-specific skills obsolescence.",
        hints: [
          "Look at the trigger: falling consumption and investment across almost every industry.",
          "Which unemployment type rises sharply during recessions and equals zero at full-employment output (Y_fe)?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "A qualified civil engineer who loses a full-time role accepts a 6-hour-per-week café shift to pay rent while continuing to apply for engineering jobs. Under the **ILO definition**, how is this worker classified?",
        options: [
          "Officially unemployed because the worker earns below a full-time professional salary",
          "Economically inactive because part-time café employees are excluded from the labour force",
          "Structurally unemployed because hospitality work differs from engineering credentials",
          "Officially employed, adding to hidden unemployment through involuntary underemployment",
        ],
        answerIndex: 3,
        explanation:
          "Under ILO rules, anyone working even minimal paid hours is counted as **employed**, so an involuntary part-time worker seeking full-time work does **not** raise the official unemployment rate — instead contributing to **hidden unemployment (underemployment)**. Assuming part-time workers are counted as officially unemployed is a common misconception.",
        hints: [
          "Recall the ILO rule: to be officially unemployed, a person must be *without work*, available, and actively searching.",
          "What category of hidden unemployment describes workers stuck in involuntary part-time jobs?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Country B has a working-age population of **25.0 million**, a **Labour Force Participation Rate (LFPR) of 80%**, and an **unemployment rate of 4.5%**. How many residents are officially **unemployed**?",
        options: [
          "0.90 million",
          "1.125 million",
          "0.72 million",
          "5.00 million",
        ],
        answerIndex: 0,
        explanation:
          "First find the Labour Force = Working-Age Population × LFPR = `25.0m × 0.80 = 20.0 million`. Next find Unemployed = Labour Force × Unemployment Rate = `20.0m × 0.045 =` **0.90 million** (900,000). Applying 4.5% directly to the entire 25.0m working-age population wrongly yields the trap 1.125 million, while 5.00 million is the economically inactive group.",
        hints: [
          "Step 1: Multiply Working-Age Population (25.0m) by LFPR (80%) to get the Labour Force.",
          "Step 2: Multiply the Labour Force (20.0m) by the 4.5% unemployment rate.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Country N announces a low headline national unemployment rate of **3.8%**, yet economic reports highlight joblessness above **19%** in former shipbuilding provinces and among workers aged 18–24. Which limitation of official unemployment statistics does this expose?",
        options: [
          "Official statistics always include economically inactive pensioners in the labour force",
          "Headline unemployment rates exclude manufacturing workers when calculating national totals",
          "National average figures conceal sharp regional, youth, and demographic disparities",
          "Official ILO surveys automatically count full-time university students as unemployed",
        ],
        answerIndex: 2,
        explanation:
          "A low national aggregate unemployment rate can **mask severe regional, youth, and ethnic disparities**, creating pockets of persistent structural hardship invisible in headline statistics. Treating national averages as uniform across all regions and age cohorts leads to misdirected macro policy.",
        hints: [
          "Compare the comforting 3.8% national figure against the 19% rate in specific regions and age groups.",
          "What can any single national average hide about sub-groups within the economy?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "A fixed representative household basket of consumer goods costs **$800** in the base year (2022) and **$940** in 2025. What is the **Consumer Price Index (CPI)** in 2025 (base year = 100)?",
        options: [
          "114.0",
          "85.1",
          "140.0",
          "117.5",
        ],
        answerIndex: 3,
        explanation:
          "Using `CPI = (Cost of Basket in Current Year ÷ Cost of Basket in Base Year) × 100 = (940 ÷ 800) × 100 = 1.175 × 100 =` **117.5**. Treating the $140 dollar rise itself as the index number yields the common trap 140.0 (forgetting to divide by the $800 base cost), while inverting the ratio gives 85.1.",
        hints: [
          "Apply CPI = (Basket Cost in 2025 ÷ Basket Cost in Base Year) × 100.",
          "Divide $940 by $800 carefully before multiplying by 100.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Over one year, a teacher's nominal annual salary rises by **3.0%** while the country's Consumer Price Index climbs from **150.0** to **159.0**. What happens to the teacher's **real purchasing power**?",
        options: [
          "Real purchasing power rises by approximately 3.0%",
          "Real purchasing power falls by approximately 3.0%",
          "Real purchasing power falls by approximately 6.0%",
          "Real purchasing power stays completely unchanged",
        ],
        answerIndex: 1,
        explanation:
          "First compute CPI inflation = `((159.0 − 150.0) ÷ 150.0) × 100 = (9.0 ÷ 150.0) × 100 = 6.0%`. Because prices rose **6.0%** while nominal wages rose only **3.0%**, real purchasing power **falls by approximately 3.0%** (`3.0% − 6.0%`). Taking `159 − 150 = 9%` without dividing by 150 is a classic CPI calculation trap.",
        hints: [
          "First calculate the true CPI inflation rate: ((159.0 − 150.0) ÷ 150.0) × 100.",
          "Compare the 3.0% nominal pay raise against the 6.0% inflation rate.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Pensioners spend **65%** of their monthly budgets on medical care and home heating, whereas the national CPI assigns only **18%** combined weight to those categories. If medical and heating costs jump **15%** while electronics fall **5%**, how does headline CPI affect pensioners?",
        options: [
          "Headline CPI exaggerates pensioners' inflation because pensioners buy mostly electronics",
          "Headline CPI measures pensioners' living costs exactly because all households share identical weights",
          "Headline CPI understates pensioners' true inflation because its average basket underweights their core expenses",
          "Headline CPI turns automatically negative whenever any single category like electronics drops in price",
        ],
        answerIndex: 2,
        explanation:
          "Because CPI weights reflect an **average representative household**, different income and demographic groups experience distinct personal inflation rates. Pensioners spend a far larger share on rapidly rising healthcare and heating, so headline CPI **understates** their actual cost-of-living increase — an important limitation when indexing state pensions.",
        hints: [
          "Compare the 65% budget share pensioners spend on heating/healthcare against the 18% CPI weight.",
          "Will the national average index move as strongly as a retiree's personal shopping basket?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "A smartphone priced at **$900** in 2025 has triple the processing speed, superior camera optics, and double the battery life of a **$900** smartphone sold five years earlier. If statistical agencies do not fully adjust for these **quality improvements**, how is CPI affected?",
        options: [
          "CPI tends to overstate true cost-of-living inflation because buyers get more value per dollar",
          "CPI tends to understate inflation because nominal sticker prices stayed fixed at $900",
          "CPI falls immediately to zero because technology products are excluded from consumer baskets",
          "CPI becomes strictly identical to the GDP deflator across all imported consumer electronics",
        ],
        answerIndex: 0,
        explanation:
          "When product quality improves rapidly at the same or slightly higher nominal price, consumers receive significantly **more real utility per dollar**. Failing to capture **quality improvements** causes CPI to **overstate** true inflation — alongside substitution bias and delays adding new products.",
        hints: [
          "Ask whether $900 buys the same real product or a much better product in 2025 than five years earlier.",
          "Does ignoring rising quality make measured CPI look higher or lower than true cost-of-living changes?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Both **demand-pull inflation** and **cost-push inflation** increase the average price level. How do their short-run effects on **Real GDP** and **unemployment** differ in the AD/SRAS model?",
        options: [
          "Demand-pull inflation lowers Real GDP and raises unemployment, whereas cost-push raises Real GDP",
          "Demand-pull inflation raises Real GDP and lowers unemployment, whereas cost-push lowers Real GDP and raises unemployment",
          "Both demand-pull and cost-push inflation lower Real GDP and create severe stagflation simultaneously",
          "Both demand-pull and cost-push inflation leave Real GDP unchanged while eliminating cyclical unemployment",
        ],
        answerIndex: 1,
        explanation:
          "**Demand-pull inflation** stems from a rightward **AD** shift, expanding Real GDP and reducing cyclical unemployment alongside higher prices. By contrast, **cost-push inflation** stems from a leftward **SRAS** shift, shrinking Real GDP and raising unemployment alongside higher prices (**stagflation**). Treating both inflation types as equally recessionary misses this core distinction.",
        hints: [
          "Sketch a rightward AD shift on one diagram and a leftward SRAS shift on another.",
          "Compare which direction Real GDP moves in each case.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "At year-end 2025, Country C has accumulated national debt of **$420 billion** and annual Nominal GDP of **$560 billion**. What is Country C's **Debt-to-GDP ratio**?",
        options: [
          "133.3%",
          "33.3%",
          "25.0%",
          "75.0%",
        ],
        answerIndex: 3,
        explanation:
          "Using `Debt-to-GDP (%) = (National Debt ÷ Nominal GDP) × 100 = (420 ÷ 560) × 100 = 0.75 × 100 =` **75.0%**. Inverting the fraction (`560 ÷ 420 × 100`) wrongly produces 133.3%, while dividing the $140 billion difference by GDP yields 25.0%.",
        hints: [
          "Recall Debt-to-GDP (%) = (National Debt ÷ Nominal GDP) × 100.",
          "Since national debt ($420 bn) is smaller than Nominal GDP ($560 bn), the ratio must be under 100%.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Which fiscal consequence illustrates a direct **opportunity cost** of maintaining a very high and rising national debt-to-GDP ratio?",
        options: [
          "Higher national debt automatically forces statistical agencies to exclude government spending from GDP",
          "Rising debt-servicing interest payments absorb tax revenues that could otherwise fund healthcare or education",
          "Higher public borrowing immediately eliminates frictional and seasonal unemployment across the labour force",
          "Credit-rating downgrades permanently lower sovereign bond yields and make government borrowing cheaper",
        ],
        answerIndex: 1,
        explanation:
          "Every dollar of tax revenue devoted to **debt-servicing interest payments** cannot be spent on public schools, hospitals, or productive infrastructure — a direct macroeconomic **opportunity cost**. Note also that credit-rating downgrades *raise* (not lower) borrowing yields, compounding debt-servicing strain.",
        hints: [
          "Remember what opportunity cost means: the next-best foregone use of limited government tax revenues.",
          "Think about how rising interest payments on accumulated debt compete with public services.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Assuming no debt default or state asset sales, under what fiscal condition does the absolute dollar value of a country's **national debt stock** actually **decrease** during a year?",
        options: [
          "When the government runs a budget surplus (T > G) and uses the excess revenue to pay down maturing bonds",
          "When the government narrows its annual budget deficit from $80 billion down to $45 billion",
          "When the government keeps a balanced budget (G = T) while central-bank interest rates remain low",
          "When the central bank lowers its CPI inflation target from 3% down to 2% over the fiscal year",
        ],
        answerIndex: 0,
        explanation:
          "Because **national debt** is the cumulative *stock* of past deficits minus surpluses, reducing the dollar debt stock requires a **budget surplus** (`T > G`) to retire existing government bonds. Merely shrinking a deficit (e.g. $80 bn to $45 bn) still adds $45 bn to the debt stock — a pervasive misconception.",
        hints: [
          "Distinguish carefully between a smaller inflow (smaller deficit) and an actual outflow (surplus).",
          "What sign must (G − T) have for accumulated national debt to shrink?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "[HL] On a Monetarist / New Classical **Phillips Curve** diagram, what variables belong on the **vertical** and **horizontal** axes, and where is the vertical **Long-Run Phillips Curve (LRPC)** located?",
        options: [
          "Average Price Level on the vertical axis and Real GDP on the horizontal axis, with LRPC at Y_fe",
          "Unemployment rate (%) on the vertical axis and inflation rate (%) on the horizontal axis, with LRPC at zero",
          "Nominal wage level on the vertical axis and labour-force size on the horizontal axis, with LRPC at 100%",
          "Inflation rate (%) on the vertical axis and unemployment rate (%) on the horizontal axis, with LRPC at the NRU",
        ],
        answerIndex: 3,
        explanation:
          "The **Phillips Curve** plots the **inflation rate (%)** on the vertical axis against the **unemployment rate (%)** on the horizontal axis, with vertical **LRPC** anchored at the **Natural Rate of Unemployment (NRU)**. Putting Average Price Level vs Real GDP confuses the Phillips Curve with AD/AS, and swapping the axes invalidates the diagram.",
        hints: [
          "Check which macroeconomic rate sits on the vertical axis (like price pressure) and which sits on the horizontal axis.",
          "Remember that vertical LRPC mirrors vertical LRAS by sitting at the Natural Rate of Unemployment.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "[HL] An economy begins at long-run equilibrium on {{SRPC_1}} at its **5% NRU** with **2% inflation**. Aggressive fiscal stimulus temporarily pushes unemployment down to **3%** and inflation up to **6%**. After workers adjust their inflation expectations and renegotiate wages, where does the economy settle in the **long run**?",
        options: [
          "At 3% unemployment and 6% inflation permanently along the original SRPC_1",
          "At 3% unemployment and 2% inflation after LRPC shifts permanently to the left",
          "Back at 5% unemployment on vertical LRPC, with inflation permanently higher on an outward-shifted SRPC_2",
          "At 7% unemployment and 0% inflation along an inward-shifted SRPC curve",
        ],
        answerIndex: 2,
        explanation:
          "In the Friedman–Phelps **A → B → C** sequence, once workers see 6% inflation eroding their real wages, they raise **inflation expectations** and demand higher nominal wages. Higher wage costs shift SRAS left and **SRPC outward to {{SRPC_2}}**, returning unemployment back to the **5% NRU** on vertical LRPC at permanently higher inflation. Believing unemployment stays at 3% ignores expectation adjustment.",
        hints: [
          "Trace the Monetarist A → B → C cycle: A (5% U, 2% π) → B (3% U, 6% π) → C (long run).",
          "Once workers bargain for nominal wage increases to protect real pay, which direction does SRPC shift?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "[HL] Suppose a credible central bank maintains tight monetary policy to bring inflation down from **8%** to **2%**, successfully convincing households and unions that future inflation will stay anchored at **2%**. How does this fall in **expected inflation** appear on the Phillips Curve diagram?",
        options: [
          "SRPC shifts inward (downward), allowing unemployment to return to the NRU at the lower 2% inflation rate",
          "SRPC shifts outward (upward), trapping the economy in higher inflation and higher unemployment",
          "Vertical LRPC shifts rightward permanently, increasing structural and frictional unemployment",
          "The economy remains stuck permanently below 2% inflation with rising cyclical unemployment along a fixed SRPC",
        ],
        answerIndex: 0,
        explanation:
          "Just as rising inflation expectations shift SRPC outward, a credible drop in **expected inflation** moderates nominal wage demands, shifting **SRPC inward (downward)**. This restores unemployment to the **NRU** on vertical LRPC at the lower **2% inflation rate** — illustrating why central-bank credibility reduces the unemployment cost of disinflation.",
        hints: [
          "Recall that expected inflation is a direct shift determinant of SRPC.",
          "If expected inflation *rises* → SRPC shifts up/right; what happens when expected inflation *falls*?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "[HL] Rapid factory automation displaces thousands of routine manufacturing workers while restrictive licensing rules and unaffordable urban housing prevent them from retraining or relocating. How does this deterioration appear on the **Phillips Curve** diagram?",
        options: [
          "An upward-left movement along a fixed SRPC with no change in vertical LRPC",
          "A leftward shift of vertical LRPC as frictional and seasonal unemployment vanish",
          "A downward-right movement along SRPC followed by an automatic return to the old NRU",
          "A rightward shift of vertical LRPC (and SRPC), reflecting a higher Natural Rate of Unemployment",
        ],
        answerIndex: 3,
        explanation:
          "Higher **structural unemployment** (skills mismatch + geographical immobility) permanently raises the **Natural Rate of Unemployment (NRU)**, shifting the vertical **LRPC** (and associated SRPC) **rightward**. Treating permanent structural barriers as a temporary movement along a fixed SRPC mistakes structural unemployment for cyclical unemployment.",
        hints: [
          "Identify which type of unemployment increased here: structural or cyclical?",
          "Since LRPC sits at the NRU (Frictional + Seasonal + Structural), how does rising structural unemployment move LRPC?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "A simplified CPI basket contains **10 units of Rice** and **5 units of Electricity**. In 2024 (base year = 100), prices are Rice = **$4** and Electricity = **$12**. In 2025, prices rise to Rice = **$5** and Electricity = **$14**. What is the **annual inflation rate** in 2025?",
        options: [
          "25.0%",
          "16.7%",
          "20.0%",
          "20.8%",
        ],
        answerIndex: 2,
        explanation:
          "Base-year (2024) basket cost = `(10 × $4) + (5 × $12) = $40 + $60 = $100`. Year 2025 basket cost = `(10 × $5) + (5 × $14) = $50 + $70 = $120`. Thus CPI (2025) = `(120 ÷ 100) × 100 = 120`, giving an inflation rate of **20.0%**. Averaging the individual percentage price increases `(25.0% + 16.7%) ÷ 2 = 20.8%` wrongly ignores expenditure weights ($40 vs $60).",
        hints: [
          "Calculate total basket cost in 2024 and total basket cost in 2025 using the fixed quantities (10 and 5).",
          "Compute CPI = (Cost in 2025 ÷ Cost in 2024) × 100, then find the percentage increase from 100.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "Country L starts with national debt of **$500 billion** and Nominal GDP of **$500 billion** (a 100% Debt-to-GDP ratio). During a sharp recession, borrowing lifts national debt slightly to **$510 billion**, while Nominal GDP contracts to **$480 billion**. What happens to Country L's **Debt-to-GDP ratio**?",
        options: [
          "It rises by 2.0 percentage points to 102.0% because national debt increased by $10 billion",
          "It rises sharply to 106.25%, driven both by the contracting GDP denominator and new borrowing",
          "It falls to 94.1% because Nominal GDP is smaller than total national debt",
          "It remains stable at 100.0% because fiscal spending offset the fall in Nominal GDP",
        ],
        answerIndex: 1,
        explanation:
          "New Debt-to-GDP = `(510 ÷ 480) × 100 = 1.0625 × 100 =` **106.25%**. Although national debt rose by only 2.0% ($10 bn), the 4.0% contraction in the Nominal GDP denominator magnified the surge to +6.25 percentage points — explaining why premature austerity that shrinks GDP during a recession can push Debt-to-GDP *higher*. Focusing solely on the $10 bn numerator yields the trap 102.0%.",
        hints: [
          "Compute the new ratio directly: (New National Debt ÷ New Nominal GDP) × 100 = (510 ÷ 480) × 100.",
          "Notice how BOTH a larger numerator ($510 bn) and a smaller denominator ($480 bn) push the ratio upward.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6: INEQUALITY, [HL] TAX SYSTEMS & COMPREHENSIVE UNIT 3A REVIEW (20 Qs)
  // answerIndex spread: [0:5, 1:5, 2:5, 3:5]
  // ===========================================================================
  {
    id: "3a-macro-activity-objectives-m6",
    title: "MCQ Paper 6 · Inequality, [HL] Tax Systems & Comprehensive Unit 3A Review",
    questions: [
      {
        id: "3a-macro-activity-objectives-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "inequality-lorenz-taxation",
        question:
          "On Country R's Lorenz curve diagram (horizontal axis: cumulative % of population from poorest to richest; vertical axis: cumulative % of total income), the point **(60%, 28%)** lies directly on the curve. What does this point indicate?",
        options: [
          "The richest 60% of households earn 28% of national income while the poorest 40% earn 72%",
          "Exactly 60% of households live below the absolute poverty line earning 28% of median income",
          "Country R's Gini coefficient equals 0.28 and Area B beneath the Lorenz curve equals 0.60",
          "The poorest 60% of households together earn 28% of national income while the richest 40% earn 72%",
        ],
        answerIndex: 3,
        explanation:
          "Because a Lorenz curve ranks households cumulatively from **poorest to richest** along the horizontal axis, the point `(60%, 28%)` signifies that the **poorest 60% earn 28% of total national income** — leaving the **richest 40%** with `100% − 28% = 72%`. Reversing poorest and richest or reading 0.28 as the Gini coefficient are frequent misinterpretations.",
        hints: [
          "Check the ordering along the horizontal axis of a Lorenz curve: poorest to richest, starting at (0%, 0%).",
          "Subtract the cumulative share earned by the bottom 60% from 100% to find the share earned by the top 40%.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "inequality-lorenz-taxation",
        question:
          "What income distributions correspond to the two theoretical extremes of the **Gini coefficient**, **0** and **1**?",
        options: [
          "Gini = 0 means complete inequality held by one household; Gini = 1 means every resident earns equally",
          "Gini = 0 means perfect equality on the 45° diagonal; Gini = 1 means one household captures 100% of income",
          "Gini = 0 means zero absolute poverty globally; Gini = 1 means zero economic growth across a decade",
          "Gini = 0 means proportional indirect taxation; Gini = 1 means progressive multi-bracket income taxation",
        ],
        answerIndex: 1,
        explanation:
          "Because `Gini = Area A ÷ (Area A + Area B)`, when **Area A = 0** the Lorenz curve sits directly on the 45° diagonal (**Gini = 0**, perfect equality). When **Area B = 0**, a single household holds 100% of national income (**Gini = 1**, complete inequality). Swapping 0 and 1 reverses the direction of the scale.",
        hints: [
          "Test the Gini formula (Area A divided by the combined triangle area) when Area A shrinks to 0 and when Area B shrinks to 0.",
          "Remember: higher Gini always signals greater inequality.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Suppose every household across a developing economy experiences an exact **100% increase in real income** (every family's income doubles). Using standard World Bank and national-median thresholds, what happens to **absolute poverty** and **relative poverty**?",
        options: [
          "Both absolute poverty and relative poverty fall by exactly half across the population",
          "Absolute poverty stays unchanged while relative poverty falls sharply to near zero",
          "Absolute poverty falls as families cross the $3.00/day (2021 PPP) line, while relative poverty stays unchanged",
          "Both absolute poverty and relative poverty increase because doubling incomes widens the Gini coefficient",
        ],
        answerIndex: 2,
        explanation:
          "Because **absolute poverty** is anchored to a fixed survival line ($3.00/day PPP), doubling everyone's real income lifts many families above that fixed floor, reducing absolute poverty. However, **relative poverty** tracks income below 50–60% of the *national median*; when every income doubles, the median doubles too, leaving the exact same share of households below 50% of the median! Assuming relative poverty falls whenever everyone gets richer overlooks that its threshold moves upward with median income.",
        hints: [
          "Notice that the absolute poverty line ($3.00/day) is fixed, whereas the relative poverty line (50% of median) moves with incomes.",
          "If a family earning $10 vs a median of $25 both double to $20 and $50, is $20 still below 50% of $50?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Country F levies a **flat 18% personal income tax** with no tax-free allowance on every dollar of earned income. Which relationship between the **Average Tax Rate (ATR)** and **Marginal Tax Rate (MTR)** holds at every income level?",
        options: [
          "ATR stays constant at 18% as income rises and equals MTR at every income level",
          "ATR rises steadily above 18% as income rises while MTR stays fixed below 18%",
          "ATR falls continuously as income rises because wealthier households earn higher dividends",
          "MTR exceeds ATR at every income level, making the flat tax strongly progressive",
        ],
        answerIndex: 0,
        explanation:
          "A flat-rate tax with no allowance is a **proportional tax**: every dollar — including the next marginal dollar — is taxed at 18%, so **ATR = MTR = 18%** across all incomes. Students frequently confuse a *flat income tax* (proportional) with a *flat sales tax/VAT* (regressive relative to income).",
        hints: [
          "Calculate ATR = (Tax ÷ Income) × 100 for someone earning $20,000 and someone earning $200,000 at a flat 18%.",
          "Compare MTR and ATR for progressive (MTR > ATR), proportional (MTR = ATR), and regressive taxes.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "[HL] When an architect's annual taxable income rises from **$60,000** to **$75,000**, total income tax paid increases from **$9,500** to **$14,000**. What is the architect's **Marginal Tax Rate (MTR)** on this additional income?",
        options: [
          "18.7%",
          "15.8%",
          "30.0%",
          "47.4%",
        ],
        answerIndex: 2,
        explanation:
          "Using `MTR = (ΔTax Paid ÷ ΔIncome) × 100`: `ΔTax = $14,000 − $9,500 = $4,500` and `ΔIncome = $75,000 − $60,000 = $15,000`, so `MTR = (4,500 ÷ 15,000) × 100 =` **30.0%**. Giving 18.7% computes the new **ATR** (`14,000 ÷ 75,000`), while 47.4% mistakenly calculates the percentage rise in tax (`4,500 ÷ 9,500`).",
        hints: [
          "Use MTR = (Change in Tax Paid ÷ Change in Income) × 100.",
          "Find ΔTax ($14,000 − $9,500) and ΔIncome ($75,000 − $60,000), then divide.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "[HL] Country Q applies four progressive income tax brackets: **0%** on $0–$10,000; **10%** on $10,001–$30,000; **20%** on $30,001–$60,000; and **35%** on income above $60,000. What is the **total income tax** paid by a physician earning **$80,000**?",
        options: [
          "$28,000",
          "$16,000",
          "$24,500",
          "$15,000",
        ],
        answerIndex: 3,
        explanation:
          "Apply each rate strictly to its income slice: `$10,000 × 0% = $0`; `$20,000 × 10% = $2,000`; `$30,000 × 20% = $6,000`; `$20,000 × 35% = $7,000`. Summing all four slices gives `$0 + $2,000 + $6,000 + $7,000 =` **$15,000**. Multiplying the entire $80,000 by the 35% top marginal rate wrongly yields the trap $28,000, and taxing $70,000 at 35% gives $24,500.",
        hints: [
          "Break $80,000 into four slices: $10,000 (0%), $20,000 (10%), $30,000 (20%), and $20,000 (35%).",
          "Calculate tax on each slice separately, then sum all four amounts.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "inequality-lorenz-taxation",
        question:
          "[HL] Under Country Z's tax code, Household 1 earns **$30,000** and pays **$4,500** in total tax, while Household 2 earns **$90,000** and pays **$9,000** in total tax. How is Country Z's tax system classified?",
        options: [
          "Progressive, because Household 2 pays $4,500 more in total dollars than Household 1",
          "Regressive, because the average tax rate falls from 15% to 10% as income increases",
          "Proportional, because Household 2 pays double the dollar tax paid by Household 1",
          "Progressive, because every household contributes a positive dollar amount to tax revenue",
        ],
        answerIndex: 1,
        explanation:
          "Compute each household's **Average Tax Rate**: Household 1 ATR = `(4,500 ÷ 30,000) × 100 = 15.0%`; Household 2 ATR = `(9,000 ÷ 90,000) × 100 = 10.0%`. Because **ATR falls as income rises**, the tax is **regressive**! Judging progressivity by raw *dollars paid* ($9,000 > $4,500) rather than *percentage of income* is a very common trap.",
        hints: [
          "Always classify tax systems by how the Average Tax Rate (Total Tax ÷ Total Income) changes as income rises.",
          "Compare $4,500 ÷ $30,000 against $9,000 ÷ $90,000.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "A low-income parent receives **$600** per month in means-tested cash assistance, which is withdrawn completely as soon as monthly wages rise by **$650**. Which policy drawback does this benefit design create?",
        options: [
          "A poverty trap, because steep benefit withdrawal creates a high effective marginal tax rate discouraging work",
          "Universal fiscal waste, because wealthy top-decile earners receive the exact same $600 monthly transfer",
          "Demand-pull hyperinflation, because cutting cash assistance increases aggregate consumption dramatically",
          "Zero administrative costs, because eligibility requires no income verification or ongoing household audits",
        ],
        answerIndex: 0,
        explanation:
          "When accepting $650 of extra paid work causes $600 of means-tested benefits to vanish, the household nets barely $50 (over a 92% effective clawback) — creating a **poverty trap** that discourages working longer hours or taking better jobs. Confusing means-tested transfers with **universal** payments misses why targeting creates withdrawal cliffs.",
        hints: [
          "Calculate how much extra net cash the parent actually keeps after earning $650 more and losing $600 in benefits.",
          "What IB term describes benefits disappearing so rapidly that working more barely raises net household income?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "When a government raises its broad-based **Goods and Services Tax (GST)** from **7% to 9%** to fund healthcare for an ageing population, how can policymakers effectively offset the hike's **regressive** burden on low-income households?",
        options: [
          "Eliminate all progressive personal income tax brackets and replace them with flat excise duties",
          "Cut public subsidies for primary schools and public transit to keep the national budget balanced",
          "Raise the GST rate even higher on basic food staples while exempting luxury imported vehicles",
          "Pair the GST increase with permanent means-tested cash vouchers and rebates targeted to poorer households",
        ],
        answerIndex: 3,
        explanation:
          "As illustrated by **Singapore's 2023–2024 GST increase (7% → 9%)**, pairing a broad, revenue-efficient indirect tax with **permanent means-tested GST Vouchers and targeted cash transfers** offsets the regressive hit on low-income families while still taxing high-income consumption and tourists. Removing progressive income taxes would compound regressivity instead.",
        hints: [
          "Think about how a government can keep GST's broad revenue base while protecting poorer households' real incomes.",
          "Recall the real-world Singapore GST + GST Voucher policy mix from the study guide.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Which evaluation point accurately identifies a key limitation of raising the **national minimum wage** as a tool to reduce overall poverty?",
        options: [
          "A higher minimum wage lowers hourly earnings for every low-skilled employee across the economy",
          "It does not aid jobless households directly and may reduce hiring if set far above market equilibrium",
          "Minimum-wage laws automatically shift the Lorenz curve outward by raising corporate tax exemptions",
          "Raising the minimum wage eliminates structural unemployment while removing all poverty-trap incentives",
        ],
        answerIndex: 1,
        explanation:
          "While a higher **minimum wage** raises pay for low-skilled workers who remain employed, it offers **no direct help to unemployed or inactive households** (often the poorest families) and can trigger **job losses or cost-push pressure** if set well above equilibrium wages. Claiming it eliminates structural unemployment reverses its labour-market risk.",
        hints: [
          "Ask two critical evaluation questions: who receives a minimum wage, and how do employers react if wages are pushed far above equilibrium?",
          "Consider households where no adult currently holds a paid job.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "inequality-lorenz-taxation",
        question:
          "How does **skill-biased technological change** (such as artificial intelligence and advanced automation) widen pre-tax income inequality?",
        options: [
          "It boosts demand and wages for highly skilled workers complementing technology while displacing routine labour",
          "It raises wages exclusively for unskilled manual workers while reducing salaries for university graduates",
          "It forces governments to replace progressive income taxes with universal basic income immediately",
          "It eliminates capital returns on equities while guaranteeing equal hourly pay across all sectors",
        ],
        answerIndex: 0,
        explanation:
          "**Skill-biased technological change** complements high-skill analytical and technical workers (bidding up their wages) while automating routine clerical and assembly jobs (depressing wages or causing structural unemployment for displaced workers), widening pre-tax wage dispersion and bowing the Lorenz curve outward.",
        hints: [
          "Notice the term 'skill-biased': which workers benefit most when advanced software and robotics spread?",
          "Compare wage demand for AI engineers versus workers performing easily automated routine tasks.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "Country X and Country Y both record an identical **Gini coefficient of 0.35**, yet their **Lorenz curves intersect** in the middle of the income distribution. What does this reveal about relying solely on the Gini coefficient?",
        options: [
          "Both countries must have identical income shares in every population quintile from poorest to richest",
          "One country's statistical office must have miscalculated Area A because different curves cannot share a Gini",
          "Identical Gini scores can mask very different income distributions across bottom, middle, and top quintiles",
          "Crossing Lorenz curves prove that both nations suffer from severe absolute poverty below $3.00 per day",
        ],
        answerIndex: 2,
        explanation:
          "Because the Gini coefficient summarizes the entire distribution into a single area ratio (`2A`), two **crossing Lorenz curves** enclosing the same total Area A yield the **exact same Gini (0.35)** even if one nation has a far poorer bottom quintile and the other a squeezed middle class. Assuming identical Gini scores imply identical quintile shares is a classic data-response pitfall.",
        hints: [
          "Remember that Gini measures the *total* Area A between the 45° line and the Lorenz curve.",
          "Can two differently shaped curves enclose the exact same total area?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "[HL] Country P sets three progressive personal income tax bands: **0%** on the first $15,000; **12%** on $15,001–$45,000; and a top marginal rate **r%** on earnings above $45,000. A manager earning **$70,000** pays **$11,600** in total income tax. What is the top marginal rate **r%**?",
        options: [
          "16.6%",
          "46.4%",
          "20.0%",
          "32.0%",
        ],
        answerIndex: 3,
        explanation:
          "Calculate tax from the first two slices: Band 1 ($0–$15,000) = $0; Band 2 ($15,001–$45,000 = $30,000) = `$30,000 × 12% = $3,600`. The remaining tax paid in the top slice ($45,001–$70,000 = $25,000) is `$11,600 − $3,600 = $8,000`, so `r = ($8,000 ÷ $25,000) × 100 =` **32.0%**. Dividing all $11,600 by $70,000 yields the ATR (16.6%), and dividing all $11,600 by $25,000 yields the trap 46.4%.",
        hints: [
          "First find the tax paid on the first two bands: $0 on $15,000 plus 12% on the $30,000 middle slice ($3,600).",
          "Subtract $3,600 from $11,600 to isolate tax paid on the top $25,000 slice, then divide by $25,000.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "[HL] In Country W, a worker earns **$40,000**, pays **$4,400** in personal income tax, and spends **$30,000** (pre-tax) on goods subject to a uniform **12% VAT**. What is the worker's **combined (direct plus indirect) tax paid as a percentage of gross income**?",
        options: [
          "23.0%",
          "11.0%",
          "20.0%",
          "9.0%",
        ],
        answerIndex: 2,
        explanation:
          "Indirect VAT paid = `$30,000 × 12% = $3,600`. Total combined tax = `$4,400 (direct) + $3,600 (indirect) = $8,000`. Combined tax burden = `($8,000 ÷ $40,000) × 100 =` **20.0%**. Adding the direct ATR (11.0%) straight to the statutory 12% VAT rate yields the classic trap 23.0% — ignoring that VAT applies only to the $30,000 spent, not to all $40,000 earned.",
        hints: [
          "Compute dollar VAT paid first: 12% of $30,000 spent (not 12% of $40,000 income!).",
          "Add direct tax ($4,400) + VAT ($3,600), then divide total tax by gross income ($40,000).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "measuring-macro-activity",
        question:
          "What feature uniquely distinguishes the **OECD Better Life Index** from composite well-being indicators that publish a single fixed global ranking?",
        options: [
          "It compares countries across 11 well-being dimensions while allowing users to choose their own priority weights",
          "It measures national progress exclusively by subtracting carbon-emission costs from Nominal GDP",
          "It calculates a country's score strictly from its post-tax Gini coefficient and central-bank inflation rate",
          "It ignores material living standards like housing and income in favour of subjective happiness polls only",
        ],
        answerIndex: 0,
        explanation:
          "The **OECD Better Life Index** tracks **11 dimensions** (housing, income, jobs, community, education, environment, civic engagement, health, life satisfaction, safety, and work–life balance) with **user-chosen weights**, recognizing that societies value dimensions differently — whereas **Green GDP** subtracts environmental costs from GDP.",
        hints: [
          "Recall how the OECD Better Life Index treats the weights attached to its 11 dimensions.",
          "Eliminate descriptions that belong to Green GDP or the World Happiness Index.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "measuring-macro-activity",
        question:
          "In 2024, Country S records Real GDP of **$200 billion** and a population of **10.0 million**. In 2025, Real GDP reaches **$226.8 billion** while population grows to **10.5 million**. What is the exact **percentage growth in Real GDP per capita** in 2025?",
        options: [
          "13.4%",
          "8.0%",
          "8.4%",
          "5.0%",
        ],
        answerIndex: 1,
        explanation:
          "Real GDP per capita (2024) = `$200 bn ÷ 10.0m = $20,000`. Real GDP per capita (2025) = `$226.8 bn ÷ 10.5m = $21,600`. Exact per-capita growth = `((21,600 − 20,000) ÷ 20,000) × 100 = (1,600 ÷ 20,000) × 100 =` **8.0%**. Reporting 13.4% ignores population growth completely, while subtracting `13.4% − 5.0% = 8.4%` relies on a rough approximation rather than exact per-capita division.",
        hints: [
          "Calculate Real GDP per capita separately in 2024 ($200 bn ÷ 10.0m) and in 2025 ($226.8 bn ÷ 10.5m).",
          "Compute the exact percentage increase from $20,000 to $21,600.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "adas-models-equilibria",
        question:
          "Why can redistributing income from top-decile earners toward low-income households stimulate **Aggregate Demand (AD)** in the short run?",
        options: [
          "Wealthy households spend 100% of every extra dollar immediately while poor households save most earnings",
          "Redistribution automatically lowers corporate interest rates and doubles foreign export demand",
          "Low-income households have a higher marginal propensity to consume, spending a larger share of transferred income",
          "Transfer payments are counted directly inside Government Spending (G) regardless of household expenditure",
        ],
        answerIndex: 2,
        explanation:
          "Because **low-income households have a higher marginal propensity to consume (MPC)** than affluent households (who save a much larger share of extra income), transferring purchasing power downward boosts economy-wide **Consumption (C)** and shifts **AD rightward**. Claiming transfers enter G directly commits the classic GDP transfer-payment misconception.",
        hints: [
          "Compare how much of an extra $1,000 is spent immediately by a struggling family versus a billionaire.",
          "Remember that transfer payments enter GDP/AD via Consumption (C), NOT via Government spending (G).",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "[HL] On a Monetarist AD/AS diagram starting at vertical LRAS, Aggregate Demand shifts rightward and later SRAS shifts leftward until Real GDP returns to {{Y_fe}}. Which exact sequence on the **Phillips Curve** diagram matches these two steps?",
        options: [
          "An outward shift to SRPC_2 followed by a downward-right slide along SRPC_2 back to zero inflation",
          "An upward-left movement along SRPC_1 below the NRU, followed by an outward shift to SRPC_2 returning to vertical LRPC",
          "A downward-right movement along SRPC_1 above the NRU, followed by a leftward shift of vertical LRPC",
          "An inward shift of SRPC_1 toward lower inflation, followed by an upward-left slide along vertical LRPC",
        ],
        answerIndex: 1,
        explanation:
          "The rightward **AD** shift creates an inflationary gap (lower unemployment, higher inflation) — an **upward-left movement along {{SRPC_1}}** below the NRU. Subsequent rising nominal wages shift **SRAS leftward** back to {{Y_fe}} and shift **{{SRPC_1}} outward to {{SRPC_2}}**, restoring unemployment to vertical **LRPC at the NRU** with permanently higher inflation. Reversing the sequence confuses supply shocks with demand booms.",
        hints: [
          "Translate Step 1 (AD shifts right) onto SRPC: movement along or shift?",
          "Translate Step 2 (higher wages shift SRAS left back to Y_fe) onto SRPC/LRPC.",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "inequality-lorenz-taxation",
        question:
          "While raising top marginal personal income tax rates from **45% to 75%** aims to shift the post-tax Lorenz curve inward, what central **equity-versus-efficiency trade-off** do economists warn against?",
        options: [
          "Higher top income taxes automatically make the entire tax system regressive by lowering ATR for rich earners",
          "Higher top marginal taxes immediately cause demand-side deflation by freezing national minimum wages",
          "Higher top tax rates guarantee zero structural unemployment by shrinking the labour force participation rate",
          "Very steep top marginal rates may weaken incentives to work and invest while triggering tax avoidance or capital flight",
        ],
        answerIndex: 3,
        explanation:
          "Evaluating progressive redistribution requires balancing **equity gains** (narrower post-tax inequality and revenue for social programmes) against **efficiency costs**: punitive top marginal rates can discourage high-skill labour effort, entrepreneurship, and domestic investment while prompting legal tax avoidance or **capital and talent flight** abroad.",
        hints: [
          "Recall the classic IB evaluation lens for redistribution: equity gains versus efficiency and fiscal trade-offs.",
          "How might entrepreneurs, investors, and top earners respond to keeping only 25 cents of each extra dollar?",
        ],
      },
      {
        id: "3a-macro-activity-objectives-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "macro-objectives-phillips-hl",
        question:
          "An economy simultaneously faces **6.5% structural unemployment**, **5.5% inflation**, a **98% debt-to-GDP ratio**, and a high **Gini coefficient of 0.49**. Which long-run strategy best reconciles all four macroeconomic objectives together?",
        options: [
          "Targeted public investment in vocational retraining, education, and preventative healthcare financed by broadening progressive tax collection",
          "Large deficit-financed cash rebates to all households paired with higher flat indirect taxes on basic food",
          "Cutting public education and healthcare budgets sharply while slashing top marginal income taxes to 10%",
          "Printing money to double discretionary government purchases while imposing strict import tariffs on industrial inputs",
        ],
        answerIndex: 0,
        explanation:
          "Targeted human-capital investment (retraining, quality education, healthcare) shifts **LRAS rightward** (easing inflation while expanding non-inflationary growth), shrinks **structural unemployment (NRU)**, widens the long-run tax base to stabilize **debt-to-GDP**, and builds **equality of opportunity** to lower the Gini coefficient — whereas pure deficit-financed demand rebates would worsen both the 5.5% inflation and 98% debt ratio.",
        hints: [
          "Notice inflation (5.5%) and debt-to-GDP (98%) are ALREADY high, ruling out broad deficit-financed AD stimulus.",
          "Find the policy package that shifts LRAS rightward, addresses structural skills mismatches, and narrows inequality simultaneously.",
        ],
      },
    ],
  },
];
