import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1: Scarcity, PPC & Circular Flow (spread: 0×4, 1×4, 2×4, 3×3)
  // ===========================================================================
  {
    id: "1-intro-economics-m1",
    title: "MCQ Paper 1: Scarcity, PPC & Circular Flow",
    level: "SL",
    questions: [
      {
        id: "1-intro-economics-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "scarcity-choice-ppc",
        question:
          "Which statement best captures the **basic economic problem** that every society must resolve?",
        options: [
          "Finite productive resources exist alongside unlimited human wants, requiring choices.",
          "Governments always run fiscal deficits whenever citizens demand higher public services.",
          "Market prices rise continuously because firms restrict output to earn abnormal profit.",
          "International trade creates surpluses in industrial nations and shortages in rural nations.",
        ],
        answerIndex: 0,
        explanation:
          "Scarcity — finite factors of production relative to infinite human needs and wants — forces every society to choose what, how, and for whom to produce. Fiscal deficits, inflation, and trade imbalances are specific macroeconomic issues rather than the universal root problem of economics.",
        hints: [
          "Think about the two opposing forces that make choice unavoidable in every economy.",
        ],
      },
      {
        id: "1-intro-economics-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "scarcity-choice-ppc",
        question:
          "Public secondary education in a country is funded entirely through general taxation and carries zero tuition fees for families. How do economists classify this service?",
        options: [
          "A free good, because households pay no direct market price at the school gate.",
          "An economic good, because providing it uses scarce resources with an opportunity cost.",
          "A capital good, because students receive textbooks and desks during lessons.",
          "A natural resource, because state ministries manage the national curriculum.",
        ],
        answerIndex: 1,
        explanation:
          "A free good has zero opportunity cost because it is abundant relative to demand (such as sunlight). Public education consumes scarce teachers, buildings, and public funds that could otherwise fund hospitals or transport, so it is an economic good even though it is free at the point of use.",
        hints: [
          "Does 'zero price at the point of use' mean zero opportunity cost for society?",
        ],
      },
      {
        id: "1-intro-economics-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "scarcity-choice-ppc",
        question:
          "A robotics start-up leases a factory site, hires software engineers, installs automated welding arms, and is led by a founder who risks personal savings to launch the firm. Which pair correctly matches a factor of production to its economic reward?",
        options: [
          "Automated welding arms (Capital) → Profit",
          "Factory site (Land) → Interest",
          "Automated welding arms (Capital) → Interest",
          "Founder's risk-taking (Entrepreneurship) → Wages",
        ],
        answerIndex: 2,
        explanation:
          "Automated welding arms are human-made physical assets used to produce other goods, making them physical capital, whose factor reward is interest. Land earns rent, labour earns wages, and entrepreneurship earns profit.",
        hints: [
          "Match the four factors (Land, Labour, Capital, Entrepreneurship) to Rent, Wages, Interest, and Profit.",
        ],
      },
      {
        id: "1-intro-economics-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "scarcity-choice-ppc",
        question:
          "After graduating, Priya ranks her three mutually exclusive options for next year in order of preference: (1) complete a Master's degree costing $18,000 in tuition, (2) work as a junior analyst earning $42,000, or (3) manage a family café earning $30,000. Assuming living costs are identical across all three choices, what is Priya's **opportunity cost** of doing the Master's degree?",
        options: [
          "The $18,000 tuition fee alone, since cash outlays measure true economic cost.",
          "The combined salaries of both foregone jobs, totalling $72,000 in lost earnings.",
          "The $30,000 café salary, since it is the lowest-earning alternative she rejected.",
          "The $18,000 tuition fee plus the $42,000 foregone analyst salary, totalling $60,000.",
        ],
        answerIndex: 3,
        explanation:
          "Opportunity cost includes both explicit costs ($18,000 tuition that could have been spent elsewhere) and the implicit value of the single next best alternative foregone ($42,000 analyst job), giving $60,000. You never add the café salary as well because Priya could only have chosen one foregone job.",
        hints: [
          "Opportunity cost counts only the single next best alternative — never all rejected alternatives combined.",
          "Include both the explicit tuition money spent and the implicit earnings lost from her second-ranked option.",
        ],
      },
      {
        id: "1-intro-economics-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "scarcity-choice-ppc",
        question:
          "An economy operating on a **straight-line (linear) PPC** can produce a maximum of **120 thousand tablets** or a maximum of **300 thousand e-readers** per year. What is the constant opportunity cost of producing **1 additional tablet**?",
        options: [
          "0.40 e-readers sacrificed per tablet",
          "2.50 e-readers sacrificed per tablet",
          "1.80 e-readers sacrificed per tablet",
          "3.75 e-readers sacrificed per tablet",
        ],
        answerIndex: 1,
        explanation:
          "To move from 0 tablets (300 thousand e-readers) to 120 thousand tablets (0 e-readers), the economy gives up 300 thousand e-readers to gain 120 thousand tablets. Thus per-unit opportunity cost = 300 / 120 = 2.50 e-readers per tablet. Calculating 120 / 300 = 0.40 flips the fraction and finds the cost of 1 e-reader instead.",
        hints: [
          "Opportunity cost per tablet = (e-readers sacrificed) ÷ (tablets gained).",
          "Divide the maximum e-reader intercept (300) by the maximum tablet intercept (120).",
        ],
      },
      {
        id: "1-intro-economics-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "scarcity-choice-ppc",
        diagram: `<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concave production possibilities curve showing five labelled combinations P, Q, R, S, and T for Good X and Good Y">
  <rect x="0" y="0" width="420" height="260" fill="#ffffff"/>
  <line x1="65" y1="220" x2="385" y2="220" stroke="#24190a" stroke-width="2"/>
  <line x1="65" y1="220" x2="65" y2="25" stroke="#24190a" stroke-width="2"/>
  <text x="225" y="250" text-anchor="middle" font-size="12" font-weight="700" fill="#24190a">Good X (units)</text>
  <text x="20" y="122" text-anchor="middle" font-size="12" font-weight="700" fill="#24190a" transform="rotate(-90 20 122)">Good Y (units)</text>
  <path d="M 65 40 C 100 45 115 49 135 55 C 160 63 182 73 205 85 C 232 100 255 118 275 138 C 302 165 326 194 345 220" fill="none" stroke="#b45309" stroke-width="2.5"/>
  <circle cx="65" cy="40" r="4.5" fill="#b45309"/>
  <text x="76" y="42" font-size="11" font-weight="700" fill="#24190a">P (0, 120)</text>
  <circle cx="135" cy="55" r="4.5" fill="#b45309"/>
  <text x="145" y="54" font-size="11" font-weight="700" fill="#24190a">Q (10, 110)</text>
  <circle cx="205" cy="85" r="4.5" fill="#b45309"/>
  <text x="215" y="84" font-size="11" font-weight="700" fill="#24190a">R (20, 90)</text>
  <circle cx="275" cy="138" r="4.5" fill="#b45309"/>
  <text x="285" y="136" font-size="11" font-weight="700" fill="#24190a">S (30, 55)</text>
  <circle cx="345" cy="220" r="4.5" fill="#b45309"/>
  <text x="348" y="210" font-size="11" font-weight="700" fill="#24190a">T (40, 0)</text>
</svg>`,
        question:
          "Using the concave PPC diagram above, what is the **opportunity cost per additional unit of Good X** when the economy reallocates resources from point **R (20, 90)** to point **S (30, 55)**?",
        options: [
          "3.5 units of Good Y per unit of Good X",
          "35.0 units of Good Y per unit of Good X",
          "2.0 units of Good Y per unit of Good X",
          "5.5 units of Good Y per unit of Good X",
        ],
        answerIndex: 0,
        explanation:
          "Moving from R (20, 90) to S (30, 55) increases Good X by 30 − 20 = 10 units and sacrifices 90 − 55 = 35 units of Good Y. Dividing total sacrifice by units gained gives 35 / 10 = 3.5 units of Good Y per unit of Good X. The value 35.0 is the *total* opportunity cost across all 10 units rather than the *per-unit* cost.",
        hints: [
          "First find the total loss of Good Y and total gain of Good X between R and S.",
          "Divide the loss in Good Y (90 − 55) by the gain in Good X (30 − 20).",
        ],
      },
      {
        id: "1-intro-economics-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "scarcity-choice-ppc",
        question:
          "Following a severe recession, an economy reduces cyclical unemployment from 9% to 4% without adding new factories, workers, or technologies. How is this recovery represented on a PPC diagram?",
        options: [
          "A parallel outward shift of the entire PPC frontier to the right.",
          "A movement downwards along the existing PPC boundary toward consumer goods.",
          "A movement from an interior point inside the PPC closer to the existing frontier.",
          "A pivotal inward rotation of the PPC around the capital-goods axis.",
        ],
        answerIndex: 2,
        explanation:
          "Reducing unemployment uses previously idle resources without increasing the economy's productive capacity. That represents actual economic growth — a movement from an inefficient point inside the PPC toward the boundary, rather than a shift of the curve itself.",
        hints: [
          "Did the economy's maximum productive capacity expand, or did it simply start using idle workers?",
          "Distinguish actual growth (moving toward the frontier) from potential growth (shifting the frontier).",
        ],
      },
      {
        id: "1-intro-economics-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "scarcity-choice-ppc",
        question:
          "An agricultural economy produces **Rice** (horizontal axis) and **Textiles** (vertical axis). Scientists introduce a drought-resistant seed variety that doubles maximum rice yields per hectare, while textile technology remains unchanged. How does the economy's PPC change?",
        options: [
          "The entire PPC shifts parallel outward equally along both axes.",
          "The economy moves along its existing PPC toward the rice intercept.",
          "The vertical textiles intercept moves upward while the rice intercept stays fixed.",
          "The horizontal rice intercept shifts outward while the textiles intercept stays fixed.",
        ],
        answerIndex: 3,
        explanation:
          "Because the seed innovation boosts productivity solely in rice farming, maximum possible rice output rises (pivoting the horizontal intercept outward), while maximum textile output — if all resources go to textiles — stays unchanged at the vertical intercept.",
        hints: [
          "Ask what happens at each extreme corner: 100% resources in textiles vs 100% resources in rice.",
          "A technology specific to one industry pivots only that industry's axis intercept.",
        ],
      },
      {
        id: "1-intro-economics-m1-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "scarcity-choice-ppc",
        question:
          "Two initially identical economies operate on the same PPC for **Capital Goods** and **Consumer Goods**. Economy North produces mostly capital goods (exceeding depreciation), while Economy South produces mostly consumer goods (barely replacing worn-out machinery). Ten years later, what is the most likely outcome?",
        options: [
          "Economy North's PPC shifts further outward, expanding its future capacity for both goods.",
          "Economy South's PPC shifts further outward because households consume more immediately.",
          "Both economies remain on identical PPCs because scarcity prevents long-run capacity shifts.",
          "Economy North's PPC shifts inward because producing capital goods reduces current living standards.",
        ],
        answerIndex: 0,
        explanation:
          "Net investment in capital goods expands an economy's physical capital stock — a factor of production — shifting Economy North's PPC further outward over time. Although North sacrifices current consumer goods (an intertemporal opportunity cost), its future potential output of both goods grows faster than South's.",
        hints: [
          "Which type of good expands an economy's future factor endowment: consumer goods or capital goods?",
          "Compare net capital accumulation in North (gross investment > depreciation) against South.",
        ],
      },
      {
        id: "1-intro-economics-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "circular-flow-economic-systems",
        question:
          "In a closed **two-sector circular flow of income** (households and firms only), which flow is a **money flow** moving from firms to households?",
        options: [
          "Consumer expenditure paid for finished goods and services.",
          "Physical factors of production supplied to the factor market.",
          "Factor incomes paid as rent, wages, interest, and profit.",
          "Finished goods and services delivered through the product market.",
        ],
        answerIndex: 2,
        explanation:
          "In the factor market, households supply real factors of production to firms, and firms pay money factor incomes (rent, wages, interest, and profit) back to households. Consumer expenditure flows in the reverse direction — from households to firms.",
        hints: [
          "Distinguish real flows (physical goods/factors) from money flows (payments), and check the direction: firms → households.",
        ],
      },
      {
        id: "1-intro-economics-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "circular-flow-economic-systems",
        question:
          "Which list contains **only leakages (withdrawals)** from the five-sector circular flow of income?",
        options: [
          "Savings, investment, and government spending",
          "Savings, taxation, and import expenditure",
          "Taxation, export revenue, and household imports",
          "Investment, government spending, and export revenue",
        ],
        answerIndex: 1,
        explanation:
          "Leakages (withdrawals) represent income earned domestically that is not spent on domestic firms' output: Savings (S), Taxation (T), and Imports (M). Investment (I), Government spending (G), and Exports (X) are the three injections.",
        hints: [
          "Leakages take spending *out* of the domestic household-to-firm loop.",
          "Recall the three leakage letters: S, T, and M.",
        ],
      },
      {
        id: "1-intro-economics-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "circular-flow-economic-systems",
        question:
          "An open economy records the following annual flows (in $ billions): **S = 40**, **T = 55**, **M = 35**, **I = 45**, **G = 60**, and **X = 40**. What is the net flow, and how will national income respond?",
        options: [
          "Net leakage of $15 billion; national income will contract.",
          "Net injection of $25 billion; national income will expand.",
          "Zero net flow; national income will remain in equilibrium.",
          "Net injection of $15 billion; national income will expand.",
        ],
        answerIndex: 3,
        explanation:
          "Total leakages W = S + T + M = 40 + 55 + 35 = $130 billion. Total injections J = I + G + X = 45 + 60 + 40 = $145 billion. Because injections exceed leakages by 145 − 130 = +$15 billion, spending into domestic firms rises and national income expands.",
        hints: [
          "Group and add the three leakages (S + T + M) separately from the three injections (I + G + X).",
          "Subtract total leakages from total injections: if positive, national income expands.",
        ],
      },
      {
        id: "1-intro-economics-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "circular-flow-economic-systems",
        question:
          "Suppose an economy has a trade deficit (**M = $90 bn, X = $70 bn**), a balanced government budget (**T = $80 bn, G = $80 bn**), and private investment exceeding savings (**I = $60 bn, S = $40 bn**). What is the state of the circular flow?",
        options: [
          "National income is contracting because imports exceed exports by $20 billion.",
          "National income is expanding because private investment exceeds savings by $20 billion.",
          "National income is in equilibrium because total injections equal total leakages at $210 billion.",
          "National income is unstable because equilibrium requires S = I, T = G, and M = X separately.",
        ],
        answerIndex: 2,
        explanation:
          "Total leakages W = 40 + 80 + 90 = $210 bn, and total injections J = 60 + 80 + 70 = $210 bn. Circular-flow equilibrium requires aggregate balance (I + G + X = S + T + M), not sector-by-sector balance — here the $20 bn excess of I over S exactly offsets the $20 bn trade deficit.",
        hints: [
          "Compute S + T + M and compare it directly with I + G + X.",
          "Does macroeconomic equilibrium require every individual sector pair to balance, or only the totals?",
        ],
      },
      {
        id: "1-intro-economics-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "circular-flow-economic-systems",
        diagram: `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simplified circular flow schematic connecting Households, Firms, and the Financial Sector with Savings rising and Investment unchanged">
  <rect x="0" y="0" width="420" height="190" fill="#ffffff"/>
  <rect x="24" y="34" width="110" height="44" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
  <text x="79" y="61" text-anchor="middle" font-size="12" font-weight="800" fill="#24190a">Households</text>
  <rect x="286" y="34" width="110" height="44" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
  <text x="341" y="61" text-anchor="middle" font-size="12" font-weight="800" fill="#24190a">Firms</text>
  <line x1="134" y1="48" x2="286" y2="48" stroke="#b45309" stroke-width="2"/>
  <text x="210" y="40" text-anchor="middle" font-size="10.5" font-weight="700" fill="#b45309">Consumer Spending (C)</text>
  <line x1="286" y1="68" x2="134" y2="68" stroke="#0d9488" stroke-width="2"/>
  <text x="210" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0d9488">Factor Incomes (Y)</text>
  <rect x="148" y="130" width="124" height="36" rx="8" fill="#f8f2e4" stroke="#6b563c" stroke-width="1.5"/>
  <text x="210" y="152" text-anchor="middle" font-size="11" font-weight="700" fill="#24190a">Financial Sector</text>
  <path d="M 79 78 L 79 148 L 148 148" fill="none" stroke="#c2410c" stroke-width="2"/>
  <text x="114" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="#c2410c">S (↑)</text>
  <path d="M 272 148 L 341 148 L 341 78" fill="none" stroke="#15803d" stroke-width="2"/>
  <text x="308" y="140" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">I (unchanged)</text>
</svg>`,
        question:
          "Starting from circular-flow equilibrium, households suddenly grow anxious about job security and increase their **Savings (S)** while Investment, Government spending, Taxes, Exports, and Imports remain unchanged (*ceteris paribus*). What happens to the economy?",
        options: [
          "Total leakages exceed total injections, so firms cut output and national income contracts.",
          "Total injections exceed total leakages, so firms expand production and hire extra workers.",
          "Higher savings automatically force export revenue to rise by the same amount immediately.",
          "National income stays constant because household savings remain inside domestic bank accounts.",
        ],
        answerIndex: 0,
        explanation:
          "With S rising while I, G, X, T, and M stay constant, total leakages (S + T + M) exceed total injections (I + G + X). Because consumer spending C falls without offsetting investment, firms face rising unsold inventories, cut output, and reduce factor incomes — contracting national income.",
        hints: [
          "Is savings a leakage or an injection?",
          "If leakages rise above injections and banks do not channel the extra funds into new investment, what happens to spending at firms?",
        ],
      },
      {
        id: "1-intro-economics-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "circular-flow-economic-systems",
        question:
          "In an economy where **S = $50 bn**, **T = $70 bn**, **M = $65 bn**, **I = $55 bn**, and **G = $75 bn**, what level of **Exports (X)** is required for the circular flow of income to be in macroeconomic equilibrium?",
        options: [
          "$65 billion",
          "$55 billion",
          "$45 billion",
          "$75 billion",
        ],
        answerIndex: 1,
        explanation:
          "Equilibrium requires S + T + M = I + G + X. Here total leakages W = 50 + 70 + 65 = $185 bn. Known injections I + G = 55 + 75 = $130 bn. Therefore X = 185 − 130 = $55 billion. Choosing $65 billion assumes X must equal M, ignoring that I + G exceeds S + T by $10 bn.",
        hints: [
          "Write down the aggregate equilibrium condition: S + T + M = I + G + X.",
          "Find total leakages first (50 + 70 + 65), then subtract I + G (55 + 75).",
        ],
      },
      {
        id: "1-intro-economics-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "scarcity-choice-ppc",
        question:
          "A beverage manufacturer raises $10 million and considers four possible expenditures. Which purchase counts as **capital** (a factor of production) in economics?",
        options: [
          "Buying $10 million of blue-chip company shares on the national stock exchange.",
          "Holding $10 million in liquid cash reserves inside a commercial bank vault.",
          "Purchasing $10 million in government treasury bonds to earn fixed coupon payments.",
          "Installing $10 million of automated bottling lines and warehouse robotics.",
        ],
        answerIndex: 3,
        explanation:
          "In economics, physical capital refers strictly to human-made physical assets used to produce other goods and services — such as automated bottling lines, factories, and software. A common student trap is treating stock-market shares, bonds, or cash as capital; those are financial assets and media of exchange, not factors of production.",
        hints: [
          "Recall the economic definition of physical capital versus financial money or securities.",
          "Which expenditure directly creates human-made equipment that produces goods and services?",
        ],
      },
      {
        id: "1-intro-economics-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "scarcity-choice-ppc",
        question:
          "Ambient unpolluted air in remote mountains is traditionally treated as a **free good**, whereas breathable clean air in a heavily smog-choked megacity is increasingly treated as an **economic good**. Why?",
        options: [
          "Reducing urban air pollution consumes scarce abatement resources, creating an opportunity cost.",
          "Mountain air is privately owned by landlords, whereas city air is sold through retail markets.",
          "Urban residents breathe far more oxygen per capita than rural residents in mountainous areas.",
          "Free goods automatically become economic goods whenever a city's population exceeds one million.",
        ],
        answerIndex: 0,
        explanation:
          "A free good is abundant relative to demand with zero opportunity cost, whereas providing clean air in a polluted city requires scarce filters, green transit, and pollution-control investments that carry an opportunity cost. Students often mistakenly assume something becomes an economic good only when sold for a retail price, forgetting that opportunity cost — not a price tag — defines an economic good.",
        hints: [
          "What single criterion separates a free good from an economic good in IB Economics?",
          "Think about the scarce resources needed to abate urban smog compared with naturally clean mountain air.",
        ],
      },
      {
        id: "1-intro-economics-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "scarcity-choice-ppc",
        question:
          "An economy is currently operating at an unemployed interior point **U** inside its Production Possibilities Curve for Healthcare and Education. If it moves **north-east** from **U** onto the PPC boundary, what happens to its output?",
        options: [
          "Healthcare output rises only by sacrificing an equal number of education places.",
          "Education output rises while maximum productive capacity shifts permanently outward.",
          "Both healthcare and education output increase simultaneously with zero opportunity cost.",
          "Both healthcare and education output remain unchanged until new factories are built.",
        ],
        answerIndex: 2,
        explanation:
          "Moving north-east from an inefficient interior point U onto the PPC puts previously idle workers and facilities to work, enabling the economy to expand both healthcare and education simultaneously without sacrificing either good. A frequent misconception is assuming every PPC movement incurs an opportunity cost; zero sacrifice is possible only when starting inside the frontier.",
        hints: [
          "At an interior point U, are all factors of production already fully employed?",
          "Trace a north-east arrow on a PPC graph: how do the horizontal and vertical coordinates both change?",
        ],
      },
      {
        id: "1-intro-economics-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "circular-flow-economic-systems",
        question:
          "Maya works 40 hours a week as an aerospace technician at AeroCorp and buys weekly groceries from local supermarkets. Within a simple **two-sector circular flow**, which transaction represents a **real flow** travelling from **households to firms**?",
        options: [
          "The weekly grocery bill Maya pays at the supermarket checkout.",
          "The fresh food and household goods the supermarket delivers to Maya.",
          "The monthly salary AeroCorp transfers into Maya's bank account.",
          "The 40 hours of skilled labour effort Maya supplies to AeroCorp.",
        ],
        answerIndex: 3,
        explanation:
          "Real flows track physical resources and physical goods/services rather than money payments; Maya supplying her skilled labour hours to AeroCorp is a real flow of a factor of production moving from households to firms in the factor market. Students frequently confuse direction or mix up real and money flows by choosing her grocery spending (money flow from households to firms) or the food she receives (real flow from firms to households).",
        hints: [
          "Separate physical inputs or outputs (real flows) from dollar payments (money flows).",
          "Trace the exact direction required: starting from the household (Maya) and moving to the firm (AeroCorp).",
        ],
      },
      {
        id: "1-intro-economics-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "circular-flow-economic-systems",
        question:
          "In a five-sector open economy, **Taxation (T) = $60 bn**, **Imports (M) = $50 bn**, **Investment (I) = $55 bn**, **Government Spending (G) = $70 bn**, and **Exports (X) = $45 bn**. What level of **Savings (S)** puts the circular flow in equilibrium?",
        options: [
          "$55 billion",
          "$60 billion",
          "$70 billion",
          "$45 billion",
        ],
        answerIndex: 1,
        explanation:
          "Macroeconomic equilibrium requires total leakages to equal total injections: S + T + M = I + G + X. Here total injections J = 55 + 70 + 45 = $170 bn, while known leakages T + M = 60 + 50 = $110 bn, so S = 170 − 110 = $60 billion. A classic trap is picking $55 billion by assuming Savings must equal Investment (S = I) rather than balancing aggregate flows.",
        hints: [
          "Use the aggregate equilibrium condition S + T + M = I + G + X.",
          "Sum all three injections first (55 + 70 + 45), then subtract T + M (60 + 50).",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2: Systems, Methodology & Positive vs Normative (spread: 0×4, 1×4, 2×3, 3×4)
  // ===========================================================================
  {
    id: "1-intro-economics-m2",
    title: "MCQ Paper 2: Systems, Methodology & Positive vs Normative",
    level: "SL",
    questions: [
      {
        id: "1-intro-economics-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "circular-flow-economic-systems",
        question:
          "In a pure **free-market economy**, how are the three basic economic questions (*what, how, and for whom to produce*) primarily answered?",
        options: [
          "By annual production quotas assigned by a central planning ministry.",
          "By traditional village councils distributing harvests equally across households.",
          "By the price mechanism driven by private ownership, supply, demand, and profit.",
          "By state-owned enterprises setting fixed affordable prices for every essential good.",
        ],
        answerIndex: 2,
        explanation:
          "In a free-market system, private property rights and the price mechanism coordinate buyers and sellers: rising prices signal consumer demand and incentivise profit-seeking firms to allocate resources efficiently.",
        hints: [
          "Which mechanism sends signals and incentives to private buyers and sellers without central directives?",
        ],
      },
      {
        id: "1-intro-economics-m2-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "circular-flow-economic-systems",
        question:
          "Which drawback is most closely associated with a **centrally planned (command) economy**?",
        options: [
          "Chronic shortages or surpluses due to coordination failures and weak efficiency incentives.",
          "Unchecked negative environmental externalities caused by unregulated private monopolies.",
          "Severe wealth inequality generated by private inheritance and capital-gains returns.",
          "Excessive luxury advertising aimed at manipulating competitive consumer preferences.",
        ],
        answerIndex: 0,
        explanation:
          "Central planners lack the real-time price signals needed to match millions of changing consumer preferences with production inputs, frequently causing queues, shortages, surpluses, and weak incentives to innovate or cut costs.",
        hints: [
          "Think about what happens when planners set quantities and prices without market price signals.",
        ],
      },
      {
        id: "1-intro-economics-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "circular-flow-economic-systems",
        question:
          "Why do virtually all contemporary nations operate as **mixed economies** rather than pure free markets or pure command economies?",
        options: [
          "Because international trade law prohibits governments from owning any state enterprises.",
          "Because central planning eliminates scarcity whenever technology advances rapidly.",
          "Because mixed economies guarantee zero inflation, zero unemployment, and balanced budgets.",
          "Because markets foster efficiency and innovation while state intervention addresses market failure and equity.",
        ],
        answerIndex: 3,
        explanation:
          "Mixed economies harness the price mechanism for dynamic efficiency, choice, and innovation in most sectors, while using government intervention (regulation, public goods, taxes, transfers) to correct market failures and promote equity.",
        hints: [
          "Consider the complementary strengths of the private market and the public sector.",
          "Which option avoids exaggerated promises ('zero inflation', 'eliminates scarcity') and captures the efficiency–equity balance?",
        ],
      },
      {
        id: "1-intro-economics-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "circular-flow-economic-systems",
        question:
          "Singapore ranks among the world's most open market economies for trade and enterprise, yet the state owns most land, provides public flats (HDB) for over three-quarters of residents, and mandates Central Provident Fund (CPF) retirement savings. What does this best illustrate?",
        options: [
          "A centrally planned economy transitioning away from all private business ownership.",
          "A mixed economy combining market allocation with targeted state intervention for housing and security.",
          "A pure laissez-faire system in which the government plays no allocative role whatsoever.",
          "A traditional barter economy insulated from global trade and capital inflows.",
        ],
        answerIndex: 1,
        explanation:
          "Singapore exemplifies a strategic mixed economy: it relies heavily on competitive markets and open trade while intervening decisively in land, housing, and long-term social security where free markets alone may under-provide or create acute affordability problems.",
        hints: [
          "Notice the coexistence of open private markets and substantial public provision of land and housing.",
          "Which economic system combines private markets with targeted public intervention?",
        ],
      },
      {
        id: "1-intro-economics-m2-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "methodology-positive-normative",
        question:
          "Why do economists invoke the assumption of ***ceteris paribus*** when building economic models?",
        options: [
          "To hold all other influencing factors constant and isolate one cause-and-effect link.",
          "To confirm that every economic policy produces equal benefits for all income groups.",
          "To ensure that normative value judgements replace empirical statistics in forecasting.",
          "To prove that real-world markets never experience simultaneous demand and supply shocks.",
        ],
        answerIndex: 0,
        explanation:
          "*Ceteris paribus* ('all other things being equal') allows economists to analyse how a change in one variable (e.g. price) affects another (e.g. quantity demanded) without confounding shifts in income, tastes, or technology.",
        hints: [
          "Translate the Latin phrase literally: 'all other things being equal'.",
        ],
      },
      {
        id: "1-intro-economics-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "methodology-positive-normative",
        question:
          "Why are economic theories classified as **social-science models** rather than immutable laws verified in controlled laboratories?",
        options: [
          "Because economists never use statistical data, mathematics, or falsifiable hypotheses.",
          "Because economic outcomes depend solely on government decrees rather than individual choices.",
          "Because social sciences deal exclusively with normative ethics and reject empirical testing.",
          "Because human behaviour shifts with context and economies cannot be isolated in lab experiments.",
        ],
        answerIndex: 3,
        explanation:
          "Economics studies adaptive human agents inside complex, ever-changing societies. Economists construct refutable models and test them statistically against real-world data, but cannot hold an entire nation inside a controlled laboratory.",
        hints: [
          "Compare studying electrons in a physics lab with studying millions of consumers and firms in a real country.",
          "Economics *does* use empirical data and refutable hypotheses, so eliminate options claiming it rejects evidence.",
        ],
      },
      {
        id: "1-intro-economics-m2-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "methodology-positive-normative",
        question:
          "Which of the following is a **positive** economic statement?",
        options: [
          "Governments ought to subsidise electric buses to achieve a fairer transport network.",
          "A 10% rise in cigarette excise tax reduced youth smoking rates by 4% last year.",
          "Current corporation tax rates are unreasonably low relative to household income taxes.",
          "Policymakers should prioritise environmental sustainability ahead of short-run GDP growth.",
        ],
        answerIndex: 1,
        explanation:
          "Reporting that a 10% excise tax hike reduced youth smoking by 4% is an objective, empirically testable claim — a positive statement. The other choices contain value judgements ('ought', 'fairer', 'unreasonably low', 'should prioritise').",
        hints: [
          "Look for the statement that can be checked against real-world statistical data without relying on personal values.",
        ],
      },
      {
        id: "1-intro-economics-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "methodology-positive-normative",
        question:
          "A commentator claims: *'Singapore's national unemployment rate exceeded 45% in 2024.'* Official data quickly prove this claim completely false. How should an IB Economics student classify the commentator's statement?",
        options: [
          "Normative, because any factually incorrect claim reflects biased personal opinion.",
          "Neither positive nor normative, because economics excludes false statistical claims.",
          "Positive, because it is an objective claim that can be tested and refuted with data.",
          "Normative, because unemployment statistics always depend on ethical value judgements.",
        ],
        answerIndex: 2,
        explanation:
          "A positive statement is defined by **testability (refutability)**, not by whether it is true! Because official labour-force statistics can objectively verify or falsify the claim that unemployment exceeded 45%, it is a false positive statement.",
        hints: [
          "Does 'positive' mean 'true', or does it mean 'empirically testable / refutable'?",
          "You just used real-world data to prove it wrong — which category of statement can be tested against data?",
        ],
      },
      {
        id: "1-intro-economics-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "methodology-positive-normative",
        question:
          "Which statement is **normative** despite omitting the words *'should'* and *'ought'*?",
        options: [
          "The top 10% of earners paid 48% of total income tax receipts in 2023.",
          "Raising central bank interest rates typically lowers private mortgage borrowing, ceteris paribus.",
          "Inflation averaged 3.2% across the Eurozone during the second quarter of the year.",
          "Executive bonuses in commercial banks are excessively high compared with teachers' salaries.",
        ],
        answerIndex: 3,
        explanation:
          "Calling executive bonuses 'excessively high' expresses a subjective value judgement about fairness and acceptable pay differentials, which cannot be resolved purely by empirical measurement. All three other statements are empirically testable positive claims.",
        hints: [
          "Scan for hidden value-laden adjectives such as 'excessively', 'unfair', 'too high', or 'inadequate'.",
          "Ask whether any statistic alone could settle whether pay is 'excessively high'.",
        ],
      },
      {
        id: "1-intro-economics-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "methodology-positive-normative",
        question:
          "An advisor states: *(I) Expanding subsidised childcare increases female labour-force participation by 5 percentage points, and (II) Parliament must approve this funding to build a more just society.* How are clauses (I) and (II) classified?",
        options: [
          "Clause (I) is positive; clause (II) is normative.",
          "Clause (I) is normative; clause (II) is positive.",
          "Both clause (I) and clause (II) are positive statements.",
          "Both clause (I) and clause (II) are normative statements.",
        ],
        answerIndex: 0,
        explanation:
          "Clause (I) states an empirically testable causal effect (+5 percentage points in participation), making it positive. Clause (II) prescribes what Parliament 'must' do to achieve a 'more just society', making it a normative value judgement.",
        hints: [
          "Test each clause separately: can you check a 5 percentage-point rise in labour participation with data?",
          "Notice the prescriptive wording 'must approve' and 'more just society' in the second clause.",
        ],
      },
      {
        id: "1-intro-economics-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "methodology-positive-normative",
        question:
          "Under a **progressive income tax**, higher-income earners pay a higher percentage of their income in tax than lower-income earners. How does this illustrate the distinction between **equity** and **equality**?",
        options: [
          "It achieves strict equality of tax payments because every citizen pays the exact same percentage.",
          "It applies unequal tax rates to pursue a normative vision of equity based on ability to pay.",
          "It proves that equity is an objective mathematical ratio while equality is a personal opinion.",
          "It eliminates income inequality completely so that every worker keeps an identical post-tax income.",
        ],
        answerIndex: 1,
        explanation:
          "Equality means sameness (positive/measurable), whereas equity means fairness (normative). Progressive taxation deliberately treats taxpayers unequally (different marginal and average tax rates) to advance a normative notion of fairness — those with greater ability to pay contribute a larger share.",
        hints: [
          "Does a progressive tax charge everyone the same amount or same percentage?",
          "Recall which term means 'sameness' (equality) and which means 'fairness' (equity).",
        ],
      },
      {
        id: "1-intro-economics-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "methodology-positive-normative",
        question:
          "A municipality charges every adult resident an identical flat annual fee of **$500** for public waste collection, regardless of income. Why do many economists describe this policy as **equal** yet potentially **inequitable**?",
        options: [
          "Because wealthy residents pay more dollars in total than low-income residents.",
          "Because the fee generates zero revenue for the municipal government budget.",
          "Because identical fees violate the positive definition of mathematical equality.",
          "Because the $500 fee takes a far larger share of a poor household's income than a rich one's.",
        ],
        answerIndex: 3,
        explanation:
          "Charging everyone $500 achieves strict dollar equality, yet it is regressive: $500 is 5% of a $10,000 income but only 0.25% of a $200,000 income. Many people therefore judge it unfair (inequitable) relative to ability to pay.",
        hints: [
          "Calculate what percentage of income $500 represents for a low earner versus a high earner.",
          "Equality treats everyone identically; equity asks whether the burden is fair.",
        ],
      },
      {
        id: "1-intro-economics-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "scarcity-choice-ppc",
        question:
          "The European Union introduces a Carbon Border Adjustment Mechanism taxing carbon-intensive steel imports, prompting Asian steel exporters to invest in green-hydrogen furnaces to preserve EU market access. Which pair of **IB Economics Key Concepts** is most directly illustrated?",
        options: [
          "Scarcity and pure laissez-faire deregulation",
          "Equality and constant opportunity cost",
          "Sustainability and global interdependence",
          "Normative neutrality and factor immobility",
        ],
        answerIndex: 2,
        explanation:
          "Curbing industrial carbon emissions protects future generations' ecological base (**sustainability**), while EU policy directly alters investment decisions by Asian producers across borders (**interdependence**). Both are core IB Economics Key Concepts.",
        hints: [
          "Recall the 9 official IB Economics Key Concepts: Scarcity, Choice, Efficiency, Equity, Economic well-being, Sustainability, Change, Interdependence, Intervention.",
          "Which two of those nine concepts match climate protection and cross-border policy spillovers?",
        ],
      },
      {
        id: "1-intro-economics-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "methodology-positive-normative",
        question:
          "Economic theory predicts that a higher price of rail tickets reduces passenger numbers, *ceteris paribus*. Yet after fares rose 8% in a booming city, rail ridership actually **increased by 6%**. Which explanation best resolves this apparent contradiction?",
        options: [
          "Other variables — such as city population, employment, or petrol prices — rose simultaneously, violating ceteris paribus.",
          "The law of demand is a normative value judgement and therefore cannot be tested using transport figures.",
          "Economists must abandon the ceteris paribus assumption because higher prices always cause higher consumption.",
          "Rail transport became a free good once fares increased by less than 10% in real terms.",
        ],
        answerIndex: 0,
        explanation:
          "The model's prediction held strictly under *ceteris paribus* (holding incomes, petrol prices, and population constant). In a booming city, rising commuter incomes, higher car fuel costs, or population growth shifted demand outward enough to outweigh the higher fare.",
        hints: [
          "What condition was attached to the original prediction that higher fares reduce ridership?",
          "In a rapidly growing city, do incomes, employment, and road congestion stay constant?",
        ],
      },
      {
        id: "1-intro-economics-m2-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "methodology-positive-normative",
        question:
          "Two economists agree entirely on the positive statistical finding that a sugar tax will cut childhood obesity by 9% while costing low-income households a higher percentage of income than wealthy households. Yet one recommends the tax and the other opposes it. Why?",
        options: [
          "One economist miscalculated the positive elasticity figures while the other checked them.",
          "They attach different normative weights to public health gains versus regressive income burdens.",
          "Positive economics forbids economists from ever offering policy recommendations to governments.",
          "The disagreement arises because obesity rates cannot be measured empirically across countries.",
        ],
        answerIndex: 1,
        explanation:
          "Even when economists share identical positive evidence, policy recommendations require normative value judgements — here, weighing long-run health well-being against short-run regressive financial impacts on poorer households.",
        hints: [
          "If both economists agree on all the positive facts and numbers, where must their disagreement come from?",
          "Policy choices always combine positive predictions with normative priorities.",
        ],
      },
      {
        id: "1-intro-economics-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "circular-flow-economic-systems",
        question:
          "Although mixed economies use state intervention to correct pollution and under-provision of public goods, what major weakness can arise if public intervention is poorly designed?",
        options: [
          "Complete disappearance of scarcity across all consumer and capital goods markets.",
          "Automatic conversion of all private enterprises into worker-owned cooperatives.",
          "Government failure through regulatory capture, bloated bureaucracy, or distortionary taxes.",
          "Immediate elimination of the circular flow between households and domestic firms.",
        ],
        answerIndex: 2,
        explanation:
          "In a mixed economy, poorly designed state intervention risks government failure — including regulatory capture by lobby groups, bureaucratic inefficiency, and distortionary taxes that reduce incentives. Students often treat mixed economies as flawless compromises, overlooking that state failure can mirror or worsen market failure.",
        hints: [
          "Think about what can go wrong when state agencies regulate industries or levy complex taxes.",
          "Recall the key weakness listed for mixed economies alongside the strengths of balancing markets and intervention.",
        ],
      },
      {
        id: "1-intro-economics-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "methodology-positive-normative",
        question:
          "A maritime economist predicts: *'Cutting port handling tariffs by 15% will raise annual container throughput by 8% within two years, ceteris paribus.'* Why is this statement classified as **positive** rather than **normative**?",
        options: [
          "Because every economic statement referring to international trade is automatically factual.",
          "Because the prediction has already been proven permanently true across all world ports.",
          "Because the economist recommends cutting tariffs as the fairest policy for shipowners.",
          "Because it makes an objective cause-and-effect prediction that future data can test and refute.",
        ],
        answerIndex: 3,
        explanation:
          "A statement about the future remains positive as long as it is objective and empirically testable against subsequent data — even before the two years elapse. A very common exam mistake is classifying future-tense predictions ('will raise') as normative simply because the outcome has not happened yet, or thinking positive requires proven certainty.",
        hints: [
          "Does using the future tense ('will raise') turn a testable prediction into a value judgement?",
          "Check whether port statistics two years from now could confirm or refute the 8% prediction.",
        ],
      },
      {
        id: "1-intro-economics-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "methodology-positive-normative",
        question:
          "A ministry of education awards **$6,000 university bursaries exclusively to students from the lowest-income 25% of households**, while wealthier families receive $0. How does this policy illustrate **equity** versus **equality**?",
        options: [
          "It applies unequal financial treatment to pursue a normative goal of fair opportunity.",
          "It guarantees identical dollar transfers to every student to satisfy positive equality.",
          "It demonstrates that equality and equity always require identical per-person payouts.",
          "It removes all normative value judgements from higher-education funding decisions.",
        ],
        answerIndex: 0,
        explanation:
          "Means-tested bursaries deliberately treat households unequally ($6,000 vs $0) to promote a normative vision of equity (fair access to education regardless of family wealth). Students commonly fall into the trap of equating fairness with identical payouts, forgetting that equal treatment is not automatically equitable.",
        hints: [
          "Are all students receiving the exact same dollar transfer under a means-tested bursary?",
          "Match unequal targeted support to the distinction between positive equality (sameness) and normative equity (fairness).",
        ],
      },
      {
        id: "1-intro-economics-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "scarcity-choice-ppc",
        question:
          "An economy employs 100% of its resources with zero waste on its PPC boundary, yet produces almost exclusively luxury yachts while most households lack basic housing. In terms of the IB Key Concept of **Efficiency**, how is this outcome best described?",
        options: [
          "Both productively and allocatively efficient, because all resources lie on the PPC.",
          "Productively inefficient but allocatively efficient, because luxury markets clear quickly.",
          "Productively efficient on the PPC, yet allocatively inefficient for society's preferences.",
          "Neither productively nor allocatively efficient, because scarcity has not been eliminated.",
        ],
        answerIndex: 2,
        explanation:
          "Every point on the PPC achieves productive efficiency (producing at lowest cost with full employment of factors), yet only the combination matching society's desired mix achieves allocative efficiency. A widespread student error is assuming that operating on the PPC automatically guarantees allocative efficiency as well.",
        hints: [
          "Distinguish producing with zero waste (productive efficiency) from producing the socially optimal mix (allocative efficiency).",
          "Does sitting on the PPC boundary guarantee that society actually wants mostly luxury yachts?",
        ],
      },
      {
        id: "1-intro-economics-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "methodology-positive-normative",
        question:
          "Even when economists rely strictly on empirical statistics, why do methodologists note that **subtle normative choices** still influence positive economic research?",
        options: [
          "Because statistical software automatically inserts ethical opinions into regression outputs.",
          "Because deciding which problems to study and which welfare indicators to track reflects value priorities.",
          "Because positive economics forbids the use of ceteris paribus when measuring living standards.",
          "Because empirical GDP figures cannot be checked against national accounts or tax records.",
        ],
        answerIndex: 1,
        explanation:
          "While testing a hypothesis against data is an objective positive exercise, choosing which research questions receive funding (such as studying inflation's impact on informal workers versus bondholders) and which success indicator to track (real GDP versus multidimensional well-being) embeds subtle normative priorities. Students often assume positive research is 100% insulated from human priorities, or wrongly think data itself becomes untestable.",
        hints: [
          "Think about the decisions an economist makes *before* collecting a single number.",
          "Choosing to track GDP versus multidimensional poverty reflects a judgement about what matters most.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3: Evolution of Thought & Integrated Unit 1 (spread: 0×3, 1×4, 2×4, 3×4)
  // ===========================================================================
  {
    id: "1-intro-economics-m3",
    title: "MCQ Paper 3: Evolution of Economic Thought & Integrated Unit 1",
    level: "SL",
    questions: [
      {
        id: "1-intro-economics-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "evolution-economic-thought",
        question:
          "What did **Adam Smith** (*The Wealth of Nations*, 1776) mean by the metaphor of the **'invisible hand'**?",
        options: [
          "Central planners secretly directing factory quotas to prevent consumer shortages.",
          "Self-interested buyers and sellers in competitive markets unintentionally promoting social welfare.",
          "Central banks quietly adjusting money supply growth to eliminate cyclical recessions.",
          "Trade unions negotiating collective wage floors to guarantee equitable income distribution.",
        ],
        answerIndex: 1,
        explanation:
          "Smith argued that in competitive markets with minimal state interference (*laissez-faire*), individuals pursuing self-interest respond to price signals in ways that direct resources to valued uses — benefiting society *as if* guided by an invisible hand.",
        hints: [
          "Think of how Smith linked individual self-interest and competition to overall social benefit.",
        ],
      },
      {
        id: "1-intro-economics-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-economic-thought",
        question:
          "In Adam Smith's famous **pin factory** observation, why did splitting production into 18 distinct tasks raise daily output from fewer than 20 pins per worker to roughly 4,800 pins per worker?",
        options: [
          "Because the government subsidised steel inputs and banned imported foreign pins.",
          "Because workers worked longer overnight shifts under strict state quotas.",
          "Because pins became a free good with zero opportunity cost of metal or labour.",
          "Because division of labour raised dexterity, saved task-switching time, and spurred specialised machinery.",
        ],
        answerIndex: 3,
        explanation:
          "Smith identified three productivity gains from division of labour and specialisation: workers gain skill/dexterity through repetition, eliminate time lost switching between tasks, and inspire specialised tools and machinery.",
        hints: [
          "Think of how breaking a complex craft into repetitive specialised stages boosts productivity.",
          "Recall Smith's three mechanisms: dexterity, time saved, and specialised machines.",
        ],
      },
      {
        id: "1-intro-economics-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "evolution-economic-thought",
        question:
          "Although Adam Smith advocated *laissez-faire* in competitive markets, which statement accurately reflects his actual view on the **role of government**?",
        options: [
          "The state should provide defence, justice, essential infrastructure, and guard against monopolies.",
          "The state should abolish all taxation and privatise courts, roads, and national defence.",
          "The state should own all factories and direct investment through five-year central plans.",
          "The state should run permanent fiscal deficits to manage aggregate demand every quarter.",
        ],
        answerIndex: 0,
        explanation:
          "Smith was not a pure anarchist: he explicitly endorsed limited government duties — national defence, administration of justice, public works/infrastructure (and basic education) that private markets would not profitably provide — and warned strongly against business collusion and monopolies.",
        hints: [
          "Did Smith argue for literally *zero* government, or *limited* government providing core public institutions?",
          "Eliminate extremes (complete privatisation of courts, central planning, and 20th-century Keynesian deficit management).",
        ],
      },
      {
        id: "1-intro-economics-m3-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "evolution-economic-thought",
        question:
          "Which major 19th-century analytical breakthrough explained market prices by examining the **additional satisfaction** a consumer gains from one extra unit of a good?",
        options: [
          "Keynesian multiplier theory",
          "Doughnut ecological economics",
          "Marginal utility analysis (marginalism)",
          "Behavioural choice architecture",
        ],
        answerIndex: 2,
        explanation:
          "Nineteenth-century marginalist economists (Jevons, Menger, Walras, Marshall) introduced marginal utility and marginal analysis, resolving the diamond–water paradox and formalising modern demand-and-supply theory.",
        hints: [
          "Notice the phrase 'additional satisfaction from one extra unit' — which word means 'extra / at the edge'?",
        ],
      },
      {
        id: "1-intro-economics-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-economic-thought",
        question:
          "According to 19th-century **Say's Law** (*'supply creates its own demand'*), why did classical economists believe prolonged mass unemployment could not persist in a free market?",
        options: [
          "Because central banks always print extra currency whenever factories slow down.",
          "Because state welfare transfers automatically replace 100% of lost private wages.",
          "Because international exports automatically expand whenever domestic households save more.",
          "Because production generates matching incomes and flexible wages/prices clear any temporary surplus.",
        ],
        answerIndex: 3,
        explanation:
          "Say's Law held that producing goods creates equal factor incomes to purchase them; if any temporary unemployment emerged, flexible wages and prices would fall until firms hired all willing workers, making the economy self-correcting.",
        hints: [
          "In classical theory, what happens to wages and prices when there is excess supply of labour?",
          "Recall why classical economists saw no need for fiscal stimulus during downturns.",
        ],
      },
      {
        id: "1-intro-economics-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "evolution-economic-thought",
        question:
          "Which central criticism of 19th-century industrial capitalism was advanced by **Karl Marx** in *Das Kapital* (1867)?",
        options: [
          "Excessive government welfare spending crowds out private venture capital investment.",
          "Capitalists capture surplus value created by workers, driving inequality and recurring crises.",
          "Consumers suffer from cognitive framing biases that prevent optimal retirement savings.",
          "Central banks cause stagflation by expanding the money supply faster than real output.",
        ],
        answerIndex: 1,
        explanation:
          "Marx critiqued industrial capitalism as inherently exploitative and crisis-prone: owners of capital extract surplus value from workers' labour, concentrating wealth while depressing workers' purchasing power and triggering instability.",
        hints: [
          "Focus on 19th-century factory relations between capital owners and wage labourers.",
          "Eliminate 20th-century Monetarist/crowding-out ideas and 21st-century behavioural economics.",
        ],
      },
      {
        id: "1-intro-economics-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-economic-thought",
        question:
          "During the 1930s Great Depression, why did **John Maynard Keynes** reject the classical claim that economies automatically self-correct back to full employment?",
        options: [
          "He argued that international trade always creates permanent current-account surpluses.",
          "He claimed that rapid technological progress makes physical capital permanently obsolete.",
          "He showed that downward-sticky wages and weak aggregate demand can trap economies in recession.",
          "He proposed replacing all private businesses with state-planned collective farms.",
        ],
        answerIndex: 2,
        explanation:
          "Keynes argued in *The General Theory* (1936) that wages are sticky downwards (due to contracts and morale) and collapsing confidence ('animal spirits') depresses investment and aggregate demand — so without fiscal intervention, high unemployment can persist.",
        hints: [
          "What prevents wages from instantly plunging to clear the labour market during a severe slump?",
          "In Keynesian theory, what is the primary driver of short-run output and employment?",
        ],
      },
      {
        id: "1-intro-economics-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-economic-thought",
        question:
          "What historical macroeconomic crisis of the 1970s weakened consensus around Keynesian demand management and fuelled the rise of **Milton Friedman's Monetarism** and **New Classical** economics?",
        options: [
          "Stagflation — simultaneous high inflation and rising unemployment following oil price shocks.",
          "The collapse of global textile prices during the early British Industrial Revolution.",
          "Hyper-deflation caused by strict adherence to the 19th-century international gold standard.",
          "Universal adoption of carbon taxes and circular-economy recycling mandates across Europe.",
        ],
        answerIndex: 0,
        explanation:
          "1970s oil shocks triggered stagflation (high inflation alongside high unemployment), which simple Keynesian demand-stimulus models struggled to cure without worsening inflation. Monetarists (Friedman) and free-market thinkers (Hayek) championed monetary discipline, deregulation, and supply-side reforms.",
        hints: [
          "Which unusual combination of two macro problems hit Western economies in the 1970s?",
          "Recall the portmanteau word combining economic stagnation and inflation.",
        ],
      },
      {
        id: "1-intro-economics-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "evolution-economic-thought",
        question:
          "A government redesigns its national organ-donor registry from opt-in to automatic **opt-out** (preserving every citizen's freedom to leave), sharply raising donor rates. Which 21st-century school of economic thought underpins this policy?",
        options: [
          "18th-century mercantilist trade protectionism",
          "19th-century classical Say's Law",
          "20th-century strict Monetarist money-supply targeting",
          "21st-century Behavioural Economics and nudge choice architecture",
        ],
        answerIndex: 3,
        explanation:
          "Changing a default option without banning choice is a classic **nudge** from 21st-century Behavioural Economics (Thaler & Sunstein), designed to work with human status-quo bias and bounded rationality.",
        hints: [
          "Which field studies cognitive biases (like sticking with defaults) and uses 'nudges' to guide choices?",
          "Notice that choice is preserved rather than coerced — a hallmark of choice architecture.",
        ],
      },
      {
        id: "1-intro-economics-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "evolution-economic-thought",
        question:
          "How does a **circular economy** differ fundamentally from the traditional **linear economic model**?",
        options: [
          "It replaces private firms with state monopolies to enforce fixed consumer rationing.",
          "It designs out waste through reuse, repair, and recycling instead of 'take–make–dispose'.",
          "It eliminates all international trade so every household becomes completely self-sufficient.",
          "It assumes natural resources are infinite free goods that never require conservation.",
        ],
        answerIndex: 1,
        explanation:
          "A linear economy extracts resources, manufactures goods, and discards them as waste ('take–make–dispose'). A circular economy closes resource loops via durable design, sharing, repair, remanufacturing, and recycling.",
        hints: [
          "Contrast a straight line ending in landfill with a closed loop.",
          "Think of modular products, repairability, and material recovery.",
        ],
      },
      {
        id: "1-intro-economics-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "evolution-economic-thought",
        question:
          "In **Kate Raworth's Doughnut Economy** framework, what defines the **'safe and just operating space for humanity'**?",
        options: [
          "Maximising annual real GDP growth per capita while minimising government tax revenue.",
          "Maintaining zero international trade alongside strict balance between exports and imports.",
          "Meeting everyone's inner social foundation without overshooting Earth's outer ecological ceiling.",
          "Ensuring perfect mathematical income equality regardless of planetary resource constraints.",
        ],
        answerIndex: 2,
        explanation:
          "Raworth's Doughnut places a **social foundation** (inner ring: basic human needs like food, health, education, equity) inside an **ecological ceiling** (outer ring: planetary boundaries like climate stability and biodiversity). The ring between them is the safe and just space.",
        hints: [
          "Visualise the two rings of a doughnut: what must humanity avoid falling *below*, and what must it avoid pushing *beyond*?",
          "Match 'just' with the inner social foundation and 'safe' with the outer ecological ceiling.",
        ],
      },
      {
        id: "1-intro-economics-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "scarcity-choice-ppc",
        question:
          "A coastal nation boosts current timber and seafood output by clear-cutting ancient forests and overfishing reefs without regeneration. On a PPC diagram comparing today with 20 years from now, what is the likely long-run consequence?",
        options: [
          "Its future PPC shifts inward because depleting natural capital erodes the land factor endowment.",
          "Its future PPC shifts outward because higher current sales always create permanent capacity.",
          "Its future PPC becomes a straight line because forests and fish are perfectly substitutable.",
          "Its future PPC remains completely unaffected because land is a non-depletable free good.",
        ],
        answerIndex: 0,
        explanation:
          "Unsustainable resource extraction degrades **natural capital** (a component of the Land factor of production). Over time, shrinking fish stocks and eroded soils reduce productive capacity, shifting the future PPC inward — a classic trade-off between short-run output and **sustainability**.",
        hints: [
          "Are forests and fisheries infinite free goods, or scarce components of the factor of production 'Land'?",
          "What happens to a country's PPC when the quantity and quality of its factors of production shrink?",
        ],
      },
      {
        id: "1-intro-economics-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "circular-flow-economic-systems",
        question:
          "Suppose households abruptly double their saving rate during a downturn. How would a **19th-century Classical economist** and a **20th-century Keynesian economist** disagree over its circular-flow impact?",
        options: [
          "Classical: savings are an injection; Keynesian: savings are a government transfer payment.",
          "Classical: national income collapses permanently; Keynesian: markets self-correct instantly.",
          "Classical: higher saving raises import leakage; Keynesian: higher saving raises export revenue.",
          "Classical: lower interest rates turn savings into investment; Keynesian: idle savings shrink income.",
        ],
        answerIndex: 3,
        explanation:
          "Classical theory assumed flexible interest rates ensure every extra dollar saved (S↑) is smoothly lent out for business investment (I↑), keeping J = W. Keynes countered that in a slump with low business confidence, firms will not invest even at low rates, so S > I contracts national income (the 'paradox of thrift').",
        hints: [
          "In Classical theory, what links Savings (S) automatically to Investment (I)?",
          "Why did Keynes warn that higher household thrift during a recession can actually *lower* total national income?",
        ],
      },
      {
        id: "1-intro-economics-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "scarcity-choice-ppc",
        question:
          "An economy has a linear PPC with maximum output of **100 solar panels** or **200 batteries**. A breakthrough in photovoltaic assembly raises maximum solar-panel capacity by **60%** while maximum battery capacity stays at 200. What is the **new opportunity cost of 1 solar panel**?",
        options: [
          "2.00 batteries per solar panel",
          "1.25 batteries per solar panel",
          "0.80 batteries per solar panel",
          "3.20 batteries per solar panel",
        ],
        answerIndex: 1,
        explanation:
          "Maximum solar-panel capacity rises by 60%: 100 × 1.60 = 160 solar panels. Battery capacity remains 200. The new opportunity cost of 1 solar panel is 200 / 160 = 1.25 batteries (down from 200 / 100 = 2.00 batteries before the innovation). Choosing 0.80 calculates 160 / 200 (the cost of 1 battery).",
        hints: [
          "First compute the new solar-panel intercept: 100 increased by 60%.",
          "Then compute (batteries sacrificed) ÷ (solar panels gained) = 200 ÷ new solar capacity.",
        ],
      },
      {
        id: "1-intro-economics-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "evolution-economic-thought",
        question:
          "A low-income developing country evaluates adopting Kate Raworth's Doughnut framework. Which statement captures the sharpest **real-world policy tension** highlighted by IB Economics Key Concepts?",
        options: [
          "Doughnut economics forbids all private ownership and requires abandoning mixed markets.",
          "Ecological ceilings apply only to wealthy countries, so developing nations face no climate risks.",
          "Lifting citizens above the social foundation often demands energy-intensive growth that strains ecological limits.",
          "Achieving sustainability automatically guarantees equal wages across every urban and rural sector.",
        ],
        answerIndex: 2,
        explanation:
          "Many low-income economies fall well below the Doughnut's inner social foundation (nutrition, electricity, healthcare) and rely on industrialisation to raise economic well-being — creating a genuine trade-off with planetary ecological limits unless green technology transfer and international financing bridge the gap.",
        hints: [
          "Think about the two rings of the Doughnut for a country still struggling with extreme poverty.",
          "What trade-off arises between rapid poverty reduction (social foundation / well-being) and low emissions (ecological ceiling / sustainability)?",
        ],
      },
      {
        id: "1-intro-economics-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "evolution-economic-thought",
        question:
          "How does **Keynesian demand-side intervention** (*The General Theory*, 1936) differ fundamentally from a **centrally planned (command) economy**?",
        options: [
          "Keynes advocated fiscal stabilisation within a mixed capitalist economy, not state ownership of all industry.",
          "Keynes proposed abolishing private firms and replacing prices with five-year state production quotas.",
          "Keynes insisted that governments should never borrow or adjust taxes during economic recessions.",
          "Keynes focused exclusively on eliminating money and returning economies to local barter exchange.",
        ],
        answerIndex: 0,
        explanation:
          "Keynes sought to save and stabilise market capitalism during severe slumps by using counter-cyclical fiscal policy (higher government spending or tax cuts) to lift deficient aggregate demand — while retaining private enterprise and price allocation. A common exam mistake is conflating Keynesian intervention with central planning or Marxist collective ownership.",
        hints: [
          "Did Keynes want the state to nationalise every factory, or to stabilise aggregate demand within a market economy?",
          "Recall how a mixed economy differs from a centrally planned command economy.",
        ],
      },
      {
        id: "1-intro-economics-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "evolution-economic-thought",
        question:
          "During the 1970s and 1980s, **Milton Friedman**, **Friedrich Hayek**, and **New Classical** economists challenged Keynesian orthodoxy. Which policy package best reflects their market-based counter-revolution?",
        options: [
          "Permanent deficit-financed public works combined with strict nationwide price and wage freezes.",
          "Nationalisation of commercial banks paired with state-mandated output quotas for manufacturing.",
          "Replacing GDP targets with planetary ecological ceilings and mandatory circular-economy recycling.",
          "Strict control of the money supply alongside deregulation, privatisation, and lower marginal taxes.",
        ],
        answerIndex: 3,
        explanation:
          "Responding to 1970s stagflation, Monetarists (Friedman), Austrian free-market thinkers (Hayek), and New Classical economists (Lucas) warned that excessive monetary expansion fuels inflation and state intervention creates lags and distortions — championing money-supply discipline, deregulation, privatisation, and lower taxes. Students sometimes confuse this free-market supply-side package with Keynesian fiscal stimulus or 21st-century Doughnut sustainability.",
        hints: [
          "Think of the free-market revival led by Friedman and Hayek after 1970s stagflation.",
          "Which option pairs monetary control of inflation with market-based supply-side reforms?",
        ],
      },
      {
        id: "1-intro-economics-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "evolution-economic-thought",
        question:
          "In 2012, the United Kingdom switched workplace pensions from **opt-in** to **automatic opt-out** enrolment, lifting worker participation from roughly 55% to about 88% without banning anyone from leaving. Which behavioural limitation did this nudge primarily overcome?",
        options: [
          "Perfect mathematical rationality predicted by 19th-century marginal utility theory.",
          "Bounded self-control and status-quo bias that caused workers to procrastinate on saving.",
          "Downward-sticky nominal wages preventing firms from lowering labour costs in slumps.",
          "Ecological overshoot resulting from linear take–make–dispose industrial manufacturing.",
        ],
        answerIndex: 1,
        explanation:
          "Under Thaler and Sunstein's choice architecture, automatic opt-out enrolment harnesses status-quo inertia to overcome bounded self-control (procrastination and present bias) while preserving freedom of choice. Students often confuse behavioural biases with macroeconomic concepts like sticky wages or classical rationality, which assumes workers already calculate optimal lifetime savings effortlessly.",
        hints: [
          "Why did millions of workers fail to join workplace pensions even when employer matching made saving clearly beneficial?",
          "Connect automatic defaults to the behavioural concepts of status-quo bias and bounded self-control.",
        ],
      },
      {
        id: "1-intro-economics-m3-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "evolution-economic-thought",
        question:
          "Smartphone makers such as **Fairphone** build modular handsets with easily replaceable batteries and screens, while European **Right-to-Repair** laws require manufacturers to supply spare parts for years. Which 21st-century economic model do these initiatives exemplify?",
        options: [
          "The Circular Economy, extending product lifespans and recovering rare materials in closed loops.",
          "Classical Say's Law, ensuring that smartphone production automatically generates matching consumer wages.",
          "Mercantilist protectionism, restricting imported electronics to maximise domestic bullion reserves.",
          "Pure laissez-faire deregulation, removing all technical standards from consumer electronics markets.",
        ],
        answerIndex: 0,
        explanation:
          "Modular repairable electronics and Right-to-Repair directives replace the linear 'take–make–dispose' cycle with closed loops of repair, reuse, remanufacturing, and rare-earth material recovery — the core design principle of the Circular Economy. A tempting trap is associating Right-to-Repair with laissez-faire deregulation, when in fact it uses deliberate product design and regulation to eliminate waste.",
        hints: [
          "Contrast throwing away sealed phones every two years ('take–make–dispose') with repairing and reusing components.",
          "Which 21st-century framework focuses on closing material loops and designing out waste?",
        ],
      },
      {
        id: "1-intro-economics-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "scarcity-choice-ppc",
        question:
          "A technological breakthrough doubles productivity **exclusively in solar-panel manufacturing**, leaving healthcare technology unchanged and pivoting the PPC outward along the solar-panel axis only. Can society now produce **more healthcare as well as more solar panels**?",
        options: [
          "No, because healthcare's maximum axis intercept remained fixed so healthcare output cannot rise.",
          "No, because a single-industry innovation merely moves the economy inside its original PPC.",
          "Yes, because producing solar panels with fewer workers frees resources to expand healthcare too.",
          "Yes, because any technological shock in one sector automatically doubles maximum capacity in all sectors.",
        ],
        answerIndex: 2,
        explanation:
          "Although maximum possible healthcare output (at zero solar panels) is unchanged, higher efficiency in solar manufacturing means the economy can produce the same — or even more — solar panels using fewer workers and machines, releasing those spare factors to expand healthcare output simultaneously. A classic student trap is assuming that because the healthcare intercept stays fixed, society cannot gain extra healthcare at an interior combination along the pivoted curve.",
        hints: [
          "Sketch a PPC pivoted outward on the solar-panel axis and start from an initial mixed point on the old curve.",
          "Can you pick a new point on the pivoted PPC that sits both to the right (more solar) AND higher (more healthcare) than the original point?",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4: Applied PPC, Factor Markets & Circular-Flow Dynamics (spread: 0×5, 1×5, 2×5, 3×5)
  // ===========================================================================
  {
    id: "1-intro-economics-m4",
    title: "MCQ Paper 4: Applied PPC, Factor Markets & Circular-Flow Dynamics",
    level: "SL",
    questions: [
      {
        id: "1-intro-economics-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "scarcity-choice-ppc",
        question:
          "An apparel manufacturer decides whether to stitch jackets using 200 skilled tailors or 12 automated laser-cutting robots supervised by 15 technicians. Which of the **three basic economic questions** is the firm directly answering?",
        options: [
          "What to produce (and in what quantities)",
          "How to produce (which combination of inputs)",
          "For whom to produce (how output is distributed)",
          "Whether the jackets are free goods or economic goods",
        ],
        answerIndex: 1,
        explanation:
          "Selecting between a labour-intensive method (200 tailors) and a capital-intensive method (12 robots plus technicians) directly answers the question of **how to produce** — the combination of labour, capital, and technology used. Students sometimes pick 'what to produce', which was already decided once the firm chose jackets.",
        hints: [
          "The product (jackets) is already chosen; focus on the choice of production technique.",
        ],
      },
      {
        id: "1-intro-economics-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "scarcity-choice-ppc",
        question:
          "In economics, which combination contains **only examples of the factor of production Land**?",
        options: [
          "A deep-water shipping port, a factory warehouse, and a fleet of electric cargo cranes",
          "Skilled petroleum engineers, offshore drilling rigs, and crude oil refining software",
          "A newly built hydro-electric dam, high-voltage power cables, and municipal road networks",
          "Unextracted lithium deposits, wild tuna stocks in coastal waters, and natural solar radiation",
        ],
        answerIndex: 3,
        explanation:
          "Land encompasses all naturally occurring resources on, above, or below the Earth's surface — including underground mineral deposits, wild fish stocks, and solar radiation. A common trap is classifying human-made structures built on land (ports, dams, roads, drilling rigs) as Land; because they are manufactured assets, economists classify them as physical Capital.",
        hints: [
          "Remember that Land covers *naturally occurring* gifts of nature, whereas human-made structures count as Capital.",
        ],
      },
      {
        id: "1-intro-economics-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "scarcity-choice-ppc",
        question:
          "A national government funds nationwide vocational upskilling and digital-literacy training for adult workers, raising average worker productivity across all industries. How is this best explained using factors of production and the PPC?",
        options: [
          "It enhances human capital (quality of labour), shifting the entire PPC outward.",
          "It increases the physical quantity of land, causing a movement along the existing PPC.",
          "It eliminates scarcity completely, transforming manufactured output into free goods.",
          "It reduces cyclical unemployment only, moving the economy from outside the PPC inward.",
        ],
        answerIndex: 0,
        explanation:
          "Education and training build **human capital**, raising the *quality* of the Labour factor of production so existing workers produce more output per hour — shifting the entire PPC outward (potential economic growth). Students sometimes confuse improved factor quality with a movement along a fixed PPC, which reflects reallocation rather than higher capacity.",
        hints: [
          "Think about how education and training change the *quality* of the Labour factor of production.",
        ],
      },
      {
        id: "1-intro-economics-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "scarcity-choice-ppc",
        question:
          "In a closed economy, total national factor income is **Y = $520 billion**, comprising **Wages = $310 billion**, **Rent = $55 billion**, and **Interest = $70 billion**. Using the factor income identity, what is the total reward earned by **entrepreneurship (Profit)**?",
        options: [
          "$125 billion",
          "$140 billion",
          "$85 billion",
          "$155 billion",
        ],
        answerIndex: 2,
        explanation:
          "By the factor income identity, {{Y = \"Rent\" + \"Wages\" + \"Interest\" + \"Profit\"}}. Summing the three given incomes gives 310 + 55 + 70 = $435 billion, so Profit = 520 − 435 = $85 billion. Picking $155 billion mistakenly leaves out Interest ($70 bn), confusing physical capital's reward with entrepreneurship's reward.",
        hints: [
          "Write down the factor income identity: Y = Rent + Wages + Interest + Profit.",
          "Add Rent ($55 bn), Wages ($310 bn), and Interest ($70 bn), then subtract that sum from $520 bn.",
        ],
      },
      {
        id: "1-intro-economics-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Determine",
        guideRef: "scarcity-choice-ppc",
        question:
          "An economy's linear Production Possibilities Curve is described by the equation {{Y = 240 - 3X}}, where **X** is drones and **Y** is laptops. How is the production combination **(X = 50, Y = 95)** classified?",
        options: [
          "Productively efficient, lying directly on the existing PPC frontier.",
          "Currently unattainable, lying outside the existing PPC frontier.",
          "Productively inefficient, lying inside the PPC with idle resources.",
          "Allocatively optimal, minimising the opportunity cost of producing drones.",
        ],
        answerIndex: 1,
        explanation:
          "Substituting X = 50 into the PPC equation yields maximum possible laptop output {{Y = 240 - 3(50) = 90}} laptops. Because 95 exceeds the maximum feasible output of 90, the combination (50, 95) lies strictly outside the PPC and is currently unattainable. A frequent arithmetic trap is computing 3 × 50 incorrectly or comparing 95 against the vertical intercept 240 instead of the frontier value at X = 50.",
        hints: [
          "Substitute X = 50 into the PPC equation Y = 240 − 3X to find the maximum feasible Y.",
          "Compare the given Y = 95 against the frontier value you just calculated: above = outside, equal = on, below = inside.",
        ],
      },
      {
        id: "1-intro-economics-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "scarcity-choice-ppc",
        question:
          "A transport manufacturer faces a **linear PPC** capable of producing a maximum of **90 electric buses** or **360 cargo bicycles** per month. What is the constant opportunity cost of producing **1 additional cargo bicycle**?",
        options: [
          "0.25 electric buses sacrificed per bicycle",
          "4.00 electric buses sacrificed per bicycle",
          "0.40 electric buses sacrificed per bicycle",
          "2.50 electric buses sacrificed per bicycle",
        ],
        answerIndex: 0,
        explanation:
          "Producing 360 cargo bicycles requires sacrificing 90 electric buses, so per-unit opportunity cost of 1 bicycle = {{90 / 360 = 0.25}} electric buses. The most common exam trap is flipping the ratio to compute 360 / 90 = 4.00, which gives the opportunity cost of 1 electric bus (in bicycles) rather than 1 bicycle (in buses).",
        hints: [
          "Place the good sacrificed (electric buses) in the numerator and the good gained (bicycles) in the denominator.",
          "Compute 90 ÷ 360.",
        ],
      },
      {
        id: "1-intro-economics-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "scarcity-choice-ppc",
        question:
          "An economy's efficient output combinations of **Wheat** and **Cloth** are: **(0, 120)**, **(10, 108)**, **(20, 90)**, **(30, 66)**, **(40, 36)**, and **(50, 0)**. What shape is this economy's PPC, and why?",
        options: [
          "A straight line, because each additional 10 units of wheat sacrifices an identical amount of cloth.",
          "A convex curve bowed toward the origin, because opportunity cost falls as wheat output rises.",
          "A horizontal straight line, because cloth output stays unaffected by extra wheat production.",
          "A concave curve bowed outward, because imperfectly adaptable factors raise opportunity cost.",
        ],
        answerIndex: 3,
        explanation:
          "For each successive +10 units of wheat, cloth sacrificed climbs from 12 to 18 to 24 to 30 to 36 units (per-unit OC rising from 1.2 to 3.6 cloth per wheat). Rising marginal opportunity cost produces a bowed-out (concave to the origin) PPC because factors of production are specialised and imperfectly adaptable across industries. Students sometimes mistake equal increments of wheat (+10) for constant opportunity cost without checking whether the cloth reductions are constant.",
        hints: [
          "Calculate the cloth lost for each +10 jump in wheat: 120→108, 108→90, 90→66, 66→36, 36→0.",
          "Since the sacrifice of cloth gets larger at every step, match increasing opportunity cost to the correct PPC curvature.",
        ],
      },
      {
        id: "1-intro-economics-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "scarcity-choice-ppc",
        question:
          "A high-tech economy shifts skilled engineers upward along its concave production frontier from building **75 thousand microchips and 30 MRI scanners** to **45 thousand microchips and 70 MRI scanners**. What is the **per-unit opportunity cost of 1 additional MRI scanner** across this reallocation?",
        options: [
          "1.33 thousand microchips sacrificed per MRI scanner",
          "30.0 thousand microchips sacrificed per MRI scanner",
          "0.75 thousand microchips sacrificed per MRI scanner",
          "0.40 thousand microchips sacrificed per MRI scanner",
        ],
        answerIndex: 2,
        explanation:
          "Reallocating resources increases MRI scanner output by {{70 - 30 = 40}} scanners while sacrificing {{75 - 45 = 30}} thousand microchips. Dividing microchips sacrificed by MRI scanners gained gives {{30 / 40 = 0.75}} thousand microchips per scanner. Common traps are picking 30.0 thousand (the total microchip loss across all 40 scanners) or 1.33 thousand (inverting the ratio into 40 ÷ 30).",
        hints: [
          "Check which output rises (MRI scanners gain 70 − 30 = 40) and which falls (microchips lose 75 − 45 = 30 thousand).",
          "Divide microchips sacrificed (30 thousand) by MRI scanners gained (40).",
        ],
      },
      {
        id: "1-intro-economics-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "scarcity-choice-ppc",
        question:
          "A devastating conflict destroys power plants, ports, and highways while prompting large-scale emigration of doctors and engineers. How is this shock represented on a PPC diagram?",
        options: [
          "An inward shift of the entire PPC, reflecting a contraction in productive capacity.",
          "A movement from a point on the PPC to an interior point inside the unchanged curve.",
          "A movement downward along the existing PPC toward consumer necessities only.",
          "An outward shift of the PPC because wartime rebuilding creates extra demand.",
        ],
        answerIndex: 0,
        explanation:
          "Destroying physical capital (ports, power plants) and losing skilled labour through emigration reduces the economy's actual endowment of factors of production, shrinking maximum potential output and shifting the entire PPC inward. A frequent trap is treating physical destruction like a cyclical recession (moving inside an unchanged PPC), when in fact the frontier itself has contracted.",
        hints: [
          "Did existing factories and workers merely sit idle temporarily, or were factors of production permanently lost or destroyed?",
          "Contrast cyclical unemployment (interior point) with a loss of productive capacity (inward shift of the curve).",
        ],
      },
      {
        id: "1-intro-economics-m4-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "scarcity-choice-ppc",
        question:
          "Over five years, capital investment and skilled immigration expand an economy's maximum potential manufacturing output from **400 thousand units** to **490 thousand units** per year. What is the **percentage expansion of potential output**?",
        options: [
          "18.4%",
          "20.0%",
          "25.0%",
          "22.5%",
        ],
        answerIndex: 3,
        explanation:
          "Using the percentage potential growth formula {{((Y_2 - Y_1) / Y_1) * 100}}, the absolute expansion is 490 − 400 = 90 thousand units, giving {{(90 / 400) * 100 = 22.5%}}. A widespread student error is dividing the 90-thousand increase by the *new* level (490) instead of the *initial* level (400), which produces the incorrect trap value 18.4%.",
        hints: [
          "Apply the percentage-change formula using the original capacity (400) as the denominator.",
          "Compute [(490 − 400) ÷ 400] × 100.",
        ],
      },
      {
        id: "1-intro-economics-m4-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "circular-flow-economic-systems",
        question:
          "In the basic closed **two-sector circular flow of income** (households and firms only, with no saving), why does **National Output ≡ National Income (Y) ≡ National Expenditure**?",
        options: [
          "Because the central government collects taxes equal to total household retail spending.",
          "Because households spend 100% of factor incomes earned from production on firms' output.",
          "Because international exports automatically equal domestic imports in every calendar quarter.",
          "Because commercial banks convert all unsold factory inventories into household wage payments.",
        ],
        answerIndex: 1,
        explanation:
          "With no leakages or injections, the entire value of goods produced by firms is paid out to households as factor incomes (rent, wages, interest, profit), and households spend all of that income on consumer expenditure — making output, income, and expenditure identically equal. Students sometimes mistakenly bring in government taxes or foreign trade, which do not exist in the two-sector model.",
        hints: [
          "Remember that only households and firms exist in the two-sector model — there is no government, bank, or foreign sector.",
        ],
      },
      {
        id: "1-intro-economics-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "circular-flow-economic-systems",
        question:
          "Thousands of domestic residents book overseas winter holidays, spending $2 billion on foreign airlines, ski resorts, and overseas hotels. How is this spending classified in the domestic five-sector circular flow?",
        options: [
          "As an export of services (X), creating an injection into domestic firms.",
          "As domestic investment (I), adding to the nation's stock of physical capital.",
          "As an import of services (M), creating a leakage out of the domestic income stream.",
          "As domestic consumer expenditure (C), remaining entirely inside the two-sector loop.",
        ],
        answerIndex: 2,
        explanation:
          "When domestic residents pay foreign providers for travel and hospitality abroad, income leaves the domestic circular flow — counting as an **import of services (M)**, a leakage. A classic trap is confusing outbound domestic tourists (imports, leakage) with inbound foreign tourists visiting the home country (exports, injection).",
        hints: [
          "Follow the direction of the money: is domestic household income going to domestic firms or to foreign firms?",
          "Contrast foreign tourists visiting home (X) with domestic residents spending money abroad (M).",
        ],
      },
      {
        id: "1-intro-economics-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "circular-flow-economic-systems",
        question:
          "A closed economy with households, firms, and a financial sector (no government and no foreign trade) is in macroeconomic equilibrium with **National Income (Y) = $800 billion** and **Consumer Expenditure (C) = $620 billion**. What must **Investment (I)** equal?",
        options: [
          "$620 billion",
          "$220 billion",
          "$140 billion",
          "$180 billion",
        ],
        answerIndex: 3,
        explanation:
          "In a closed economy without government, all income is either consumed or saved ({{Y = C + S}}), so Savings {{S = 800 - 620 = $180}} billion. For circular-flow equilibrium, total injections must equal total leakages ({{I = S}}), meaning Investment must equal $180 billion. Students occasionally confuse total consumption ($620 bn) with investment or forget that unspent income equals saving.",
        hints: [
          "Use the closed-economy identity Y = C + S to calculate household Savings (S) first.",
          "In a closed economy with no government, what must Investment (I) equal for circular-flow equilibrium?",
        ],
      },
      {
        id: "1-intro-economics-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "circular-flow-economic-systems",
        question:
          "Suppose total injections initially exceed total leakages ({{I + G + X > S + T + M}}), causing national income to expand. What mechanism eventually brings the circular flow back into **equilibrium**?",
        options: [
          "Higher national income automatically induces higher savings (S), taxes (T), and imports (M) until W = J.",
          "Rising domestic output automatically forces exports (X) and government spending (G) to fall to zero.",
          "Firms deliberately stop paying wages and rent once inventories decline below their target level.",
          "Households convert all physical capital goods into free goods so injections are no longer needed.",
        ],
        answerIndex: 0,
        explanation:
          "As a net injection boosts output and factor incomes, wealthier households naturally save more (S↑), pay more income and sales tax (T↑), and buy more imported goods (M↑). These **induced leakages** grow until total withdrawals W rise to match total injections J, stabilising national income at a higher equilibrium. Students often miss that leakages depend positively on national income and falsely assume injections must fall to zero.",
        hints: [
          "When households earn higher incomes, what happens to their saving, tax payments, and spending on imported goods?",
          "Equilibrium returns when total leakages (S + T + M) catch up to total injections (I + G + X).",
        ],
      },
      {
        id: "1-intro-economics-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "circular-flow-economic-systems",
        question:
          "An open economy records **S = $52 bn**, **T = $78 bn**, **M = $60 bn**, **I = $48 bn**, **G = $70 bn**, and **X = $54 bn**. What is the net circular-flow balance, and how will firms respond?",
        options: [
          "Net injection of $18 billion; inventories fall and firms hire additional workers.",
          "Net leakage of $18 billion; unsold inventories rise and firms cut output and jobs.",
          "Net leakage of $8 billion; only the government budget deficit contracts output.",
          "Zero net flow; imports and investment offset each other to keep output steady.",
        ],
        answerIndex: 1,
        explanation:
          "Total leakages {{W = 52 + 78 + 60 = $190}} bn and total injections {{J = 48 + 70 + 54 = $172}} bn, yielding a net flow of {{172 - 190 = -$18}} billion (a net leakage of $18 bn). Because more spending leaks out than re-enters, firms accumulate unsold stock, reduce production, and lay off workers, contracting national income. A common trap is looking only at the government surplus (T − G = $8 bn) instead of summing all three pairs.",
        hints: [
          "Compute total leakages W = S + T + M and total injections J = I + G + X.",
          "Subtract W from J to check whether there is a net injection or net leakage, then trace firms' inventory response.",
        ],
      },
      {
        id: "1-intro-economics-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "circular-flow-economic-systems",
        question:
          "An open economy is in **circular-flow equilibrium** while running a **government budget deficit** ({{G}} exceeds {{T}} by **$30 bn**) and a **trade surplus** ({{X}} exceeds {{M}} by **$10 bn**). What must be true of **Savings (S)** and **Investment (I)**?",
        options: [
          "Investment must exceed Savings by $40 billion.",
          "Savings must equal Investment exactly at equilibrium.",
          "Savings must exceed Investment by $40 billion.",
          "Savings must exceed Investment by $20 billion.",
        ],
        answerIndex: 2,
        explanation:
          "Rearranging equilibrium {{I + G + X = S + T + M}} gives {{S - I = (G - T) + (X - M)}}. Substituting {{G - T = +30}} and {{X - M = +10}} yields {{S - I = +$40}} billion, so private Savings must exceed private Investment by $40 billion to absorb both net injections. Traps include subtracting instead of adding ($20 bn), flipping the sign (thinking I > S), or assuming S = I individually.",
        hints: [
          "Rewrite I + G + X = S + T + M as (G − T) + (X − M) = S − I.",
          "Both the budget deficit (+30) and trade surplus (+10) are net injections — so the financial sector must provide an offsetting net leakage.",
        ],
      },
      {
        id: "1-intro-economics-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "circular-flow-economic-systems",
        question:
          "During the 2020 COVID-19 lockdowns, precautionary **Savings (S)** surged while **Exports (X)** and private **Investment (I)** plunged sharply. Why did governments such as Singapore deploy massive fiscal packages (like the Resilience and Fortitude budgets)?",
        options: [
          "To inject large increases in Government Spending (G) that counteracted the net leakage and softened contraction.",
          "To increase Taxation (T) and Imports (M) so that total leakages would remain higher than injections.",
          "To shift the economy back into a two-sector model by eliminating banks and foreign trade permanently.",
          "To ensure that consumer goods were permanently replaced by free goods with zero opportunity cost.",
        ],
        answerIndex: 0,
        explanation:
          "With S rising (higher leakage) and I and X falling (lower injections), total leakages far exceeded total injections, threatening a severe collapse in national income and employment. Governments boosted G (a major injection) to narrow the gap between W and J and cushion household incomes. Students sometimes misclassify fiscal rescue packages as leakages or forget that G directly enters the J = I + G + X side.",
        hints: [
          "Classify the three pandemic shocks: S↑ (leakage up), I↓ and X↓ (injections down).",
          "Which injection can a government rapidly increase to offset a sudden contractionary gap?",
        ],
      },
      {
        id: "1-intro-economics-m4-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "circular-flow-economic-systems",
        question:
          "Starting from circular-flow equilibrium, lower borrowing costs raise **Investment (I) by $24 billion**, while stronger economic activity increases **Imports (M) by $14 billion** and **Taxation (T) by $6 billion** (*ceteris paribus*). What is the resulting net flow?",
        options: [
          "Net leakage of $4 billion, causing national income to contract.",
          "Net injection of $10 billion, because taxation does not affect the circular flow.",
          "Net injection of $44 billion, because all three dollar changes add together.",
          "Net injection of $4 billion, causing national income to expand.",
        ],
        answerIndex: 3,
        explanation:
          "Investment is an injection ({{ΔJ = +$24}} bn), whereas Imports and Taxation are both leakages ({{ΔW = 14 + 6 = +$20}} bn). Thus the net change is {{ΔJ - ΔW = 24 - 20 = +$4}} billion — a net injection that expands national income. Tempting traps include ignoring Taxation (giving +$10 bn), summing every change as positive (+$44 bn), or reversing the sign.",
        hints: [
          "Classify each of the three changes as either a change in injections (ΔJ) or a change in leakages (ΔW).",
          "Subtract total extra leakages (14 + 6) from extra injections (24).",
        ],
      },
      {
        id: "1-intro-economics-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "scarcity-choice-ppc",
        question:
          "An economy's linear PPC is {{Y = 120 - 0.8X}}, where **X** is wind turbines and **Y** is electric trains. Currently, unemployed resources leave output at the interior point **(X = 50, Y = 56)**. How many **additional wind turbines (X)** can be produced with **zero sacrifice of electric trains (Y)**?",
        options: [
          "80 additional wind turbines",
          "24 additional wind turbines",
          "30 additional wind turbines",
          "15 additional wind turbines",
        ],
        answerIndex: 2,
        explanation:
          "Keeping electric trains fixed at Y = 56 and solving {{56 = 120 - 0.8X}} gives {{0.8X = 64}}, so maximum feasible wind turbines on the frontier is {{X = 80}}. Because the economy already produces 50 turbines, achieving full employment yields {{80 - 50 = 30}} additional turbines with zero loss of trains. Picking 80 is a classic trap — it reports total frontier output instead of the *additional* gain.",
        hints: [
          "Substitute Y = 56 into Y = 120 − 0.8X and solve for the maximum frontier value of X.",
          "Subtract the current wind-turbine output (50) from that frontier value to get the *additional* gain.",
        ],
      },
      {
        id: "1-intro-economics-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "circular-flow-economic-systems",
        question:
          "Country Veridia currently faces a **$15 billion net leakage** because total withdrawals stand at **$210 billion** while total injections stand at **$195 billion**. If the treasury simultaneously cuts **Taxation (T) by $9 billion**, how much extra **Business Investment (I)** is still needed to restore equilibrium (*ceteris paribus*)?",
        options: [
          "$15 billion in extra business investment",
          "$6 billion in extra business investment",
          "$24 billion in extra business investment",
          "$9 billion in extra business investment",
        ],
        answerIndex: 1,
        explanation:
          "Cutting Taxation (T) by $9 billion reduces total leakages W from $210 bn down to $201 bn. With injections J currently at $195 bn, the remaining contractionary gap is {{201 - 195 = $6}} billion, so an extra $6 billion of Investment (I) lifts J to $201 bn and restores W = J. A common trap is adding $15 bn + $9 bn = $24 bn by mistakenly treating a tax cut as an extra leakage rather than a reduction in leakages.",
        hints: [
          "Remember that Taxation (T) is a leakage, so cutting taxes by $9 bn *shrinks* total leakages from $210 bn to $201 bn.",
          "Compare the new lower total leakages ($201 bn) against existing injections ($195 bn) to find the remaining gap.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5: Economic Systems, Methodology & IB Key Concepts (spread: 0×5, 1×5, 2×5, 3×5)
  // ===========================================================================
  {
    id: "1-intro-economics-m5",
    title: "MCQ Paper 5: Economic Systems, Methodology & IB Key Concepts",
    level: "SL",
    questions: [
      {
        id: "1-intro-economics-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "circular-flow-economic-systems",
        question:
          "Why are clearly enforced **private property rights** considered an essential institutional pillar of a **free-market economy**?",
        options: [
          "They allow a central planning bureau to assign mandatory production quotas to every enterprise.",
          "They guarantee that all households receive identical annual incomes regardless of productivity.",
          "They give owners security to invest, innovate, and retain profits earned from scarce resources.",
          "They eliminate every form of negative externality and monopoly power without state regulation.",
        ],
        answerIndex: 2,
        explanation:
          "Private property rights secure individuals' legal claims over land, capital, and business earnings, motivating entrepreneurs to take risks, innovate, and allocate resources via the price mechanism. Students sometimes overstate property rights by claiming they eliminate all externalities or monopolies, when in reality market failures still persist.",
        hints: [
          "Think about why entrepreneurs and firms would hesitate to build factories if the state could seize them arbitrarily.",
        ],
      },
      {
        id: "1-intro-economics-m5-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "circular-flow-economic-systems",
        question:
          "A newly independent country wants to rapidly mobilise national resources for universal literacy clinics, basic housing blocks, and narrow income disparities. Which potential strength of **central state planning** directly aligns with those priorities?",
        options: [
          "Direct state authority can channel inputs toward basic needs and large strategic projects.",
          "Decentralised profit rivalry automatically maximises consumer variety in luxury markets.",
          "Private venture capitalists guarantee equal household wages without government rules.",
          "Competitive market prices eliminate all bureaucratic agencies from public administration.",
        ],
        answerIndex: 0,
        explanation:
          "Because central authorities control resource allocation directly, planned systems can prioritise basic needs (housing, healthcare, literacy), narrow income gaps, and mobilise resources rapidly for large national projects — even though they often struggle with shortages and weak incentives. Students often mistakenly pick consumer variety or private rivalry, which are hallmark strengths of free-market systems.",
        hints: [
          "Focus on objectives a central authority can direct deliberately rather than outcomes driven by private profit rivalry.",
        ],
      },
      {
        id: "1-intro-economics-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "circular-flow-economic-systems",
        question:
          "How do economists classify real-world nations such as the **United States and Hong Kong**, **Sweden and Germany**, and **China and Vietnam**?",
        options: [
          "As pure free markets, pure traditional economies, and pure barter economies respectively.",
          "As identical mixed economies with the exact same share of state ownership and taxation.",
          "As centrally planned systems because every country maintains a national central bank.",
          "As mixed economies occupying different positions along a market-oriented to state-led spectrum.",
        ],
        answerIndex: 3,
        explanation:
          "Every modern nation operates as a mixed economy along a broad spectrum — from relatively market-oriented economies (USA, Hong Kong, Singapore) to social-market welfare states (Sweden, Germany) and state-capitalist hybrids (China, Vietnam). A common misconception is assuming all mixed economies sit at an identical 50–50 midpoint, or treating any state presence as central planning.",
        hints: [
          "Are modern economies pure textbook extremes, or do they vary in their balance of private markets and state involvement?",
          "Recall the three broad groupings along the mixed-economy spectrum: market-oriented, social-market welfare, and state-capitalist.",
        ],
      },
      {
        id: "1-intro-economics-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "circular-flow-economic-systems",
        question:
          "Which combination lists **only characteristic weaknesses of a pure free-market economy**?",
        options: [
          "Chronic central-planning shortages, bureaucratic delays, and zero private enterprise.",
          "Environmental pollution, under-provision of public goods, monopoly power, and wide inequality.",
          "Absence of consumer choice, fixed state production quotas, and weak work incentives.",
          "Excessive regulatory capture by state ministries and uniform flat wages across sectors.",
        ],
        answerIndex: 1,
        explanation:
          "Unregulated free markets generate market failures — including negative externalities (pollution), under-provision of public and merit goods, concentration of monopoly power, and wide income and wealth inequality. Students frequently mix up free-market weaknesses with command-economy flaws such as central quotas, chronic shortages, and lack of consumer choice.",
        hints: [
          "Separate problems caused by unregulated private profit-seeking from problems caused by central state planning.",
          "Look for classic market failures alongside income and wealth inequality.",
        ],
      },
      {
        id: "1-intro-economics-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "circular-flow-economic-systems",
        question:
          "In a rapidly growing port city, scarce waterfront apartments are allocated purely to the highest bidders rather than through state waiting lists or equal municipal lotteries. Which basic economic question is being resolved here, and by what criterion?",
        options: [
          "For whom to produce — determined by households' incomes and willingness and ability to pay.",
          "How to produce — determined by builders choosing labour-intensive versus automated methods.",
          "What to produce — determined by central planners assigning national concrete quotas.",
          "Whether housing is a free good — determined by eliminating opportunity cost in construction.",
        ],
        answerIndex: 0,
        explanation:
          "Deciding which households receive finished apartments resolves the question **'for whom to produce'**; in a market-led allocation, output goes to buyers with both the willingness and financial ability to pay prevailing market prices. Students frequently confuse 'for whom to produce' (distribution of output) with 'how to produce' (production techniques) or 'what to produce' (output mix).",
        hints: [
          "The apartments are already built — focus on who ends up living in them.",
          "Match the allocation of output across households to one of the three basic economic questions: what, how, or for whom.",
        ],
      },
      {
        id: "1-intro-economics-m5-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "circular-flow-economic-systems",
        question:
          "A national energy regulator created to promote clean electricity becomes staffed by former fossil-fuel executives who pass rules blocking new solar start-ups from grid access. What economic concept does this scenario best illustrate?",
        options: [
          "Pure free-market efficiency guided by Adam Smith's invisible hand.",
          "A shift from an economic good back into an abundant free good.",
          "Government failure through regulatory capture within a mixed economy.",
          "Circular-flow equilibrium achieved via balanced taxation and spending.",
        ],
        answerIndex: 2,
        explanation:
          "When a public regulatory body serves the entrenched interests of the industry it is meant to oversee rather than the public interest, economists call it **regulatory capture** — a classic form of **government failure** inside a mixed economy. Students often mistakenly assume any anticompetitive outcome is purely market failure, overlooking how poorly designed state regulation can itself entrench incumbents.",
        hints: [
          "Notice that a *government regulator* — not an unregulated market — is actively blocking clean competitors.",
          "Recall the exact weakness listed for mixed economies when state agencies are influenced by industry insiders.",
        ],
      },
      {
        id: "1-intro-economics-m5-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "methodology-positive-normative",
        question:
          "Which sequence accurately represents the **scientific-style methodology** economists follow when investigating real-world behaviour?",
        options: [
          "Normative voting → fixed natural law → banning empirical data → final policy decree.",
          "Observation → hypothesis and model building → logical predictions → empirical testing.",
          "Controlled lab experiment → abolishing ceteris paribus → permanent proof → value judgement.",
          "Random guessing → ignoring real data → declaring consensus → taxing market transactions.",
        ],
        answerIndex: 1,
        explanation:
          "As a social science, economics progresses from observing real-world patterns to constructing simplified models and hypotheses, deriving testable predictions, and empirically testing (and revising or refuting) them against data. A frequent trap is assuming economists verify permanent immutable laws in controlled labs, which is rarely possible for entire economies.",
        hints: [
          "Think about the four logical stages starting with observing real-world data and ending with testing predictions.",
        ],
      },
      {
        id: "1-intro-economics-m5-q08",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "methodology-positive-normative",
        question:
          "During a parliamentary committee hearing on national industrial policy, four lawmakers offer remarks. Which lawmaker's remark relies strictly on **empirically testable positive analysis**?",
        options: [
          "MP Patel: 'Public transit fares are unfairly expensive for low-income commuters in outer suburbs.'",
          "MP Tan: 'Workers deserve a far higher minimum wage to guarantee every family a dignified life.'",
          "MP Silva: 'Cutting carbon emissions is far more desirable than achieving rapid short-run GDP growth.'",
          "MP Okoro: 'Average real wages in domestic manufacturing rose by 2.4% following the productivity grant.'",
        ],
        answerIndex: 3,
        explanation:
          "Reporting that real manufacturing wages rose by 2.4% after the productivity grant is an objective empirical claim that labour statistics can verify or refute, making it positive. Students often miss disguised normative adjectives like 'unfairly expensive', 'deserve', and 'more desirable' when the obvious trigger words 'should' and 'ought' are absent.",
        hints: [
          "Scan each quote for value-laden words like 'unfairly', 'deserve', or 'more desirable' versus verifiable statistical metrics.",
        ],
      },
      {
        id: "1-intro-economics-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "methodology-positive-normative",
        question:
          "Why do economists emphasise **refutability and continuous revision** of models rather than claiming economic theories are 'proven once and for all'?",
        options: [
          "Because economic statistics are purely subjective opinions that cannot be measured.",
          "Because economists refuse to formulate explicit assumptions when building graphs.",
          "Because real economies cannot be isolated in controlled labs and human behaviour evolves.",
          "Because every mathematical equation in economics changes value depending on political party.",
        ],
        answerIndex: 2,
        explanation:
          "Unlike physicists experimenting on atoms in a vacuum, economists study adaptive humans inside evolving institutions and can rarely run controlled lab experiments on entire nations; therefore theories are tested against fresh data and revised or refuted when conditions change. A tempting misconception is confusing refutability with subjectivity — refutable positive models remain grounded in objective data.",
        hints: [
          "Compare studying human societies across shifting eras with testing chemicals inside a sealed laboratory.",
          "Eliminate options claiming economic data are subjective or lack explicit assumptions.",
        ],
      },
      {
        id: "1-intro-economics-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "methodology-positive-normative",
        question:
          "An economic model states: *'A rise in the price of coffee reduces the quantity of coffee demanded, ceteris paribus.'* Why might a café chain observe **higher coffee sales** in the same month it raises prices by 10%?",
        options: [
          "A confounding factor — such as an income boom or unseasonably cold weather — shifted demand simultaneously.",
          "The ceteris paribus assumption guarantees that higher prices always trigger higher consumer spending.",
          "Coffee became a free good as soon as consumer incomes rose above the national median wage.",
          "The original statement was normative, meaning empirical sales figures cannot test it anyway.",
        ],
        answerIndex: 0,
        explanation:
          "Without *ceteris paribus* holding in real life, a simultaneous wage boom, weather shift, or competitor closure can boost coffee demand enough to mask the negative pure price effect. Students often mistakenly conclude that a real-world exception automatically falsifies the ceteris paribus relationship rather than recognising a confounding shift in another variable.",
        hints: [
          "What does *ceteris paribus* hold constant, and do those factors always stay frozen in a real city?",
          "Identify what happens when consumer income or weather shifts at the exact same time as price.",
        ],
      },
      {
        id: "1-intro-economics-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "methodology-positive-normative",
        question:
          "A newspaper editorial states: *'Home prices climbed 14% faster than median wages over the past three years, proving that the current housing market is unjust.'* What methodological error occurs in moving from the opening statistic to the concluding claim?",
        options: [
          "Treating a verifiable positive housing statistic as if it were an untestable ethical opinion.",
          "Using historical price data from three years ago instead of running a controlled physics lab.",
          "Assuming that rising home prices automatically violate the law of increasing opportunity cost.",
          "Claiming that a positive empirical trend by itself proves a normative value judgement of injustice.",
        ],
        answerIndex: 3,
        explanation:
          "Whether home prices outpaced median wages by 14% is an empirically testable positive claim, yet labelling that gap 'unjust' introduces a subjective normative value judgement that numbers alone cannot prove. A common student misconception is assuming stark statistics automatically establish fairness or unfairness without an explicit ethical standard.",
        hints: [
          "Separate the two halves of the sentence: 'climbed 14% faster than median wages' versus 'proving ... is unjust'.",
          "Can any empirical statistic alone *prove* whether an outcome is ethically just or unjust?",
        ],
      },
      {
        id: "1-intro-economics-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "methodology-positive-normative",
        question:
          "Why is **income equality** classified as a **positive** concept in IB Economics, whereas **equity** is classified as a **normative** concept?",
        options: [
          "Because equality depends on cultural ethics, whereas equity can be computed directly from tax brackets.",
          "Because equality measures statistical sameness (such as via the Gini coefficient), whereas equity judges fairness.",
          "Because equality applies only to planned economies, whereas equity applies only to free markets.",
          "Because every society agrees on what is equitable, whereas economists disagree on how to measure equality.",
        ],
        answerIndex: 1,
        explanation:
          "Equality refers to measurable sameness of outcomes and can be quantified objectively using statistical tools such as the Gini coefficient, whereas equity asks whether a distribution is *fair* or *just*, which inherently rests on subjective value judgements. A common trap is reversing the two definitions or assuming fairness can be read straight off a statistical index.",
        hints: [
          "Ask which concept can be measured objectively with statistics (like the Gini coefficient) and which requires an ethical judgement of fairness.",
          "Recall: equality = sameness (positive); equity = fairness (normative).",
        ],
      },
      {
        id: "1-intro-economics-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "methodology-positive-normative",
        question:
          "Citizen A argues a 50% top income-tax bracket is **equitable** because wealthy households have greater ability to pay, whereas Citizen B argues it is **inequitable** because it unfairly penalises effort and innovation. What does their disagreement demonstrate?",
        options: [
          "Equity is a normative concept whose definition depends on competing ethical value judgements.",
          "Both citizens are making testable positive claims that national tax data will soon settle.",
          "Progressive income taxation achieves perfect equality of post-tax incomes across all workers.",
          "Economics cannot study taxation because ethical disagreements invalidate positive revenue models.",
        ],
        answerIndex: 0,
        explanation:
          "Because equity means fairness, different people legitimately anchor fairness to different ethical principles — ability to pay versus rewarding effort and risk-taking — so empirical data alone cannot resolve their disagreement. Students sometimes fall into the trap of assuming there is one single objective definition of equity that everyone accepts.",
        hints: [
          "Can any government spreadsheet prove whether 'ability to pay' matters more than 'rewarding effort'?",
          "Connect the clash between Citizen A and Citizen B to the normative nature of equity.",
        ],
      },
      {
        id: "1-intro-economics-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "methodology-positive-normative",
        question:
          "A policy brief states: *(I) Raising Singapore's carbon tax from S$25 to S$45 per tonne of CO₂ will reduce industrial carbon emissions, ceteris paribus, and (II) Heavy emitters deserve to bear far steeper penalties to protect future citizens.* How are clauses (I) and (II) classified?",
        options: [
          "Both clause (I) and clause (II) are normative statements.",
          "Clause (I) is normative; clause (II) is positive.",
          "Clause (I) is positive; clause (II) is normative.",
          "Both clause (I) and clause (II) are positive statements.",
        ],
        answerIndex: 2,
        explanation:
          "Clause (I) makes a testable causal prediction under *ceteris paribus* that emissions data can confirm or refute (positive), whereas Clause (II) asserts what emitters 'deserve' to pay (normative value judgement). Students often mistakenly classify Clause (I) as normative simply because it predicts a future policy effect ('will reduce').",
        hints: [
          "Check Clause (I): is a ceteris paribus prediction about emissions empirically testable?",
          "Check Clause (II): notice the value-laden verb 'deserve'.",
        ],
      },
      {
        id: "1-intro-economics-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "methodology-positive-normative",
        question:
          "In IB Paper 1 and Paper 2 evaluation paragraphs, why is explicitly critiquing the ***ceteris paribus*** assumption of a textbook model considered strong AO3 evaluation?",
        options: [
          "Because it proves that economic diagrams are always useless and should be ignored in policy debates.",
          "Because it replaces positive cause-and-effect analysis entirely with subjective personal ethics.",
          "Because it demonstrates that scarcity disappears whenever multiple macroeconomic variables shift.",
          "Because real-world policy operates dynamically where concurrent shocks can offset or amplify predicted effects.",
        ],
        answerIndex: 3,
        explanation:
          "In real policy settings, other variables rarely stay frozen: a tax cut or interest-rate move can be offset or amplified by simultaneous shifts in global oil prices, exchange rates, or consumer confidence. Explaining *which* real variable may change strengthens AO3 evaluation. A common misconception is thinking critiquing *ceteris paribus* means discarding economic models altogether rather than qualifying their real-world limits.",
        hints: [
          "Think about why a policy that works neatly on paper can produce surprising outcomes in a live economy.",
          "Eliminate extreme claims that diagrams are useless or that scarcity disappears.",
        ],
      },
      {
        id: "1-intro-economics-m5-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "scarcity-choice-ppc",
        question:
          "A national statistical agency stops judging progress solely by real GDP per capita and adds indicators for life expectancy, affordable housing, education access, and mental health. Which **IB Economics Key Concept** best matches this shift?",
        options: [
          "Productive efficiency",
          "Economic well-being",
          "Factor immobility",
          "Constant opportunity cost",
        ],
        answerIndex: 1,
        explanation:
          "**Economic well-being** is the IB Key Concept assessing multidimensional living standards beyond simple material output or GDP — incorporating health, education, housing security, leisure, and dignity. Students sometimes confuse economic well-being with productive efficiency, which concerns minimising resource waste rather than broader quality of life.",
        hints: [
          "Recall which of the 9 IB Key Concepts specifically evaluates multidimensional living standards beyond GDP.",
        ],
      },
      {
        id: "1-intro-economics-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "scarcity-choice-ppc",
        question:
          "Rapid advances in generative artificial intelligence automate routine clerical work over five years, prompting universities to overhaul curricula and governments to expand mid-career retraining grants. Which **IB Economics Key Concept** is most directly highlighted?",
        options: [
          "Static equilibrium",
          "Free-good abundance",
          "Absolute equality",
          "Change",
        ],
        answerIndex: 3,
        explanation:
          "The IB Key Concept of **Change** examines how economies continuously evolve over time through technological disruptions, shocks, and structural policy adaptations. A common student trap is overlooking 'Change' because it sounds everyday, even though it is one of the 9 official IB Economics Key Concepts alongside Scarcity, Choice, Efficiency, Equity, Economic well-being, Sustainability, Interdependence, and Intervention.",
        hints: [
          "Check which of the four options is actually one of the 9 official IB Economics Key Concepts.",
          "Think of the concept focusing on how economies transform through technology and structural shifts over time.",
        ],
      },
      {
        id: "1-intro-economics-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "scarcity-choice-ppc",
        question:
          "With a land area of roughly **735 km²**, Singapore's Urban Redevelopment Authority (URA) must allocate limited coastal plots among Changi Terminal 5, Tuas Mega Port, public HDB housing, and nature corridors. Which pair of **IB Key Concepts** sits directly at the heart of this land-use dilemma?",
        options: [
          "Scarcity and Choice",
          "Mercantilism and Say's Law",
          "Equality and Free Goods",
          "Stagflation and Monetarism",
        ],
        answerIndex: 0,
        explanation:
          "Finite physical land (~735 km²) relative to competing public and commercial needs exemplifies **Scarcity**, which directly compels policymakers to exercise **Choice** and weigh opportunity costs among ports, housing, and green space. Students sometimes confuse the IB 9 Key Concepts with historical schools of thought or macroeconomic crises.",
        hints: [
          "Filter first for options containing official IB Economics Key Concepts (two of the 9).",
          "Which two concepts directly connect finite land area to unavoidable land-use trade-offs?",
        ],
      },
      {
        id: "1-intro-economics-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "scarcity-choice-ppc",
        question:
          "An IB Internal Assessment commentary evaluates whether a city's congestion charge successfully cuts peak-hour traffic without harming small delivery firms or creating excessive administrative costs. Which **IB Economics Key Concept** is most directly central to this commentary?",
        options: [
          "Division of labour",
          "Intervention",
          "Marginal utility",
          "Surplus value",
        ],
        answerIndex: 1,
        explanation:
          "**Intervention** is the IB Key Concept asking when and how effectively governments should step into markets to correct failures or stabilise the economy — including weighing unintended side effects and administrative costs. A common trap is picking microeconomic or historical concepts (marginal utility, division of labour, surplus value) that are not among the 9 official IB Key Concepts.",
        hints: [
          "Identify which single choice belongs to the official list of 9 IB Economics Key Concepts.",
          "A municipal congestion charge is a textbook example of government action in a market.",
        ],
      },
      {
        id: "1-intro-economics-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "methodology-positive-normative",
        question:
          "Under the official **IB Diploma Economics (FA2022)** assessment structure, how do the final-grade weightings differ between **Standard Level (SL)** and **Higher Level (HL)**?",
        options: [
          "SL: Paper 1 (40%), Paper 2 (40%), IA (20%); HL: Paper 1 (30%), Paper 2 (30%), Paper 3 (20%), IA (20%).",
          "SL: Paper 1 (20%), Paper 2 (50%), IA (30%); HL: Paper 1 (25%), Paper 2 (25%), Paper 3 (25%), IA (25%).",
          "SL: Paper 1 (30%), Paper 2 (40%), IA (30%); HL: Paper 1 (20%), Paper 2 (30%), Paper 3 (30%), IA (20%).",
          "SL: Paper 1 (35%), Paper 2 (35%), IA (30%); HL: Paper 1 (20%), Paper 2 (40%), Paper 3 (20%), IA (20%).",
        ],
        answerIndex: 2,
        explanation:
          "Official IB Economics FA2022 weightings are **SL**: Paper 1 (30%) + Paper 2 (40%) + IA (30%) = 100%, and **HL**: Paper 1 (20%) + Paper 2 (30%) + Paper 3 (30%) + IA (20%) = 100% (with the IA portfolio comprising 3 commentaries of up to 800 words each). Students commonly forget that HL adds the quantitative/policy Paper 3 at 30% and trims Paper 1, Paper 2, and IA by 10 percentage points each.",
        hints: [
          "Remember that HL adds Paper 3 (30%) by reducing each of the three SL components by exactly 10 percentage points.",
          "At SL, Paper 2 carries the largest weight (40%), while Paper 1 and IA carry 30% each.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6: Schools of Thought & Full Unit 1 Mastery (spread: 0×5, 1×5, 2×5, 3×5)
  // ===========================================================================
  {
    id: "1-intro-economics-m6",
    title: "MCQ Paper 6: Schools of Thought & Full Unit 1 Mastery",
    level: "SL",
    questions: [
      {
        id: "1-intro-economics-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "evolution-economic-thought",
        question:
          "When **Adam Smith** published *The Wealth of Nations* in 1776 advocating *laissez-faire* and open competition, which heavily regulated 18th-century economic doctrine was he directly challenging?",
        options: [
          "20th-century Keynesian fiscal demand management",
          "21st-century Circular and Doughnut sustainability",
          "1970s Monetarist money-supply targeting",
          "Heavily state-regulated 18th-century mercantilism",
        ],
        answerIndex: 3,
        explanation:
          "Smith wrote *The Wealth of Nations* (1776) against heavily regulated **mercantilism** — which restricted trade through state monopolies and tariffs to hoard gold — arguing instead for competitive markets, specialisation, and *laissez-faire*. A common chronological error is pairing 18th-century Smith against 20th-century Keynesianism or Monetarism, which emerged centuries later.",
        hints: [
          "Check the century (1776) and eliminate economic doctrines that arose in the 20th or 21st century.",
        ],
      },
      {
        id: "1-intro-economics-m6-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "evolution-economic-thought",
        question:
          "How did 19th-century **marginalist economists** (including Jevons, Menger, Walras, and Alfred Marshall) advance classical economic analysis?",
        options: [
          "By banning supply-and-demand graphs in favour of five-year state planning tables.",
          "By combining marginal utility with production costs to formalise modern demand-and-supply diagrams.",
          "By proving that consumers ignore prices and rely strictly on behavioural opt-out nudges.",
          "By arguing that governments must run permanent fiscal deficits during every economic boom.",
        ],
        answerIndex: 1,
        explanation:
          "Nineteenth-century marginalists introduced **marginal utility** (the extra satisfaction from one additional unit) alongside production costs, formalising modern demand-and-supply diagrams (most famously synthesised by Alfred Marshall). Students often confuse 19th-century marginalism with 20th-century Keynesian deficits or 21st-century behavioural nudges.",
        hints: [
          "Link Alfred Marshall and the 19th-century marginal revolution to the foundational microeconomic diagram you study in Unit 2.",
        ],
      },
      {
        id: "1-intro-economics-m6-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "evolution-economic-thought",
        question:
          "In *The General Theory* (1936), what did **John Maynard Keynes** refer to as **'animal spirits'** when explaining why recessions deepen?",
        options: [
          "Natural biodiversity ceilings that constrain industrial fishing and forestry output.",
          "Automatic wage cuts implemented by competitive farms whenever harvests shrink.",
          "Waves of business confidence or pessimism that can abruptly halt private investment.",
          "Mandatory central-bank rules expanding the national money supply at a fixed rate.",
        ],
        answerIndex: 2,
        explanation:
          "Keynes used the vivid phrase **'animal spirits'** to capture volatile waves of business confidence and optimism/pessimism: when confidence collapses in a downturn, firms freeze capital investment regardless of low interest rates, deepening deficient aggregate demand. Students sometimes mistakenly attach 'animal spirits' to ecological biodiversity or Monetarist money rules.",
        hints: [
          "Think about the psychological force driving whether business owners dare to build new factories during a downturn.",
        ],
      },
      {
        id: "1-intro-economics-m6-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "evolution-economic-thought",
        question:
          "In 2020, **Amsterdam** became the first major city to formally adopt **Kate Raworth's Doughnut Economy** framework. What concrete long-term circular targets did the city pair with affordable housing and clean air?",
        options: [
          "Halving raw-material consumption by 2030 and reaching a 100% circular economy by 2050.",
          "Abolishing all private enterprises by 2030 and replacing currency with direct barter by 2050.",
          "Doubling fossil-fuel refining capacity by 2030 and abandoning housing regulations by 2050.",
          "Eliminating all international trade by 2030 and fixing identical wages for all citizens by 2050.",
        ],
        answerIndex: 0,
        explanation:
          "Amsterdam's Doughnut City Strategy targets halving virgin raw-material use by 2030 and achieving a 100% circular economy by 2050 while safeguarding social foundations like affordable housing and clean air. A frequent misconception is portraying Doughnut Economics as abolishing private firms or trade rather than redesigning production inside social and ecological boundaries.",
        hints: [
          "Recall how Doughnut Economics pairs social foundations (housing, clean air) with circular material-use reductions.",
        ],
      },
      {
        id: "1-intro-economics-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-economic-thought",
        question:
          "Why did **Adam Smith** strongly warn against **monopolistic collusion** among business owners even while championing *laissez-faire*?",
        options: [
          "Because monopolies always lower prices below production costs and eliminate profit.",
          "Because Smith believed private firms should be replaced entirely by state planning boards.",
          "Because monopolies expand division of labour so rapidly that scarcity disappears.",
          "Because the invisible hand aligns self-interest with social welfare only when markets stay competitive.",
        ],
        answerIndex: 3,
        explanation:
          "Smith emphasised that the invisible hand works *only* under genuine competition: when sellers collude or form monopolies, self-interest leads them to restrict output and raise prices at consumers' expense rather than serving society. A common student trap is assuming Smith celebrated unregulated business power indiscriminately, forgetting his explicit anti-monopoly stance.",
        hints: [
          "What market condition is required for self-interested firms to serve consumers rather than exploit them?",
          "Contrast competitive price rivalry with collusive monopolies.",
        ],
      },
      {
        id: "1-intro-economics-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-economic-thought",
        question:
          "In **Karl Marx's** critique of 19th-century capitalism (*Das Kapital*, 1867), why did he argue that capitalist economies suffer from **recurring crises of overproduction**?",
        options: [
          "Because central planners set consumer prices too low to cover raw material costs.",
          "Because workers capture 100% of surplus value, leaving capitalists unable to buy machines.",
          "Because capitalists extract surplus value and concentrate wealth, eroding workers' ability to buy output.",
          "Because strict Monetarist central banks keep interest rates permanently frozen at zero.",
        ],
        answerIndex: 2,
        explanation:
          "Observing Victorian factory poverty, Marx argued that as capitalists capture surplus value as profit and concentrate wealth, workers' purchasing power lags behind expanding factory output — triggering recurring crises of overproduction and instability until capitalism gives way to collective ownership. Students occasionally reverse Marx's claim by thinking workers capture surplus value, or mix in 20th-century central banking.",
        hints: [
          "In Marx's theory, who creates value, who captures surplus value, and what happens to working-class purchasing power?",
          "Eliminate explanations involving central planners or Monetarist central banks.",
        ],
      },
      {
        id: "1-intro-economics-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-economic-thought",
        question:
          "According to **Milton Friedman (Monetarism)** and **New Classical** economists, what is the primary long-run consequence of excessive expansion of the money supply aimed at keeping unemployment artificially low?",
        options: [
          "Higher inflation without permanent gains in real output or employment.",
          "Permanent elimination of scarcity and steady deflation across all retail goods.",
          "Instant transition into a closed-loop circular economy with zero waste.",
          "Complete removal of time lags and distortions from fiscal government policy.",
        ],
        answerIndex: 0,
        explanation:
          "Friedman and New Classical economists (such as Robert Lucas) argued that excessive monetary expansion generates inflation rather than lasting employment gains, and that activist state intervention suffers from distortions and lags — justifying strict control of the money supply and inflation. A common student trap is thinking Monetarists favoured rapid money printing to stimulate jobs.",
        hints: [
          "What single macroeconomic problem did Milton Friedman link most famously to excessive money-supply growth?",
          "Recall whether Monetarists believed monetary expansion creates permanent job gains or mainly inflation.",
        ],
      },
      {
        id: "1-intro-economics-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "evolution-economic-thought",
        question:
          "Facing 40 complicated mobile-phone data contracts with hidden roaming fees, a student skips detailed mathematical comparisons and simply picks the plan recommended by a friend. Which **Behavioural Economics** concept best describes this decision?",
        options: [
          "Perfect rationality of classical Homo economicus",
          "Bounded rationality relying on simple rules of thumb",
          "Bounded selfishness driven by charitable altruism",
          "Say's Law clearing markets through flexible wages",
        ],
        answerIndex: 1,
        explanation:
          "**Bounded rationality** recognises that real humans have limited time, information, and cognitive processing power, leading them to rely on mental shortcuts (heuristics) rather than computing every option optimally like classical *Homo economicus*. Students sometimes confuse bounded rationality (cognitive/information limits) with bounded selfishness (altruism and fairness motives).",
        hints: [
          "Notice that the student is overwhelmed by complex information and uses a mental shortcut.",
          "Distinguish the three behavioural limits: bounded rationality (cognitive limits), bounded self-control (willpower), and bounded selfishness (altruism).",
        ],
      },
      {
        id: "1-intro-economics-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "evolution-economic-thought",
        question:
          "A traveller leaves a generous tip at a café in a foreign town they will never visit again, and anonymous households donate money to overseas earthquake relief. Which **Behavioural Economics** concept challenges the purely self-interested *Homo economicus* model here?",
        options: [
          "Status-quo default inertia",
          "Anchoring on initial retail prices",
          "Bounded self-control in saving",
          "Bounded selfishness and fairness norms",
        ],
        answerIndex: 3,
        explanation:
          "**Bounded selfishness** shows that people do not act strictly to maximise narrow private material gain; they frequently care about altruism, reciprocity, and fairness even with zero personal reward. A common trap is mislabelling all behavioural departures from *Homo economicus* as bounded self-control or anchoring.",
        hints: [
          "Why does leaving a tip in a place you will never revisit contradict narrow self-interest?",
          "Match voluntary altruism and fairness to the specific 'bounded' term in Behavioural Economics.",
        ],
      },
      {
        id: "1-intro-economics-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "evolution-economic-thought",
        question:
          "Two fuel stations sell petrol at the exact same effective prices: Station A advertises a **'$5 discount for paying cash'**, whereas Station B advertises a **'$5 surcharge for paying by card'**. Far more drivers switch to cash at Station B. Which pair of **behavioural biases** best explains this reaction?",
        options: [
          "Framing and loss aversion",
          "Division of labour and specialisation",
          "Marginal utility and flexible prices",
          "Circularity and ecological overshoot",
        ],
        answerIndex: 0,
        explanation:
          "Although the dollar price gap is identical, **framing** the difference as a '$5 surcharge' triggers **loss aversion** (people feel the pain of a perceived loss far more strongly than the pleasure of an equivalent gain). A classical rational agent (*Homo economicus*) would treat both stations identically — a key insight from Kahneman and Tversky's Behavioural Economics.",
        hints: [
          "Notice that the economic numbers are identical — only the wording ('discount' vs 'surcharge') changed.",
          "Which cognitive biases explain why a perceived 'loss' stings more than a foregone 'gain'?",
        ],
      },
      {
        id: "1-intro-economics-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "evolution-economic-thought",
        question:
          "An online watch seller displays a crossed-out 'original price' of **$450** directly beside a 'today only' price of **$190**, persuading buyers who previously knew nothing about watch costs that $190 is a bargain. Which **cognitive bias** is the seller exploiting?",
        options: [
          "Bounded selfishness",
          "Downward wage stickiness",
          "Anchoring bias",
          "The paradox of thrift",
        ],
        answerIndex: 2,
        explanation:
          "**Anchoring bias** occurs when individuals rely heavily on an initial reference number (here, the $450 crossed-out tag) when judging value, pulling their willingness to pay upward even if the anchor is arbitrary. Students sometimes confuse anchoring with framing or with macroeconomic terms like sticky wages.",
        hints: [
          "Which cognitive bias describes relying too heavily on the very first reference figure presented?",
          "Think of how a ship's anchor holds it near one spot, just as a first number fixes later judgements.",
        ],
      },
      {
        id: "1-intro-economics-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "evolution-economic-thought",
        question:
          "Country Nordia achieves universal healthcare, quality housing, and high literacy, yet its per-capita carbon emissions and material footprint far exceed planetary limits. How is Country Nordia positioned in **Kate Raworth's Doughnut Economy**?",
        options: [
          "Falling below the inner social foundation while remaining safely inside the outer ecological ceiling.",
          "Meeting the inner social foundation while overshooting the outer ecological ceiling.",
          "Operating squarely inside the safe and just operating space between both boundaries.",
          "Failing both the inner social foundation and the outer ecological ceiling simultaneously.",
        ],
        answerIndex: 1,
        explanation:
          "Universal healthcare, housing, and literacy place Nordia above the **inner social foundation**, but excessive carbon emissions and resource extraction push it past the **outer ecological ceiling** (ecological overshoot) — outside the safe and just space. A common mistake is thinking high human development alone guarantees a country sits inside the Doughnut.",
        hints: [
          "Check the inner ring (social foundation: health, housing, education) and outer ring (ecological ceiling: climate, biodiversity) separately.",
          "Nordia passes the social test — does it pass the planetary ecological test?",
        ],
      },
      {
        id: "1-intro-economics-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "scarcity-choice-ppc",
        question:
          "An island economy produces **Seafood** (vertical axis) and **Cloud Software** (horizontal axis). A severe marine heatwave permanently halves coastal fish stocks while leaving fibre-optic networks and software engineers untouched. How does the economy's PPC change?",
        options: [
          "The entire PPC shifts parallel inward equally along both the seafood and software axes.",
          "The horizontal software intercept pivots outward while the vertical seafood intercept stays fixed.",
          "The vertical seafood intercept pivots inward while the horizontal software intercept stays fixed.",
          "The economy moves upward along its unchanged PPC toward higher seafood output.",
        ],
        answerIndex: 2,
        explanation:
          "Fish stocks are part of the Land factor specific to seafood harvesting: halving them cuts maximum possible seafood output (pivoting the vertical intercept inward), while maximum cloud software output (if all resources work in software) remains unchanged at the horizontal intercept. A frequent trap is shifting the entire curve parallel inward even though software capacity was unaffected.",
        hints: [
          "Test both extreme corners: 100% resources in seafood versus 100% resources in cloud software.",
          "A natural-capital loss hitting only one industry pivots only that industry's axis intercept inward.",
        ],
      },
      {
        id: "1-intro-economics-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "circular-flow-economic-systems",
        question:
          "Starting from five-sector circular-flow equilibrium, a new import tariff causes domestic households to cut **Imports (M) by $18 billion** and redirect that spending onto domestic goods, while **S, T, I, G, and X** remain constant (*ceteris paribus*). What happens to national income?",
        options: [
          "Total leakages rise above total injections by $18 billion, so national income contracts.",
          "National income stays constant because tariffs only affect the foreign sector, not domestic firms.",
          "Total injections fall by $18 billion, causing inventories to build up across domestic shops.",
          "Total leakages fall below total injections by $18 billion, so national income expands.",
        ],
        answerIndex: 3,
        explanation:
          "Imports (M) are a leakage out of the domestic circular flow. Cutting M by $18 bn lowers total leakages {{W = S + T + M}} below total injections {{J = I + G + X}} by $18 bn (ceteris paribus), creating net expansionary pressure that lifts domestic output and national income. Students often misclassify imports as an injection or forget that reducing a leakage has an expansionary effect.",
        hints: [
          "Classify Imports (M) first: is M a leakage (W) or an injection (J)?",
          "If W drops by $18 bn while J stays unchanged, compare J against the new lower W.",
        ],
      },
      {
        id: "1-intro-economics-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "methodology-positive-normative",
        question:
          "An urban planner writes: *(I) Mandating 40% recycled concrete in new buildings will cut construction carbon emissions by 18%, and (II) City councils must pass this law to honour intergenerational justice.* How are clauses (I) and (II) classified?",
        options: [
          "Clause (I) is positive; clause (II) is normative.",
          "Clause (I) is normative; clause (II) is positive.",
          "Both clause (I) and clause (II) are normative statements.",
          "Both clause (I) and clause (II) are positive statements.",
        ],
        answerIndex: 0,
        explanation:
          "Clause (I) states an empirically testable quantitative prediction about emissions (positive), whereas Clause (II) prescribes what councils 'must' do based on ethical 'intergenerational justice' (normative). A common error is assuming that because both clauses deal with climate sustainability, both must be normative.",
        hints: [
          "Ask whether environmental engineering data could test an 18% reduction in construction emissions.",
          "Notice the prescriptive wording 'must pass' and 'intergenerational justice' in the second clause.",
        ],
      },
      {
        id: "1-intro-economics-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "evolution-economic-thought",
        question:
          "Economic thought has repeatedly evolved in response to real-world crises. Which chronological pairing accurately links **historical crises** to the **economic paradigms** they propelled to prominence?",
        options: [
          "1930s Great Depression → Adam Smith; 1970s stagflation → Keynes; 2008 crash → Say's Law.",
          "1930s Great Depression → Keynes; 1970s stagflation → Friedman/Monetarism; 2008 crash & climate crisis → Behavioural & Doughnut Economics.",
          "1776 mercantilism → Karl Marx; 1930s Great Depression → Milton Friedman; 1970s stagflation → Kate Raworth.",
          "1860s Victorian poverty → Adam Smith; 1970s stagflation → Behavioural nudges; 2008 crash → Mercantilism.",
        ],
        answerIndex: 1,
        explanation:
          "Each paradigm responded to a defining historical failure: 1930s mass unemployment propelled Keynes's demand management; 1970s oil-shock stagflation fuelled Friedman's Monetarism and New Classical market reforms; and the 2008 financial crisis alongside ecological overshoot propelled 21st-century Behavioural and Circular/Doughnut Economics. Students frequently swap the 1930s and 1970s triggers.",
        hints: [
          "Anchor each century's crisis: 1930s slump (Keynes) → 1970s stagflation (Friedman/Hayek) → 21st-century crash & climate (Behavioural/Doughnut).",
          "Eliminate any sequence that puts 18th-century Smith or 19th-century Say's Law after the 1930s.",
        ],
      },
      {
        id: "1-intro-economics-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "evolution-economic-thought",
        question:
          "A financial crisis pushes unemployment to **12%** while national carbon emissions remain dangerously high. How would a **19th-century Classical**, a **20th-century Keynesian**, and a **21st-century Doughnut/Circular** economist contrast in their responses?",
        options: [
          "Classical: rely on flexible wages to self-correct; Keynesian: deploy fiscal stimulus to raise AD; Doughnut: target green, regenerative jobs inside planetary limits.",
          "Classical: nationalise all industry; Keynesian: cut government spending to balance the budget; Doughnut: maximise fossil-fuel GDP growth.",
          "Classical: use opt-out nudges; Keynesian: wait for Say's Law to lower prices; Doughnut: rely purely on laissez-faire deregulation.",
          "Classical: impose carbon taxes; Keynesian: eliminate private markets; Doughnut: tighten money supply to raise unemployment further.",
        ],
        answerIndex: 0,
        explanation:
          "Classical economists trust flexible wages and prices (Say's Law) to restore full employment automatically; Keynesians advocate expansionary fiscal policy to lift deficient aggregate demand; and Doughnut/Circular economists combine social-foundation job recovery with green, regenerative investment (such as transit and building retrofits) that respects ecological ceilings. Mixing up Classical non-intervention with Keynesian fiscal stimulus is a frequent AO3 evaluation error.",
        hints: [
          "Match each school's core mechanism: self-correcting wages (Classical), fiscal AD boost (Keynesian), green jobs within planetary boundaries (Doughnut).",
          "Eliminate any option claiming Keynesians cut spending in a slump or Classical thinkers nationalise industry.",
        ],
      },
      {
        id: "1-intro-economics-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "scarcity-choice-ppc",
        question:
          "An economy's concave PPC passes through these combinations of **Clean Energy Units (X)** and **Freight Trains (Y)**: **(0, 150)**, **(15, 135)**, **(30, 105)**, **(45, 60)**, and **(60, 0)**. What is the **per-unit opportunity cost of Clean Energy** when moving from **(30, 105)** to **(45, 60)**?",
        options: [
          "45.0 freight trains per clean-energy unit",
          "2.0 freight trains per clean-energy unit",
          "3.0 freight trains per clean-energy unit",
          "4.0 freight trains per clean-energy unit",
        ],
        answerIndex: 2,
        explanation:
          "Moving from (30, 105) to (45, 60) expands Clean Energy by {{45 - 30 = 15}} units while sacrificing {{105 - 60 = 45}} freight trains. Per-unit opportunity cost = {{45 / 15 = 3.0}} freight trains per clean-energy unit (climbing from 1.0 to 2.0 to 3.0 to 4.0 across intervals, confirming concave increasing opportunity cost). Selecting 45.0 reports the *total* loss instead of the *per-unit* cost.",
        hints: [
          "Focus strictly on the transition from (30, 105) to (45, 60).",
          "Divide freight trains sacrificed (105 − 60) by clean-energy units gained (45 − 30).",
        ],
      },
      {
        id: "1-intro-economics-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "circular-flow-economic-systems",
        question:
          "An open economy begins in equilibrium with **S = $40 bn**, **T = $80 bn**, **M = $60 bn**, **I = $50 bn**, **G = $70 bn**, and **X = $60 bn**. Suppose **Taxation (T) rises by 15%** while **Investment (I) rises by $4 bn** (*ceteris paribus*). What is the new net circular-flow balance?",
        options: [
          "Net injection of $8 billion; national income expands.",
          "Net leakage of $11 billion; national income contracts.",
          "Zero net flow; higher investment offsets higher taxes completely.",
          "Net leakage of $8 billion; national income contracts.",
        ],
        answerIndex: 3,
        explanation:
          "Initial equilibrium has {{W = 40 + 80 + 60 = $180}} bn and {{J = 50 + 70 + 60 = $180}} bn. A 15% increase in T adds {{0.15 * 80 = +$12}} bn to leakages (new W = $192 bn), while Investment adds +$4 bn to injections (new J = $184 bn). Net flow = {{184 - 192 = -$8}} billion — a net leakage of $8 bn causing national income to contract. A tempting trap is adding 15 directly instead of computing 15% of 80 (which wrongly gives −$11 bn).",
        hints: [
          "Calculate 15% of $80 bn to find the dollar increase in Taxation (T) — do not add $15 bn directly!",
          "Compare the extra leakage (+$12 bn) against the extra injection (+$4 bn).",
        ],
      },
      {
        id: "1-intro-economics-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "methodology-positive-normative",
        question:
          "Why do many modern IB economists argue that **21st-century Behavioural nudges** and **18th-century price incentives** act as **complements** rather than mutually exclusive replacements inside a mixed economy?",
        options: [
          "Because nudges eliminate scarcity completely while price signals only apply to centrally planned economies.",
          "Because nudges gently overcome everyday behavioural inertia while price signals and rules tackle major externalities.",
          "Because Adam Smith invented opt-out choice architecture and rejected competitive market prices in 1776.",
          "Because behavioural economics proves that taxes and subsidies never change firm or household incentives.",
        ],
        answerIndex: 1,
        explanation:
          "Behavioural choice architecture excels at overcoming friction and status-quo bias (like pension enrolment or default green electricity plans), yet nudges alone cannot stop powerful industrial externalities — where price signals (Pigouvian carbon taxes, tradable permits) and direct legal regulations remain vital. Students often fall into false binaries, assuming each newer school completely erases all insights from earlier centuries.",
        hints: [
          "Ask what nudges do well (gentle everyday inertia) versus what still requires stronger price signals or laws (heavy industrial pollution).",
          "Avoid extreme statements claiming nudges erase scarcity or that prices no longer affect incentives.",
        ],
      },
    ],
  },
];
