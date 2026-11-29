import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // MCQ PAPER 1 — Core Trade, Protection & Integration (SL/HL)
  // answerIndex spread: 0×4, 1×4, 2×4, 3×3
  // =========================================================================
  {
    id: "4a-trade-integration-m1",
    title: "MCQ Paper 1 — Core Trade, Protection & Integration (SL/HL)",
    questions: [
      {
        id: "4a-trade-integration-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Why is access to international export markets especially critical for firms operating in small open economies such as Singapore or New Zealand?",
        options: [
          "Exporting guarantees fixed exchange rates against major global reserve currencies",
          "Foreign demand eliminates the need for domestic firms to invest in capital equipment",
          "Selling to larger global markets allows firms to exploit economies of scale and lower LRAC",
          "International trade prevents domestic wages from rising above foreign wage levels",
        ],
        answerIndex: 2,
        hints: [
          "Think about average production costs when a domestic market has only a few million consumers.",
          "How does larger production scale affect a firm's long-run average cost (LRAC) curve?",
        ],
        explanation:
          "Small domestic markets limit production runs, leaving firms stuck on the downward-sloping portion of their LRAC curve. Exporting to global markets expands output so firms achieve economies of scale and lower unit costs. Free trade neither fixes exchange rates nor eliminates capital investment.",
      },
      {
        id: "4a-trade-integration-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "trade-protection-diagrams",
        question:
          "In a small open economy importing rice at the world price `P_w`, what is the immediate diagrammatic effect of imposing a specific import tariff?",
        options: [
          "The horizontal world supply curve shifts vertically upwards to `P_w + tariff`",
          "The domestic supply curve shifts rightwards while consumer price stays at `P_w`",
          "The domestic demand curve shifts leftwards while world price falls below `P_w`",
          "The horizontal world supply curve pivots downwards as foreign exporters cut costs",
        ],
        answerIndex: 0,
        hints: [
          "A small country is a price taker, so `S_world` is horizontal.",
          "A specific tax per imported unit adds a constant dollar amount to the price of every imported unit.",
        ],
        explanation:
          "Because a small country faces a perfectly elastic world supply at `P_w`, a specific tariff `t` shifts `S_world` vertically upwards to `S_world + tariff` at price `P_w + t`. Shifting domestic supply rightwards while keeping price at `P_w` describes a domestic production subsidy, not a tariff.",
      },
      {
        id: "4a-trade-integration-m1-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "trade-protection-diagrams",
        question:
          "Which stakeholder group clearly **gains** economic surplus when a government imposes an import tariff on foreign textiles?",
        options: [
          "Domestic textile consumers purchasing garments at retail stores",
          "Foreign textile exporters selling into the protected market",
          "Domestic clothing retailers relying on imported fabric inputs",
          "Domestic textile producers receiving a higher price and expanding output",
        ],
        answerIndex: 3,
        hints: [
          "Trace the higher domestic price `P_w + t` on the domestic supply curve.",
          "Who sells more units at a higher price after the tariff is imposed?",
        ],
        explanation:
          "Domestic producers in the protected textile industry receive a higher price (`P_w + t`) and expand output from `Q_1` to `Q_3`, increasing domestic producer surplus. Consumers, downstream retailers, and foreign exporters all lose.",
      },
      {
        id: "4a-trade-integration-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "trade-protection-diagrams",
        question:
          "How does a **domestic production subsidy** differ fundamentally from an **import tariff** in a small importing economy?",
        options: [
          "A production subsidy raises domestic consumer prices higher than an equivalent tariff",
          "A production subsidy leaves the domestic price at `P_w`, causing zero consumption DWL",
          "A production subsidy generates customs tax revenue for the domestic government budget",
          "A production subsidy eliminates all production inefficiency in the protected domestic industry",
        ],
        answerIndex: 1,
        hints: [
          "Does a domestic production subsidy tax imports entering the border?",
          "If foreign suppliers can still sell freely at `P_w`, what price do domestic consumers pay?",
        ],
        explanation:
          "Under a domestic production subsidy, tariff-free imports remain available at `P_w`, so consumers continue paying `P_w` and consuming `Q_2` — avoiding any loss of consumer surplus or consumption DWL. However, the subsidy still creates production DWL and costs government budget expenditure rather than raising revenue.",
      },
      {
        id: "4a-trade-integration-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "trade-protection-diagrams",
        question:
          "Why does an **import quota** typically impose a different fiscal impact on the importing government compared with an equivalent **import tariff**?",
        options: [
          "A quota lowers domestic market prices whereas a tariff raises domestic prices",
          "A quota generates windfall rents for licence holders rather than automatic tax revenue",
          "A quota requires direct per-unit budget transfers to every domestic producer",
          "A quota prevents domestic producers from expanding output when prices increase",
        ],
        answerIndex: 1,
        hints: [
          "Compare the middle rectangle `(Q_4 − Q_3) × ΔP` on a tariff diagram vs a quota diagram.",
          "Unless the government auctions import licences competitively, who collects that price gap?",
        ],
        explanation:
          "While a tariff channels `(Q_4 − Q_3) × t` directly to the treasury as tax revenue, a physical quota creates quota rents `(Q_4 − Q_3)(P_q − P_w)` captured by whoever holds the import licences (often foreign exporters or privileged domestic importers), yielding zero government revenue unless licences are auctioned.",
      },
      {
        id: "4a-trade-integration-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "trade-protection-diagrams",
        question:
          "A government suddenly requires every imported electric bicycle to pass a lengthy, country-specific safety inspection at a single port, delaying shipments by six months. What type of trade barrier is this?",
        options: [
          "An ad valorem import tariff levied at the customs border",
          "A domestic production subsidy lowering local manufacturers' unit costs",
          "An administrative (non-tariff) barrier using regulatory red tape",
          "A voluntary export restraint negotiated through a monetary union",
        ],
        answerIndex: 2,
        hints: [
          "Is there an explicit tax rate or a numerical unit ceiling announced here?",
          "Look for regulatory procedures and customs delays used to discourage imports.",
        ],
        explanation:
          "Using slow inspections, narrow port entry, and idiosyncratic standards to raise compliance costs and restrict imports is a classic administrative (non-tariff) barrier. It neither collects tariff revenue nor sets an explicit unit quota.",
      },
      {
        id: "4a-trade-integration-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "arguments-for-against-protection",
        question:
          "What is the core economic rationale behind the **infant industry argument** for temporary trade protection?",
        options: [
          "New domestic industries need time to expand output and achieve economies of scale until LRAC falls below `P_w`",
          "Established mature industries require permanent subsidies to guarantee stable abnormal monopoly profits",
          "Protecting labour-intensive sectors prevents domestic consumers from buying cheaper imported food",
          "High import tariffs automatically force foreign competitors to share proprietary patents free of charge",
        ],
        answerIndex: 0,
        hints: [
          "Think about why a young domestic firm initially has average costs above the world price `P_w`.",
          "How does scaling up output move the firm along its LRAC curve?",
        ],
        explanation:
          "The infant industry argument justifies temporary protection so emerging firms can gain experience, scale up output, and slide down their LRAC curve until unit costs fall below the world price `P_w` — building dynamic comparative advantage. Once mature, protection should be removed.",
      },
      {
        id: "4a-trade-integration-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Define",
        guideRef: "arguments-for-against-protection",
        question:
          "In international trade economics, what specifically constitutes **dumping**?",
        options: [
          "Imposing a higher common external tariff on non-members of a customs union",
          "Redirecting raw-material exports through a low-tariff member of a free trade area",
          "Refusing to ratify multilateral agricultural reductions during a WTO round",
          "Exporting a good to a foreign market at a price below its cost of production",
        ],
        answerIndex: 3,
        hints: [
          "Focus on the relationship between the export price and the firm's unit production cost (or home price).",
          "Why does the WTO permit targeted anti-dumping tariffs when injury is proven?",
        ],
        explanation:
          "Dumping occurs when firms sell exports below their cost of production (or below their home-market price), potentially driving domestic producers out of business. Redirecting goods through low-tariff FTA members is trade deflection, not dumping.",
      },
      {
        id: "4a-trade-integration-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "arguments-for-against-protection",
        question:
          "Why is imposing heavy tariffs on imported industrial inputs such as steel and aluminium likely to harm a country's own manufacturing exports?",
        options: [
          "Higher steel tariffs force the central bank to immediately appreciate the domestic currency",
          "Domestic steelmakers automatically stop supplying local manufacturers once tariffs rise",
          "Elevated raw-material costs raise domestic firms' costs of production, reducing export competitiveness",
          "WTO rules prohibit countries with steel tariffs from exporting finished consumer goods",
        ],
        answerIndex: 2,
        hints: [
          "Remember that steel and aluminium are intermediate inputs for automakers, builders, and machinery exporters.",
          "What happens to downstream firms' SRAS and unit prices when input costs surge?",
        ],
        explanation:
          "Tariffs on intermediate inputs raise production costs for downstream manufacturers (shifting their supply/SRAS curves leftwards). Higher domestic unit costs make finished exports less price-competitive on global markets and can destroy more downstream jobs than are saved upstream.",
      },
      {
        id: "4a-trade-integration-m1-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "economic-integration-wto",
        question:
          "What single defining feature distinguishes a **Customs Union** from a **Free Trade Area (FTA)**?",
        options: [
          "Complete elimination of tariffs on goods traded between member states",
          "Adoption of a Common External Tariff (CET) applied uniformly to non-members",
          "Unrestricted cross-border mobility of workers and financial capital between members",
          "Replacement of national currencies with one shared currency and central bank",
        ],
        answerIndex: 1,
        hints: [
          "Both an FTA and a Customs Union already abolish internal tariffs.",
          "How do members treat imports arriving from *outside* the trading bloc?",
        ],
        explanation:
          "Both FTAs and Customs Unions abolish internal tariffs, but FTA members set independent tariffs on outsiders (requiring rules of origin), whereas a Customs Union establishes a Common External Tariff (CET). Free factor mobility defines a Common Market; a single currency defines a Monetary Union.",
      },
      {
        id: "4a-trade-integration-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "economic-integration-wto",
        question:
          "Which stage of economic integration adds **free movement of labour and capital** on top of zero internal tariffs and a Common External Tariff?",
        options: [
          "A Common Market (Single Market)",
          "A Preferential Trade Area (PTA)",
          "A Free Trade Area (FTA)",
          "A Bilateral Trade Agreement",
        ],
        answerIndex: 0,
        hints: [
          "Recall the cumulative ladder: PTA → FTA → Customs Union → ___ → Monetary Union.",
          "Think of the European Union's 'four freedoms': goods, services, capital, and people.",
        ],
        explanation:
          "A Common Market builds directly on a Customs Union by removing barriers to the free movement of factors of production — labour and capital — across member borders, alongside harmonised product regulations (as in the EU Single Market).",
      },
      {
        id: "4a-trade-integration-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "With identical resources, **Country A** can produce at most **60 tonnes of rice** OR **30 bolts of cloth**, while **Country B** can produce at most **40 tonnes of rice** OR **10 bolts of cloth**. Which statement is correct?",
        options: [
          "Country A has a comparative advantage in both rice and cloth production",
          "Country B has an absolute advantage in rice and a comparative advantage in cloth",
          "Neither country can benefit from trade because Country A outproduces Country B in both goods",
          "Country A has a comparative advantage in cloth, while Country B has a comparative advantage in rice",
        ],
        answerIndex: 3,
        hints: [
          "Compute each country's opportunity cost of 1 bolt of cloth using 'Other Over This' (`Rice / Cloth`).",
          "Country A gives up {{60/30}} = 2 tonnes of rice per cloth; Country B gives up {{40/10}} = 4 tonnes of rice per cloth.",
        ],
        explanation:
          "Country A's opportunity cost of 1 cloth is `60/30 = 2` rice, lower than Country B's `40/10 = 4` rice — so Country A has comparative advantage in cloth. Conversely, Country B's opportunity cost of 1 rice is `10/40 = 0.25` cloth, lower than Country A's `30/60 = 0.5` cloth — so Country B has comparative advantage in rice despite lacking absolute advantage in either good.",
      },
      {
        id: "4a-trade-integration-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "economic-integration-wto",
        question:
          "Which major economic disadvantage do member countries accept upon joining a **Monetary Union** such as the Eurozone?",
        options: [
          "Loss of independent national monetary policy and ability to adjust their own exchange rate",
          "Mandatory reintroduction of tariffs on manufactured imports from partner countries",
          "Increased currency-conversion transaction costs when trading with fellow union members",
          "Prohibition against trading with any country located outside the monetary union",
        ],
        answerIndex: 0,
        hints: [
          "Who sets the base interest rate for all Eurozone countries?",
          "If Greece enters a deep recession while Germany booms, can Greece cut its own interest rate or devalue its currency?",
        ],
        explanation:
          "Monetary union members share one currency and one central bank (such as the ECB), surrendering national control over interest rates and exchange-rate depreciation. This leaves individual members vulnerable to asymmetric economic shocks.",
      },
      {
        id: "4a-trade-integration-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "economic-integration-wto",
        question:
          "Which principle lies at the heart of the **World Trade Organization's (WTO)** multilateral rules, requiring a member to extend any tariff reduction granted to one trading partner equally to all other WTO members (outside permitted trading blocs)?",
        options: [
          "The Common External Tariff (CET) harmonisation requirement",
          "The infant-industry dynamic comparative advantage exemption",
          "The Most-Favoured-Nation (MFN) non-discrimination principle",
          "The voluntary export restraint quota allocation principle",
        ],
        answerIndex: 2,
        hints: [
          "This three-word principle ensures trade liberalisation is multilateral and non-discriminatory.",
          "Its initials are MFN.",
        ],
        explanation:
          "The Most-Favoured-Nation (MFN) clause prohibits WTO members from discriminating between trading partners: lowering a tariff for one WTO member requires extending the same rate to all other WTO members (with formal exceptions for regional trading blocs and special developing-country preferences).",
      },
      {
        id: "4a-trade-integration-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "arguments-for-against-protection",
        question:
          "Why do many low-income developing countries continue to rely on **import tariffs** despite the efficiency losses identified by trade theory?",
        options: [
          "Import tariffs completely eliminate domestic inflation during rapid economic growth",
          "Customs duties at borders are cheaper and easier to collect than broad income taxes where informal markets are large",
          "WTO agreements legally mandate high import tariffs for all developing-country members",
          "Import tariffs automatically create domestic production subsidies without costing consumers anything",
        ],
        answerIndex: 1,
        hints: [
          "Think about tax-collection capacity when a large share of employment is informal and cash-based.",
          "How easily can a government monitor physical goods arriving at a handful of seaports?",
        ],
        explanation:
          "In developing economies with large informal sectors and limited tax-administration capacity, levying tariffs at borders and ports provides an administratively straightforward, reliable source of government fiscal revenue to fund public services, despite the accompanying deadweight loss.",
      },
      {
        id: "4a-trade-integration-m1-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "How does opening an economy to international trade simultaneously stimulate both Aggregate Demand (AD) and Long-Run Aggregate Supply (LRAS)?",
        options: [
          "Higher import spending lowers AD while protective tariff barriers expand domestic LRAS",
          "Fixed exchange rates eliminate price inflation while reducing capital-goods imports",
          "Export surpluses permanently cut household consumption and shrink domestic labour supply",
          "Rising net exports (`X − M`) boost AD while imported capital goods and R&D shift LRAS right",
        ],
        answerIndex: 3,
        hints: [
          "Recall the expenditure components of AD (`C + I + G + (X − M)`) and the determinants of productive capacity (LRAS).",
          "How do imported machinery and global competitive innovation alter a nation's long-run output ceiling?",
        ],
        explanation:
          "Stronger net exports (`X − M`) inject demand into the economy, shifting AD rightwards in the short run, while importing advanced capital machinery, scarce inputs, and embedded technology raises productivity and shifts LRAS rightwards. A common trap is assuming trade only boosts AD via exports while ignoring supply-side technology transfer from imports.",
      },
      {
        id: "4a-trade-integration-m1-q17",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "trade-protection-diagrams",
        question:
          "When a small closed economy opens to free trade and faces a horizontal world price `P_w` strictly below its domestic autarky equilibrium price `P_autarky`, what happens in the domestic market?",
        options: [
          "Domestic price falls to `P_w`, local production contracts to `Q_1`, and domestic consumption expands to `Q_2`",
          "Domestic price remains at `P_autarky` while foreign suppliers export zero units into the local market",
          "Domestic price falls to `P_w`, local production expands to `Q_2`, and domestic consumption contracts to `Q_1`",
          "Domestic price rises above `P_autarky` as overseas buyers outbid local households for scarce domestic output",
        ],
        answerIndex: 0,
        hints: [
          "Trace along `S_dom` and `D_dom` when the prevailing market price drops from `P_autarky` down to `P_w`.",
          "At a lower price, do domestic producers supply more or less, and do domestic buyers demand more or less?",
        ],
        explanation:
          "Opening to free trade at `P_w < P_autarky` pulls the domestic price down to `P_w`. Moving down the domestic supply curve shrinks local output to `Q_1`, while moving down the domestic demand curve expands consumption to `Q_2`, with imports filling the gap `Q_2 − Q_1`. Students often swap `Q_1` and `Q_2` or mistakenly claim domestic output rises when price falls.",
      },
      {
        id: "4a-trade-integration-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        question:
          "Which statement accurately captures both the legitimate case and the primary risk of the **national security argument** for trade protection?",
        options: [
          "It removes all deadweight welfare loss by forcing retail consumer prices below global world levels",
          "It applies solely to staple agricultural crops and is strictly banned under World Trade Organization rules",
          "It preserves vital defence or energy capacity during crises, yet domestic lobbies often abuse the 'strategic' label",
          "It guarantees full domestic employment without raising intermediate input costs for downstream manufacturers",
        ],
        answerIndex: 2,
        hints: [
          "Consider why nations want domestic semiconductors, energy, or defence gear during wars or pandemics.",
          "Think about how politically connected industries (such as footwear or sugar) might misuse this justification.",
        ],
        explanation:
          "Maintaining domestic production in defence hardware, semiconductors, energy, or staple food reduces vulnerability to wartime blockades or sanctions. However, politically influential lobbies routinely stretch the 'strategic' label to ordinary goods like footwear or sugar to win costly shields — a classic trap is assuming national-security tariffs carry zero deadweight loss.",
      },
      {
        id: "4a-trade-integration-m1-q19",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "economic-integration-wto",
        question:
          "How does a **Preferential Trade Area (PTA)** differ from a full **Free Trade Area (FTA)** on the economic integration ladder?",
        options: [
          "A PTA adopts a Common External Tariff, whereas an FTA keeps independent external tariffs on outsiders",
          "A PTA reduces tariffs only on selected goods between members, whereas an FTA abolishes tariffs on most goods",
          "A PTA permits free cross-border labour migration, whereas an FTA restricts worker movement across borders",
          "A PTA introduces a shared regional central bank, whereas an FTA retains independent national currencies",
        ],
        answerIndex: 1,
        hints: [
          "Compare Stage 1 (PTA) and Stage 2 (FTA) of the cumulative integration ladder.",
          "Does a PTA remove tariffs completely across almost all products, or only lower them on selected items?",
        ],
        explanation:
          "A Preferential Trade Area (PTA) is the shallowest stage of integration, granting reduced (not necessarily zero) tariffs on selected goods among members while keeping independent external tariffs. A Free Trade Area (FTA) goes further by removing tariffs and quotas on most internal trade. Students frequently confuse a PTA's partial cuts with a Customs Union's Common External Tariff.",
      },
      {
        id: "4a-trade-integration-m1-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "economic-integration-wto",
        question:
          "When the **World Trade Organization (WTO)** succeeded GATT in 1995, which expanded mandate distinguished its multilateral framework?",
        options: [
          "Replacing independent national central banks with one global currency and single policy rate",
          "Imposing a uniform Common External Tariff on every member economy across all continents",
          "Outlawing all regional free trade agreements and customs unions between neighbouring states",
          "Administering rules on goods, services (GATS), and intellectual property (TRIPS) plus formal dispute panels",
        ],
        answerIndex: 3,
        hints: [
          "GATT (1947) focused primarily on tariff cuts for physical merchandise goods.",
          "Recall the new agreements (GATS and TRIPS) and dispute-settlement mechanism brought under the WTO in 1995.",
        ],
        explanation:
          "Established in 1995 to succeed GATT (1947), the WTO broadened multilateral trade governance beyond physical goods to include trade in services (GATS) and intellectual property rights (TRIPS), alongside formal dispute-resolution panels and trade-policy monitoring. A common misconception is thinking the WTO sets a Common External Tariff or forbids regional trading blocs.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 2 — Diagrams, Stakeholder Welfare & Trading Blocs
  // answerIndex spread: 0×4, 1×4, 2×3, 3×4
  // =========================================================================
  {
    id: "4a-trade-integration-m2",
    title: "MCQ Paper 2 — Diagrams, Stakeholder Welfare & Trading Blocs",
    questions: [
      {
        id: "4a-trade-integration-m2-q01",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        question:
          "On a standard small-country tariff diagram, why is the **left-hand deadweight welfare-loss triangle** (between `Q_1` and `Q_3`) labelled **production inefficiency**?",
        options: [
          "Because foreign exporters are forced to dump surplus inventory below marginal cost",
          "Because consumers stop purchasing units whose marginal benefit exceeded the world price",
          "Because the domestic government spends tariff revenue on unproductive bureaucracies",
          "Because higher-cost domestic producers replace lower-cost foreign suppliers for units `Q_1` to `Q_3`",
        ],
        answerIndex: 3,
        hints: [
          "Look at the height of the domestic supply curve `S_dom` relative to `P_w` between `Q_1` and `Q_3`.",
          "Domestic marginal cost sits strictly above the world price `P_w` over that output range.",
        ],
        explanation:
          "Between `Q_1` and `Q_3`, domestic firms' marginal cost (`S_dom`) exceeds the world price `P_w`. Shifting production from efficient foreign suppliers (cost `P_w`) to higher-cost domestic producers wastes scarce domestic resources equal to the triangle area `{{1/2}}(Q_3 − Q_1)t`.",
      },
      {
        id: "4a-trade-integration-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        question:
          "On the same small-country tariff diagram, what causes the **right-hand deadweight welfare-loss triangle** (between `Q_4` and `Q_2`)?",
        options: [
          "Domestic firms face rising marginal costs as they expand into international export markets",
          "Domestic consumers priced out by `P_w + t` valued those foregone units above the world price `P_w`",
          "Foreign exporters receive quota rents that leak out of the domestic circular flow of income",
          "Government tax collectors fail to record imports arriving through neighbouring FTA states",
        ],
        answerIndex: 1,
        hints: [
          "Compare the domestic demand curve (`MB`) against `P_w` for units between `Q_4` and `Q_2`.",
          "Who loses surplus without anyone else capturing it as profit or tax revenue?",
        ],
        explanation:
          "For every unit between `Q_4` and `Q_2`, consumers' willingness to pay (`D_dom`) lies above the true social cost of importing (`P_w`), yet below the tariff-inflated price `P_w + t`. Blocking these mutually beneficial trades destroys consumer surplus that no domestic producer or government captures.",
      },
      {
        id: "4a-trade-integration-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        question:
          "Why does a country imposing a **tariff** on an essential staple such as rice or cooking oil create a **regressive** distributional impact?",
        options: [
          "Lower-income households spend a higher proportion of their income on basic staples than wealthier households",
          "Wealthier households are legally exempt from paying border duties on imported food products",
          "Tariffs reduce nominal food prices only in high-income metropolitan regions",
          "Domestic agricultural producers automatically pay all tariff costs out of their fixed land rents",
        ],
        answerIndex: 0,
        hints: [
          "Recall the definition of a regressive tax from Unit 3A.",
          "How does a flat dollar increase in rice prices compare as a percentage of income for poor vs rich families?",
        ],
        explanation:
          "A tariff raises the retail price of everyday staples uniformly for everyone. Because low-income households devote a far larger share of their budget to food and necessities, the tariff takes a higher percentage of their income than of high-income households' income — making it regressive.",
      },
      {
        id: "4a-trade-integration-m2-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "economic-integration-wto",
        question:
          "Why must member states of a **Free Trade Area (FTA)** such as USMCA enforce strict **rules of origin** at internal borders?",
        options: [
          "To prevent member central banks from issuing competing fiat currencies",
          "To ensure workers migrating between member countries hold identical university degrees",
          "To stop non-member exporters routing goods through the lowest-tariff FTA member to evade higher tariffs elsewhere",
          "To force all member countries to adopt the exact same Common External Tariff rate",
        ],
        answerIndex: 2,
        hints: [
          "In an FTA, Member X might charge a 2% external tariff on Chinese electronics while Member Y charges 25%.",
          "Without border checks on where goods were actually made, what would exporters do?",
        ],
        explanation:
          "Because FTA members retain independent external tariffs, exporters from non-member countries would engage in 'trade deflection' — shipping goods into the lowest-tariff member and re-exporting them duty-free into higher-tariff members. Rules of origin verify sufficient regional content, adding administrative costs that Customs Unions avoid via a CET.",
      },
      {
        id: "4a-trade-integration-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "At a free-trade world price of **$10**, domestic firms supply **20 thousand units** and domestic consumers demand **80 thousand units**. After a **$4 per-unit tariff** raises the domestic price to **$14**, domestic supply rises to **35 thousand units** and domestic demand falls to **65 thousand units**. What is the government's tariff revenue?",
        options: [
          "$240 thousand",
          "$140 thousand",
          "$260 thousand",
          "$120 thousand",
        ],
        answerIndex: 3,
        hints: [
          "Tariff revenue is collected ONLY on post-tariff imports (`Q_4 − Q_3`), NOT pre-tariff imports.",
          "Post-tariff imports = `65,000 − 35,000 = 30,000` units; multiply by the `$4` tariff.",
        ],
        explanation:
          "Post-tariff imports equal `Q_4 − Q_3 = 65,000 − 35,000 = 30,000` units. Multiplying by the `$4` specific tariff gives `$120,000` (`$120 thousand`). Multiplying pre-tariff imports (`60k`) by `$4` erroneously gives `$240 thousand`.",
      },
      {
        id: "4a-trade-integration-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        question:
          "Which risk represents the strongest economic criticism of real-world **infant industry protection**?",
        options: [
          "Governments struggle to pick genuine future winners, and sheltered firms lobby to keep protection permanently",
          "Temporary tariffs immediately collapse domestic output below its free-trade level",
          "Protected domestic firms instantly cut consumer prices below the world price `P_w`",
          "Infant industry tariffs automatically convert a country into a monetary union",
        ],
        answerIndex: 0,
        hints: [
          "Think about government failure, imperfect information, and political lobbying.",
          "What happens to an infant firm's incentive to cut costs if it expects protection to be renewed indefinitely?",
        ],
        explanation:
          "In practice, governments face severe information problems trying to predict which nascent sectors will achieve dynamic comparative advantage. Protected firms often become X-inefficient ('perpetual infants') and lobby politically to maintain tariffs long after protection should have ended.",
      },
      {
        id: "4a-trade-integration-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "economic-integration-wto",
        question:
          "During the 2010–2015 Eurozone crisis, why was Greece unable to use traditional macroeconomic expenditure-switching policy to restore export competitiveness quickly?",
        options: [
          "EU Single Market rules prohibited Greek firms from selling services to non-EU buyers",
          "Sharing the euro prevented Greece from independently depreciating its currency or cutting national interest rates",
          "The World Trade Organization imposed an embargo on Greek agricultural and tourism exports",
          "Greece maintained a floating national currency that appreciated continuously against the euro",
        ],
        answerIndex: 1,
        hints: [
          "How does a country with its own floating currency adjust during a severe recession and current-account deficit?",
          "Which two macroeconomic policy levers are surrendered inside a monetary union?",
        ],
        explanation:
          "Inside the Eurozone monetary union, Greece could neither lower a national base interest rate (set by the ECB for the entire bloc) nor allow a national currency to depreciate to make exports cheaper. Instead, adjustment required painful fiscal austerity and prolonged internal wage/price deflation.",
      },
      {
        id: "4a-trade-integration-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        question:
          "Under an **import quota**, when will the **domestic country's** overall welfare loss be *greater* than under an equivalent tariff producing the exact same domestic price `P_q`?",
        options: [
          "When the domestic government auctions all import quota licences competitively to domestic banks",
          "When domestic supply is perfectly inelastic so domestic output remains fixed at `Q_1`",
          "When the quota forces domestic consumers to pay less than the free-trade world price `P_w`",
          "When quota licences are allocated free of charge to foreign exporters, transferring quota rents abroad",
        ],
        answerIndex: 3,
        hints: [
          "Under a tariff, the middle rectangle `(Q_4 − Q_3) × ΔP` stays inside the domestic economy as government revenue.",
          "What happens to national welfare if that rectangle instead flows to foreign exporters?",
        ],
        explanation:
          "If import licences are given free to foreign exporters, foreign firms sell the restricted quota volume at the inflated domestic price `P_q` and capture the entire quota rent `(Q_4 − Q_3)(P_q − P_w)`. Because that rectangle leaks abroad instead of staying as domestic tax revenue, the importing nation's net welfare loss exceeds that of an equivalent tariff.",
      },
      {
        id: "4a-trade-integration-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "economic-integration-wto",
        question:
          "Which institutional weakness has most severely undermined the **WTO's** ability to enforce binding trade rulings since December 2019?",
        options: [
          "The complete abolition of the Most-Favoured-Nation clause from WTO treaties",
          "Paralysis of the WTO Appellate Body due to blocked appointments of new judges",
          "Merger of the WTO with the European Central Bank to manage exchange rates",
          "Replacement of multilateral trade rules with mandatory global import quotas",
        ],
        answerIndex: 1,
        hints: [
          "When a country loses a WTO dispute panel, what happens if it appeals to a court without enough sitting judges?",
          "Recall the phenomenon known as 'appealing into the void'.",
        ],
        explanation:
          "Since December 2019, blocked appointments have left the WTO Appellate Body without the minimum three judges required to hear appeals. Losing countries can 'appeal into the void', freezing panel rulings indefinitely and weakening multilateral dispute enforcement.",
      },
      {
        id: "4a-trade-integration-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "economic-integration-wto",
        question:
          "Which situation is a clear example of **trade creation** following the formation of a Customs Union?",
        options: [
          "A member shifts coffee imports from a cheaper non-member to a higher-cost bloc partner because of the CET",
          "A member raises its external tariffs against all nations to protect declining domestic steel factories",
          "A member stops producing high-cost domestic shoes and instead imports cheaper shoes duty-free from a bloc partner",
          "Two non-member countries sign a bilateral agreement to restrict exports of raw minerals",
        ],
        answerIndex: 2,
        hints: [
          "Compare who produced the good *before* vs *after* joining the bloc.",
          "Trade creation replaces costly *domestic* output with cheaper *partner* output; trade diversion replaces cheaper *outsider* imports with costlier *partner* imports.",
        ],
        explanation:
          "Trade creation occurs when eliminating internal tariffs replaces inefficient, higher-cost domestic production with lower-cost imports from a more efficient bloc partner, improving resource allocation and lowering consumer prices.",
      },
      {
        id: "4a-trade-integration-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        question:
          "Why do developing economies frequently criticise strict environmental or phytosanitary import standards (such as carbon border adjustments) imposed by wealthy trading blocs?",
        options: [
          "Such standards can act as disguised non-tariff protection that disproportionately penalises poorer exporters lacking compliance technology",
          "Environmental import standards automatically lower tariffs on agricultural exports from developing nations",
          "Strict standards force wealthy consumers to pay prices strictly below global marginal production costs",
          "Phytosanitary rules eliminate all transport costs between developing exporters and European ports",
        ],
        answerIndex: 0,
        hints: [
          "Consider both the valid externality-correction goal and the compliance burden on low-income exporters.",
          "Could legitimate-sounding safety/green rules function like administrative barriers?",
        ],
        explanation:
          "While environmental and safety rules can correct negative externalities, developing exporters often lack the capital, testing laboratories, or low-carbon energy grids to certify compliance cheaply — meaning these rules can function as disguised protectionism excluding poorer nations from rich-country markets.",
      },
      {
        id: "4a-trade-integration-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "At the world price of **$50**, domestic solar-panel output is **40 thousand units** and domestic consumption is **90 thousand units**. The government grants domestic manufacturers a **$15 per-unit production subsidy**, expanding domestic output to **60 thousand units** while consumer price remains **$50**. What is total government subsidy expenditure?",
        options: [
          "$300 thousand",
          "$600 thousand",
          "$1,350 thousand",
          "$900 thousand",
        ],
        answerIndex: 3,
        hints: [
          "Does the government pay the $15 subsidy only on the *extra* 20,000 units, or on *every* domestically produced unit (`Q_3`)?",
          "Compute `Q_3 × s = 60,000 × $15`.",
        ],
        explanation:
          "A per-unit domestic production subsidy is paid on every unit produced domestically after the subsidy (`Q_3 = 60,000`), not just the expansion (`20,000`) or initial output (`40,000`). Total government expenditure is `60,000 × $15 = $900,000` (`$900 thousand`).",
      },
      {
        id: "4a-trade-integration-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "arguments-for-against-protection",
        question:
          "Why did the **Doha Development Round** of WTO multilateral trade negotiations stall repeatedly over two decades?",
        options: [
          "Developing countries demanded the immediate adoption of a single global currency",
          "High-income countries pushed to abolish all intellectual property rules worldwide",
          "Deadlock persisted over developed nations' farm subsidies and developing market access",
          "All WTO members voted to merge the WTO directly into the Mercosur Customs Union",
        ],
        answerIndex: 2,
        hints: [
          "Recall the core North–South conflict inside the WTO.",
          "Which heavily subsidised sector in the EU and US did developing agricultural exporters demand be opened?",
        ],
        explanation:
          "Because WTO rounds operate by consensus across 160+ members, Doha deadlocked over developed countries' reluctance to slash domestic agricultural subsidies and tariffs (such as the EU CAP and US farm subsidies) versus rich countries' push for deeper services, industrial tariff cuts, and IP rules in emerging markets.",
      },
      {
        id: "4a-trade-integration-m2-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        question:
          "When domestic demand for an imported good shifts rightwards **under an existing fixed import quota** (compared with an existing specific tariff), what happens to the domestic price and import volume?",
        options: [
          "Under a quota, import volume stays fixed at the ceiling so domestic price rises; under a tariff, domestic price stays at `P_w + t` and imports expand",
          "Under a quota, imports expand automatically at `P_w`; under a tariff, domestic price jumps vertically above `P_w + t`",
          "Under both policies, domestic price immediately falls back to the world price `P_w`",
          "Under a quota, government tax revenue doubles; under a tariff, tariff revenue drops to zero",
        ],
        answerIndex: 0,
        hints: [
          "Under a tariff, `S_world + t` is still perfectly elastic (horizontal) at `P_w + t`.",
          "Under a fixed physical quota, can extra imports enter when domestic demand grows?",
        ],
        explanation:
          "A tariff leaves supply perfectly elastic at `P_w + t`, so rising domestic demand is absorbed by additional imports at the unchanged price `P_w + t`. A fixed quota caps imports strictly, forcing any surge in domestic demand to drive the domestic price higher and inflate quota rents.",
      },
      {
        id: "4a-trade-integration-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Why do real-world economies rarely achieve **100% complete specialisation** as predicted by the basic linear-PPC comparative advantage model?",
        options: [
          "Because linear PPCs always have identical slopes across all countries in the real world",
          "Because resources are imperfectly adaptable across industries, causing increasing opportunity costs (concave PPCs) plus transport costs",
          "Because international trade automatically lowers total world output whenever two countries specialise",
          "Because WTO rules strictly cap every country's exports at 10% of its real GDP",
        ],
        answerIndex: 1,
        hints: [
          "Can a software engineer switch seamlessly into coffee farming at a constant trade-off?",
          "What shape does a realistic PPC have when factors of production are specialised?",
        ],
        explanation:
          "Because factors of production are not equally suited to all industries, opportunity costs increase as a country reallocates more resources into one sector (a bowed-out/concave PPC). Combined with transport costs and strategic diversification, specialisation stops before reaching 100%.",
      },
      {
        id: "4a-trade-integration-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        question:
          "On a small-country international trade diagram, how is a per-unit **domestic production subsidy** `s` correctly illustrated?",
        options: [
          "The horizontal `S_world` curve shifts vertically downwards to `P_w − s`, lowering consumer prices",
          "The horizontal `S_world` curve shifts vertically upwards to `P_w + s`, raising consumer prices",
          "The domestic supply curve `S_dom` shifts downwards/rightwards by `s`, while consumer price stays at `P_w`",
          "The domestic demand curve `D_dom` shifts leftwards until domestic output matches total consumption",
        ],
        answerIndex: 2,
        hints: [
          "Does the domestic government subsidise foreign producers, or only domestic producers?",
          "Which curve shifts when domestic producers' marginal costs fall by `s`, while imports remain freely available at `P_w`?",
        ],
        explanation:
          "A domestic production subsidy reduces local firms' marginal costs, shifting `S_dom` downwards/rightwards to `S_dom + subsidy` by the vertical distance `s`. Because foreign suppliers still enter tariff-free at `P_w`, the market price paid by consumers stays anchored at `P_w`. A major IB exam mistake is shifting `S_world` downwards and claiming consumer prices drop below `P_w`.",
      },
      {
        id: "4a-trade-integration-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "arguments-for-against-protection",
        question:
          "If an import tariff creates a net deadweight welfare loss for the importing nation as a whole, why do governments nevertheless frequently enact and keep tariffs in place?",
        options: [
          "Because individual domestic consumers gain more surplus than domestic producers lose under tariffs",
          "Because border tariffs consistently lift long-run GDP growth faster than open export-led trade",
          "Because World Trade Organization treaties reward governments financially for keeping tariffs high",
          "Because large benefits concentrate among a few lobbying firms, while losses spread thinly across millions of buyers",
        ],
        answerIndex: 3,
        hints: [
          "Compare the financial incentive of one protected steel firm versus one ordinary household shopper to lobby politicians.",
          "Think about the political-economy asymmetry of concentrated benefits versus dispersed costs.",
        ],
        explanation:
          "Trade protection exemplifies concentrated benefits versus dispersed costs: a handful of protected firms and unions gain millions of dollars and lobby politicians intensely, whereas millions of consumers each lose only a small sum and rarely organise to oppose the tariff. A common misconception is assuming tariffs persist because national consumer gains outweigh losses.",
      },
      {
        id: "4a-trade-integration-m2-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "economic-integration-wto",
        question:
          "Which pair of real-world regional trading blocs is classified as a **Customs Union** (zero internal tariffs plus a Common External Tariff, without a single currency)?",
        options: [
          "Mercosur and the Southern African Customs Union (SACU)",
          "USMCA and the Regional Comprehensive Economic Partnership (RCEP)",
          "The Eurozone monetary bloc and the European Central Bank",
          "The early ASEAN Preferential Trade Area and the Doha Round",
        ],
        answerIndex: 0,
        hints: [
          "Separate Free Trade Areas (like USMCA, ASEAN, and RCEP) from blocs that maintain a shared Common External Tariff.",
          "Check which pair sits specifically at Stage 3 of the integration ladder, below a Monetary Union.",
        ],
        explanation:
          "Mercosur (in South America) and the Southern African Customs Union (SACU) both abolish internal tariffs and apply a Common External Tariff (CET) against outsiders without adopting a single currency. Students often misclassify USMCA or RCEP as Customs Unions, even though they are Free Trade Areas with independent national external tariffs.",
      },
      {
        id: "4a-trade-integration-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "arguments-for-against-protection",
        question:
          "During a tit-for-tat tariff escalation between major economies (such as the 1930 Smoot–Hawley spiral or US–China tariffs), what combined macroeconomic threat emerges?",
        options: [
          "Global trade expands rapidly while cost-push inflation vanishes across every participating country",
          "Both SRAS and LRAS shift rightwards as domestic firms acquire cheaper tariff-free capital machinery",
          "Retaliatory counter-tariffs shrink export demand while pricier inputs push up costs, risking stagflation",
          "Customs revenue surpluses automatically eliminate structural unemployment across every export sector",
        ],
        answerIndex: 2,
        hints: [
          "Trace both sides of the AD/AS diagram during a trade war: how do retaliatory tariffs affect exports (AD), and how do import tariffs on inputs affect costs (SRAS)?",
          "Falling growth alongside rising prices has a specific macroeconomic name.",
        ],
        explanation:
          "In a trade war, foreign retaliatory tariffs depress export demand (shrinking global trade and weighing on AD), while tariffs on imported inputs and goods raise domestic production costs (shifting SRAS leftwards) — creating slower growth paired with higher inflation (stagflation). A common error is focusing solely on tariff revenue while overlooking retaliation and cost-push inflation.",
      },
      {
        id: "4a-trade-integration-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "economic-integration-wto",
        question:
          "Which combination correctly identifies major economic **advantages** for countries adopting a single currency inside a **Monetary Union** such as the Eurozone?",
        options: [
          "Independent national interest-rate control and flexible domestic currency depreciation during recessions",
          "Eliminated exchange-rate risk, lower conversion fees, price transparency, and stronger cross-border FDI",
          "Reintroduced tariff barriers against fellow union members and independent external trade treaties",
          "Guaranteed elimination of all national fiscal deficits without any government spending discipline",
        ],
        answerIndex: 1,
        hints: [
          "Focus on transaction friction and currency uncertainty for businesses trading and investing across member borders.",
          "Remember that independent interest rates and currency depreciation are *lost*, not gained, inside a Monetary Union.",
        ],
        explanation:
          "Sharing a single currency removes exchange-rate uncertainty and currency-conversion transaction costs, improves cross-border price transparency, encourages Foreign Direct Investment (FDI), and can anchor lower inflation via a credible central bank like the ECB. Students often confuse these benefits with independent monetary policy and currency depreciation, which are actually surrendered upon joining.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 3 — HL Quantitative Trade, Comparative Advantage & Synthesis
  // answerIndex spread: 0×3, 1×4, 2×4, 3×4
  // =========================================================================
  {
    id: "4a-trade-integration-m3",
    title: "MCQ Paper 3 — HL Quantitative Trade, Comparative Advantage & Synthesis",
    questions: [
      {
        id: "4a-trade-integration-m3-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "With identical resources, **Alpha** can produce at most **100 tonnes of wheat** OR **50 cars**, while **Beta** can produce at most **80 tonnes of wheat** OR **20 cars**. Which specialisation and terms of trade benefit **both** nations?",
        options: [
          "Alpha specialises in wheat; Beta specialises in cars; 1 car trades for 3 tonnes of wheat",
          "Alpha specialises in cars; Beta specialises in wheat; 1 car trades for 3 tonnes of wheat",
          "Alpha specialises in cars; Beta specialises in wheat; 1 car trades for 5 tonnes of wheat",
          "Alpha specialises in wheat; Beta specialises in cars; 1 car trades for 1.5 tonnes of wheat",
        ],
        answerIndex: 1,
        hints: [
          "Calculate each country's opportunity cost of 1 car (`Max Wheat / Max Cars`).",
          "Alpha's OC of 1 car is {{100/50}} = 2 wheat; Beta's is {{80/20}} = 4 wheat. Who has the lower OC, and what price sits strictly between 2 and 4?",
        ],
        explanation:
          "Alpha sacrifices `100/50 = 2` wheat per car, while Beta sacrifices `80/20 = 4` wheat per car. Alpha therefore has comparative advantage in cars and Beta in wheat. Mutually beneficial terms of trade must lie strictly between 2 and 4 tonnes of wheat per car — so `1 car = 3 tonnes of wheat` benefits both.",
      },
      {
        id: "4a-trade-integration-m3-q02",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Consider the following **labour hours required per unit** (an *input* schedule): **Country X** needs **4 hours per watch** and **2 hours per shirt**; **Country Y** needs **6 hours per watch** and **6 hours per shirt**. Which statement is correct?",
        options: [
          "Country X has an absolute advantage in both goods and a comparative advantage in watches",
          "Country Y has an absolute advantage in watches and a comparative advantage in shirts",
          "Both countries have identical opportunity costs, so no trade gains are possible",
          "Country X has a comparative advantage in shirts, while Country Y has a comparative advantage in watches",
        ],
        answerIndex: 3,
        hints: [
          "Careful! This is an *input* (hours per unit) table, NOT a max-output table.",
          "Convert to outputs per 12 hours: Country X makes 3 watches or 6 shirts (`1 watch = 2 shirts`); Country Y makes 2 watches or 2 shirts (`1 watch = 1 shirt`).",
        ],
        explanation:
          "In 12 labour hours, Country X can produce 3 watches or 6 shirts, so its OC of 1 watch is `2` shirts (`4/2`). Country Y can produce 2 watches or 2 shirts, so its OC of 1 watch is `1` shirt (`6/6`). Thus Country Y has the lower OC in watches (`1 < 2`) and Country X has the lower OC in shirts (`0.5 < 1`).",
      },
      {
        id: "4a-trade-integration-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Country P can produce a maximum of **90 tonnes of steel** OR **30 tonnes of wheat**, while Country Q can produce a maximum of **60 tonnes of steel** OR **20 tonnes of wheat**. What can be concluded about comparative-advantage trade between P and Q?",
        options: [
          "Country P should specialise in steel and Country Q should specialise in wheat",
          "Country P should specialise in wheat and Country Q should specialise in steel",
          "Both nations face identical opportunity costs (parallel PPCs), so comparative advantage yields no gains from trade",
          "Both nations gain as long as 1 tonne of wheat trades for exactly 3 tonnes of steel",
        ],
        answerIndex: 2,
        hints: [
          "Compute the opportunity cost of 1 tonne of wheat for both Country P and Country Q.",
          "Country P gives up {{90/30}} = 3 steel; Country Q gives up {{60/20}} = 3 steel.",
        ],
        explanation:
          "Both Country P (`90/30 = 3`) and Country Q (`60/20 = 3`) have the exact same opportunity cost of 3 tonnes of steel per tonne of wheat — their linear PPCs are parallel. Because there is no difference in opportunity cost, there is no range of mutually beneficial terms of trade.",
      },
      {
        id: "4a-trade-integration-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Nation M's domestic opportunity cost of producing 1 tonne of coffee is **0.4 laptops**, while Nation N's domestic opportunity cost of producing 1 tonne of coffee is **0.8 laptops**. Which international exchange rate allows **both** nations to gain strictly from trade?",
        options: [
          "1 tonne of coffee = 0.6 laptops",
          "1 tonne of coffee = 0.4 laptops",
          "1 tonne of coffee = 0.3 laptops",
          "1 tonne of coffee = 0.9 laptops",
        ],
        answerIndex: 0,
        hints: [
          "A mutually beneficial terms of trade must lie *strictly* between the two domestic opportunity costs.",
          "Check which value satisfies `0.4 < P < 0.8`.",
        ],
        explanation:
          "Nation M exports coffee and needs strictly more than `0.4` laptops per tonne to gain; Nation N imports coffee and must pay strictly less than `0.8` laptops per tonne to gain. Only `0.6` laptops lies strictly inside `0.4 < P < 0.8`. At `0.4`, Nation M gains nothing.",
      },
      {
        id: "4a-trade-integration-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "A small country imports cotton at a world price of **$20**. At `$20`, domestic supply is **10 thousand** and domestic demand is **60 thousand** units. A **$6 tariff** raises price to **$26**, shifting domestic supply to **22 thousand** and domestic demand to **52 thousand** units. What is the **total deadweight welfare loss**?",
        options: [
          "$120 thousand",
          "$180 thousand",
          "$60 thousand",
          "$36 thousand",
        ],
        answerIndex: 2,
        hints: [
          "Total tariff DWL = Production DWL triangle + Consumption DWL triangle.",
          "Compute `{{1/2}}(22 − 10) × 6` plus `{{1/2}}(60 − 52) × 6`.",
        ],
        explanation:
          "Production DWL = `{{1/2}} × (22 − 10) × $6 = $36 thousand`; Consumption DWL = `{{1/2}} × (60 − 52) × $6 = $24 thousand`. Summing both triangles yields `$60 thousand`. Forgetting the `{{1/2}}` factor wrongly gives `$120 thousand`, while `$180 thousand` is government tariff revenue.",
      },
      {
        id: "4a-trade-integration-m3-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "A small country's domestic demand is **`Q_d = 100 − 2P`** and domestic supply is **`Q_s = 10 + P`**. The world price is **`P_w = $15`**. If the government imposes a **$5 per-unit tariff** (raising price to `$20`), what is the **loss of domestic consumer surplus**?",
        options: [
          "$150.00",
          "$137.50",
          "$37.50",
          "$325.00",
        ],
        answerIndex: 3,
        hints: [
          "Find `Q_d` at `P = $15` and at `P = $20` using `Q_d = 100 − 2P`.",
          "Consumer surplus loss is the trapezoid between `P = 15` and `P = 20`: `{{1/2}}(Q_2 + Q_4) × ΔP`.",
        ],
        explanation:
          "At `P = $15`, `Q_2 = 100 − 30 = 70`; at `P = $20`, `Q_4 = 100 − 40 = 60`. Consumer surplus loss equals the trapezoid `{{1/2}}(70 + 60) × $5 = 65 × 5 = $325.00`. (Check: PS gain `$137.50` + Tariff revenue `$150` + Total DWL `$37.50` = `$325.00`.)",
      },
      {
        id: "4a-trade-integration-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "In a small open market at world price **$30**, domestic supply is **20 thousand** units. After a **$10 tariff** raises domestic price to **$40**, domestic supply rises to **36 thousand** units. What is the **increase in domestic producer surplus**?",
        options: [
          "$200 thousand",
          "$280 thousand",
          "$360 thousand",
          "$80 thousand",
        ],
        answerIndex: 1,
        hints: [
          "Domestic producer surplus gain is a trapezoid bounded by `P_w`, `P_w + t`, the vertical axis, and `S_dom`.",
          "Use the trapezoid area formula: `{{1/2}}(Q_1 + Q_3) × t`.",
        ],
        explanation:
          "Domestic producer surplus increases by the trapezoid `{{1/2}}(20 + 36) × $10 = 28 × $10 = $280 thousand`. Note that `$80 thousand` is only the production DWL triangle, while `$360 thousand` overstates PS gain by including production DWL.",
      },
      {
        id: "4a-trade-integration-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "At world price **$50**, domestic output is **30 thousand** units and domestic demand is **90 thousand** units. A **$10 per-unit domestic production subsidy** expands domestic output to **50 thousand** units while consumer price stays **$50**. What is the **total deadweight welfare loss**?",
        options: [
          "$100 thousand",
          "$200 thousand",
          "$400 thousand",
          "$500 thousand",
        ],
        answerIndex: 0,
        hints: [
          "Does a domestic production subsidy cause any consumption DWL when price stays at `P_w`?",
          "Calculate only the production inefficiency triangle: `{{1/2}}(Q_3 − Q_1) × s`.",
        ],
        explanation:
          "Because consumers still pay `$50` and buy `90 thousand` units, consumption DWL is `$0`. Total DWL equals only the production inefficiency triangle: `{{1/2}}(50 − 30) × $10 = $100 thousand`. (Note: government spending is `$500k` and producer surplus gain is `$400k`; the `$100k` gap is the exact DWL.)",
      },
      {
        id: "4a-trade-integration-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "At a free-trade world price of **$40**, domestic supply is **20 units** and domestic demand is **70 units** (50 imports). An **import quota of 30 units** raises domestic price to **$60**, where domestic supply is **30 units** and domestic demand is **60 units**. What is the total **quota rent** generated?",
        options: [
          "$1,800",
          "$1,000",
          "$200",
          "$600",
        ],
        answerIndex: 3,
        hints: [
          "Quota rent is the windfall price premium `(P_q − P_w)` earned on each unit imported under the quota.",
          "Multiply the quota volume (`30` units) by `($60 − $40)`.",
        ],
        explanation:
          "Quota rent equals `Q_quota × (P_q − P_w) = 30 × ($60 − $40) = 30 × $20 = $600`. Total revenue paid to foreign exporters holding licences is `30 × $60 = $1,800`, of which `$1,200` covers the world price and `$600` is the excess quota rent.",
      },
      {
        id: "4a-trade-integration-m3-q10",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Predict",
        guideRef: "trade-protection-diagrams",
        question:
          "In a small open economy with linear domestic supply and demand curves, the government **doubles** an existing non-prohibitive specific tariff on sugar from **$20/tonne** to **$40/tonne**. By what factor does total deadweight welfare loss change?",
        options: [
          "It stays unchanged because domestic demand elasticity is constant",
          "It increases by a factor of 2 (doubles linearly with the tariff)",
          "It increases by a factor of 4 (quadruples as both height and base double)",
          "It falls by half because import volumes shrink as the tariff rises",
        ],
        answerIndex: 2,
        hints: [
          "Recall the triangle area formula `{{1/2}} × base × height`.",
          "With linear curves, doubling `t` doubles the triangle's height `t` AND doubles its horizontal bases `(Q_3 − Q_1)` and `(Q_2 − Q_4)`.",
        ],
        explanation:
          "With linear curves, doubling `t` doubles both the vertical height `t` and the horizontal quantity distortions `(Q_3 − Q_1)` and `(Q_2 − Q_4)`. Consequently, each DWL triangle grows by `2 × 2 = 4` (`DWL ∝ t²`), meaning high tariffs impose disproportionately steep welfare costs.",
      },
      {
        id: "4a-trade-integration-m3-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "economic-integration-wto",
        question:
          "Country A initially applies a **$15/unit** tariff on all imports. Unit production costs are: Domestic = **$62**, Country B = **$48**, Country C = **$40**. Country A forms a Customs Union with Country B (0% tariff on B, **$15 CET** kept on C). What happens to imports and net national welfare per unit?",
        options: [
          "Trade creation occurs, raising Country A's net national welfare by $14 per unit",
          "Trade diversion occurs, reducing Country A's net national welfare by $8 per unit",
          "Trade diversion occurs, raising Country A's net national welfare by $7 per unit",
          "Trade creation occurs, leaving Country A's net national welfare unchanged",
        ],
        answerIndex: 1,
        hints: [
          "Before the union, compare domestic `$62`, B (`$48 + $15 = $63`), and C (`$40 + $15 = $55`). Country A imported from C at real national cost `$40`.",
          "After the union, B enters at `$48` (`< $55`), so imports switch from C (`$40` cost) to B (`$48` cost). Compare consumer gain (`+$7`) against lost tariff revenue (`−$15`).",
        ],
        explanation:
          "Before joining, Country A bought from Country C at `$55` (real cost `$40` after `$15` domestic tariff revenue). After joining with B, consumers switch to B at `$48` (`+$7` saving), but the government loses `$15` tariff revenue — causing trade diversion and a net welfare loss of `$8` per unit (`$48 − $40`).",
      },
      {
        id: "4a-trade-integration-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "economic-integration-wto",
        question:
          "Country A initially applies a **$25/unit** tariff on all imports. Unit production costs are: Domestic = **$60**, Country B = **$45**, Country C = **$42**. Country A forms a Customs Union with Country B (0% tariff on B, **$25 CET** kept on C). What is the net welfare effect per unit?",
        options: [
          "Trade diversion causing a net national welfare loss of $3 per unit",
          "Trade diversion causing a net national welfare loss of $22 per unit",
          "Trade creation generating a net resource saving of $15 per unit",
          "No change in trade flows because domestic production stays cheapest",
        ],
        answerIndex: 2,
        hints: [
          "Before the union: Domestic = `$60`; B + tariff = `$70`; C + tariff = `$67`. Where did Country A get the good initially?",
          "It produced domestically at `$60` (zero imports, zero tariff revenue)! After joining with B, price drops to `$45`.",
        ],
        explanation:
          "Initially the `$25` tariff made both B (`$70`) and C (`$67`) dearer than domestic production (`$60`), so Country A produced everything domestically with zero tariff revenue. Joining the union lets B supply at `$45`, replacing `$60` domestic output — pure trade creation saving `$15` per unit.",
      },
      {
        id: "4a-trade-integration-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "A small country has domestic demand **`Q_d = 120 − 2P`** and domestic supply **`Q_s = 2P`**. The free-trade world price is **`P_w = $15`**. What is the **minimum specific tariff** that becomes completely prohibitive (reducing imports to zero)?",
        options: [
          "$30 per unit",
          "$45 per unit",
          "$10 per unit",
          "$15 per unit",
        ],
        answerIndex: 3,
        hints: [
          "Imports drop to zero when domestic price reaches the domestic autarky equilibrium (`Q_d = Q_s`).",
          "Solve `120 − 2P = 2P` for `P_autarky`, then subtract `P_w = $15`.",
        ],
        explanation:
          "Setting `Q_d = Q_s`: `120 − 2P = 2P ⇒ 4P = 120 ⇒ P_autarky = $30`. Since `P_w = $15`, a specific tariff of `t = $30 − $15 = $15` raises domestic price to `$30`, eliminating all imports (`Q_d = Q_s = 60`).",
      },
      {
        id: "4a-trade-integration-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "trade-protection-diagrams",
        question:
          "Suppose a small importing nation wants to expand domestic output from `Q_1` to `Q_3` using one of three tools. Assuming foreign exporters receive quota licences free of charge, which ordering ranks domestic deadweight welfare loss from **smallest to largest**?",
        options: [
          "Domestic production subsidy < Import tariff < Import quota with foreign-held licences",
          "Import quota with foreign-held licences < Import tariff < Domestic production subsidy",
          "Import tariff < Domestic production subsidy < Import quota with foreign-held licences",
          "Domestic production subsidy < Import quota with foreign-held licences < Import tariff",
        ],
        answerIndex: 0,
        hints: [
          "Count which welfare-loss regions occur under each policy.",
          "Subsidy = production DWL only; Tariff = production + consumption DWL; Quota (foreign licences) = production + consumption DWL + lost quota rent!",
        ],
        explanation:
          "A production subsidy incurs only production DWL (consumers still pay `P_w`). A tariff adds consumption DWL (while keeping revenue domestically). An import quota whose licences go free to foreign exporters adds the exported quota rent on top of both DWL triangles, causing the largest domestic welfare loss.",
      },
      {
        id: "4a-trade-integration-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "economic-integration-wto",
        question:
          "Under what pair of conditions is a newly formed **Customs Union** most likely to generate a **net positive** welfare gain (trade creation exceeding trade diversion)?",
        options: [
          "Pre-union internal tariffs were already near zero and the post-union Common External Tariff is set very high",
          "Pre-union internal tariffs were initially high and the post-union Common External Tariff against non-members is kept low",
          "Member economies have identical factor endowments and impose prohibitive quotas on all non-members",
          "Member economies abandon internal tariff reductions while raising external tariffs to maximise fiscal revenue",
        ],
        answerIndex: 1,
        hints: [
          "High pre-union tariffs mean lots of costly domestic production can be displaced by partners (big trade creation!).",
          "A low CET means fewer efficient non-members get priced out (small trade diversion!).",
        ],
        explanation:
          "High initial tariffs between members create wide scope for trade creation once internal barriers drop, while a low Common External Tariff minimises price discrimination against efficient outside suppliers — keeping trade diversion small so net welfare rises.",
      },
      {
        id: "4a-trade-integration-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "A specific import tariff in a small open economy reduces domestic consumer surplus by **$420 thousand**, raises domestic producer surplus by **$160 thousand**, and generates **$190 thousand** in government tariff revenue. What is the **total deadweight welfare loss** caused by the tariff?",
        options: [
          "$70 thousand",
          "$260 thousand",
          "$230 thousand",
          "$350 thousand",
        ],
        answerIndex: 0,
        hints: [
          "Recall the tariff welfare accounting identity: `ΔCS Loss = Domestic PS Gain + Government Tariff Revenue + Total DWL`.",
          "Sum the domestic transfers (`$160k + $190k`) and subtract that total from the `$420k` consumer surplus loss.",
        ],
        explanation:
          "Under a small-country tariff, consumer surplus loss splits completely into four areas: domestic producer surplus gain (`$160k`), government tariff revenue (`$190k`), and the two deadweight welfare-loss triangles (`Total DWL = $420k − ($160k + $190k) = $70 thousand`). A common mistake is stopping at `$350 thousand`, which is the sum of domestic transfers rather than the uncaptured deadweight loss.",
      },
      {
        id: "4a-trade-integration-m3-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "In a small country's footwear market, the world price is **`P_w = $25`**. Under free trade, domestic supply is **14 thousand pairs** and domestic demand is **54 thousand pairs**. A **$5 specific tariff** raises domestic price to **$30**, shifting domestic supply to **20 thousand pairs** and domestic demand to **46 thousand pairs**. By how much does **foreign exporters' total revenue** fall?",
        options: [
          "$130 thousand",
          "$220 thousand",
          "$650 thousand",
          "$350 thousand",
        ],
        answerIndex: 3,
        hints: [
          "Compute free-trade imports (`54k − 14k`) and post-tariff imports (`46k − 20k`).",
          "Remember that foreign exporters still receive ONLY the world price `$25` per pair after the tariff — the `$5` duty goes to the importing government.",
        ],
        explanation:
          "Free-trade imports are `54k − 14k = 40k` pairs, earning foreign exporters `40k × $25 = $1,000 thousand`. Post-tariff imports shrink to `46k − 20k = 26k` pairs, still earning `$25` each (`26k × $25 = $650 thousand`), so exporter revenue falls by `$1,000k − $650k = $350 thousand`. Multiplying post-tariff imports by `$30` wrongly credits tariff revenue to foreign exporters, giving `$220 thousand`, while `$130 thousand` is government tariff revenue.",
      },
      {
        id: "4a-trade-integration-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "With identical resources, **Country K** can produce at most **120 tonnes of timber** OR **40 boats**, while **Country L** can produce at most **40 tonnes of timber** OR **40 boats**. Both nations specialise 100% by comparative advantage and trade at **1 boat = 2 tonnes of timber**. Country K exports **50 tonnes of timber** for **25 boats**, consuming **70 tonnes of timber** and **25 boats**. Compared with producing **25 boats** domestically along its linear PPC under autarky, how many **extra tonnes of timber** does trade let Country K consume?",
        options: [
          "15 tonnes of timber",
          "45 tonnes of timber",
          "25 tonnes of timber",
          "50 tonnes of timber",
        ],
        answerIndex: 2,
        hints: [
          "Find Country K's domestic opportunity cost of 1 boat (`120 / 40 = 3` tonnes of timber) to see how much timber it sacrifices if it builds 25 boats itself.",
          "Under autarky, building 25 boats leaves Country K with `120 − (25 × 3)` tonnes of timber; compare that against the 70 tonnes consumed under trade.",
        ],
        explanation:
          "Country K's domestic opportunity cost of 1 boat is `120/40 = 3` tonnes of timber. Producing 25 boats under autarky sacrifices `25 × 3 = 75` tonnes of timber, leaving only `120 − 75 = 45` tonnes. By specialising in timber and importing 25 boats at `2` tonnes each, Country K consumes `70` tonnes — a net gain of `70 − 45 = 25` tonnes outside its PPC. Students frequently stop at `45` tonnes (autarky consumption) or report `50` tonnes (exports).",
      },
      {
        id: "4a-trade-integration-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "A small open economy has domestic demand **`Q_d = 120 − P`** and domestic supply **`Q_s = 2P`** (quantities in thousand units, `P` in `$`), with free-trade world price **`P_w = $20`**. If the government uses a per-unit **domestic production subsidy** `s` to raise domestic output from `40` thousand to **56 thousand units**, what per-unit subsidy is needed and what is total government expenditure?",
        options: [
          "Subsidy = $8/unit; government expenditure = $448 thousand",
          "Subsidy = $8/unit; government expenditure = $320 thousand",
          "Subsidy = $8/unit; government expenditure = $128 thousand",
          "Subsidy = $16/unit; government expenditure = $896 thousand",
        ],
        answerIndex: 0,
        hints: [
          "Substitute target output `Q_3 = 56` into `Q_s = 2P_producer` to find the effective producer price `P_w + s`.",
          "Once you find `s = (P_w + s) − $20`, remember the government pays `s` on *every* post-subsidy domestic unit (`Q_3 × s`).",
        ],
        explanation:
          "To elicit `Q_3 = 56` thousand units along `Q_s = 2P`, domestic firms must receive an effective price of `56 / 2 = $28` per unit, requiring a subsidy `s = $28 − $20 = $8/unit`. Because the subsidy is paid on all `56` thousand domestic units produced, government expenditure is `56,000 × $8 = $448 thousand`. Multiplying by initial output `40k` (`$320k`) or only the `16k` output expansion (`$128k`) are classic HL Paper 3 errors.",
      },
      {
        id: "4a-trade-integration-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "At world price **`P_w = $30`**, domestic firms supply **25 thousand units** (`Q_1`). A **$12 per-unit domestic production subsidy** raises domestic output to **45 thousand units** (`Q_3`) while consumer price remains `$30`. What are the resulting **domestic producer surplus gain** and **total deadweight welfare loss**?",
        options: [
          "Producer surplus gain = $300 thousand; deadweight loss = $240 thousand",
          "Producer surplus gain = $420 thousand; deadweight loss = $120 thousand",
          "Producer surplus gain = $540 thousand; deadweight loss = $0",
          "Producer surplus gain = $240 thousand; deadweight loss = $180 thousand",
        ],
        answerIndex: 1,
        hints: [
          "Producer surplus gain is the trapezoid `{{1/2}}(Q_1 + Q_3) × s`, while total subsidy spending is the rectangle `Q_3 × s`.",
          "With price fixed at `$30`, consumption DWL is `$0`, so total DWL equals only the production triangle `{{1/2}}(Q_3 − Q_1) × s`.",
        ],
        explanation:
          "Domestic producer surplus expands by the trapezoid `{{1/2}}(25 + 45) × $12 = 35 × $12 = $420 thousand`. Because consumer price stays at `$30`, consumption DWL is `$0` and total DWL equals only the production inefficiency triangle `{{1/2}}(45 − 25) × $12 = $120 thousand`. Notice `$420k + $120k = $540k` (`Q_3 × s`), exposing the trap of treating full government expenditure (`$540k`) as producer surplus gain with zero DWL.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 4 — Gains from Trade, Comparative Advantage & Protection Mechanics
  // answerIndex spread: 0×5, 1×5, 2×5, 3×5
  // =========================================================================
  {
    id: "4a-trade-integration-m4",
    title: "MCQ Paper 4 — Gains from Trade, Comparative Advantage & Protection Mechanics",
    questions: [
      {
        id: "4a-trade-integration-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "How does removing import barriers typically affect a previously sheltered domestic monopoly selling household appliances?",
        options: [
          "It enables the domestic monopolist to raise prices further and widen abnormal profit margins",
          "It exposes the firm to global rivals, curbing monopoly pricing power and boosting allocative efficiency",
          "It forces the firm to abandon specialised machinery and shrink its long-run production capacity",
          "It guarantees the firm automatic government subsidies to offset any rise in marginal unit costs",
        ],
        answerIndex: 1,
        hints: [
          "Think about what happens to a local monopolist's market power when foreign competitors can sell tariff-free.",
          "Compare monopoly pricing (`P > MC`) against competitive pricing near the world price `P_w`.",
        ],
        explanation:
          "Opening a sheltered market to international imports subjects domestic monopolies to global competition, eroding their price-setting power, pushing prices closer to marginal cost, expanding product variety, and improving allocative efficiency. A common misconception is assuming free trade allows local monopolies to widen mark-ups.",
      },
      {
        id: "4a-trade-integration-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Why is importing capital machinery and raw materials economically vital for resource-poor economies with minimal domestic mineral reserves?",
        options: [
          "Imported raw materials contract a nation's long-run aggregate supply by crowding out local factories",
          "Purchasing foreign machinery violates WTO non-discrimination rules unless offset by border tariffs",
          "Importing physical inputs prevents domestic economies from developing high-value service sectors",
          "It provides scarce production inputs and embedded technology that expand productive capacity and LRAS",
        ],
        answerIndex: 3,
        hints: [
          "Consider how an economy like Singapore or Japan produces industrial goods without domestic iron ore or oil.",
          "What happens to Long-Run Aggregate Supply (LRAS) when firms acquire superior capital goods and R&D?",
        ],
        explanation:
          "Resource-poor economies depend on international trade to obtain raw materials, specialised capital equipment, and embedded R&D that cannot be produced domestically, shifting their LRAS curve rightwards and enabling sustained growth. Students often mistakenly treat all imports as purely harmful subtractions from GDP rather than vital productive inputs.",
      },
      {
        id: "4a-trade-integration-m4-q03",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "When two countries' linear Production Possibilities Curves (PPCs) are plotted on the same axes, how are **absolute advantage** and **comparative advantage** read visually?",
        options: [
          "Absolute advantage is read from the larger axis intercept; comparative advantage is determined by the slope",
          "Absolute advantage is determined by the slope; comparative advantage is read from the larger axis intercept",
          "Both absolute and comparative advantage require the two linear PPCs to have identical parallel slopes",
          "Comparative advantage belongs strictly to whichever country's linear PPC lies wholly inside the other's",
        ],
        answerIndex: 0,
        hints: [
          "What does an axis intercept show on a PPC? What does the slope (`rise / run`) represent?",
          "Remember that opportunity cost on a linear PPC is constant and equals the magnitude of its slope.",
        ],
        explanation:
          "On a linear PPC, each axis intercept displays the maximum output a country can produce with identical resources — directly identifying absolute advantage. The slope represents the opportunity cost of one good in terms of the other — determining comparative advantage. Confusing intercepts with slopes or thinking parallel PPCs allow comparative-advantage gains are frequent HL mistakes.",
      },
      {
        id: "4a-trade-integration-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "With identical resources, **Brazil** can produce at most **80 tonnes of sugar** OR **20 turbines**, while **Germany** can produce at most **60 tonnes of sugar** OR **30 turbines**. What is **Germany's** opportunity cost of producing **1 tonne of sugar**, and which good should Germany export?",
        options: [
          "2 turbines per tonne of sugar; Germany should export sugar",
          "0.5 turbines per tonne of sugar; Germany should export sugar",
          "0.5 turbines per tonne of sugar; Germany should export turbines",
          "2 turbines per tonne of sugar; Germany should export turbines",
        ],
        answerIndex: 2,
        hints: [
          "Apply 'Other Over This' for 1 tonne of sugar: `Max Turbines / Max Sugar` for BOTH countries.",
          "Compare Germany's OC of sugar (`30 / 60`) against Brazil's OC of sugar (`20 / 80`); whichever country has the *lower* OC exports sugar, while the other exports turbines.",
        ],
        explanation:
          "Germany sacrifices `30 / 60 = 0.5` turbines per tonne of sugar, whereas Brazil sacrifices only `20 / 80 = 0.25` turbines per tonne of sugar. Since `0.25 < 0.5`, Brazil holds the comparative advantage in sugar while Germany holds the comparative advantage in turbines (`60 / 30 = 2 < 80 / 20 = 4` sugar per turbine) and should export turbines. Inverting 'Other Over This' gives `2` turbines per sugar, a classic HL slip.",
      },
      {
        id: "4a-trade-integration-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "In a standard two-country, two-good Ricardian model with different linear PPC slopes, why is it mathematically impossible for one country to hold a **comparative advantage in both goods**?",
        options: [
          "Because opportunity costs of the two goods are reciprocals, so a lower cost in Good X forces a higher cost in Good Y",
          "Because international WTO rules prohibit any economy from exporting more than half of its total output",
          "Because a country with higher absolute output in both goods always faces zero opportunity cost in both",
          "Because linear PPCs must intersect at the origin whenever two trading economies differ in resource size",
        ],
        answerIndex: 0,
        hints: [
          "Write Country A's opportunity cost of Good Y as `1 / (OC of Good X)`.",
          "If `a < b` for two positive numbers, how does `1/a` compare with `1/b`?",
        ],
        explanation:
          "In a two-good model, `OC_Y = 1 / OC_X`. If Country 1 has a strictly lower opportunity cost in Good X (`OC_1 < OC_2`), taking reciprocals reverses the inequality (`1/OC_1 > 1/OC_2`), guaranteeing that Country 2 has the strictly lower opportunity cost in Good Y. Claiming a highly productive nation holds comparative advantage in both goods confuses absolute with comparative advantage.",
      },
      {
        id: "4a-trade-integration-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Country R's domestic opportunity cost of 1 laptop is **4.0 crates of fruit**, while Country S's is **4.3 crates of fruit**. Under what condition will mutually beneficial trade fail to occur despite differing opportunity costs?",
        options: [
          "Whenever Country R holds an absolute advantage in both laptops and fruit simultaneously",
          "Whenever per-unit shipping, insurance, and cold-chain costs exceed 0.3 crates of fruit per laptop",
          "Whenever both countries agree on an international exchange ratio of 4.15 crates of fruit per laptop",
          "Whenever both nations experience constant opportunity costs along linear domestic PPC curves",
        ],
        answerIndex: 1,
        hints: [
          "Compute the exact width of the mutually beneficial terms-of-trade window (`4.3 − 4.0`).",
          "Remember that Ricardian theory assumes zero transport costs — what happens if freight eats up the entire cost gap?",
        ],
        explanation:
          "The opportunity-cost gap between Country R (`4.0`) and Country S (`4.3`) is only `0.3` crates of fruit per laptop. If real-world transport, insurance, and cold-chain logistics costs exceed `0.3` crates per laptop, freight charges completely wipe out the potential surplus from specialisation. Holding absolute advantage in both goods does not prevent trade when opportunity costs differ.",
      },
      {
        id: "4a-trade-integration-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Why can strictly following **static comparative advantage** leave developing nations such as Zambia (copper) or Ghana (cocoa) economically vulnerable?",
        options: [
          "Because primary commodity exports automatically generate rapid manufacturing diversification and stable taxes",
          "Because raw agricultural and mineral goods have high income elasticity of demand (`YED > 1`) in booms",
          "Because WTO rules forbid primary-commodity exporters from signing regional free trade agreements",
          "Because heavy reliance on narrow primary exports exposes growth to volatile world prices and weak terms of trade",
        ],
        answerIndex: 3,
        hints: [
          "Think about the price volatility and income elasticity (`YED`) of raw primary commodities compared with manufactured goods.",
          "What happens to national export revenue when global commodity prices plunge?",
        ],
        explanation:
          "Over-specialising in one or two primary commodities (such as copper in Zambia or cocoa in Ghana) leaves export revenues highly vulnerable to sharp global price swings, low income elasticity of demand (`YED < 1`), and long-term terms-of-trade deterioration. A common error is claiming raw primary exports have high income elasticity (`YED > 1`).",
      },
      {
        id: "4a-trade-integration-m4-q08",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "trade-protection-diagrams",
        question:
          "Why is the world supply curve (`S_world`) drawn as a **horizontal line** at `P_w` on a small open economy's trade diagram?",
        options: [
          "Because domestic producers can supply unlimited output at `P_w` without facing rising marginal costs",
          "Because domestic households exhibit perfectly price-inelastic demand for all imported consumer goods",
          "Because the small economy is a price taker whose import volume is too tiny to alter the global market price",
          "Because international shipping cartels legally fix global prices across all WTO member economies",
        ],
        answerIndex: 2,
        hints: [
          "What price elasticity of supply does a horizontal curve represent?",
          "If a tiny country buys 10% more wheat on the world market, does the global price of wheat noticeably change?",
        ],
        explanation:
          "A small open economy accounts for a negligible share of global demand and therefore acts as a price taker: it can import any desired quantity at the prevailing world price `P_w`, making `S_world` perfectly price elastic (horizontal). Students frequently mistake the horizontal line for constant domestic marginal cost rather than world supply.",
      },
      {
        id: "4a-trade-integration-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "trade-protection-diagrams",
        question:
          "How does a **specific import tariff** (such as `$50 per tonne`) differ from an **ad valorem tariff** (such as `20%` of import value)?",
        options: [
          "A specific tariff is paid strictly by foreign exporters, whereas an ad valorem tariff is paid by local firms",
          "A specific tariff levies a fixed dollar amount per unit, whereas an ad valorem tariff levies a percentage of price",
          "A specific tariff creates zero deadweight welfare loss, whereas an ad valorem tariff creates two DWL triangles",
          "A specific tariff limits physical import quantities directly, whereas an ad valorem tariff subsidises local plants",
        ],
        answerIndex: 1,
        hints: [
          "Compare a flat `$50` fee per tonne against a `20%` charge scaled to the shipment's dollar value.",
          "Note that both forms of tariff raise domestic price and generate two deadweight loss triangles.",
        ],
        explanation:
          "A specific tariff charges a fixed monetary amount per physical unit imported (shifting `S_world` up by a constant vertical dollar amount `t`), whereas an ad valorem tariff charges a fixed percentage of the good's import price so the dollar tax scales up or down with `P_w`. A frequent trap is confusing a specific tariff with a physical import quota.",
      },
      {
        id: "4a-trade-integration-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        question:
          "On a small-country trade diagram, how does imposing a binding **import quota** raise the domestic market price from `P_w` to `P_q`?",
        options: [
          "Total supply shifts rightwards by the fixed quota (`S_dom + quota`), creating a shortage at `P_w` that bids price up to `P_q`",
          "The domestic demand curve shifts rightwards until local households voluntarily stop purchasing imported goods",
          "The horizontal world supply curve shifts vertically downwards below `P_w`, raising domestic consumption levels",
          "The government pays local producers a per-unit grant that lowers domestic marginal costs strictly below `P_w`",
        ],
        answerIndex: 0,
        hints: [
          "At `P_w`, total supply available equals domestic output `Q_1` plus the capped quota volume — compare this against domestic demand `Q_2`.",
          "What happens to market price when quantity demanded exceeds capped total supply?",
        ],
        explanation:
          "A binding import quota adds a fixed horizontal quantity onto domestic supply above `P_w` (forming `S_dom + quota`). At the world price `P_w`, domestic quantity demanded (`Q_2`) exceeds combined domestic plus quota supply, creating excess demand (a shortage) that drives domestic price upwards until market clearing at `P_q`. Confusing quota supply with a downward subsidy shift is a common diagram error.",
      },
      {
        id: "4a-trade-integration-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        question:
          "Suppose a small importing government imposes a physical import quota AND **competitively auctions** all import licences to the highest bidders. How does the government's fiscal revenue compare with an equivalent import tariff?",
        options: [
          "The government collects zero revenue because physical quotas prohibit any fee on import licences",
          "The government must pay `Q_3 × (P_q − P_w)` out of its budget to compensate overseas exporters",
          "The government collects double the tariff revenue because both consumers and foreign exporters pay fees",
          "The government captures the quota rent `(Q_4 − Q_3)(P_q − P_w)`, matching the tax revenue of an equivalent tariff",
        ],
        answerIndex: 3,
        hints: [
          "How much is an importer willing to bid at auction for the right to buy a unit at `P_w` and resell it domestically at `P_q`?",
          "Compare total auction proceeds across `(Q_4 − Q_3)` licences with tariff revenue `(Q_4 − Q_3) × t`.",
        ],
        explanation:
          "In a competitive licence auction, bidders will bid up to the full windfall margin `(P_q − P_w)` per imported unit, enabling the domestic government to capture the entire quota-rent rectangle `(Q_4 − Q_3)(P_q − P_w)` — replicating the fiscal revenue of an equivalent tariff. Students often assume quotas can never yield government revenue under any allocation method.",
      },
      {
        id: "4a-trade-integration-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        question:
          "Why does granting a `$10` per-unit **domestic production subsidy** in a small importing economy fail to lower the market price paid by domestic consumers below the world price `P_w`?",
        options: [
          "Because domestic manufacturers are legally forbidden from selling output below the autarky price",
          "Because WTO rules ban local firms from passing any production cost savings onto retail buyers",
          "Because tariff-free imports remain available at `P_w` and local firms still sell at `P_w` while receiving `s` from the state",
          "Because production subsidies automatically shift domestic demand rightwards by an equal vertical distance",
        ],
        answerIndex: 2,
        hints: [
          "Remember that the economy STILL imports units at `P_w` even after the domestic subsidy expands local supply from `Q_1` to `Q_3`.",
          "As long as domestic demand `Q_2` exceeds `Q_3`, what sets the prevailing market price for consumers?",
        ],
        explanation:
          "Because domestic consumption (`Q_2`) still exceeds expanded domestic output (`Q_3`), the marginal unit is imported tariff-free at `P_w`, pinning the retail market price at `P_w`. Domestic firms sell at `P_w` and collect `s` from the government (receiving `P_w + s` total). A top misconception is thinking domestic production subsidies push retail prices below `P_w`.",
      },
      {
        id: "4a-trade-integration-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        question:
          "When a small importing country introduces a domestic production subsidy on grain, how does the volume of grain **imports** change?",
        options: [
          "Imports fall from `Q_2 − Q_1` to `Q_2 − Q_3` because domestic output expands while total consumption stays at `Q_2`",
          "Imports remain unchanged at `Q_2 − Q_1` because domestic shoppers continue paying the exact world price `P_w`",
          "Imports fall from `Q_2 − Q_1` to `Q_4 − Q_3` because higher consumer prices contract total domestic consumption",
          "Imports rise above `Q_2 − Q_1` because domestic grain farmers export their entire subsidised harvest overseas",
        ],
        answerIndex: 0,
        hints: [
          "Under a production subsidy, check what happens to domestic output (`Q_1 → ?`) and domestic demand (`Q_2 → ?`).",
          "Imports equal domestic quantity demanded minus domestic quantity supplied.",
        ],
        explanation:
          "Under a domestic production subsidy, consumer price stays fixed at `P_w`, so total domestic demand stays at `Q_2`, while domestic supply rises from `Q_1` to `Q_3`. Consequently, imports shrink purely through import substitution from `Q_2 − Q_1` to `Q_2 − Q_3`. Students often mistakenly keep imports unchanged or apply the tariff consumption drop (`Q_4 − Q_3`).",
      },
      {
        id: "4a-trade-integration-m4-q14",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "trade-protection-diagrams",
        question:
          "A government passes a law requiring that at least 60% of every wind turbine sold domestically must be manufactured locally, alongside complex customs certification rules. How are these measures classified?",
        options: [
          "Specific border tariffs structured to maximise treasury customs receipts",
          "Administrative (non-tariff) barriers that curb imports without raising tariff revenue",
          "Domestic production subsidies funded directly through progressive income taxes",
          "Multilateral Most-Favoured-Nation cuts negotiated through GATT rounds",
        ],
        answerIndex: 1,
        hints: [
          "Does a 60% local-content mandate levy a dollar tax at customs or pay a direct per-unit grant?",
          "Recall how regulatory mandates, certification red tape, and local-content requirements are grouped in IB Economics 4.2.",
        ],
        explanation:
          "Local-content requirements and complex customs certification rules are classic administrative (non-tariff) barriers: they raise compliance costs and deter foreign imports quietly without generating customs tax revenue for the government. Students often mislabel regulatory compliance hurdles as specific tariffs.",
      },
      {
        id: "4a-trade-integration-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "A small country has domestic demand **`Q_d = 90 − P`** and domestic supply **`Q_s = 10 + P`** (in thousand units, `P` in `$`), with free-trade world price **`P_w = $20`**. If the government levies a **$5 specific tariff** (raising domestic price to `$25`), by how many thousand units do **imports fall**?",
        options: [
          "5 thousand units",
          "30 thousand units",
          "40 thousand units",
          "10 thousand units",
        ],
        answerIndex: 3,
        hints: [
          "Find free-trade imports at `P = $20`: `(90 − 20) − (10 + 20)`.",
          "Find post-tariff imports at `P = $25`: `(90 − 25) − (10 + 25)`, then compute the *reduction* between them.",
        ],
        explanation:
          "At `P = $20`, `Q_1 = 30k` and `Q_2 = 70k`, so free-trade imports are `40k`. At `P = $25`, `Q_3 = 35k` and `Q_4 = 65k`, so post-tariff imports drop to `30k` — a fall of `40k − 30k = 10 thousand units` (`5k` extra domestic supply plus `5k` lower demand). Reporting `30 thousand` gives remaining imports rather than the reduction, while `5 thousand` counts only one side of the adjustment.",
      },
      {
        id: "4a-trade-integration-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "A **$12 per-unit tariff** on imported olive oil raises the domestic price from `$28` to `$40`, causing domestic consumption to fall from **75 thousand litres** (`Q_2`) to **60 thousand litres** (`Q_4`), while domestic output rises from **20 thousand** (`Q_1`) to **30 thousand litres** (`Q_3`). What is the **consumption inefficiency deadweight loss** alone?",
        options: [
          "$60 thousand",
          "$180 thousand",
          "$90 thousand",
          "$150 thousand",
        ],
        answerIndex: 2,
        hints: [
          "Consumption inefficiency DWL is the *right-hand* triangle between `Q_4` and `Q_2`, NOT the left-hand triangle between `Q_1` and `Q_3`.",
          "Apply `{{1/2}} × (Q_2 − Q_4) × t = {{1/2}} × (75 − 60) × $12`.",
        ],
        explanation:
          "Consumption inefficiency DWL equals the right-hand triangle `{{1/2}} × (Q_2 − Q_4) × t = {{1/2}} × (75 − 60) × $12 = $90 thousand`. Students frequently calculate `$60 thousand` (the production DWL triangle), `$150 thousand` (total DWL summing both triangles), or `$180 thousand` (forgetting the `{{1/2}}` triangle factor).",
      },
      {
        id: "4a-trade-integration-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        question:
          "Although domestic production subsidies generate smaller deadweight welfare loss than import tariffs, why do many low-income developing governments still rely heavily on tariffs rather than subsidies?",
        options: [
          "Because domestic production subsidies push retail consumer prices far above the world price `P_w`",
          "Because border tariffs eliminate all production inefficiency inside protected domestic industries",
          "Because World Trade Organization agreements outlaw every form of domestic agricultural subsidy",
          "Because narrow tax bases limit public funds for subsidies, whereas tariffs raise immediate border revenue",
        ],
        answerIndex: 3,
        hints: [
          "Contrast the fiscal budget effect of a tariff (`+Revenue`) against a domestic production subsidy (`−Expenditure`).",
          "Consider the fiscal constraints of a developing economy with a large informal sector and limited income-tax collection.",
        ],
        explanation:
          "Even though production subsidies avoid consumption DWL and protect poor households from higher prices, they require substantial fiscal expenditure (`Q_3 × s`), which cash-strapped developing governments with narrow tax bases cannot easily fund. Import tariffs instead generate immediate, low-cost border revenue. A common trap is claiming subsidies push retail prices above `P_w`.",
      },
      {
        id: "4a-trade-integration-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        question:
          "How do large domestic agricultural production subsidies in high-income blocs (such as the **EU Common Agricultural Policy**) affect unsubsidised farmers in developing economies?",
        options: [
          "Surplus subsidised output depresses world agricultural prices, eroding incomes for developing-country farmers",
          "European subsidies immediately raise global crop prices, expanding export earnings for Sub-Saharan growers",
          "Farm subsidies eliminate all production inefficiency inside Europe while leaving world markets untouched",
          "Farm subsidies force European consumers to pay retail grocery prices strictly above domestic autarky levels",
        ],
        answerIndex: 0,
        hints: [
          "What happens to global supply and world prices when wealthy nations subsidise farmers to overproduce crops?",
          "Think about why developing countries protested EU and US farm subsidies during the WTO Doha Round.",
        ],
        explanation:
          "Heavy farm subsidies in wealthy blocs artificially expand high-cost domestic agricultural supply; when excess output is exported onto global markets, world crop prices fall, undercutting efficient, unsubsidised farmers in Sub-Saharan Africa and Latin America. Students sometimes mistakenly think farm subsidies raise global prices or leave world markets unaffected.",
      },
      {
        id: "4a-trade-integration-m4-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        question:
          "Which policy mix best helps a developing nation diversify away from primary commodities while minimising the consumer price distortions of permanent tariffs?",
        options: [
          "Enforcing permanent prohibitive import quotas on all foreign industrial machinery and raw components",
          "Investing in infrastructure, vocational education, and targeted R&D to cultivate dynamic comparative advantage",
          "Holding the domestic exchange rate artificially overvalued so non-traditional exports cost more abroad",
          "Prohibiting foreign direct investment in manufacturing to shelter state-owned mining monopolies",
        ],
        answerIndex: 1,
        hints: [
          "Compare distorting trade via permanent barriers against interventionist supply-side policies that genuinely lower domestic production costs.",
          "How did economies such as South Korea and Singapore upgrade toward higher-value industries?",
        ],
        explanation:
          "Supply-side investments in infrastructure, education, vocational skills, and targeted R&D lower domestic production costs and build genuine dynamic comparative advantage without imposing regressive tariff hikes on consumers or breaching WTO commitments. Blocking imported machinery or FDI instead raises domestic costs and traps the economy in low productivity.",
      },
      {
        id: "4a-trade-integration-m4-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        question:
          "Why do trade economists caution that real-world **anti-dumping duties** are frequently misused as disguised protectionism?",
        options: [
          "Because WTO treaties strictly forbid governments from ever imposing duties against predatory exporters",
          "Because dumping is defined strictly as selling exported goods above their domestic retail price",
          "Because proving predatory below-cost pricing is hard, and cheap imports often reflect genuine comparative advantage",
          "Because anti-dumping duties force domestic retail prices strictly below `P_w`, hurting local producers",
        ],
        answerIndex: 2,
        hints: [
          "When a foreign firm sells at a very low price, how easily can regulators tell whether it is predatory below-cost dumping versus genuinely higher efficiency?",
          "Think about why politically organised local producers frequently file anti-dumping petitions.",
        ],
        explanation:
          "Although WTO rules allow anti-dumping duties against genuinely predatory below-cost exports, determining foreign firms' true marginal production costs is notoriously difficult and politically contested. Low foreign prices frequently reflect legitimate comparative advantage, so domestic lobbies often weaponise anti-dumping investigations to block efficient rivals.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 5 — Protectionism Policy Evaluation, Integration & WTO
  // answerIndex spread: 0×5, 1×5, 2×5, 3×5
  // =========================================================================
  {
    id: "4a-trade-integration-m5",
    title: "MCQ Paper 5 — Protectionism Policy Evaluation, Integration & WTO",
    questions: [
      {
        id: "4a-trade-integration-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "economic-integration-wto",
        question:
          "Which sequence lists the five cumulative stages of economic integration accurately from **shallowest** to **deepest**?",
        options: [
          "FTA → PTA → Common Market → Customs Union → Monetary Union",
          "PTA → Customs Union → FTA → Monetary Union → Common Market",
          "PTA → FTA → Customs Union → Common Market → Monetary Union",
          "Customs Union → PTA → FTA → Common Market → Monetary Union",
        ],
        answerIndex: 2,
        hints: [
          "Recall the mnemonic P-F-C-C-M ('Prefer Free Customs, Common Money').",
          "Which stage comes first (partial tariff cuts on selected items), and does a Customs Union come before or after a Common Market?",
        ],
        explanation:
          "The five cumulative stages ascend from Preferential Trade Area (PTA) → Free Trade Area (FTA) → Customs Union (adds CET) → Common Market (adds free labour and capital mobility) → Monetary Union (adds single currency and shared central bank). A common slip is swapping Customs Union and Common Market or putting FTA ahead of PTA.",
      },
      {
        id: "4a-trade-integration-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "economic-integration-wto",
        question:
          "After leaving the EU Customs Union and Single Market, the UK signed a zero-tariff Free Trade Agreement with the EU. Why did cross-border trade friction nevertheless increase?",
        options: [
          "An FTA still requires customs declarations, rules-of-origin checks, and regulatory inspections eliminated inside a Common Market",
          "An FTA forces both trading partners to adopt a single shared currency managed by one regional central bank",
          "An FTA automatically elevates tariffs between partner economies to the highest Common External Tariff rate",
          "An FTA legally prohibits cross-border exports of all manufactured machinery and commercial financial services",
        ],
        answerIndex: 0,
        hints: [
          "Compare what an FTA removes (tariffs on qualifying goods) with what a Customs Union and Common Market remove (customs paperwork, rules of origin, and regulatory divergence).",
          "Why must lorries crossing an FTA border prove where their goods were actually manufactured?",
        ],
        explanation:
          "Even with 0% bilateral tariffs, an FTA leaves separate external tariffs and divergent regulatory standards, forcing firms to file customs declarations, prove rules-of-origin regional content, and pass product/safety inspections — non-tariff friction that a Customs Union and Common Market abolish. Many students wrongly assume 'zero tariffs' means frictionless borders.",
      },
      {
        id: "4a-trade-integration-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "economic-integration-wto",
        question:
          "Which national policy freedom does a country surrender specifically when upgrading from a **Free Trade Area (FTA)** to a **Customs Union**?",
        options: [
          "The freedom to set its own domestic policy interest rate via an independent central bank",
          "The freedom to regulate cross-border worker immigration from neighbouring partner states",
          "The freedom to levy progressive domestic income taxes on resident households and firms",
          "The freedom to set independent external tariffs and sign separate trade deals with non-members",
        ],
        answerIndex: 3,
        hints: [
          "Focus strictly on the single institutional layer added at Stage 3 (Customs Union) above Stage 2 (FTA).",
          "Once members share a Common External Tariff (CET), can one member cut its own bilateral tariff deal with an outsider?",
        ],
        explanation:
          "Upgrading from an FTA to a Customs Union introduces a Common External Tariff (CET), removing members' ability to negotiate independent external tariffs or separate bilateral trade agreements with non-members. Independent interest rates are surrendered only at the Monetary Union stage, and labour-migration controls at the Common Market stage.",
      },
      {
        id: "4a-trade-integration-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "economic-integration-wto",
        question:
          "Beyond zero internal tariffs and a Common External Tariff, how does upgrading to a **Common Market** further enhance resource allocation across member nations?",
        options: [
          "It removes exchange-rate volatility permanently by replacing every national currency with one single currency",
          "It allows workers to move toward labour-shortage regions and capital to flow toward higher-return investments",
          "It restores every member's right to impose independent external tariff schedules against non-member nations",
          "It replaces market-determined wages with identical centrally planned wage rates across every member country",
        ],
        answerIndex: 1,
        hints: [
          "Recall the exact feature added at Stage 4 (Common Market): free movement of factors of production.",
          "How does letting skilled labour and financial capital cross borders freely reduce regional bottlenecks?",
        ],
        explanation:
          "A Common Market adds free movement of labour and capital (plus harmonised product standards) onto a Customs Union, letting workers fill skill shortages in booming member states and financial capital flow to the highest-productivity projects. Students often mistakenly attribute a single currency to a Common Market rather than a Monetary Union.",
      },
      {
        id: "4a-trade-integration-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "economic-integration-wto",
        question:
          "Why did the absence of a **unified fiscal union** intensify the Eurozone crisis (2010–2015) during asymmetric shocks across member states?",
        options: [
          "Because member countries were required to reintroduce tariffs on goods imported from booming Germany",
          "Because the European Central Bank was prohibited from setting a single regional policy interest rate",
          "Because automatic cross-border fiscal transfers could not cushion recession-hit states lacking national monetary levers",
          "Because indebted Eurozone governments could freely print independent national currencies to repay sovereign bonds",
        ],
        answerIndex: 2,
        hints: [
          "Think about how a federal country like the US stabilises a depressed state (automatic federal tax drops and transfers from booming states).",
          "Inside the Eurozone, did Greece receive automatic permanent fiscal transfers from Germany when its national monetary tools were gone?",
        ],
        explanation:
          "Without a unified fiscal union, the Eurozone lacked automatic cross-border fiscal transfers from booming states (like Germany) to crisis-hit economies (like Greece and Spain). Deprived of independent interest rates and currency depreciation, struggling nations were forced into harsh domestic fiscal austerity. Printing national currency was impossible inside the shared euro.",
      },
      {
        id: "4a-trade-integration-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "economic-integration-wto",
        question:
          "When a Monetary Union member loses export competitiveness relative to fellow union partners, what painful domestic adjustment mechanism must substitute for currency depreciation?",
        options: [
          "Unilateral reintroduction of specific import tariffs against fellow monetary-union members",
          "Rapid cuts in the country's independent national central bank base interest rate",
          "Immediate expansion of binding import quotas on industrial raw materials from partners",
          "Internal devaluation via wage cuts, falling domestic prices, and fiscal austerity to lower unit costs",
        ],
        answerIndex: 3,
        hints: [
          "If a country cannot lower the external price of its currency, how else can it make its exports relatively cheaper?",
          "Recall how crisis-hit Eurozone economies such as Greece and Spain attempted to regain cost competitiveness during 2010–2015.",
        ],
        explanation:
          "Because Monetary Union members cannot depreciate their own exchange rate or cut a national base interest rate, restoring export competitiveness requires 'internal devaluation' — forcing domestic wages, prices, and public spending downwards to cut unit production costs, which triggers prolonged deflationary unemployment. Internal tariffs are prohibited inside the bloc.",
      },
      {
        id: "4a-trade-integration-m5-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "economic-integration-wto",
        question:
          "How does **price transparency** created by a shared currency (such as the euro) directly benefit consumers and businesses across a monetary union?",
        options: [
          "Buyers compare cross-border prices effortlessly in one currency, intensifying competition and curbing price discrimination",
          "It guarantees identical annual inflation rates in every member state regardless of regional demand booms",
          "It eliminates physical freight and logistics expenses between landlocked and coastal member economies",
          "It allows member governments to collect higher customs duties on shipments crossing internal union borders",
        ],
        answerIndex: 0,
        hints: [
          "Imagine comparing car or hotel prices in France, Germany, and Spain when all are quoted in euros.",
          "What happens to firms' ability to charge much higher prices in one country when consumers can easily compare prices across borders?",
        ],
        explanation:
          "Quoting prices in a single currency makes cross-border price differences immediately visible, empowering consumers and businesses to shop across borders, sharpening competition, and compressing unjustified regional price gaps. However, a single currency does not eliminate shipping costs or automatically equalise regional inflation rates.",
      },
      {
        id: "4a-trade-integration-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "economic-integration-wto",
        question:
          "Why do many economists warn that the rapid proliferation of overlapping bilateral and regional FTAs threatens the WTO's multilateral system?",
        options: [
          "Regional FTAs legally force every WTO member worldwide to adopt one Common External Tariff",
          "Preferential deals erode the MFN non-discrimination principle and create costly overlapping rules of origin",
          "Regional FTAs eliminate all trade creation while doubling international container-shipping freight rates",
          "Bilateral FTAs automatically restore full judicial staffing to the stalled WTO Appellate Body",
        ],
        answerIndex: 1,
        hints: [
          "Contrast discriminatory preferential tariff rates for FTA partners with multilateral MFN non-discrimination.",
          "Think about the compliance burden on exporters navigating dozens of conflicting origin rules ('spaghetti bowl').",
        ],
        explanation:
          "Proliferating bilateral and regional FTAs carve exceptions into the WTO's Most-Favoured-Nation (MFN) principle, risking trade diversion against excluded poorer countries and creating a 'spaghetti bowl' of conflicting rules of origin that raise business compliance costs. Regional FTAs do not restore the WTO Appellate Body or set a single global CET.",
      },
      {
        id: "4a-trade-integration-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "economic-integration-wto",
        question:
          "Why do small open economies such as Singapore strongly favour a rules-based **WTO** framework alongside regional FTAs?",
        options: [
          "Because WTO treaties reserve exclusive windfall quota rents for small nations in large Western markets",
          "Because WTO membership automatically grants small economies voting control over the European Central Bank",
          "Because WTO rules let small open economies levy arbitrary discriminatory tariffs on major powers",
          "Because transparent multilateral rules and dispute panels deter arbitrary trade coercion by larger powers",
        ],
        answerIndex: 3,
        hints: [
          "Without binding global trade rules, what bargaining power does a city-state of 6 million people have against a superpower?",
          "Think about predictability, non-discrimination (MFN), and impartial dispute panels.",
        ],
        explanation:
          "Small open economies lack the market size to win bilateral tariff wars against major powers; a rules-based WTO provides predictable MFN market access and neutral dispute panels that restrain unilateral coercion. Students sometimes wrongly assume WTO membership grants small nations special discriminatory tariff privileges.",
      },
      {
        id: "4a-trade-integration-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "economic-integration-wto",
        question:
          "How does **trade deflection** inside a Free Trade Area differ from **trade diversion** inside a Customs Union?",
        options: [
          "Trade deflection improves global allocative efficiency, whereas trade diversion lowers tariffs on outsiders",
          "Trade deflection occurs strictly in Monetary Unions, whereas trade diversion occurs only in PTAs",
          "Trade deflection routes outsider goods via the lowest-tariff FTA member; trade diversion switches imports from cheaper outsiders to costlier partners",
          "Trade deflection displaces high-cost domestic output with partner output; trade diversion removes all rules of origin",
        ],
        answerIndex: 2,
        hints: [
          "Why do FTAs need rules of origin? That specific loophole is called *trade deflection*.",
          "What welfare-reducing switch occurs inside a Customs Union because of the CET? That is *trade diversion*.",
        ],
        explanation:
          "Trade deflection happens in an FTA when non-member exporters route goods into the lowest-external-tariff member and re-export them duty-free to higher-tariff members (prevented by rules of origin). Trade diversion occurs in a Customs Union when zero internal tariffs plus a CET shift imports from a lower-cost non-member to a higher-cost bloc partner. Replacing costly domestic output with cheaper partner imports is trade *creation*, not deflection.",
      },
      {
        id: "4a-trade-integration-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        question:
          "Which policy design feature best explains why **South Korea's** 1960s–1990s infant-industry strategy (steel, autos, electronics) succeeded in building **dynamic comparative advantage**?",
        options: [
          "The government guaranteed permanent tariff walls indefinitely regardless of firm productivity or costs",
          "State support was temporary and tied strictly to global export performance targets, enforcing cost discipline",
          "Domestic firms were prohibited from importing any foreign capital machinery or engineering blueprints",
          "The government relied solely on fixed import quotas handed free of charge to overseas exporters",
        ],
        answerIndex: 1,
        hints: [
          "How did South Korea prevent sheltered firms like POSCO, Hyundai, and Samsung from turning into lazy 'perpetual infants'?",
          "Notice the role of global export benchmarks and phasing out protection as firms slid down their LRAC curves.",
        ],
        explanation:
          "South Korea conditioned temporary credit, subsidies, and protection on strict global export performance targets, forcing firms to innovate, exploit economies of scale, and drive LRAC below world prices before shields were phased out. By contrast, permanent inward-looking protection without export discipline breeds X-inefficiency and stagnation.",
      },
      {
        id: "4a-trade-integration-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "arguments-for-against-protection",
        question:
          "What key policy trade-off was highlighted by economic evaluations of the **2018 US Section 232 steel and aluminium tariffs**?",
        options: [
          "Modest upstream steel-job gains were offset by steep input-cost hikes for downstream firms and foreign retaliation",
          "Downstream US carmakers cut retail vehicle prices sharply because protected domestic steel grew cheaper",
          "US agricultural exporters faced zero retaliatory tariffs because national-security duties cannot be countered",
          "Domestic US steel mills slashed production immediately because tariffs shifted domestic supply leftwards",
        ],
        answerIndex: 0,
        hints: [
          "Recall the real-world Section 232 case study: steel tariffs were 25% and aluminium tariffs 10%.",
          "Think about BOTH downstream US manufacturers (autos, machinery, construction) AND trading partners (EU, China, Canada, Mexico).",
        ],
        explanation:
          "While the 2018 Section 232 tariffs modestly raised US steel output and employment, they inflated input costs for far larger downstream US manufacturing sectors (autos, construction, machinery) and provoked retaliatory tariffs from the EU, China, Canada, and Mexico — costing an estimated $650,000+ per protected steel job. Upstream protection never lowers downstream input prices.",
      },
      {
        id: "4a-trade-integration-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "arguments-for-against-protection",
        question:
          "How do discretionary **import quota licences** and selective tariff exemptions foster **rent-seeking** and weaker long-run innovation?",
        options: [
          "By exposing sheltered local monopolies to fierce global price competition and constant R&D pressure",
          "By forcing protected domestic manufacturers to cut marginal costs below `P_w` to survive",
          "By diverting firm resources toward political lobbying for lucrative windfall rents rather than cutting costs",
          "By channelling customs revenues automatically to poor households through progressive cash transfers",
        ],
        answerIndex: 2,
        hints: [
          "When government officials decide who receives valuable quota licences or tariff exemptions, how do firms compete for profits?",
          "Contrast productive investment in innovation with unproductive lobbying and corruption.",
        ],
        explanation:
          "Discretionary quota licences and tariff exemptions create huge windfall rents, incentivising firms to spend scarce capital and executive effort lobbying officials (or paying bribes) rather than lowering production costs or innovating — lowering dynamic efficiency. Sheltering firms weakens rather than sharpens competitive pressure to cut costs.",
      },
      {
        id: "4a-trade-integration-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        question:
          "What is the primary economic justification offered by the European Union for its **Carbon Border Adjustment Mechanism (CBAM)** on carbon-intensive imports such as steel and cement?",
        options: [
          "To replace the Eurozone's shared euro currency with independently floating national currencies",
          "To eliminate all domestic carbon pricing and emissions trading inside European industrial plants",
          "To subsidise coal-powered foreign steel mills so they can expand exports below marginal social cost",
          "To internalise negative carbon externalities and prevent 'carbon leakage' to weakly regulated jurisdictions",
        ],
        answerIndex: 3,
        hints: [
          "If European producers pay a carbon price but imports from untaxed countries do not, where might heavy industry relocate?",
          "Connect border carbon charges to correcting a global negative production externality.",
        ],
        explanation:
          "The EU's CBAM charges carbon-intensive imports a border price matching EU carbon rules in order to internalise unpriced greenhouse-gas externalities and stop firms shifting dirty production abroad ('carbon leakage'). While justified on externality grounds, developing exporters critique it as potential green protectionism. It reinforces rather than eliminates EU domestic carbon pricing.",
      },
      {
        id: "4a-trade-integration-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        question:
          "How do IB economists typically evaluate temporary trade protection aimed at cushioning a declining ('sunset') regional industry?",
        options: [
          "It may soften abrupt short-run structural unemployment, yet permanent barriers entrench inefficiency and slow adjustment",
          "It guarantees rapid long-run productivity growth in declining sectors without raising domestic retail prices",
          "It eliminates short-run structural unemployment permanently while instantly boosting national export competitiveness",
          "It incurs zero deadweight welfare loss provided the protected declining sector employs over 10,000 workers",
        ],
        answerIndex: 0,
        hints: [
          "Apply short-run versus long-run evaluation: what is the immediate social benefit, and what is the long-run resource-allocation cost?",
          "Does protecting a sunset industry ever eliminate deadweight loss simply because many workers are employed?",
        ],
        explanation:
          "Temporary protection for a declining sunset sector can cushion abrupt regional structural unemployment and social distress in the short run, buying time for workers to retrain. However, keeping tariffs permanently locks labour and capital into uncompetitive industries, harming consumers and long-run living standards. Protection always imposes DWL regardless of industry workforce size.",
      },
      {
        id: "4a-trade-integration-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        question:
          "Why do most economists prefer **targeted worker-retraining programmes** over permanent import tariffs when foreign competition displaces workers in a declining manufacturing sector?",
        options: [
          "Retraining pushes retail consumer prices up faster than tariffs while contracting long-run aggregate supply",
          "Retraining builds occupational mobility without distorting consumer prices, sparking retaliation, or breaching WTO rules",
          "Retraining requires zero public budget funding while generating substantial annual customs border revenue",
          "Retraining compels overseas exporters to abandon comparative advantage and raise global export prices",
        ],
        answerIndex: 1,
        hints: [
          "Compare how interventionist supply-side retraining affects consumer prices and LRAS versus how a border tariff affects them.",
          "Does worker retraining invite retaliatory foreign tariffs or violate WTO rules?",
        ],
        explanation:
          "Retraining and education policies tackle structural unemployment directly by raising displaced workers' occupational mobility and shifting LRAS rightwards — without raising regressive consumer prices, inflating downstream input costs, provoking foreign retaliation, or breaking WTO rules. Unlike tariffs, however, retraining does require public budget spending rather than raising customs revenue.",
      },
      {
        id: "4a-trade-integration-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "arguments-for-against-protection",
        question:
          "In an AD/AS macroeconomic framework, what is the primary short-run effect of imposing broad tariffs on imported industrial components and raw materials?",
        options: [
          "Higher imported input costs shift SRAS leftwards, generating cost-push inflation and lower real output",
          "Cheaper domestic raw materials shift LRAS rightwards, pushing the general price level downwards rapidly",
          "Falling unit production costs shift SRAS rightwards while eliminating cyclical unemployment completely",
          "Aggregate demand drops immediately to zero while domestic component prices fall below global levels",
        ],
        answerIndex: 0,
        hints: [
          "Imported semiconductors, steel, and chemicals are inputs for domestic factories.",
          "Which curve shifts when economy-wide production costs jump, and in which direction?",
        ],
        explanation:
          "Broad tariffs on imported raw materials and intermediate components raise per-unit production costs across domestic industries, shifting Short-Run Aggregate Supply (SRAS) leftwards — causing cost-push inflation alongside reduced real GDP. A common confusion is shifting SRAS rightwards as though tariffs lowered business input costs.",
      },
      {
        id: "4a-trade-integration-m5-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Why does **Singapore** maintain near-zero import tariffs alongside 27+ Free Trade Agreements (including ASEAN and RCEP) despite lacking domestic natural resources?",
        options: [
          "Because Singapore's small domestic market lets local factories hit minimum efficient scale without exporting",
          "Because zero tariffs maximise customs border duties as the primary revenue stream for public schools",
          "Because tariff-free inputs and global market access support entrepôt logistics, FDI, and economies of scale",
          "Because ASEAN membership legally compels every member state to adopt a single shared regional currency",
        ],
        answerIndex: 2,
        hints: [
          "Think about Singapore's role as an international shipping/entrepôt hub with almost zero raw materials and a small local population.",
          "How do 0% tariffs affect imported raw inputs, multinational FDI, and exporting firms' unit costs?",
        ],
        explanation:
          "With scarce natural resources and a tiny domestic market, Singapore relies on near-zero tariffs and an extensive network of 27+ FTAs (such as ASEAN and RCEP) to import inputs cheaply, anchor global entrepôt logistics and multinational FDI, and give firms global scale to lower LRAC. Zero tariffs obviously eliminate rather than maximise customs revenue.",
      },
      {
        id: "4a-trade-integration-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Which market failure is omitted from the basic Ricardian comparative advantage model when rapid export specialisation spurs tropical deforestation and long-distance freight shipping?",
        options: [
          "Positive consumption externalities that leave free-trade consumption below the socially optimal quantity",
          "Natural monopoly economies of scale preventing price competition inside domestic agricultural markets",
          "Asymmetric monetary information between independent central banks operating inside a monetary union",
          "Unpriced negative environmental externalities where market prices understate true marginal social costs",
        ],
        answerIndex: 3,
        hints: [
          "Does the market price of a shipped commodity normally include the social cost of carbon emissions and habitat destruction?",
          "Contrast marginal private cost (`MPC`) with marginal social cost (`MSC`).",
        ],
        explanation:
          "Basic Ricardian theory assumes market prices reflect full opportunity costs and ignores environmental externalities. When export specialisation accelerates deforestation, pollution, or carbon-intensive long-distance shipping, marginal social cost exceeds marginal private cost (`MSC > MPC`), creating negative externalities and allocative inefficiency rather than positive consumption externalities.",
      },
      {
        id: "4a-trade-integration-m5-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "economic-integration-wto",
        question:
          "Why is a **large, economically diverse** Customs Union more likely to generate net welfare gains than a small, narrow Customs Union with a high Common External Tariff?",
        options: [
          "A larger bloc permanently blocks internal price competition from lowering domestic retail prices",
          "A larger, diverse bloc is more likely to contain low-cost producers internally, boosting trade creation over diversion",
          "A larger bloc removes any need for inefficient domestic industries to contract or reallocate resources",
          "A larger bloc automatically raises external tariffs on non-members to maximise welfare-reducing trade diversion",
        ],
        answerIndex: 1,
        hints: [
          "Remember that trade diversion happens when the world's cheapest supplier sits *outside* the bloc.",
          "As a bloc grows larger and more economically diverse, is the lowest-cost supplier more or less likely to be *inside* the bloc?",
        ],
        explanation:
          "A large, diverse Customs Union is far more likely to encompass highly efficient, low-cost producers within its borders, expanding trade creation (displacing high-cost domestic firms) while minimising trade diversion away from outsiders — especially when paired with a low CET. A small bloc with a high CET conversely amplifies trade diversion.",
      },
    ],
  },

  // =========================================================================
  // MCQ PAPER 6 — HL Paper 3 Quantitative Modelling & Exam Mastery
  // answerIndex spread: 0×5, 1×5, 2×5, 3×5
  // =========================================================================
  {
    id: "4a-trade-integration-m6",
    title: "MCQ Paper 6 — HL Paper 3 Quantitative Modelling & Exam Mastery",
    questions: [
      {
        id: "4a-trade-integration-m6-q01",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Consider the following **input table** (labour hours required per unit): **Country U** needs **8 hours per solar panel** and **2 hours per jacket**; **Country V** needs **12 hours per solar panel** and **4 hours per jacket**. What is Country V's opportunity cost of producing **1 solar panel**, and which country holds the comparative advantage in solar panels?",
        options: [
          "4 jackets per solar panel; Country U has comparative advantage in solar panels",
          "0.33 jackets per solar panel; Country U has comparative advantage in solar panels",
          "3 jackets per solar panel; Country U has comparative advantage in solar panels",
          "3 jackets per solar panel; Country V has comparative advantage in solar panels",
        ],
        answerIndex: 3,
        hints: [
          "Notice this is an *input* (hours per unit) schedule, so opportunity cost uses 'This Over Other' (`Hours for Panel / Hours for Jacket`).",
          "Compute both countries' OCs of 1 solar panel: Country U = {{8/2}}; Country V = {{12/4}}. Whichever has the lower OC holds comparative advantage.",
        ],
        explanation:
          "Using an input table, Country V gives up `12 / 4 = 3` jackets per solar panel, while Country U gives up `8 / 2 = 4` jackets per solar panel. Because `3 < 4`, Country V holds the comparative advantage in solar panels even though Country U holds an absolute advantage in both goods (`8 < 12` and `2 < 4`). Applying 'Other Over This' by mistake inverts the ratio to `0.33`.",
      },
      {
        id: "4a-trade-integration-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Determine",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "With identical resources, **Country E** can produce at most **90 tonnes of corn** OR **45 bikes**, while **Country F** can produce at most **60 tonnes of corn** OR **15 bikes**. Which international exchange rate for **1 tonne of corn** allows **both** nations to gain strictly from trade?",
        options: [
          "1 tonne of corn = 0.25 bikes",
          "1 tonne of corn = 0.40 bikes",
          "1 tonne of corn = 0.60 bikes",
          "1 tonne of corn = 3.00 bikes",
        ],
        answerIndex: 1,
        hints: [
          "Read the unit carefully: we want the opportunity cost of **1 tonne of corn** measured in **bikes** (`Max Bikes / Max Corn`).",
          "Country E gives up {{45/90}} = `0.50` bikes per corn; Country F gives up {{15/60}} = `0.25` bikes per corn. Pick a value strictly inside `0.25 < P < 0.50`.",
        ],
        explanation:
          "Country F's OC of 1 tonne of corn is `15 / 60 = 0.25` bikes, while Country E's is `45 / 90 = 0.50` bikes. Mutually beneficial trade requires `0.25 < P < 0.50` bikes per tonne of corn — satisfied only by `0.40` bikes. Picking `0.25` leaves Country F with zero gain, while `3.00` falls into the classic trap of inverting the ratio into corn per bike (`2 < P < 4`).",
      },
      {
        id: "4a-trade-integration-m6-q03",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Two islands, **Coralia** and **Timberia**, devote half of their labour force to oats and half to tractors under autarky. Maximum single-good capacity is **80 tonnes of oats** or **40 tractors** in Coralia, and **60 tonnes of oats** or **60 tractors** in Timberia (giving combined autarky output of **70 oats** and **50 tractors**). If each island reallocates 100% of resources into its comparative-advantage good, how does combined output change?",
        options: [
          "Combined oats rise by 20 tonnes while combined tractors fall by 10 units",
          "Combined oats stay at 70 tonnes while combined tractors rise by 20 units",
          "Combined oats rise by 10 tonnes and combined tractors rise by 10 units",
          "Combined oats fall by 10 tonnes while combined tractors rise by 30 units",
        ],
        answerIndex: 2,
        hints: [
          "Compare each island's opportunity cost of 1 tractor: Coralia gives up `80/40 = 2` oats, whereas Timberia gives up `60/60 = 1` oat.",
          "With complete specialisation, Coralia makes 80 oats and Timberia makes 60 tractors — compare `(80, 60)` against autarky `(70, 50)`.",
        ],
        explanation:
          "Coralia holds comparative advantage in oats (`40/80 = 0.5 < 1` tractor/oat) and outputs `80` oats; Timberia holds comparative advantage in tractors (`60/60 = 1 < 2` oats/tractor) and outputs `60` tractors. Compared with autarky totals (`70` oats, `50` tractors), total output expands simultaneously by `+10` tonnes of oats and `+10` tractors without adding resources. Reversing specialisations wrongly reduces combined output.",
      },
      {
        id: "4a-trade-integration-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "A small country has domestic demand **`Q_d = 200 − 4P`** and domestic supply **`Q_s = 20 + 2P`**, facing a free-trade world price **`P_w = $15`**. If the government levies a **$5 specific tariff** (lifting domestic price to `$20`), what is **government tariff revenue**?",
        options: [
          "$300",
          "$450",
          "$600",
          "$150",
        ],
        answerIndex: 0,
        hints: [
          "Substitute the post-tariff price `P = $20` into BOTH `Q_d` and `Q_s` to find post-tariff imports `Q_4 − Q_3`.",
          "Multiply post-tariff imports (`120 − 60`) by the `$5` specific tariff.",
        ],
        explanation:
          "At `P = $20`, domestic supply is `Q_3 = 20 + 2(20) = 60` and domestic demand is `Q_4 = 200 − 4(20) = 120`, yielding post-tariff imports of `120 − 60 = 60` units. Government tariff revenue equals `60 × $5 = $300`. Multiplying pre-tariff imports (`90`) by `$5` erroneously yields `$450`, while multiplying total demand (`120`) by `$5` yields `$600`.",
      },
      {
        id: "4a-trade-integration-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "Using the linear market **`Q_d = 200 − 4P`** and **`Q_s = 20 + 2P`** (`P_w = $15`) with a **$5 specific tariff** (`P = $20`), what are the separate **production inefficiency DWL** and **consumption inefficiency DWL**?",
        options: [
          "Production DWL = $50; Consumption DWL = $25",
          "Production DWL = $25; Consumption DWL = $50",
          "Production DWL = $50; Consumption DWL = $100",
          "Production DWL = $75; Consumption DWL = $75",
        ],
        answerIndex: 1,
        hints: [
          "Find `Q_1` (`P = 15`) and `Q_3` (`P = 20`) along `Q_s = 20 + 2P`, then `Q_2` (`P = 15`) and `Q_4` (`P = 20`) along `Q_d = 200 − 4P`.",
          "Apply `{{1/2}} × base × $5` separately to each triangle: `(60 − 50)` for production and `(140 − 120)` for consumption.",
        ],
        explanation:
          "Supply expands from `Q_1 = 50` to `Q_3 = 60` (`+10` units), so Production DWL = `{{1/2}} × 10 × $5 = $25`. Demand contracts from `Q_2 = 140` to `Q_4 = 120` (`−20` units), so Consumption DWL = `{{1/2}} × 20 × $5 = $50`. Notice Consumption DWL is double Production DWL because demand responds twice as strongly to price (`4` vs `2`); omitting the `{{1/2}}` factor wrongly doubles both to `$50` and `$100`.",
      },
      {
        id: "4a-trade-integration-m6-q06",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "During a multilateral liberalisation reform, a price-taking importer slashes its specific wheat duty by two-thirds — from **$21/tonne** down to **$7/tonne** — in a market with straight-line domestic supply and demand curves. If the original **$21** duty caused **$270 thousand** in combined efficiency loss, how much deadweight welfare loss remains at **$7/tonne**?",
        options: [
          "$30 thousand",
          "$90 thousand",
          "$135 thousand",
          "$180 thousand",
        ],
        answerIndex: 0,
        hints: [
          "Cutting the duty from `$21` to `$7` shrinks the tariff height to `{{7/21}} = {{1/3}}` of its starting level.",
          "Because linear curves shrink both triangle heights AND horizontal bases by `{{1/3}}`, multiply `$270k` by `({{1/3}})² = {{1/9}}`.",
        ],
        explanation:
          "With linear domestic curves, cutting the tariff to one-third (`{{7/21}} = {{1/3}}`) scales both the vertical height and horizontal bases of the two DWL triangles to one-third, reducing total deadweight loss to `({{1/3}})² = {{1/9}}` of its initial value: `$270k / 9 = $30 thousand`. Dividing linearly by `3` to obtain `$90 thousand` ignores that the triangle bases also shrink by two-thirds.",
      },
      {
        id: "4a-trade-integration-m6-q07",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "In a small economy's timber market, domestic demand is **`Q_d = 150 − 3P`** and domestic supply is **`Q_s = 10 + 2P`** (in thousand cubic metres, `P` in `$`), with world price **`P_w = $10`**. To expand local timber output from `30` thousand to **50 thousand cubic metres** via a physical quota, what **import quota ceiling** is needed and what total **quota rent** arises?",
        options: [
          "Quota ceiling = 90 thousand; quota rent = $900 thousand",
          "Quota ceiling = 50 thousand; quota rent = $500 thousand",
          "Quota ceiling = 40 thousand; quota rent = $800 thousand",
          "Quota ceiling = 40 thousand; quota rent = $400 thousand",
        ],
        answerIndex: 3,
        hints: [
          "Substitute target local output `Q_3 = 50` into `Q_s = 10 + 2P` to find the required domestic market price `P_q`.",
          "At `P_q = $20`, evaluate `Q_4 = 150 − 3(20)`, subtract `Q_3 = 50` for the quota ceiling, and multiply by `(P_q − P_w)` for quota rent.",
        ],
        explanation:
          "To lift local timber supply to `50k` along `Q_s = 10 + 2P`, domestic price must rise to `P_q = $20`. At `$20`, domestic buyers demand `Q_4 = 150 − 3(20) = 90k`, requiring a physical import ceiling of `90k − 50k = 40 thousand` cubic metres. Quota rent equals `40k × ($20 − $10) = $400 thousand`. Multiplying `40k` by the full price `$20` (`$800k`) wrongly counts total import revenue instead of the windfall rent above `P_w`.",
      },
      {
        id: "4a-trade-integration-m6-q08",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "In that same timber market (`P_w = $10`, `P_q = $20`, `Q_1 = 30k`, `Q_3 = 50k`, `Q_4 = 90k`, `Q_2 = 120k`, quota ceiling = `40k`), suppose the government allocates all import licences **free of charge to foreign timber exporters**. What is the importing country's **total net welfare loss**?",
        options: [
          "$250 thousand",
          "$400 thousand",
          "$650 thousand",
          "$1,050 thousand",
        ],
        answerIndex: 2,
        hints: [
          "Sum all three domestic welfare losses: Production DWL + Consumption DWL + Quota Rent transferred abroad.",
          "Compute `{{1/2}}(50k − 30k)(10)` + `{{1/2}}(120k − 90k)(10)` + `40k × ($20 − $10)`.",
        ],
        explanation:
          "Production DWL is `{{1/2}}(50k − 30k) × $10 = $100k`, Consumption DWL is `{{1/2}}(120k − 90k) × $10 = $150k`, and the quota rent leaking abroad to foreign licence holders is `40k × $10 = $400k` — yielding a total domestic welfare loss of `$650 thousand` (matching `ΔCS − ΔPS = $1,050k − $400k`). Reporting `$250 thousand` mistakenly treats foreign-held quota rent as retained domestically, while `$1,050 thousand` omits domestic producer gains.",
      },
      {
        id: "4a-trade-integration-m6-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        question:
          "Two small economies face the same world price `P_w`, identical domestic supply curves, and the same free-trade quantity demanded `Q_2`, and both levy a `$10` specific tariff. Country A has **price-inelastic** domestic demand, whereas Country B has **price-elastic** domestic demand. How do their **consumption DWL** and **tariff revenue** compare?",
        options: [
          "Country A incurs smaller consumption DWL and collects higher government tariff revenue than Country B",
          "Country A incurs larger consumption DWL and collects lower government tariff revenue than Country B",
          "Both economies incur identical consumption DWL because the specific tariff height is `$10` in both",
          "Country A suffers zero consumer surplus loss because inelastic demand stops domestic price rising",
        ],
        answerIndex: 0,
        hints: [
          "Compare how sharply quantity demanded falls (`Q_2 − Q_4`) when price rises by `$10` along a steep (inelastic) vs flat (elastic) demand curve.",
          "A smaller drop in consumption means a narrower consumption DWL triangle AND a wider post-tariff import rectangle (`Q_4 − Q_3`).",
        ],
        explanation:
          "When demand is price-inelastic (Country A), the `$10` price rise causes a much smaller contraction in quantity demanded (`Q_2 − Q_4` is narrow), making consumption DWL `{{1/2}}(Q_2 − Q_4)t` smaller while keeping post-tariff imports (`Q_4 − Q_3`) larger — boosting government tariff revenue. However, inelastic demand still inflicts a large consumer surplus loss, rather than preventing prices from rising.",
      },
      {
        id: "4a-trade-integration-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "At world price **`P_w = $40`**, a small economy imposes a **$10 specific tariff** (raising domestic price to **$50**). At `$50`, domestic firms produce **35 thousand units** and domestic consumers purchase **80 thousand units**. What are total post-tariff sales revenues earned by **domestic producers** and by **foreign exporters** (net of the tariff)?",
        options: [
          "Domestic producers: $1,400 thousand; Foreign exporters: $2,250 thousand",
          "Domestic producers: $1,750 thousand; Foreign exporters: $2,250 thousand",
          "Domestic producers: $1,750 thousand; Foreign exporters: $450 thousand",
          "Domestic producers: $1,750 thousand; Foreign exporters: $1,800 thousand",
        ],
        answerIndex: 3,
        hints: [
          "Domestic firms keep the full tariff-inclusive price (`$50`) on their `35` thousand domestic units.",
          "Post-tariff imports equal `80k − 35k = 45k` units; remember foreign exporters receive only `$40` per unit because the `$10` duty goes to the domestic government.",
        ],
        explanation:
          "Domestic producers sell `35k` units at `$50`, earning `$1,750 thousand`. Post-tariff imports are `80k − 35k = 45k` units; consumers pay `$2,250k` for them, of which `$450k` (`45k × $10`) goes to the importing government and `45k × $40 = $1,800 thousand` goes to foreign exporters. Assigning `$2,250 thousand` to foreign exporters double-counts government tariff revenue.",
      },
      {
        id: "4a-trade-integration-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "A small economy has domestic demand **`Q_d = 100 − P`** and domestic supply **`Q_s = P`**, with world price **`P_w = $20`**. What specific tariff **`t`** will reduce import volume to **exactly half** of its free-trade level?",
        options: [
          "$35 per unit",
          "$15 per unit",
          "$30 per unit",
          "$10 per unit",
        ],
        answerIndex: 1,
        hints: [
          "First find free-trade imports at `P = $20`: `(100 − 20) − 20 = 60` units; half of that is `30` units.",
          "Solve `Q_d − Q_s = 30`, i.e. `(100 − P) − P = 30`, for the required domestic price `P`, then subtract `P_w = $20`.",
        ],
        explanation:
          "Free-trade imports at `$20` are `80 − 20 = 60` units, so cutting imports in half requires `30` units. Setting `(100 − P) − P = 30` gives `2P = 70 ⇒ P = $35`, requiring a specific tariff `t = $35 − $20 = $15` per unit. Reporting `$35` gives the total domestic price rather than the tariff, while `$30` is the completely prohibitive tariff (`P_autarky = $50`).",
      },
      {
        id: "4a-trade-integration-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "trade-protection-diagrams",
        question:
          "In a small open economy's solar-glass market, domestic demand is **`Q_d = 140 − P`** and domestic supply is **`Q_s = 20 + P`** (in thousand panels, `P` in `$`), with world price **`P_w = $20`**. The treasury compares two policies that each raise local output from `40` thousand to **50 thousand panels**: a **$10 specific tariff** versus a **$10 per-unit production subsidy**. How do the two fiscal totals compare?",
        options: [
          "Tariff raises $800 thousand; subsidy costs $400 thousand",
          "Tariff raises $600 thousand; subsidy costs $100 thousand",
          "Tariff raises $600 thousand; subsidy costs $500 thousand",
          "Tariff raises $500 thousand; subsidy costs $600 thousand",
        ],
        answerIndex: 2,
        hints: [
          "For the `$10` tariff (`P = $30`), find post-tariff imports `Q_4 − Q_3 = (140 − 30) − (20 + 30)` and multiply by `$10`.",
          "For the `$10` production subsidy, remember the treasury pays `$10` on *all* `50` thousand domestic panels (`Q_3 × s`), not just `Q_1` or `Q_3 − Q_1`.",
        ],
        explanation:
          "At `$30` under the tariff, `Q_3 = 50k` and `Q_4 = 110k`, so post-tariff imports are `60k`, raising `60k × $10 = $600 thousand` in tariff revenue. Under the `$10` subsidy, local output reaches `Q_3 = 50k`, costing the treasury `50k × $10 = $500 thousand` (a `$1,100k` total budget swing!). Using pre-tariff imports (`80k`) wrongly gives `$800k`, and subsidising only the `10k` expansion wrongly gives `$100k`.",
      },
      {
        id: "4a-trade-integration-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "In a small economy with **`Q_d = 120 − 2P`**, **`Q_s = 2P`**, and **`P_w = $15`**, the government grants domestic firms a **$5 per-unit domestic production subsidy**. What are (i) the change in domestic consumer surplus (`ΔCS`) and (ii) the **total deadweight welfare loss**?",
        options: [
          "ΔCS = −$425; Total DWL = $50",
          "ΔCS = +$425; Total DWL = $25",
          "ΔCS = $0; Total DWL = $50",
          "ΔCS = $0; Total DWL = $25",
        ],
        answerIndex: 3,
        hints: [
          "Under a domestic production subsidy in a small open economy, does the price paid by consumers change from `$15`?",
          "Compute domestic output at `P = $15` (`Q_1 = 30`) and at effective producer price `P_w + s = $20` (`Q_3 = 40`), then calculate the production DWL triangle `{{1/2}}(Q_3 − Q_1)s`.",
        ],
        explanation:
          "Because tariff-free imports keep consumer price anchored at `$15`, consumer surplus is unchanged (`ΔCS = $0`) and consumption DWL is `$0`. Domestic producers receive `$20`, raising supply from `Q_1 = 30` to `Q_3 = 40`, creating only production DWL = `{{1/2}}(40 − 30) × $5 = $25`. Reporting `ΔCS = −$425` and `DWL = $50` mistakenly computes the figures for a `$5` import tariff.",
      },
      {
        id: "4a-trade-integration-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Deduce",
        guideRef: "economic-integration-wto",
        question:
          "A policy review examines electric-scooter batteries under a **$10/unit** border duty. Manufacturing costs per battery are **$80** locally in Nation Alpha, **$68** in prospective bloc partner Beta, and **$55** in non-member Gamma. If Alpha signs a Customs Union with Beta (zero internal duty, **$10 CET** kept against Gamma), what happens to Alpha's battery sourcing and welfare?",
        options: [
          "Neither trade creation nor trade diversion occurs because Gamma (`$65` with CET) stays cheaper than Beta (`$68`)",
          "Trade diversion occurs, reducing Nation Alpha's net national welfare by `$13` per imported battery",
          "Trade creation occurs, raising Nation Alpha's net national welfare by `$12` per imported battery",
          "Local factories displace Gamma because the `$10` CET pushes Gamma's delivered price above `$80`",
        ],
        answerIndex: 0,
        hints: [
          "Always compare exact delivered retail prices BOTH before and after forming the Customs Union!",
          "After the union, compare Beta duty-free (`$68`) against Gamma plus the `$10` CET (`$55 + $10`). Which supplier still wins buyers?",
        ],
        explanation:
          "Before the union, buyers imported from Gamma at `$55 + $10 = $65`. After forming the union with Beta, Beta enters duty-free at `$68`, which is STILL dearer than Gamma's `$65` tariff-inclusive price! Consequently Alpha keeps importing from Gamma, causing neither trade creation nor trade diversion. Students who blindly compute `$68 − $55 = $13` without checking whether sourcing actually switches fall into a classic HL trap.",
      },
      {
        id: "4a-trade-integration-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "economic-integration-wto",
        question:
          "Nation Z produces no olive oil domestically and has linear demand **`Q_d = 100 − 2P`** (thousand litres). Non-member M supplies oil at **$20/litre**, while Partner L supplies at **$22/litre**. Under a pre-union **$20/litre** tariff on all imports, Nation Z buys `20` thousand litres from M at `$40`. After forming a Customs Union with L (`0%` on L, `$20` CET kept on M), price drops to `$22` and demand expands to `56` thousand litres. What is Nation Z's **net national welfare change**?",
        options: [
          "+$684 thousand net welfare gain",
          "−$40 thousand net welfare loss",
          "+$284 thousand net welfare gain",
          "−$400 thousand net welfare loss",
        ],
        answerIndex: 2,
        hints: [
          "Compare the consumption trade-creation triangle on the 36k extra litres (`{{1/2}} × 36k × ($40 − $22)`) against the trade-diversion cost on the original 20k litres (`20k × ($22 − $20)`).",
          "Double-check with `ΔCS + ΔGovt Revenue`: trapezoid `{{1/2}}(20k + 56k) × $18` minus lost tariff revenue (`20k × $20`).",
        ],
        explanation:
          "Consumer surplus expands by trapezoid `{{1/2}}(20k + 56k) × $18 = +$684 thousand`, while the government loses `20k × $20 = $400 thousand` in tariff revenue — producing a **net welfare gain of `+$284 thousand`** (equivalently `+$324k` consumption trade-creation triangle minus `$40k` trade-diversion loss)! Stopping at `−$40k` ignores the huge consumption gain from cutting a high pre-union tariff, while `+$684k` overlooks lost customs revenue.",
      },
      {
        id: "4a-trade-integration-m6-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "arguments-for-against-protection",
        question:
          "An import tariff on aluminium saves **2,500 domestic smelter jobs** while raising domestic aluminium prices by **$400 per tonne**. Downstream aerospace and packaging firms purchase **300,000 tonnes** of aluminium per year. What is the annual additional input cost imposed on downstream firms **per protected smelter job**?",
        options: [
          "$12,000 per protected job",
          "$48,000 per protected job",
          "$120,000 per protected job",
          "$24,000 per protected job",
        ],
        answerIndex: 1,
        hints: [
          "First multiply annual downstream aluminium purchases (`300,000` tonnes) by the `$400/tonne` price hike.",
          "Divide the total extra annual input cost (`$120,000,000`) by `2,500` protected jobs.",
        ],
        explanation:
          "Downstream firms face `300,000 × $400 = $120,000,000` (`$120 million`) in extra annual aluminium costs. Dividing across `2,500` protected jobs gives `$120,000,000 / 2,500 = $48,000` per saved job per year — illustrating why upstream input tariffs frequently cost far more in downstream competitiveness than the wages protected. A common arithmetic slip is misplacing a decimal to get `$120,000`.",
      },
      {
        id: "4a-trade-integration-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        question:
          "A small importing country levies a **25% ad valorem tariff** on rice when the world price is **`$200/tonne`** (giving a `$50/tonne` duty and `$250/tonne` domestic price). If a bumper global harvest lowers the world price to **`$160/tonne`**, what happens to the dollar tariff per tonne and domestic rice price?",
        options: [
          "Dollar tariff stays at $50/tonne and domestic price falls to $210/tonne",
          "Dollar tariff rises to $60/tonne and domestic price stays fixed at $250/tonne",
          "Dollar tariff falls to $40/tonne and domestic price falls to $200/tonne",
          "Dollar tariff falls to $25/tonne and domestic price falls to $185/tonne",
        ],
        answerIndex: 2,
        hints: [
          "An ad valorem tariff stays fixed at `25%` of the *new* world price (`$160`), NOT at a fixed `$50` per tonne.",
          "Compute `25% × $160`, then add that dollar duty onto `$160`.",
        ],
        explanation:
          "Under a `25%` ad valorem tariff, the new dollar duty scales down with the world price to `0.25 × $160 = $40/tonne`, lowering the domestic price to `$160 + $40 = $200/tonne`. Keeping the dollar duty fixed at `$50` (giving `$210`) confuses an ad valorem tariff with a specific tariff.",
      },
      {
        id: "4a-trade-integration-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Compare",
        guideRef: "trade-protection-diagrams",
        question:
          "A small importing economy evaluates three policies — a specific tariff `t`, a binding import quota yielding price `P_w + t`, or a per-unit domestic production subsidy `s = t` — each expanding domestic output identically from `Q_1` to `Q_3`. How does the **domestic producer surplus gain (`ΔPS`)** compare across the three policies?",
        options: [
          "Producer surplus gain is largest under the import tariff because shoppers lose the most surplus",
          "Producer surplus gain is largest under the production subsidy because total demand stays at `Q_2`",
          "Producer surplus gain is smallest under the import quota because foreign firms take quota rents",
          "Producer surplus gain is identical across all three policies because local firms receive `P_w + t` and supply `Q_3`",
        ],
        answerIndex: 3,
        hints: [
          "Check the effective price received by *domestic producers* and the resulting domestic quantity supplied under each of the three tools.",
          "Recall the trapezoid formula `ΔPS = {{1/2}}(Q_1 + Q_3) × ΔP`.",
        ],
        explanation:
          "Under all three equivalent tools, domestic firms receive the exact same effective price `P_w + t` and move up `S_dom` from `Q_1` to `Q_3`, generating the identical producer surplus trapezoid `{{1/2}}(Q_1 + Q_3)t`. The policies diverge sharply on consumer surplus, government finances, and total DWL — NOT on domestic producer surplus gain.",
      },
      {
        id: "4a-trade-integration-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "benefits-trade-comparative-hl",
        question:
          "Country A's domestic opportunity cost of 1 machine is **2 tonnes of wheat**, while Country B's is **6 tonnes of wheat**. Country A specialises in machines and Country B specialises in wheat. If the agreed international terms of trade settles at **1 machine = 5.5 tonnes of wheat**, how are the gains from trade distributed?",
        options: [
          "Both nations gain strictly, with Country A capturing the much larger share of trade gains",
          "Both nations gain strictly, with Country B capturing the much larger share of trade gains",
          "Only Country A gains while Country B suffers a net welfare loss inside its domestic PPC",
          "Both nations capture identical gains because `5.5` lies inside the valid terms-of-trade range",
        ],
        answerIndex: 0,
        hints: [
          "Check how far `5.5` lies from each country's domestic opportunity cost (`2` for Country A vs `6` for Country B).",
          "Country A exports machines for `5.5` wheat instead of its cost `2`; Country B imports machines for `5.5` wheat instead of its cost `6`.",
        ],
        explanation:
          "Because `2 < 5.5 < 6`, both countries still consume strictly beyond their domestic PPCs. However, Country A earns `5.5 − 2 = 3.5` extra tonnes of wheat per exported machine, whereas Country B saves only `6 − 5.5 = 0.5` tonnes of wheat per imported machine — so Country A captures the lion's share of gains. Assuming any interior terms of trade splits gains equally is a frequent HL misconception.",
      },
      {
        id: "4a-trade-integration-m6-q20",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "economic-integration-wto",
        question:
          "Under **World Trade Organization (WTO)** rules, which national trade measure is formally **permitted** as a legal exception to the Most-Favoured-Nation (MFN) non-discrimination principle?",
        options: [
          "Levying an arbitrary 40% tariff solely on one rival country to shelter a declining domestic luxury brand",
          "Abolishing tariffs exclusively among partners inside a comprehensive regional Free Trade Area or Customs Union",
          "Blocking all judicial appointments to avoid complying with an unfavourable WTO dispute panel ruling",
          "Paying covert export subsidies so domestic firms can dump products below marginal cost in foreign markets",
        ],
        answerIndex: 1,
        hints: [
          "Remember the formal carve-outs to MFN mentioned in Section 4.4 of the guide (e.g., ASEAN, USMCA, EU).",
          "Distinguish permitted regional trading blocs from arbitrary discriminatory tariffs or covert predatory dumping.",
        ],
        explanation:
          "WTO rules explicitly allow members to form regional Free Trade Areas or Customs Unions that remove barriers across substantially all trade among partners without extending those zero rates to non-members (alongside special preferences for developing nations and proven anti-dumping duties). Arbitrary single-country tariffs and predatory export subsidies contravene WTO rules.",
      },
    ],
  },
];
