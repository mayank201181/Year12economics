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
      "Limited understanding of the economic concepts; descriptive statements with minimal analytical linkage or accuracy.",
    indicators: [
      "Identifies a relevant term or direction of change without explaining the underlying economic mechanism.",
    ],
  },
  {
    band: "3–4",
    marks: [3, 4],
    descriptor:
      "Sound explanation of the relevant economic theory and diagram/model logic, though development or evaluative depth is partial.",
    indicators: [
      "Accurately links economic concepts with clear causal reasoning and relevant real-world context.",
    ],
  },
  {
    band: "5–6",
    marks: [5, 6],
    descriptor:
      "Thorough, well-structured analysis integrating precise terminology, clear causal chains, and balanced evaluative insight.",
    indicators: [
      "Explicitly weighs trade-offs, policy limits, assumptions, or stakeholder perspectives to reach a reasoned judgement.",
    ],
  },
];

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: Scarcity, PPC & Circular Flow Applications (10 written Qs)
  // ===========================================================================
  {
    id: "1-intro-economics-p3",
    title: "Written Paper 3: Scarcity, PPC & Circular Flow Applications",
    level: "SL",
    questions: [
      {
        id: "1-intro-economics-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "scarcity-choice-ppc",
        marks: 2,
        question:
          "Distinguish between **physical capital** and **financial money** in economics, and state the factor reward earned by physical capital. [2 marks]",
        modelAnswer:
          "Physical capital consists of human-made productive assets — such as machinery, ports, factories, roads, and enterprise software — used to produce other goods and services, whereas cash, bank deposits, or stock-market shares act merely as media of exchange and financial claims rather than direct productive inputs. The factor income earned by owners of physical capital is interest.",
        markScheme: [
          {
            point:
              "Defines physical capital as human-made productive assets (e.g. machinery, factories, ports, software) used to produce goods/services, contrasting it with money as a medium of exchange / financial claim.",
            keywords: ["human-made", "machinery", "medium of exchange", "media of exchange"],
          },
          {
            point: "Correctly states that the factor reward earned by physical capital is interest.",
            keywords: ["interest"],
          },
        ],
        hints: [
          "Explain what physical capital *does* in production compared with cash or shares.",
          "Recall the four factor rewards: Land → Rent, Labour → Wages, Capital → ?, Entrepreneurship → Profit.",
        ],
        commonError:
          "Defining capital as 'money invested in stocks' or stating that capital earns profit (profit is the reward for entrepreneurship, not capital).",
      },
      {
        id: "1-intro-economics-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "scarcity-choice-ppc",
        marks: 2,
        question:
          "Explain why clean air in a heavily smog-polluted metropolis is treated as an **economic good** rather than a **free good**, contrasting it with an example of a genuine free good. [2 marks]",
        modelAnswer:
          "Providing breathable air inside a smog-prone city requires devoting scarce resources — such as industrial scrubbers, air-quality monitoring, and clean-transport investments — which carry an opportunity cost because those inputs could serve healthcare or schools instead. By contrast, a genuine free good like open sunlight or deep-ocean seawater is so abundant relative to demand that using it involves zero opportunity cost.",
        markScheme: [
          {
            point:
              "Explains that abating urban smog consumes scarce inputs (filters, scrubbers, clean-transport funds) and therefore carries an opportunity cost.",
            keywords: ["opportunity cost", "scarce resources", "scrubbers"],
          },
          {
            point:
              "Contrasts with a valid free good (e.g. sunlight or open-ocean seawater) that is abundant relative to demand with zero opportunity cost.",
            keywords: ["sunlight", "seawater", "abundant", "zero opportunity cost"],
          },
        ],
        hints: [
          "Focus on whether producing or securing clean air in a polluted city uses scarce resources.",
          "Give a concrete example of an abundant gift of nature that has zero opportunity cost.",
        ],
        commonError:
          "Claiming clean city air is still a free good simply because citizens are not charged a retail ticket price to breathe outside.",
      },
      {
        id: "1-intro-economics-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "scarcity-choice-ppc",
        marks: 4,
        question:
          "Explain how a **pivotal outward shift** of a Production Possibilities Curve arises from a single-industry technological breakthrough (such as faster solar-panel assembly), and explain how society can still use this innovation to obtain **more of both goods**. [4 marks]",
        modelAnswer:
          "Consider a PPC plotting solar panels on the horizontal axis and healthcare on the vertical axis. When an engineering breakthrough raises worker productivity exclusively in photovoltaic assembly without improving hospital technology, maximum possible output of solar panels increases — swinging the horizontal intercept outward — while maximum possible healthcare output (if 100% of resources work in clinics) stays unchanged at the vertical intercept. Nevertheless, society is not restricted to gaining only extra solar panels: because fewer technicians and machines are now required to produce the original quantity of panels, the economy can reallocate freed workers and equipment into hospitals. Moving to a new point north-east on the pivoted boundary allows citizens to enjoy greater quantities of solar panels and healthcare simultaneously.",
        markScheme: [
          {
            point:
              "Specifies a two-good PPC setup (e.g. solar panels vs healthcare) with technology improving in only one industry.",
            keywords: ["photovoltaic", "horizontal axis", "vertical axis", "exclusively"],
          },
          {
            point:
              "Explains the pivotal diagram shift: the affected industry's intercept swings outward while the unaffected industry's intercept stays fixed.",
            keywords: ["intercept outward", "stays unchanged", "pivoted boundary", "swinging"],
          },
          {
            point:
              "Explains the resource-release mechanism: higher productivity lets the economy build the same or more panels using fewer workers/machines.",
            keywords: ["fewer technicians", "reallocate", "freed workers"],
          },
          {
            point:
              "Concludes that redeploying freed factors into the second industry allows higher output of both goods simultaneously.",
            keywords: ["simultaneously", "greater quantities", "north-east"],
          },
        ],
        hints: [
          "Check each axis intercept separately: what changes when 100% of resources go to solar panels versus 100% to healthcare?",
          "Trace what happens to spare workers once existing solar output can be manufactured with fewer inputs.",
        ],
        commonError:
          "Shifting the entire PPC parallel outward along both axes, or wrongly claiming healthcare output cannot rise because its vertical intercept stayed fixed.",
      },
      {
        id: "1-intro-economics-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "scarcity-choice-ppc",
        marks: 4,
        question:
          "Distinguish between **productive efficiency** and **allocative efficiency** with reference to a Production Possibilities Curve (PPC) diagram. [4 marks]",
        modelAnswer:
          "Productive efficiency occurs when an economy employs all available factors of production fully with minimum waste and at lowest possible unit cost; on a PPC diagram, every single point located directly along the boundary is productively efficient, whereas any interior point inside the curve represents unemployed resources and productive inefficiency. Allocative efficiency, by contrast, requires producing the specific combination of goods and services that best matches society's preferences and maximises community welfare. Because an economy operating on its frontier could still devote all resources to unwanted military hardware while households lack food or housing, sitting on the PPC guarantees productive efficiency but does not automatically achieve allocative efficiency — only one socially optimal point on the frontier satisfies both conditions.",
        markScheme: [
          {
            point:
              "Defines productive efficiency as full employment of resources at lowest cost / minimum waste.",
            keywords: ["minimum waste", "lowest possible", "fully"],
          },
          {
            point:
              "Links productive efficiency to all points on the PPC boundary (and productive inefficiency to interior points).",
            keywords: ["along the boundary", "interior point", "unemployed resources"],
          },
          {
            point:
              "Defines allocative efficiency as producing the socially optimal mix of goods matching society's preferences.",
            keywords: ["preferences", "socially optimal", "community welfare"],
          },
          {
            point:
              "Explains the distinction clearly: every boundary point is productively efficient, yet only one chosen mix is allocatively efficient (illustrating with an example such as weapons vs food).",
            keywords: ["does not automatically", "military hardware", "only one"],
          },
        ],
        hints: [
          "Locate productive efficiency on the PPC diagram first — how many points qualify?",
          "Then ask whether a country producing 100% luxury goods on its PPC is necessarily giving citizens what they value most.",
        ],
        commonError:
          "Stating that every point on the PPC is allocatively efficient as well as productively efficient, or labelling the PPC axes 'Price' and 'Quantity'.",
      },
      {
        id: "1-intro-economics-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "scarcity-choice-ppc",
        marks: 4,
        question:
          "Explain why moving from an interior point inside a PPC **north-east** toward the boundary incurs **zero opportunity cost**, whereas moving **along** the boundary itself always incurs an opportunity cost. [4 marks]",
        modelAnswer:
          "An interior point inside the PPC indicates that the economy suffers from spare capacity, idle factories, or unemployed workers. When the economy moves north-east from that interior position toward the frontier (actual economic growth), it puts previously unused resources back to work rather than pulling them away from another sector, allowing output of both goods to expand together without sacrificing a single unit of the alternative good. Once the economy reaches the boundary, however, all available factors are fully and efficiently utilised under fixed technology. Because finite inputs cannot serve two industries at once, moving along the negatively sloped curve to expand one good forces society to divert labour and machinery away from the other good, creating a real sacrifice measured as opportunity cost.",
        markScheme: [
          {
            point:
              "Explains that an interior point reflects idle factories / unemployed workers / spare capacity.",
            keywords: ["spare capacity", "idle factories", "unemployed workers"],
          },
          {
            point:
              "Explains that moving north-east mobilises unused inputs so both goods expand together with no sacrifice of either good.",
            keywords: ["unused resources", "expand together", "without sacrificing"],
          },
          {
            point:
              "Explains that points on the boundary already have full and efficient employment of finite resources.",
            keywords: ["fully and efficiently", "finite inputs"],
          },
          {
            point:
              "Explains that moving along the negatively sloped curve requires diverting factors away from one good to produce more of the other, imposing a real trade-off.",
            keywords: ["negatively sloped", "divert", "real sacrifice"],
          },
        ],
        hints: [
          "Compare resource employment inside the PPC versus on the PPC frontier.",
          "Explain why a north-east path expands both coordinates at once while a movement along the downward-sloping frontier trades one good for another.",
        ],
        commonError:
          "Asserting that every movement anywhere on a PPC diagram involves an opportunity cost, or confusing actual growth (interior to boundary) with potential growth (shifting the curve).",
      },
      {
        id: "1-intro-economics-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "circular-flow-economic-systems",
        marks: 4,
        question:
          "Using the **two-sector circular flow of income**, explain the opposite directions of **real flows** and **money flows** across both markets, and explain why **national output ≡ national income ≡ national expenditure**. [4 marks]",
        modelAnswer:
          "In a closed two-sector economy containing only households and firms, real flows and money flows circulate in opposite directions. In the factor market, households supply physical factors of production (land, labour, capital, and entrepreneurship) to businesses as a real flow, while firms send factor incomes (rent, wages, interest, and profit) back to households as an opposite money flow. In the product market, firms deliver finished goods and services to households as a real flow, while households pay consumer expenditure (C) back to firms as an opposite money flow. Because there are no leakages or external sectors, the entire monetary value of output produced by firms becomes household factor income, and households spend 100% of those earnings purchasing firms' output — making national output, national income, and national expenditure identically equal.",
        markScheme: [
          {
            point:
              "Explains the factor market accurately: real flow of factors of production from households to firms vs opposite money flow of factor incomes (rent, wages, interest, profit) from firms to households.",
            keywords: ["factor market", "rent, wages, interest, and profit", "factor incomes"],
          },
          {
            point:
              "Explains the product market accurately: real flow of finished goods and services from firms to households vs opposite money flow of consumer expenditure (C) from households to firms.",
            keywords: ["product market", "finished goods and services", "consumer expenditure"],
          },
          {
            point:
              "States clearly that real flows and money flows travel in opposite directions around the loop.",
            keywords: ["opposite directions", "circulate"],
          },
          {
            point:
              "Explains the identity: with no leakages, all value of production is paid out as household earnings and spent 100% back on firms' output.",
            keywords: ["no leakages", "100%", "identically equal"],
          },
        ],
        hints: [
          "Treat the factor market and the product market separately, naming BOTH the physical (real) flow and the payment (money) flow in each.",
          "Explain what assumption about household spending makes output, income, and expenditure identical.",
        ],
        commonError:
          "Reversing the direction of real and money flows (e.g. stating wages move from households to firms) or omitting one of the two markets.",
      },
      {
        id: "1-intro-economics-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "circular-flow-economic-systems",
        marks: 4,
        question:
          "Explain why a five-sector open economy can remain in **macroeconomic equilibrium** despite running both a **trade deficit ({{M > X}})** and a **government budget surplus ({{T > G}})**. [4 marks]",
        modelAnswer:
          "In the five-sector circular flow, total leakages (withdrawals) equal savings plus taxation plus imports ({{W = S + T + M}}), while total injections equal investment plus government spending plus exports ({{J = I + G + X}}). Macroeconomic equilibrium requires only aggregate equality between total injections and total leakages ({{I + G + X = S + T + M}}) — it does not require individual sector-by-sector balance ({{S = I}}, {{T = G}}, {{M = X}}). Both a trade deficit (imports exceeding exports) and a budget surplus (tax revenues exceeding state spending) represent net withdrawals from the domestic income stream. Nevertheless, the economy stays in steady equilibrium whenever private business investment exceeds household savings ({{I > S}}) by an amount exactly equal to the combined trade and budget withdrawals, keeping total J equal to total W.",
        markScheme: [
          {
            point:
              "Defines total leakages (W = S + T + M) and total injections (J = I + G + X).",
            keywords: ["s + t + m", "i + g + x", "withdrawals"],
          },
          {
            point:
              "States that equilibrium requires aggregate balance (total J = total W), not individual pair-by-pair balance.",
            keywords: ["aggregate equality", "sector-by-sector", "total j"],
          },
          {
            point:
              "Recognises that both M > X and T > G act as net withdrawals pulling spending out of the domestic stream.",
            keywords: ["net withdrawals", "pulling", "domestic income stream"],
          },
          {
            point:
              "Explains the offsetting condition: private investment must exceed household savings (I > S) by the exact sum of the trade deficit and budget surplus.",
            keywords: ["i > s", "exceeds household savings", "combined trade and budget"],
          },
        ],
        hints: [
          "Write down the aggregate circular-flow equilibrium equation first.",
          "Determine whether M > X and T > G are net leakages or net injections, then identify which remaining pair must offset them.",
        ],
        commonError:
          "Asserting that equilibrium is impossible unless exports equal imports and taxes equal government spending simultaneously.",
      },
      {
        id: "1-intro-economics-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "circular-flow-economic-systems",
        marks: 4,
        question:
          "Explain how an initial surge in **private business investment (I)** expands national income in the five-sector circular flow, and explain what eventually halts the expansion so a new equilibrium is reached. [4 marks]",
        modelAnswer:
          "Business investment on new factories, machinery, or software is an injection into the five-sector circular flow. Starting from equilibrium where total injections equal total leakages, a sudden rise in I pushes total injections above total leakages ({{I + G + X > S + T + M}}), creating a net injection of spending. Capital-goods producers experience falling inventories and rising orders, prompting them to expand output and hire more labour and resources — which pays higher factor incomes (wages and profits) to households and lifts consumer expenditure (C) in successive rounds. However, national income does not grow indefinitely: as household incomes rise, citizens automatically save more (S↑), pay more income and consumption taxes (T↑), and buy more imported goods (M↑). These induced leakages climb until total withdrawals match the higher level of injections, stabilising national income at a new, higher equilibrium.",
        markScheme: [
          {
            point:
              "Identifies business investment (I) as an injection that pushes total injections above total leakages (J > W).",
            keywords: ["injection", "i + g + x > s + t + m", "net injection"],
          },
          {
            point:
              "Explains firms' response: falling inventories and rising orders lead firms to increase production and hire factors of production.",
            keywords: ["inventories", "expand output", "hire"],
          },
          {
            point:
              "Traces the household ripple: higher factor incomes (wages/profits) boost consumer expenditure (C), raising national income further.",
            keywords: ["factor incomes", "consumer expenditure", "successive rounds"],
          },
          {
            point:
              "Explains the self-stabilising halt: rising income induces higher S, T, and M until total leakages catch up with total injections.",
            keywords: ["induced leakages", "save more", "catch up", "stabilising"],
          },
        ],
        hints: [
          "Trace the expansion step by step: I↑ → J > W → inventories → hiring/incomes → C↑.",
          "To explain why growth eventually stops, ask what happens to S, T, and M as household incomes climb.",
        ],
        commonError:
          "Explaining why national income rises initially while forgetting to explain how induced leakages (S↑, T↑, M↑) restore equilibrium.",
      },
      {
        id: "1-intro-economics-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "scarcity-choice-ppc",
        marks: 6,
        markbands: BANDS_6,
        question:
          "Analyse how a demographic shock combining **rapid population ageing** and **net emigration of skilled workers** affects an economy's **Production Possibilities Curve**, and examine two supply-side choices a government could pursue to counter this shift. [6 marks]",
        modelAnswer:
          "Because a Production Possibilities Curve measures maximum potential output from fully employed factors of production, an ageing workforce combined with skilled emigration shrinks both the quantity of available Labour and its average human-capital quality (loss of experienced engineers, doctors, and entrepreneurs). This contraction in productive factor endowments shifts the entire PPC inward from PPC₁ to PPC₂, reducing maximum attainable combinations of both capital and consumer goods and lowering long-run potential output.\n\nTo counteract this inward shift, a government can first invest heavily in human capital — funding lifelong vocational upskilling, university STEM places, and preventive healthcare to raise productivity per remaining worker — shifting the PPC back outward through higher Labour quality. Second, policymakers can incentivise automation and physical-capital investment (robotics, AI software, modern ports) or introduce targeted skilled-immigration visas, expanding physical capital and workforce quantity to offset domestic demographic decline.\n\nHowever, both options carry sharp opportunity costs and limitations: financing retraining and capital subsidies diverts scarce tax revenues away from immediate eldercare or public housing, while automation takes years to deploy and skilled immigration may trigger social equity tensions over housing affordability. Thus, countering demographic decline requires long-term planning well before potential capacity contracts.",
        markScheme: [
          {
            point:
              "Links population ageing and skilled emigration to a fall in both the quantity and quality (human capital) of Labour.",
            keywords: ["quantity", "human-capital", "emigration", "workforce"],
          },
          {
            point:
              "Identifies the exact diagram effect: an inward shift of the entire PPC (shrinking potential output of both goods).",
            keywords: ["inward", "ppc₁ to ppc₂", "potential output"],
          },
          {
            point:
              "Analyses a first supply-side policy (e.g. upskilling/education/healthcare raising Labour quality) shifting the PPC back outward.",
            keywords: ["upskilling", "labour quality", "productivity per remaining worker"],
          },
          {
            point:
              "Analyses a second supply-side policy (e.g. automation/physical capital investment or targeted skilled immigration) expanding factor endowments.",
            keywords: ["automation", "physical-capital", "skilled-immigration"],
          },
          {
            point:
              "Examines the fiscal opportunity cost of these policies (diverting scarce public funds from eldercare/housing).",
            keywords: ["opportunity costs", "eldercare", "scarce tax revenues"],
          },
          {
            point:
              "Evaluates implementation constraints such as time lags for retraining/automation or social/equity tensions from immigration.",
            keywords: ["time", "years to deploy", "equity tensions", "long-term planning"],
          },
        ],
        hints: [
          "Identify which factor of production is hit — and whether BOTH its quantity and quality fall.",
          "Propose two distinct ways to rebuild productive capacity (quality of labour, physical capital/automation, or skilled migration).",
          "Weigh opportunity costs, time lags, and equity trade-offs for top-band marks.",
        ],
        commonError:
          "Depicting skilled emigration and workforce ageing as a movement to an interior point inside a fixed PPC rather than an inward shift of the entire curve.",
      },
      {
        id: "1-intro-economics-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "circular-flow-economic-systems",
        marks: 6,
        markbands: BANDS_6,
        question:
          "Using the five-sector circular flow of income and real-world pandemic lockdowns (such as 2020 COVID-19 restrictions), examine how simultaneous shocks to **savings (S)**, **investment (I)**, and **exports (X)** threaten national income, and evaluate the role of **government spending (G)** in stabilising the economy. [6 marks]",
        modelAnswer:
          "During the 2020 COVID-19 lockdowns, circular-flow interdependence magnified three simultaneous shocks. First, anxious households curbed spending and raised precautionary Savings (S↑), expanding leakages (W = S + T + M). Second, closed borders and disrupted global trade caused Exports (X↓) to plunge, while collapsing business confidence froze private Investment (I↓), shrinking total injections (J = I + G + X). Because total leakages surged far above total injections (W > J), firms faced unsold inventories and revenue collapses, threatening mass layoffs and a deep contraction in national income.\n\nIn response, governments deployed massive fiscal injections by raising Government Spending (G↑) — exemplified by Singapore's Resilience and Fortitude budgets funding wage subsidies and household support — directly lifting J toward W to preserve jobs, sustain consumer expenditure (C), and keep firms solvent.\n\nNevertheless, relying heavily on G↑ carries real evaluative limits: emergency stimulus can create large fiscal deficits and public debt carrying future opportunity costs, suffers from targeting or bureaucracy risks (government failure), and cannot restore normal output swiftly if lockdowns keep households saving cash rather than spending it. Hence, expansionary G is vital as a temporary stabiliser during acute shocks, but must be paired with restoring private confidence and trade flows.",
        markScheme: [
          {
            point:
              "Classifies precautionary saving (S↑) as a rising leakage out of the circular flow.",
            keywords: ["precautionary", "leakages", "s + t + m"],
          },
          {
            point:
              "Classifies collapsing exports (X↓) and private investment (I↓) as falling injections into domestic firms.",
            keywords: ["closed borders", "business confidence", "shrinking total injections"],
          },
          {
            point:
              "Traces the macroeconomic danger: W > J triggers unsold inventories, layoffs, and a downward contraction spiral in national income.",
            keywords: ["w > j", "inventories", "mass layoffs", "contraction"],
          },
          {
            point:
              "Explains the stabilising role of fiscal injections (G↑) with a real-world example (e.g. Singapore's Resilience/Fortitude budgets) supporting jobs and consumption.",
            keywords: ["resilience", "fortitude", "wage subsidies", "lifting j"],
          },
          {
            point:
              "Evaluates fiscal trade-offs/risks such as budget deficits, future debt opportunity costs, or targeting inefficiency.",
            keywords: ["fiscal deficits", "public debt", "government failure", "future opportunity costs"],
          },
          {
            point:
              "Evaluates behavioural/contextual constraint (households may save stimulus cash during lockdowns) and reaches a balanced judgement on temporary stabilisation.",
            keywords: ["temporary stabiliser", "saving cash", "private confidence"],
          },
        ],
        hints: [
          "Sort S↑, I↓, and X↓ cleanly onto the leakages (W) vs injections (J) sides of the circular flow.",
          "Use a concrete real-world example such as Singapore's 2020 Resilience and Fortitude budgets.",
          "Evaluate both the short-run rescue benefit of G↑ and its fiscal debt, targeting, or behavioural limits.",
        ],
        commonError:
          "Treating savings as an injection or claiming higher G permanently eliminates contraction without evaluating budget deficits and household saving behaviour.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: Systems, Methodology, Key Concepts & Thought (10 written Qs)
  // ===========================================================================
  {
    id: "1-intro-economics-p4",
    title: "Written Paper 4: Systems, Methodology, Key Concepts & Economic Thought",
    level: "SL",
    questions: [
      {
        id: "1-intro-economics-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "circular-flow-economic-systems",
        marks: 2,
        question:
          "Outline what is meant by **government failure** in a mixed economy and identify two specific forms it can take. [2 marks]",
        modelAnswer:
          "Government failure occurs when state intervention designed to correct market failures or improve equity is poorly designed or executed, resulting in a worse, more inefficient allocation of scarce resources. Specific forms include regulatory capture (agencies favouring powerful industry lobbies over consumers), bloated administrative bureaucracy, and distortionary taxes that discourage work or investment.",
        markScheme: [
          {
            point:
              "Outlines government failure as poorly designed/executed state intervention that worsens resource allocation or efficiency.",
            keywords: ["worse", "inefficient allocation", "poorly designed"],
          },
          {
            point:
              "Identifies two valid specific forms (e.g. regulatory capture, bloated bureaucracy, distortionary taxes).",
            keywords: ["regulatory capture", "bureaucracy", "distortionary taxes"],
          },
        ],
        hints: [
          "Focus on what happens when a government tries to fix a market failure and ends up creating new inefficiencies.",
          "Name two concrete examples from the mixed-economy weaknesses table.",
        ],
        commonError:
          "Confusing government failure with market failure (e.g. listing factory air pollution instead of regulatory capture, bureaucracy, or distortionary taxes).",
      },
      {
        id: "1-intro-economics-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "methodology-positive-normative",
        marks: 2,
        question:
          "Explain why a demonstrably **false** prediction about a future economic outcome — such as *'Cutting income tax will reduce total consumer spending by 90% next year'* — is still classified as a **positive** statement. [2 marks]",
        modelAnswer:
          "In economic methodology, positive does not mean factually true; rather, it means an objective statement about what is, was, or will be that is empirically testable and refutable. Even though this future-tense claim is almost certainly wrong, national expenditure statistics next year can objectively test and disprove it without appealing to ethical value judgements.",
        markScheme: [
          {
            point:
              "Clarifies that 'positive' means empirically testable/refutable, not necessarily factually true.",
            keywords: ["testable", "refutable", "not mean factually true"],
          },
          {
            point:
              "Explains that future-tense predictions remain objective and can be verified or disproved by real-world data without value judgements.",
            keywords: ["statistics", "disprove", "value judgements"],
          },
        ],
        hints: [
          "Contrast 'true' versus 'empirically testable/refutable'.",
          "Address explicitly why referring to 'next year' does not make a claim normative.",
        ],
        commonError:
          "Classifying the statement as normative either because it is factually false or because it uses the future tense ('will reduce').",
      },
      {
        id: "1-intro-economics-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "methodology-positive-normative",
        marks: 4,
        question:
          "Explain the four-step **social-science methodology** economists use to build and test models, and explain why economic theories remain open to revision rather than becoming permanently proven laboratory laws. [4 marks]",
        modelAnswer:
          "Economics follows a scientific-style sequence of four steps. First, economists observe real-world patterns in behaviour and data (such as fuel purchases dropping when petrol prices climb). Second, they formulate hypotheses and simplified models built on explicit assumptions like rationality and ceteris paribus. Third, they derive logical predictions from those models, and fourth, they test those predictions empirically against statistical data to see whether evidence supports or refutes them. Unlike physicists studying atoms inside sealed laboratories, however, economists study adaptive human decision-makers inside complex, evolving societies and cannot run controlled experiments on entire countries; because institutions and confounding factors constantly shift, theories are continuously refined or replaced rather than proven permanently.",
        markScheme: [
          {
            point:
              "Identifies Steps 1 and 2 accurately: observation of real-world patterns followed by hypothesis and simplified model building.",
            keywords: ["observe", "hypotheses", "simplified models", "ceteris paribus"],
          },
          {
            point:
              "Identifies Steps 3 and 4 accurately: deriving logical predictions and testing them empirically for refutability.",
            keywords: ["logical predictions", "empirically", "refutes"],
          },
          {
            point:
              "Explains why economics cannot replicate lab physics: economists study adaptive humans and cannot isolate entire nations in controlled experiments.",
            keywords: ["adaptive human", "controlled experiments", "sealed laboratories"],
          },
          {
            point:
              "Concludes that evolving institutions and shifting confounding variables keep theories open to continuous refinement rather than permanent proof.",
            keywords: ["refined", "evolving societies", "confounding factors"],
          },
        ],
        hints: [
          "List all four methodological stages in clear chronological order.",
          "Contrast testing physical atoms in a lab against studying millions of adaptive humans in a live economy.",
        ],
        commonError:
          "Claiming economics is not scientific at all because it lacks laboratory experiments, instead of explaining how it uses empirical testing and refutable models.",
      },
      {
        id: "1-intro-economics-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "methodology-positive-normative",
        marks: 4,
        question:
          "Using an example such as **means-tested university bursaries** versus a universal flat cash grant, explain why an **equitable** policy often requires **unequal** treatment, and why citizens may still disagree over whether the policy is fair. [4 marks]",
        modelAnswer:
          "Equality is a positive, measurable concept denoting identical outcomes or sameness — such as giving every university student an identical $1,000 flat grant regardless of background. Equity, by contrast, is a normative concept concerning fairness and justice in opportunity or distribution. A means-tested bursary deliberately treats students unequally — awarding $6,000 solely to low-income families and $0 to wealthy households — precisely because advocates judge equal access to higher education fairer than handing identical cash to families who do not need financial aid. Yet citizens still legitimately disagree over fairness because equity rests on subjective value judgements: while one person prioritises lifting disadvantaged students based on need, another may view strict means-testing as unfair to middle-income taxpayers whose taxes finance benefits they cannot receive.",
        markScheme: [
          {
            point:
              "Distinguishes equality (positive, measurable sameness) from equity (normative fairness/justice).",
            keywords: ["measurable", "sameness", "normative", "justice"],
          },
          {
            point:
              "Illustrates strict equality using the universal flat grant (identical payout to every student).",
            keywords: ["identical", "flat grant", "regardless of background"],
          },
          {
            point:
              "Explains how means-tested bursaries intentionally apply unequal transfers ($6,000 vs $0) to advance fair opportunity for low-income families.",
            keywords: ["deliberately treats", "low-income", "equal access"],
          },
          {
            point:
              "Explains why disagreement persists: different ethical principles (need/opportunity vs middle-income taxpayer fairness) produce competing normative views of equity.",
            keywords: ["subjective value judgements", "middle-income", "competing"],
          },
        ],
        hints: [
          "Define both equality (positive) and equity (normative) sharply before applying them to the two grants.",
          "Show two opposing ethical perspectives on means-testing to explain why fairness stays debatable.",
        ],
        commonError:
          "Treating 'equity' and 'equality' as synonyms, or assuming that everyone automatically agrees means-tested support is the sole definition of fairness.",
      },
      {
        id: "1-intro-economics-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "circular-flow-economic-systems",
        marks: 4,
        question:
          "Explain why **all modern economies operate as mixed economies** positioned along a spectrum rather than identical halfway compromises, illustrating your answer with contrasting real-world examples. [4 marks]",
        modelAnswer:
          "Pure free markets suffer from severe market failures — including pollution, monopoly power, under-provision of public goods, and acute inequality — whereas pure command economies suffer from chronic coordination shortages, weak work incentives, and bureaucratic waste. Every modern nation therefore blends private markets with government intervention, yet societies choose very different balances along a broad spectrum depending on history, institutions, and normative priorities. At the more market-oriented end sit economies like the USA, Hong Kong, and Singapore — though Singapore still combines open free trade with strategic state ownership of land, HDB public housing, and compulsory CPF retirement savings. Further toward collective welfare sit European social-market states like Sweden and Germany with high progressive taxes and generous safety nets, while China and Vietnam operate state-capitalist hybrids combining private markets with large state-owned enterprises.",
        markScheme: [
          {
            point:
              "Explains why nations avoid both pure extremes (market failures/inequality in pure free markets vs shortages/weak incentives in pure planning).",
            keywords: ["market failures", "chronic coordination shortages", "weak work incentives"],
          },
          {
            point:
              "Explains that mixed economies occupy a spectrum shaped by differing historical, institutional, and normative priorities rather than an identical 50–50 split.",
            keywords: ["broad spectrum", "normative priorities", "blends"],
          },
          {
            point:
              "Illustrates the market-oriented end accurately (e.g. USA/Hong Kong/Singapore, noting Singapore's targeted HDB/CPF intervention).",
            keywords: ["singapore", "hdb", "cpf", "market-oriented"],
          },
          {
            point:
              "Contrasts with another distinct point along the spectrum (social-market welfare states like Sweden/Germany or state-capitalist hybrids like China/Vietnam).",
            keywords: ["sweden", "germany", "china", "vietnam", "social-market", "state-capitalist"],
          },
        ],
        hints: [
          "Explain briefly why neither pure laissez-faire nor pure central planning survives untouched.",
          "Contrast at least two distinct positions on the mixed-economy spectrum using specific real-world countries from the guide.",
        ],
        commonError:
          "Describing a mixed economy as simply 'half capitalist and half communist' without illustrating the distinct real-world spectrum across countries.",
      },
      {
        id: "1-intro-economics-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-economic-thought",
        marks: 4,
        question:
          "Explain why **Adam Smith** (*The Wealth of Nations*, 1776) is misunderstood if caricatured as favouring 'zero government', outlining the legitimate public duties he endorsed and his warning regarding monopolies. [4 marks]",
        modelAnswer:
          "Although Adam Smith wrote against heavily regulated 18th-century mercantilism and championed laissez-faire so the invisible hand of competitive prices could coordinate self-interested production, he was never a blind market fundamentalist advocating abolition of the state. Smith explicitly endorsed limited, vital government duties that private profit-seekers would under-provide: national defence, an impartial system of justice to uphold contracts and property rights, essential public infrastructure (roads, bridges, ports), and basic public education. Furthermore, Smith recognised that the invisible hand promotes social welfare strictly under competitive rivalry; he explicitly warned against monopolistic collusion among business owners, who would conspire to restrict output and inflate prices unless checked by competition and law.",
        markScheme: [
          {
            point:
              "Contextualises Smith's laissez-faire stance as a critique of regulated mercantilism rather than a call to abolish government.",
            keywords: ["mercantilism", "laissez-faire", "blind market fundamentalist"],
          },
          {
            point:
              "Identifies core protective duties Smith endorsed for the state (national defence and administration of justice / property rights).",
            keywords: ["national defence", "justice", "property rights"],
          },
          {
            point:
              "Identifies public works / essential infrastructure and basic education that private markets would not profitably provide.",
            keywords: ["infrastructure", "basic public education", "under-provide"],
          },
          {
            point:
              "Explains Smith's explicit warning against monopolies and business collusion undermining competitive price signals.",
            keywords: ["monopolistic collusion", "restrict output", "competitive rivalry"],
          },
        ],
        hints: [
          "Acknowledge Smith's advocacy of *laissez-faire* first, then separate 'minimal state' from 'zero state'.",
          "Recall the four specific areas of state funding Smith supported plus his warning about monopolies.",
        ],
        commonError:
          "Writing that Adam Smith wanted completely unregulated markets with zero taxes, zero courts, and no restriction on monopolies.",
      },
      {
        id: "1-intro-economics-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare and contrast",
        guideRef: "evolution-economic-thought",
        marks: 4,
        question:
          "Outline how **19th-century marginalism** advanced classical price theory and contrast this mainstream classical tradition with **Karl Marx's** critique of industrial capitalism in *Das Kapital* (1867). [4 marks]",
        modelAnswer:
          "During the 19th century, marginalist economists — including Jevons, Menger, Walras, and Alfred Marshall — refined classical economics by introducing marginal analysis, showing that market prices reflect consumers' marginal utility (the extra satisfaction gained from one additional unit) alongside firms' production costs, thereby formalising modern demand-and-supply diagrams. Together with Jean-Baptiste Say's Law ('supply creates its own demand'), mainstream classical thinkers viewed competitive capitalism as harmonious and self-correcting toward full employment. Observing severe Victorian factory poverty, Karl Marx sharply rejected that harmony in Das Kapital (1867): he argued that wage labourers create economic value while capitalists extract surplus value as profit, concentrating wealth and triggering recurring crises of overproduction until capitalism gives way to collective ownership.",
        markScheme: [
          {
            point:
              "Explains 19th-century marginalism: prices reflect marginal utility (extra satisfaction from one more unit) combined with production costs.",
            keywords: ["marginal utility", "extra satisfaction", "production costs"],
          },
          {
            point:
              "Notes how marginalists (e.g. Marshall, Jevons, Menger, Walras) formalised modern demand-and-supply analysis alongside Say's Law self-correction.",
            keywords: ["marshall", "demand-and-supply", "self-correcting"],
          },
          {
            point:
              "Contrasts with Marx's exploitation thesis: workers create value while capitalists capture surplus value as profit.",
            keywords: ["surplus value", "victorian", "extract"],
          },
          {
            point:
              "Identifies Marx's systemic conclusion: wealth concentration triggers recurring crises of overproduction leading toward collective ownership.",
            keywords: ["crises of overproduction", "concentrating wealth", "collective ownership"],
          },
        ],
        hints: [
          "Explain what 'marginal utility' added to 19th-century demand-and-supply analysis.",
          "Contrast the classical belief in self-correcting market harmony against Marx's focus on surplus value and capitalist crises.",
        ],
        commonError:
          "Confusing 19th-century Marx with 20th-century Keynes, or failing to explain what marginal utility actually measures.",
      },
      {
        id: "1-intro-economics-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "evolution-economic-thought",
        marks: 4,
        question:
          "Explain how **1970s stagflation** undermined postwar Keynesian consensus and led **Milton Friedman**, **Friedrich Hayek**, and **New Classical** economists to champion a different policy approach. [4 marks]",
        modelAnswer:
          "Following the 1970s international oil price shocks, major Western economies experienced stagflation — simultaneous high inflation and rising unemployment. Simple postwar Keynesian demand management struggled to solve this dilemma because boosting aggregate demand via fiscal stimulus risked accelerating inflation further, while cutting demand worsened unemployment. Seizing on this failure, Monetarists led by Milton Friedman, free-market Austrian thinker Friedrich Hayek, and New Classical economists such as Robert Lucas argued that excessive monetary expansion causes inflation rather than lasting employment gains, and that activist state intervention creates policy distortions and time lags. They consequently revived laissez-faire thinking, prioritising strict control of the money supply to anchor inflation alongside market-based supply-side reforms including deregulation, privatisation, and lower taxes.",
        markScheme: [
          {
            point:
              "Defines 1970s stagflation accurately (simultaneous high inflation and high unemployment triggered by oil shocks).",
            keywords: ["oil price shocks", "simultaneous high inflation", "rising unemployment"],
          },
          {
            point:
              "Explains why simple Keynesian demand management struggled (fiscal stimulus worsened inflation while contraction deepened joblessness).",
            keywords: ["accelerating inflation", "dilemma", "aggregate demand"],
          },
          {
            point:
              "Explains the Monetarist / New Classical critique (excessive money expansion fuels inflation without permanent job gains; state intervention suffers distortions and lags).",
            keywords: ["monetary expansion", "distortions", "time lags", "lucas"],
          },
          {
            point:
              "Identifies their revived market-based policy package (strict money-supply control plus deregulation, privatisation, and lower taxes).",
            keywords: ["money supply", "deregulation", "privatisation", "lower taxes"],
          },
        ],
        hints: [
          "Define stagflation explicitly and explain the exact trade-off trap it posed for Keynesian demand stimulus.",
          "Include both the monetary side (Friedman) and the market-based supply-side reforms (deregulation, privatisation, lower taxes).",
        ],
        commonError:
          "Defining stagflation merely as 'high unemployment' without mentioning simultaneous high inflation, or claiming Monetarists favoured expanding the money supply rapidly.",
      },
      {
        id: "1-intro-economics-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "evolution-economic-thought",
        marks: 6,
        markbands: BANDS_6,
        question:
          "Analyse how **Behavioural Economics** distinguishes **bounded rationality**, **bounded self-control**, and **bounded selfishness** from classical *Homo economicus*, and evaluate the effectiveness of a real-world **nudge** such as the UK's 2012 automatic pension enrolment. [6 marks]",
        modelAnswer:
          "Traditional classical models portray consumers as Homo economicus — perfectly rational, self-interested utility maximisers with unlimited calculation ability and iron willpower. Twenty-first-century Behavioural Economics (pioneered by Kahneman, Tversky, and Thaler) replaces this ideal with three empirical limits. Bounded rationality recognises that limited time, information, and cognitive capacity push people toward heuristics and biases like anchoring or framing. Bounded self-control captures willpower failures and present bias that cause individuals to procrastinate on long-term goals like saving for retirement. Bounded selfishness acknowledges that real people value fairness, reciprocity, and altruism rather than narrow personal gain alone.\n\nGovernments apply these insights through choice architecture and nudges that preserve freedom of choice. In 2012, the UK switched workplace pensions from opt-in to automatic opt-out enrolment, harnessing status-quo bias to overcome bounded self-control and lifting participation from roughly 55% to about 88% at low fiscal cost without coercing workers.\n\nNevertheless, nudges face meaningful evaluative limits: default rates may still be set too low for adequate retirement income, some critics question the paternalistic ethics of steering choices, and gentle nudges cannot solve large structural market failures such as industrial carbon pollution — where traditional price incentives (carbon taxes) and binding legal regulations remain indispensable.",
        markScheme: [
          {
            point:
              "Contrasts Behavioural Economics against classical Homo economicus (perfectly rational, purely self-interested utility maximiser).",
            keywords: ["utility maximisers", "kahneman", "tversky", "thaler"],
          },
          {
            point:
              "Explains bounded rationality (cognitive/information limits leading to heuristics and biases such as anchoring or framing).",
            keywords: ["heuristics", "anchoring", "framing", "cognitive capacity"],
          },
          {
            point:
              "Explains bounded self-control (willpower limits/present bias causing procrastination on saving) and bounded selfishness (altruism and fairness norms).",
            keywords: ["present bias", "procrastinate", "altruism", "reciprocity"],
          },
          {
            point:
              "Explains choice architecture / opt-out pension nudge in the UK (2012) raising participation from ~55% to about 88% while preserving freedom of choice.",
            keywords: ["choice architecture", "opt-out", "55%", "88%"],
          },
          {
            point:
              "Evaluates limitations of nudges (e.g. default savings rates still too low, ethical concerns over paternalism).",
            keywords: ["paternalistic", "too low", "default rates"],
          },
          {
            point:
              "Concludes with balanced synthesis: nudges work well for everyday inertia but must be complemented by price incentives and binding laws for major externalities.",
            keywords: ["price incentives", "binding legal regulations", "carbon pollution"],
          },
        ],
        hints: [
          "Define all THREE 'bounded' dimensions explicitly against classical *Homo economicus*.",
          "Cite the UK 2012 auto-enrolment outcome (~55% → ~88%) and explain *which* bias it harnessed.",
          "Evaluate both the low-cost liberty strength of nudges and where taxes/regulations are still required.",
        ],
        commonError:
          "Describing only cognitive biases while skipping bounded self-control and bounded selfishness, or claiming nudges completely replace taxes and legislation.",
      },
      {
        id: "1-intro-economics-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Examine",
        guideRef: "evolution-economic-thought",
        marks: 6,
        markbands: BANDS_6,
        question:
          "Using real-world examples (such as **Amsterdam's circular city strategy** and **modular electronics / EU Right-to-Repair**), examine how transitioning from a **linear** to a **circular economy** addresses the IB Key Concepts of **sustainability** and **change**, while evaluating two practical barriers to transition. [6 marks]",
        modelAnswer:
          "The traditional linear industrial model follows a 'take–make–dispose' path that extracts finite virgin materials, manufactures short-lived products, and dumps them into landfills — accelerating ecological depletion. A circular economy fundamentally reshapes production into closed loops that design out waste through durable design, sharing, repair, remanufacturing, and material recovery. This directly advances **sustainability** by keeping resource use within planetary ecological ceilings so future generations inherit intact natural capital, while illustrating **change** as economies restructure entire supply chains, regulations, and consumer habits over decades.\n\nReal-world pioneers demonstrate this transition in practice: Amsterdam adopted Kate Raworth's Doughnut framework in 2020, committing to halve raw-material consumption by 2030 and achieve 100% circularity by 2050 alongside affordable housing; similarly, Fairphone builds modular smartphones with replaceable components, reinforced by European Right-to-Repair directives extending product lifespans and recovering scarce rare-earth metals.\n\nYet two major practical barriers slow widespread adoption. First, high upfront R&D and retooling costs create short-run opportunity costs and higher retail prices, making circular goods harder to afford for lower-income households (an equity tension). Second, because global supply chains are deeply interdependent, unilateral national recycling rules face free-riding and competitiveness pressures unless international standards and clear carbon/waste pricing align firms' profit incentives with circular design.",
        markScheme: [
          {
            point:
              "Contrasts linear 'take–make–dispose' extraction/landfill waste with closed-loop circular design (repair, reuse, remanufacturing, recycling).",
            keywords: ["take-make-dispose", "closed loops", "remanufacturing", "landfills"],
          },
          {
            point:
              "Links the circular model explicitly to the IB Key Concepts of sustainability (protecting natural capital/future generations) and change (long-run structural transformation).",
            keywords: ["future generations", "natural capital", "supply chains", "restructure"],
          },
          {
            point:
              "Applies Amsterdam's 2020 strategy accurately (halving virgin materials by 2030, 100% circular by 2050 alongside social foundations).",
            keywords: ["2030", "2050", "raw-material", "doughnut"],
          },
          {
            point:
              "Applies modular electronics / EU Right-to-Repair accurately (Fairphone replaceable parts, extending lifespans, recovering rare-earth metals).",
            keywords: ["fairphone", "rare-earth", "lifespans", "replaceable"],
          },
          {
            point:
              "Evaluates a first barrier (high upfront retooling/R&D costs raising prices and creating equity burdens for low-income buyers).",
            keywords: ["upfront", "retooling", "lower-income", "equity tension"],
          },
          {
            point:
              "Evaluates a second barrier (global supply-chain interdependence, competitiveness/free-riding risks requiring coordinated international rules or pricing).",
            keywords: ["interdependent", "free-riding", "competitiveness", "international standards"],
          },
        ],
        hints: [
          "Contrast 'take–make–dispose' sharply against closed-loop repair, reuse, and remanufacturing.",
          "Include specific details from both real-world cases (Amsterdam 2030/2050; Fairphone & rare-earth recovery).",
          "Evaluate two concrete economic obstacles — such as upfront cost/equity tensions and global supply-chain coordination.",
        ],
        commonError:
          "Treating the circular economy as 'just recycling bins at home' instead of upstream durable/modular design, or failing to evaluate economic transition barriers.",
      },
    ],
  },
];
