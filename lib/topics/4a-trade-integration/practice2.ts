import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3 — Comparative Advantage, Protection Diagrams & Welfare Geometry
  // ===========================================================================
  {
    id: "4a-trade-integration-p3",
    title: "Written Paper 3 — Comparative Advantage, Protection Diagrams & Welfare Geometry",
    questions: [
      {
        id: "4a-trade-integration-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "benefits-trade-comparative-hl",
        marks: 2,
        question:
          "Explain how international trade can generate both **short-run** and **long-run** macroeconomic growth in an open economy.",
        modelAnswer:
          "In the short run, stronger net exports (`X − M`) raise Aggregate Demand (`AD`), stimulating higher real output and employment through export-led expansion. In the long run, access to imported capital machinery, scarce raw materials, and embedded technology transfer boosts domestic productivity and innovation, shifting Long-Run Aggregate Supply (`LRAS`) rightwards and raising potential GDP.",
        markScheme: [
          {
            point: "Explains short-run channel: rising net exports (`X − M`) shift Aggregate Demand (AD) rightwards.",
            keywords: ["net exports", "aggregate demand"],
          },
          {
            point: "Explains long-run channel: imported capital goods, technology transfer, or competitive innovation shift LRAS rightwards.",
            keywords: ["capital machinery", "technology transfer", "lras"],
          },
        ],
        commonError:
          "Focusing exclusively on export-led AD increases while ignoring how imported capital machinery and R&D expand productive capacity (LRAS).",
        hints: [
          "Separate demand-side growth (`AD = C + I + G + (X − M)`) from supply-side potential capacity (`LRAS`).",
          "Explain how *imports* of capital machinery and embedded R&D actually help shift `LRAS` rightwards.",
        ],
      },
      {
        id: "4a-trade-integration-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "benefits-trade-comparative-hl",
        marks: 2,
        question:
          "Distinguish between **absolute advantage** and **comparative advantage**, stating how each is identified from two countries' linear Production Possibilities Curves (PPCs).",
        modelAnswer:
          "Absolute advantage (Adam Smith) occurs when a nation can produce a greater maximum quantity of a good using identical resources than another nation, read directly from the larger axis intercept on a linear PPC. Comparative advantage (David Ricardo) occurs when a nation can produce a good at a lower opportunity cost than its trading partner, determined by comparing the slopes of the two linear PPCs.",
        markScheme: [
          {
            point: "Defines absolute advantage (more output with identical resources) and identifies it from the larger axis intercept.",
            keywords: ["greater maximum quantity", "axis intercept"],
          },
          {
            point: "Defines comparative advantage (lower opportunity cost) and identifies it from the PPC slope.",
            keywords: ["lower opportunity cost", "slopes"],
          },
        ],
        commonError:
          "Swapping intercepts and slopes on a linear PPC, or claiming comparative advantage simply means producing more units overall.",
        hints: [
          "Contrast total maximum productivity (Adam Smith) with relative opportunity cost (David Ricardo).",
          "Link each concept explicitly to its visual geometric feature on a linear PPC (intercept vs slope).",
        ],
      },
      {
        id: "4a-trade-integration-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "benefits-trade-comparative-hl",
        marks: 4,
        question:
          "With identical resources, **Country A** can produce at most **180 tonnes of cocoa** OR **60 machines**, while **Country B** can produce at most **80 tonnes of cocoa** OR **40 machines**. Identify absolute advantage, calculate each nation's opportunity cost of 1 machine, determine specialisation, and state the mutually beneficial terms-of-trade range.",
        modelAnswer:
          "Country A holds an absolute advantage in both products because its maximum outputs exceed Country B's (`180 > 80` cocoa and `60 > 40` machines). Applying 'Other Over This' (`Cocoa / Machines`), Country A's opportunity cost of 1 machine is `{{180/60}} = 3` tonnes of cocoa, whereas Country B's is `{{80/40}} = 2` tonnes of cocoa. Because `2 < 3`, Country B holds the comparative advantage in machines and should specialise in machines, while Country A holds the comparative advantage in cocoa (`{{60/180}} = 0.33 < {{40/80}} = 0.50` machines per tonne) and should specialise in cocoa. Trade benefits both economies strictly at any exchange ratio satisfying `2 < P < 3` tonnes of cocoa per machine (for example, `2.5` tonnes), enabling both to consume strictly outside their domestic PPCs.",
        markScheme: [
          {
            point: "Correctly identifies that Country A holds absolute advantage in both cocoa and machines (`180 > 80` and `60 > 40`).",
            keywords: ["both products", "180 > 80"],
          },
          {
            point: "Accurately computes both opportunity costs of 1 machine: Country A = `3` cocoa and Country B = `2` cocoa.",
            keywords: ["180/60", "80/40"],
          },
          {
            point: "Correctly assigns specialisation: Country B in machines and Country A in cocoa.",
            keywords: ["specialise in machines", "specialise in cocoa"],
          },
          {
            point: "States mutually beneficial terms of trade strictly between `2` and `3` tonnes of cocoa per machine (consuming outside PPCs).",
            keywords: ["2 < p < 3", "outside their domestic ppcs"],
          },
        ],
        commonError:
          "Dividing backwards (`This / Other` instead of `Other / This`) or wrongly concluding Country A cannot gain from trading because it outproduces Country B in both goods.",
        hints: [
          "Check maximum intercepts first to identify absolute advantage, then apply 'Other Over This' (`Max Cocoa / Max Machines`) for opportunity cost.",
          "Remember that mutually beneficial terms of trade must lie *strictly* between the two countries' domestic opportunity costs.",
        ],
      },
      {
        id: "4a-trade-integration-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "benefits-trade-comparative-hl",
        marks: 3,
        question:
          "Explain why two countries with **parallel linear PPCs** cannot obtain comparative-advantage gains from trade, and explain why **concave (bowed-out) PPCs** lead to partial rather than complete specialisation.",
        modelAnswer:
          "Parallel linear PPCs have identical slopes, meaning both economies face the exact same domestic opportunity cost for each good; consequently, no intermediate international exchange ratio exists that beats domestic production costs, leaving zero Ricardian surplus from trade. In contrast, realistic concave (bowed-out) PPCs reflect imperfect factor mobility and specialised resources, generating increasing opportunity costs as a nation shifts more inputs into one export sector. As domestic opportunity cost rises until it matches the international terms of trade, further reallocation stops — resulting in partial rather than 100% specialisation.",
        markScheme: [
          {
            point: "Explains parallel linear PPCs have identical slopes and equal opportunity costs, leaving no mutually beneficial ToT gap.",
            keywords: ["identical slopes", "exact same domestic opportunity cost"],
          },
          {
            point: "Links concave (bowed-out) PPCs to imperfect factor mobility and increasing opportunity costs.",
            keywords: ["imperfect factor mobility", "increasing opportunity costs"],
          },
          {
            point: "Explains specialisation stops once rising domestic OC equals the world terms of trade, causing partial specialisation.",
            keywords: ["matches the international terms of trade", "partial rather than 100%"],
          },
        ],
        commonError:
          "Claiming parallel PPCs still yield gains as long as one curve lies further out (confusing absolute output differences with differing opportunity-cost slopes).",
        hints: [
          "What geometric feature of two parallel straight lines is identical, and what economic concept does that feature measure?",
          "On a bowed-out PPC, what happens to the opportunity cost of producing extra units as a country reallocates less suitable workers and land?",
        ],
      },
      {
        id: "4a-trade-integration-p3-q05",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "trade-protection-diagrams",
        marks: 3,
        question:
          "Using small-country trade theory, explain why moving from **autarky** to **free trade** at a world price `P_w` below domestic equilibrium creates a net gain in total economic surplus.",
        modelAnswer:
          "Because a small open economy is a price taker, world supply (`S_world`) is horizontal at `P_w` below the autarky price `P_autarky`. Opening borders drops the domestic price to `P_w`, contracting domestic production to `Q_1` (reducing domestic producer surplus) while expanding domestic consumption to `Q_2`, with imports supplying `Q_2 − Q_1`. Although domestic producers lose surplus, domestic consumers capture both the surplus transferred from producers and an extra net welfare triangle between `S_dom`, `D_dom`, and `P_w`, so total societal surplus rises strictly.",
        markScheme: [
          {
            point: "Establishes horizontal world supply at `P_w < P_autarky` causing domestic price to fall, output to shrink to `Q_1`, and consumption to expand to `Q_2` (imports `Q_2 − Q_1`).",
            keywords: ["price taker", "q_2 - q_1"],
          },
          {
            point: "Notes domestic producer surplus shrinks as local firms cut back high-cost output.",
            keywords: ["producer surplus", "contracting domestic production"],
          },
          {
            point: "Explains consumer surplus gains exceed producer surplus losses, generating a net total-surplus triangle gain.",
            keywords: ["net welfare triangle", "total societal surplus rises"],
          },
        ],
        commonError:
          "Claiming free trade makes *every* domestic stakeholder better off (overlooking that import-competing domestic producers lose producer surplus even though society gains overall).",
        hints: [
          "Describe what happens to domestic price, domestic quantity supplied (`Q_1`), and domestic quantity demanded (`Q_2`) when `P_w < P_autarky`.",
          "Compare the size of the consumer surplus gain against the domestic producer surplus loss.",
        ],
      },
      {
        id: "4a-trade-integration-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "trade-protection-diagrams",
        marks: 4,
        question:
          "Explain how a per-unit **domestic production subsidy** alters the small-country trade diagram and affects consumers, domestic producers, taxpayers, and allocative efficiency.",
        modelAnswer:
          "A per-unit subsidy `s` lowers domestic producers' marginal costs, shifting the domestic supply curve (`S_dom`) vertically downwards and rightwards by `s` to `S_dom + subsidy` while `S_world` stays unchanged at `P_w`. Domestic consumers continue paying `P_w` and purchasing `Q_2`, experiencing zero consumer surplus loss and zero consumption deadweight loss. Domestic producers receive `P_w + s` per unit, expanding output from `Q_1` to `Q_3`, raising producer surplus, and cutting imports to `Q_2 − Q_3`. Taxpayers finance total government expenditure equal to `Q_3 × s` (creating a fiscal opportunity cost), while society suffers only production inefficiency deadweight loss `{{1/2}}(Q_3 − Q_1)s` from replacing cheaper foreign supply with higher-cost local units.",
        markScheme: [
          {
            point: "States `S_dom` shifts vertically downwards/rightwards by `s` while `S_world` stays fixed at `P_w`.",
            keywords: ["s_dom + subsidy", "vertically downwards"],
          },
          {
            point: "Explains consumers stay at `P_w` and `Q_2` with zero loss of consumer surplus and zero consumption DWL.",
            keywords: ["zero consumer surplus loss", "zero consumption deadweight loss"],
          },
          {
            point: "Explains domestic producers receive `P_w + s`, expanding output from `Q_1` to `Q_3` (raising PS and cutting imports to `Q_2 − Q_3`).",
            keywords: ["p_w + s", "q_2 - q_3"],
          },
          {
            point: "Explains taxpayer budget cost (`Q_3 × s`, opportunity cost) and production-only inefficiency DWL `{{1/2}}(Q_3 − Q_1)s`.",
            keywords: ["q_3 × s", "production inefficiency deadweight loss"],
          },
        ],
        commonError:
          "Shifting `S_world` downwards instead of `S_dom`, claiming consumer prices fall below `P_w`, or calculating government cost as `Q_1 × s` instead of `Q_3 × s`.",
        hints: [
          "Specify *which* supply curve shifts and why consumer price remains pinned at `P_w`.",
          "Account for every stakeholder: consumers (`Q_2`), producers (`Q_1 → Q_3`), government/taxpayers (`Q_3 × s`), and production DWL.",
        ],
      },
      {
        id: "4a-trade-integration-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Outline",
        guideRef: "trade-protection-diagrams",
        marks: 3,
        question:
          "Outline two examples of **administrative (non-tariff) barriers** and explain how they restrict imports differently from a specific tariff.",
        modelAnswer:
          "Examples of administrative barriers include deliberately slow customs inspections or port red tape, idiosyncratic health/safety/packaging certification rules, and local-content mandates requiring a fixed domestic manufacturing share. Rather than imposing a transparent per-unit border tax, these non-tariff rules raise importers' compliance costs and delay shipments, shrinking import volumes and pushing up domestic retail prices indirectly. Crucially, unlike a specific tariff, administrative barriers generate zero direct customs tax revenue for the government and are often disguised behind legitimate consumer-safety or environmental claims.",
        markScheme: [
          {
            point: "Provides two valid examples (e.g. customs delays/red tape, strict health/safety/packaging standards, environmental certification, or local-content mandates).",
            keywords: ["customs inspections", "local-content", "packaging"],
          },
          {
            point: "Explains mechanism: raises compliance/delay costs for importers, reducing imports and raising prices indirectly.",
            keywords: ["compliance costs", "delay shipments"],
          },
          {
            point: "Contrasts with a tariff: raises zero government tariff revenue and can disguise protectionism behind safety/regulatory rules.",
            keywords: ["zero direct customs tax revenue", "disguised"],
          },
        ],
        commonError:
          "Treating administrative barriers as if they collect government customs revenue like tariffs or confusing them with explicit physical quotas.",
        hints: [
          "Name two concrete regulatory obstacles (such as customs red tape, packaging/safety standards, or local-content rules).",
          "Highlight both the indirect cost-raising mechanism and the absence of government tariff revenue.",
        ],
      },
      {
        id: "4a-trade-integration-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "trade-protection-diagrams",
        marks: 5,
        question:
          "A small country's wheat market is modelled by **`Q_d = 160 − 2P`** and **`Q_s = 20 + 2P`** (quantities in thousand tonnes, `P` in `$`), with free-trade world price **`P_w = $20`**. A **$10/tonne specific tariff** raises domestic price to `$30`. Calculate: (a) free-trade vs post-tariff imports, (b) domestic producer surplus gain, (c) government tariff revenue, (d) total deadweight welfare loss, and (e) confirm the consumer surplus loss identity.",
        modelAnswer:
          "(a) At `P_w = $20`, domestic output `Q_1 = 20 + 2(20) = 60` thousand tonnes and demand `Q_2 = 160 − 2(20) = 120` thousand tonnes, so free-trade imports are `60` thousand tonnes. At `$30`, `Q_3 = 20 + 2(30) = 80` thousand and `Q_4 = 160 − 2(30) = 100` thousand, cutting post-tariff imports to `20` thousand tonnes.\n(b) Domestic producer surplus gain is the trapezoid `{{1/2}}(60 + 80) × $10 = $700 thousand`.\n(c) Government tariff revenue equals `20 × $10 = $200 thousand`.\n(d) Production DWL is `{{1/2}}(80 − 60) × $10 = $100 thousand` and consumption DWL is `{{1/2}}(120 − 100) × $10 = $100 thousand`, yielding total deadweight welfare loss of `$200 thousand`.\n(e) Consumer surplus loss is `{{1/2}}(120 + 100) × $10 = $1,100 thousand`, which exactly matches `$700k (PS gain) + $200k (tariff revenue) + $200k (total DWL) = $1,100 thousand`.",
        markScheme: [
          {
            point: "Accurately calculates free-trade imports (`60` thousand tonnes) and post-tariff imports (`20` thousand tonnes).",
            keywords: ["60 thousand", "20 thousand"],
          },
          {
            point: "Accurately calculates domestic producer surplus gain = `$700 thousand` using trapezoid `{{1/2}}(60 + 80) × 10`.",
            keywords: ["$700 thousand", "700 thousand"],
          },
          {
            point: "Accurately calculates government tariff revenue = `$200 thousand` (`20k × $10`).",
            keywords: ["tariff revenue equals", "$200 thousand"],
          },
          {
            point: "Accurately calculates total DWL = `$200 thousand` (`$100k` production + `$100k` consumption).",
            keywords: ["$100 thousand", "total deadweight welfare loss of $200"],
          },
          {
            point: "Calculates consumer surplus loss = `$1,100 thousand` and verifies `700 + 200 + 200 = 1,100`.",
            keywords: ["$1,100 thousand", "1,100 thousand"],
          },
        ],
        commonError:
          "Omitting the `{{1/2}}` factor on DWL triangles (doubling DWL to `$400k`) or calculating tariff revenue on pre-tariff imports (`60k × $10 = $600k`) instead of post-tariff imports (`20k`).",
        hints: [
          "First find all four key quantities (`Q_1, Q_3, Q_4, Q_2`) by substituting `P = $20` and `P = $30` into `Q_s` and `Q_d`.",
          "Remember: `ΔPS` and `ΔCS` are trapezoids, tariff revenue is a rectangle on post-tariff imports, and each DWL area is a triangle (`{{1/2}} × base × height`).",
          "Use `ΔCS = ΔPS + Tariff Revenue + Total DWL` as your built-in self-check!",
        ],
      },
      {
        id: "4a-trade-integration-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "trade-protection-diagrams",
        marks: 5,
        question:
          "Analyse how a rightward shift in domestic demand affects domestic price, import volume, and economic rents differently under an existing **specific tariff** versus an existing **fixed import quota**.",
        modelAnswer:
          "Under an existing specific tariff `t`, world supply remains perfectly elastic (horizontal) at `P_w + t`. Consequently, when domestic demand shifts rightwards, the domestic price stays fixed at `P_w + t` and domestic output stays at `Q_3`; all extra demand is absorbed by expanding import volumes, which raises government tariff revenue automatically. Under an existing fixed physical import quota, however, import volume cannot expand beyond the legal ceiling (`S_dom + quota` is upward-sloping). Therefore, the rightward demand shift creates excess demand that drives the domestic price strictly upwards above `P_q`, inducing higher-cost domestic output while sharply inflating windfall quota rents `(P_q' − P_w) × Q_quota` — which leak abroad to foreign exporters unless the government competitively auctions licences.",
        markScheme: [
          {
            point: "Under a tariff, notes horizontal `S_world + t` keeps domestic price pinned at `P_w + t` and domestic output unchanged.",
            keywords: ["perfectly elastic", "stays fixed at p_w + t"],
          },
          {
            point: "Under a tariff, explains extra demand is met by rising import volume, increasing government tariff revenue.",
            keywords: ["expanding import volumes", "tariff revenue automatically"],
          },
          {
            point: "Under a fixed quota, explains legal volume cap prevents imports expanding so excess demand pushes domestic price higher above `P_q`.",
            keywords: ["legal ceiling", "excess demand", "above p_q"],
          },
          {
            point: "Explains the higher quota price expands high-cost domestic output and widens windfall quota rents.",
            keywords: ["inflating windfall quota rents", "higher-cost domestic"],
          },
          {
            point: "Evaluates rent incidence: wider quota rents leak abroad if foreign-held unless licences are competitively auctioned.",
            keywords: ["leak abroad", "competitively auctions"],
          },
        ],
        commonError:
          "Assuming a tariff and an equivalent quota behave identically after market shocks — overlooking that fixed quotas turn demand growth into steeper price spikes and larger quota rents.",
        hints: [
          "Compare the elasticity of total supply above `P_w`: horizontal at `P_w + t` under a tariff versus upward-sloping `S_dom + quota` under a quota.",
          "Trace how each regime absorbs extra quantity demanded — through extra imports or through a higher domestic price?",
          "Include what happens to government revenue versus windfall quota rents (and licence auctions).",
        ],
      },
      {
        id: "4a-trade-integration-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "trade-protection-diagrams",
        marks: 6,
        question:
          "Evaluate whether a low-income developing country seeking to boost domestic rice production should use a **specific import tariff**, a **physical import quota**, or a **domestic production subsidy**.",
        modelAnswer:
          "All three instruments can expand domestic rice output from `Q_1` to `Q_3` and deliver identical producer surplus gains, yet they impose sharply different welfare, equity, and fiscal trade-offs on a low-income economy. From a static efficiency and equity standpoint, a domestic production subsidy is theoretically superior: keeping the consumer price anchored at `P_w` avoids regressive food-price inflation for poor households and incurs zero consumption deadweight loss, leaving only production DWL (`{{1/2}}(Q_3 − Q_1)s`). However, subsidies demand heavy budget spending (`Q_3 × s`), which low-income governments with large informal sectors and narrow income-tax bases rarely can finance without cutting health/education or accumulating debt. A specific import tariff raises retail rice prices to `P_w + t` — harming poor urban consumers regressively and creating both production and consumption DWL — yet generates reliable, easy-to-collect customs revenue at ports (`(Q_4 − Q_3)t`) that can fund targeted cash relief or rural infrastructure. A physical import quota is typically the worst choice: it mirrors the tariff's regressive price hike and twin DWL triangles while risking severe domestic welfare loss if free quota rents leak to foreign exporters or fuel domestic licence corruption, unless licences are transparently auctioned. Overall, if fiscal space exists (or donors co-finance), a targeted production subsidy paired with agricultural R&D and irrigation is best for food security; where fiscal capacity is severely constrained, a modest temporary tariff recycling revenue into poor-household relief clearly outperforms an unauctioned quota.",
        markScheme: [
          {
            point: "Notes shared output/PS expansion across all three tools while framing efficiency, equity, and fiscal trade-offs.",
            keywords: ["identical producer surplus", "trade-offs"],
          },
          {
            point: "Evaluates production subsidy strength: keeps rice at `P_w` (avoids regressive food-price rise) with zero consumption DWL (production DWL only).",
            keywords: ["zero consumption deadweight loss", "anchored at p_w"],
          },
          {
            point: "Evaluates production subsidy limitation in a developing country: large budget cost (`Q_3 × s`) collides with narrow tax bases and opportunity cost in health/education.",
            keywords: ["narrow income-tax bases", "q_3 × s"],
          },
          {
            point: "Evaluates tariff trade-off: regressive price hike + twin DWL triangles vs reliable, low-cost border customs revenue in informal economies.",
            keywords: ["regressively", "customs revenue at ports"],
          },
          {
            point: "Evaluates quota weaknesses: regressive price hike + twin DWL + risk of foreign rent leakage / licence corruption unless auctioned.",
            keywords: ["leak to foreign exporters", "corruption", "auctioned"],
          },
          {
            point: "Reaches a nuanced, conditional judgement comparing fiscal capacity and complementary supply-side investment (irrigation/R&D/targeted relief).",
            keywords: ["overall", "fiscal capacity", "irrigation"],
          },
        ],
        commonError:
          "Recommending a domestic production subsidy automatically without evaluating whether a low-income developing government has the fiscal tax base to pay `Q_3 × s` sustainably.",
        hints: [
          "Compare all three policies on three explicit criteria: deadweight welfare loss, equity for low-income rice buyers, and government budget impact.",
          "Remember the developing-country fiscal constraint: tariffs raise easy border revenue whereas subsidies drain scarce public funds.",
          "Conclude with a conditional judgement rather than an unqualified one-size-fits-all choice.",
        ],
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4 — Arguments for Protection, Trading Blocs & Global Governance
  // ===========================================================================
  {
    id: "4a-trade-integration-p4",
    title: "Written Paper 4 — Arguments for Protection, Trading Blocs & Global Governance",
    questions: [
      {
        id: "4a-trade-integration-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "arguments-for-against-protection",
        marks: 3,
        question:
          "Using the concept of the **long-run average cost (LRAC) curve**, explain the economic rationale behind the **infant industry argument** for temporary trade protection.",
        modelAnswer:
          "Newly established industries in developing economies initially operate at small output (`Q_infant`), lacking economies of scale, skilled labour, and learning-by-doing, so their average unit cost (`AC_1`) sits above the world price (`P_w`) and prevents survival under free trade. Temporary tariffs or production subsidies shield these nascent firms while output expands toward `Q_mature`, allowing them to slide downwards along their LRAC curve until unit costs fall below `P_w` (`AC_2 < P_w`). Once the industry achieves international competitiveness and dynamic comparative advantage, protection should be removed so consumers enjoy world prices without permanent inefficiency.",
        markScheme: [
          {
            point: "Explains infant firms start at small output (`Q_infant`) with `AC_1 > P_w` due to lacking economies of scale / experience.",
            keywords: ["q_infant", "above the world price", "economies of scale"],
          },
          {
            point: "Explains temporary protection lets output expand so firms slide down their LRAC curve until `AC_2 < P_w`.",
            keywords: ["slide downwards", "fall below p_w", "ac_2"],
          },
          {
            point: "Notes protection must be temporary and phased out once dynamic comparative advantage is established.",
            keywords: ["dynamic comparative advantage", "removed"],
          },
        ],
        commonError:
          "Describing infant-industry protection as a permanent shield rather than a temporary bridge to push LRAC below `P_w`.",
        hints: [
          "Compare the infant firm's initial average cost (`AC_1`) against the prevailing world price (`P_w`).",
          "Explain how expanding output moves the firm along its LRAC curve and why protection must eventually end.",
        ],
      },
      {
        id: "4a-trade-integration-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "arguments-for-against-protection",
        marks: 3,
        question:
          "Define **dumping** in international trade, explain why the WTO permits **anti-dumping duties**, and identify one major difficulty in enforcing them fairly.",
        modelAnswer:
          "Dumping occurs when foreign producers export a product at a price below their domestic cost of production (or below their home-market selling price). The WTO permits targeted anti-dumping tariffs when material injury is demonstrated because predatory dumping can intentionally bankrupt domestic competitors, allowing foreign firms to capture monopoly power and subsequently raise consumer prices. In practice, however, genuine predatory dumping is very difficult to verify since foreign unit costs are opaque, meaning low import prices often simply reflect legitimate comparative advantage while domestic lobbies politicise anti-dumping claims as disguised protectionism.",
        markScheme: [
          {
            point: "Defines dumping accurately as exporting below cost of production (or below home-market price).",
            keywords: ["below their domestic cost", "home-market"],
          },
          {
            point: "Explains WTO anti-dumping rationale: preventing predatory pricing from driving local rivals bankrupt and creating later monopoly prices.",
            keywords: ["predatory", "bankrupt", "monopoly power"],
          },
          {
            point: "Identifies enforcement difficulty: hard to prove predatory intent vs legitimate comparative advantage, inviting politicised misuse.",
            keywords: ["legitimate comparative advantage", "politicise", "disguised protectionism"],
          },
        ],
        commonError:
          "Equating all cheap foreign imports with dumping, rather than distinguishing below-cost predatory pricing from genuine lower-cost comparative advantage.",
        hints: [
          "Anchor your definition in the relation between export price and unit production cost (or home price).",
          "Connect WTO anti-dumping rules to predatory monopoly risk, then explain why proving it is hard in practice.",
        ],
      },
      {
        id: "4a-trade-integration-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "arguments-for-against-protection",
        marks: 4,
        question:
          "A government levies a steel tariff that raises domestic steel prices by **$200/tonne** to protect **5,000 domestic steel jobs**, while local appliance and vehicle makers purchase **400,000 tonnes** of steel annually. Calculate the total annual extra input cost and cost per protected job, then explain the macroeconomic impact on SRAS, export competitiveness, and overall employment.",
        modelAnswer:
          "Downstream manufacturers incur `400,000 × $200 = $80,000,000` (`$80 million`) per year in additional steel input costs. Dividing across `5,000` protected steel positions gives `$80,000,000 / 5,000 = $16,000` per saved job annually in upstream steel penalties alone. Macroeconomically, steeper intermediate raw-material prices lift unit production costs across vehicle and appliance factories, shifting Short-Run Aggregate Supply (`SRAS`) leftwards and triggering cost-push inflation. Consequently, domestic finished exports lose price competitiveness overseas — risking net job losses in much larger downstream industries alongside retaliatory foreign tariffs against export sectors.",
        markScheme: [
          {
            point: "Accurately calculates total annual downstream input cost = `$80 million` (`400,000 × $200`).",
            keywords: ["$80 million", "80,000,000"],
          },
          {
            point: "Accurately calculates annual input cost per protected steel job = `$16,000` (`$80m / 5,000`).",
            keywords: ["$16,000", "16,000"],
          },
          {
            point: "Explains leftward SRAS shift and cost-push inflation from higher intermediate input prices.",
            keywords: ["sras", "leftwards", "cost-push inflation"],
          },
          {
            point: "Explains erosion of downstream export competitiveness, potential net job losses, and risk of foreign retaliation.",
            keywords: ["price competitiveness", "net job losses", "retaliatory"],
          },
        ],
        commonError:
          "Evaluating upstream tariffs solely by jobs gained inside steel mills while ignoring higher input costs and larger job losses across downstream steel-using industries.",
        hints: [
          "Multiply `400,000` tonnes by `$200`, then divide by `5,000` jobs.",
          "Trace how pricier steel shifts `SRAS` for downstream exporters and can provoke foreign retaliation.",
        ],
      },
      {
        id: "4a-trade-integration-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        marks: 4,
        question:
          "Evaluate the use of strict **environmental and safety import standards** (such as the EU Carbon Border Adjustment Mechanism, CBAM) as a justification for restricting imports.",
        modelAnswer:
          "On efficiency and sustainability grounds, border health, safety, and carbon rules correct genuine market failures: banning unsafe goods protects consumers from negative consumption externalities, while border carbon pricing like the EU's CBAM internalises greenhouse-gas emissions and prevents 'carbon leakage' when heavy industries relocate to lightly regulated jurisdictions. However, developing economies warn that stringent standards often operate as disguised 'green protectionism' because poorer exporters lack testing laboratories, certification finance, or low-carbon electricity grids, excluding them from lucrative markets despite smaller historical emissions. Thus, such standards are economically defensible only when applied transparently and non-discriminatorily alongside technical and financial transition support for developing exporters.",
        markScheme: [
          {
            point: "Explains valid market-failure correction: curbing unsafe imports (negative consumption externalities) and internalising carbon emissions.",
            keywords: ["market failures", "negative consumption externalities", "internalises"],
          },
          {
            point: "Links EU CBAM specifically to preventing 'carbon leakage' to weakly regulated jurisdictions.",
            keywords: ["carbon leakage", "cbam"],
          },
          {
            point: "Evaluates developing-country critique: disguised green protectionism penalising poorer exporters lacking testing/low-carbon infrastructure.",
            keywords: ["green protectionism", "testing laboratories", "poorer exporters"],
          },
          {
            point: "Reaches balanced judgement calling for transparent, non-discriminatory rules paired with transition/technical aid.",
            keywords: ["non-discriminatorily", "transition support", "economically defensible"],
          },
        ],
        commonError:
          "Treating environmental border adjustments as purely altruistic without weighing compliance barriers on developing nations — or dismissing all safety standards as pure protectionism.",
        hints: [
          "Explain the externality-correction rationale (including 'carbon leakage' under EU CBAM).",
          "Weigh that against developing countries' compliance hurdles ('green protectionism') and give a balanced conclusion.",
        ],
      },
      {
        id: "4a-trade-integration-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "arguments-for-against-protection",
        marks: 4,
        question:
          "Explain why protectionist policies frequently persist despite generating net deadweight welfare losses, and explain two hidden domestic costs they impose on households and firms.",
        modelAnswer:
          "Protectionism persists largely because of concentrated benefits versus dispersed costs: a small group of protected domestic firms and unions capture large financial gains and lobby politicians intensely, whereas millions of consumers each bear a modest individual loss and rarely organise to repeal tariffs. Beyond visible deadweight triangles, protection imposes a regressive distributional burden on households when tariffs raise prices of everyday essentials like food and clothing, taking a larger share of low-income families' budgets. For sheltered domestic firms, weaker global competitive pressure blunts the incentive to innovate and cut costs (breeding X-inefficiency), while discretionary quota licences and tariff exemptions divert resources into wasteful rent-seeking and corruption.",
        markScheme: [
          {
            point: "Explains political-economy persistence via concentrated benefits (intense firm lobbying) versus dispersed costs across millions of consumers.",
            keywords: ["concentrated benefits", "dispersed costs", "lobby"],
          },
          {
            point: "Explains regressive household impact: higher prices on staple goods consume a larger proportion of low-income budgets.",
            keywords: ["regressive", "low-income", "essentials"],
          },
          {
            point: "Explains reduced incentive to innovate / cut costs (X-inefficiency) among sheltered domestic producers.",
            keywords: ["innovate", "x-inefficiency"],
          },
          {
            point: "Explains rent-seeking and corruption induced by discretionary quota licences or tariff exemptions.",
            keywords: ["rent-seeking", "corruption"],
          },
        ],
        commonError:
          "Asserting tariffs persist because they raise aggregate national welfare, rather than explaining the political-economy asymmetry between concentrated producer lobbies and dispersed shoppers.",
        hints: [
          "Use the political-economy principle of concentrated benefits vs dispersed costs to explain persistence.",
          "Detail two distinct hidden costs: regressive impact on poorer households, and weaker innovation / rent-seeking among sheltered firms.",
        ],
      },
      {
        id: "4a-trade-integration-p4-q06",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "economic-integration-wto",
        marks: 4,
        question:
          "Distinguish among a **Free Trade Area (FTA)**, a **Customs Union**, and a **Common Market**, explaining why an FTA requires **rules of origin** and giving one real-world example of each stage.",
        modelAnswer:
          "A Free Trade Area (such as USMCA, ASEAN/AFTA, or RCEP) abolishes tariffs and quotas on most internal trade among members while allowing each state to keep independent external tariffs against non-members. Because external tariffs differ, an FTA must enforce rules of origin at internal borders to stop outsiders routing goods through the lowest-tariff member ('trade deflection'). A Customs Union (such as Mercosur or SACU) builds on an FTA by adopting a uniform Common External Tariff (CET) and joint external trade negotiations, removing the need for internal origin checks. A Common Market (such as the EU Single Market) deepens a Customs Union further by adding free movement of factors of production — labour and capital — alongside harmonised product regulations.",
        markScheme: [
          {
            point: "Defines FTA accurately (zero internal tariffs, independent external tariffs) with a valid example (USMCA, ASEAN, or RCEP).",
            keywords: ["independent external tariffs", "usmca", "asean", "rcep"],
          },
          {
            point: "Explains why FTAs require rules of origin: preventing trade deflection through the lowest-tariff member.",
            keywords: ["trade deflection", "lowest-tariff member"],
          },
          {
            point: "Defines Customs Union accurately (adds Common External Tariff / CET) with a valid example (Mercosur, SACU, or EU–Turkey CU).",
            keywords: ["common external tariff", "mercosur", "sacu"],
          },
          {
            point: "Defines Common Market accurately (adds free movement of labour and capital + harmonised standards) with example (EU Single Market).",
            keywords: ["labour and capital", "eu single market"],
          },
        ],
        commonError:
          "Claiming Free Trade Areas share a Common External Tariff, or failing to state the exact added feature separating each cumulative stage.",
        hints: [
          "Highlight the exact cumulative feature added at every rung: independent external tariffs → CET → free movement of labour & capital.",
          "Link rules of origin explicitly to preventing 'trade deflection' inside an FTA, and match one named real-world bloc to each stage.",
        ],
      },
      {
        id: "4a-trade-integration-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "economic-integration-wto",
        marks: 4,
        question:
          "Country P imposes an **$18/unit** tariff on all garment imports. Production costs are: Domestic = **$75**, Country Q = **$52**, Country R = **$44**. Country P forms a Customs Union with Country Q (`0%` tariff on Q, **$18 CET** kept on R). Identify before-and-after suppliers, calculate Country P's net national welfare change per garment, classify the effect, and state two conditions that make net welfare gains from a Customs Union more likely.",
        modelAnswer:
          "Before the union, delivered domestic prices are Domestic `$75`, Country Q `$52 + $18 = $70`, and Country R `$44 + $18 = $62`; Country P therefore imports from Country R at `$62`, incurring a real national outlay of `$44` per garment once the `$18` government tariff revenue is retained. After forming the union, Partner Q enters duty-free at `$52` (`< $62`), causing imports to switch from lower-cost non-member R (`$44`) to higher-cost partner Q (`$52`). Consumers save `$10` (`$62 → $52`), but the government forfeits `$18` in tariff revenue — producing trade diversion and a net national welfare loss of `$8` per garment (`−$8`, matching `$52 − $44`). A Customs Union is more likely to raise net welfare (trade creation exceeding diversion) when pre-union tariffs were high, the post-union CET against non-members is low, and the bloc is large and economically diverse.",
        markScheme: [
          {
            point: "Identifies pre-union supplier as Country R (`$62` consumer price, `$44` real cost) and post-union supplier as Partner Q (`$52` duty-free).",
            keywords: ["imports from country r", "real national outlay of $44", "duty-free at $52"],
          },
          {
            point: "Correctly classifies the switch from lower-cost non-member R to higher-cost partner Q as trade diversion.",
            keywords: ["trade diversion", "lower-cost non-member"],
          },
          {
            point: "Accurately computes net national welfare loss = `$8` per garment (`+$10` consumer saving minus `$18` lost tariff revenue).",
            keywords: ["loss of $8", "forfeits $18"],
          },
          {
            point: "States at least two conditions favouring net welfare gains (high pre-union tariffs, low CET, large/diverse bloc).",
            keywords: ["pre-union tariffs were high", "cet against non-members is low", "economically diverse"],
          },
        ],
        commonError:
          "Concluding Country P is `$10` better off per garment simply because retail price fell from `$62` to `$52`, while forgetting the `$18` loss of domestic government tariff revenue.",
        hints: [
          "Compare delivered prices to consumers before (`$75`, `$70`, `$62`) and after (`$75`, `$52`, `$62`) to see who supplies the garments.",
          "Balance consumer price savings (`+$10`) against lost domestic government tariff revenue (`−$18`).",
        ],
      },
      {
        id: "4a-trade-integration-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "economic-integration-wto",
        marks: 5,
        question:
          "Using the **Eurozone** as an example, analyse why **asymmetric shocks** create severe macroeconomic adjustment problems inside a **Monetary Union**, despite the trade benefits of adopting a single currency.",
        modelAnswer:
          "Adopting the euro eliminated exchange-rate risk and currency-conversion fees while improving price transparency, boosting cross-border trade and Foreign Direct Investment across Europe. However, Monetary Union members surrender both independent national monetary policy (controlled solely by the European Central Bank) and independent exchange-rate adjustment. During the 2010–2015 Eurozone crisis, an asymmetric shock left Greece and Spain trapped in deep recessions with 25%+ unemployment while Germany boomed, meaning one uniform ECB interest rate could not suit both economies simultaneously. Unable to cut national interest rates or depreciate their own currencies to restore export competitiveness, crisis nations faced harsh internal devaluation through wage cuts, price deflation, and fiscal austerity. This distress was magnified by the absence of a unified fiscal union providing automatic cross-border fiscal transfers from booming states to recession-hit states.",
        markScheme: [
          {
            point: "Identifies core single-currency benefits: eliminated FX uncertainty/conversion fees, price transparency, and stronger trade/FDI.",
            keywords: ["exchange-rate risk", "price transparency", "foreign direct investment"],
          },
          {
            point: "Explains surrender of independent national monetary policy (ECB) and exchange-rate depreciation.",
            keywords: ["european central bank", "exchange-rate adjustment"],
          },
          {
            point: "Applies Eurozone asymmetric shock example (2010–2015 Greece/Spain recession vs booming Germany under one ECB rate).",
            keywords: ["greece", "germany", "uniform ecb interest rate"],
          },
          {
            point: "Explains reliance on painful internal devaluation (wage cuts, deflation, fiscal austerity) to regain competitiveness.",
            keywords: ["internal devaluation", "fiscal austerity"],
          },
          {
            point: "Notes absence of a unified fiscal union (automatic cross-border transfers) intensifies adjustment pain.",
            keywords: ["fiscal union", "cross-border fiscal transfers"],
          },
        ],
        commonError:
          "Claiming Eurozone nations like Greece can simply cut their own central-bank interest rate or devalue the euro independently during a domestic downturn.",
        hints: [
          "Briefly acknowledge the single currency's microeconomic gains (no FX risk/fees, transparency, FDI).",
          "Trace the exact Eurozone crisis clash (booming Germany vs depressed Greece/Spain) when interest rates, exchange rates, and cross-border fiscal transfers are unavailable.",
        ],
      },
      {
        id: "4a-trade-integration-p4-q09",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "economic-integration-wto",
        marks: 4,
        question:
          "Explain **four** core functions of the **World Trade Organization (WTO)** in governing the multilateral trading system.",
        modelAnswer:
          "First, the WTO administers binding multilateral trade agreements spanning merchandise goods, trade in services (GATS), and intellectual property protection (TRIPS) across 160+ members. Second, it serves as a negotiating forum for multilateral trade liberalisation grounded in the Most-Favoured-Nation (MFN) non-discrimination principle so tariff cuts granted to one partner extend equally to all members. Third, it resolves international trade conflicts peacefully through formal dispute-settlement panels that deter unilateral trade wars. Fourth, it conducts regular trade-policy monitoring for transparency and delivers technical capacity-building assistance to help developing economies integrate into global markets.",
        markScheme: [
          {
            point: "Administers multilateral trade rules covering goods, services (GATS), and intellectual property (TRIPS).",
            keywords: ["gats", "trips"],
          },
          {
            point: "Provides a negotiating forum for multilateral trade liberalisation based on Most-Favoured-Nation (MFN) non-discrimination.",
            keywords: ["most-favoured-nation", "mfn", "negotiating forum"],
          },
          {
            point: "Resolves international trade disputes through formal panels to deter unilateral retaliation.",
            keywords: ["dispute-settlement panels", "trade conflicts"],
          },
          {
            point: "Monitors national trade policies and builds trade capacity in developing nations.",
            keywords: ["trade-policy monitoring", "capacity-building"],
          },
        ],
        commonError:
          "Confusing the WTO with a regional Customs Union (claiming it imposes a global CET) or omitting its post-1995 expansion into services (GATS) and intellectual property (TRIPS).",
        hints: [
          "Cover four distinct pillars: rules administration (goods/GATS/TRIPS), MFN trade negotiations, dispute panels, and policy monitoring/developing-country capacity building.",
          "Make sure every point explains *what* the WTO does rather than listing its weaknesses.",
        ],
      },
      {
        id: "4a-trade-integration-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "arguments-for-against-protection",
        marks: 6,
        question:
          "Evaluate the argument that governments should impose tariffs on strategic goods such as steel and semiconductors to protect **national security**.",
        modelAnswer:
          "The national security case for protecting critical industries has genuine strategic weight: relying exclusively on geopolitical rivals for defence equipment, advanced semiconductors, energy, or staple food leaves a nation exposed to supply cut-offs during wars, pandemics, or trade sanctions. Maintaining baseline domestic industrial capacity therefore acts like an insurance policy whose non-economic security benefit is not captured by standard static tariff diagrams. However, implementing national security through broad import tariffs carries steep economic costs: as demonstrated by the 2018 US Section 232 steel and aluminium tariffs (25% and 10%), upstream duties inflate costs for downstream carmakers, builders, and electronics manufacturers (shifting SRAS leftwards), raise consumer prices, and generate twin deadweight welfare losses. Worse, invoking 'national security' routinely triggers retaliatory counter-tariffs from trading partners — risking destructive trade-war spirals reminiscent of the 1930 Smoot–Hawley tariffs or US–China escalation — while politically influential domestic lobbies stretch the strategic label to ordinary non-defence industries such as sugar or footwear. Even where genuine defence vulnerability exists, targeted domestic production subsidies, strategic stockpiling, or supply-chain diversification across allied FTAs achieve resilience with far smaller consumer and downstream distortions than blanket tariffs. In conclusion, national security justifies strictly narrow, time-reviewed support for truly critical defence inputs — preferably via subsidies and allied diversification rather than broad border tariffs that invite retaliation and rent-seeking.",
        markScheme: [
          {
            point: "Explains genuine strategic rationale: avoiding supply-chain vulnerability in defence, semiconductors, energy, or food during wars/pandemics/sanctions.",
            keywords: ["geopolitical rivals", "sanctions", "insurance policy"],
          },
          {
            point: "Analyses economic costs of upstream tariffs using real-world example (2018 US Section 232 steel/aluminium tariffs inflating downstream costs and shifting SRAS left).",
            keywords: ["section 232", "sras leftwards", "deadweight welfare losses"],
          },
          {
            point: "Evaluates retaliation and trade-war escalation risk (1930 Smoot–Hawley or US–China tariffs).",
            keywords: ["smoot–hawley", "retaliatory counter-tariffs", "us–china"],
          },
          {
            point: "Evaluates political-economy abuse: domestic lobbies stretching 'strategic' claims to ordinary goods like footwear or sugar.",
            keywords: ["lobbies", "footwear", "sugar"],
          },
          {
            point: "Evaluates superior alternatives: targeted production subsidies, stockpiling, or supply-chain diversification across allied FTAs.",
            keywords: ["stockpiling", "allied ftas", "production subsidies"],
          },
          {
            point: "Reaches a balanced, justified conclusion confining security support to narrow genuine defence inputs via less distortionary tools.",
            keywords: ["in conclusion", "narrow", "rent-seeking"],
          },
        ],
        commonError:
          "Accepting every government claim of 'national security' at face value without analysing downstream input costs, lobby abuse, retaliation, or less distortionary alternatives like subsidies and stockpiling.",
        hints: [
          "Acknowledge why defence/semiconductor resilience matters during wars, pandemics, or sanctions.",
          "Anchor your critique in real-world cases (2018 US Section 232 steel tariffs, Smoot–Hawley / US–China retaliation) and lobby abuse.",
          "Compare tariffs against less distortionary alternatives (targeted subsidies, stockpiling, allied diversification) before delivering a clear judgement.",
        ],
      },
    ],
  },
];
