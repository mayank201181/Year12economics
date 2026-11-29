import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // PAPER M1: EXTERNALITIES, COMMON POOL RESOURCES & PUBLIC GOODS (SL/CORE)
  // AnswerIndex spread: 0:4, 1:4, 2:4, 3:3
  // ===========================================================================
  {
    id: "2b-market-failure-power-m1",
    title: "Paper M1 · Externalities, Common Pool Resources & Public Goods (SL)",
    level: "SL",
    questions: [
      {
        id: "2b-market-failure-power-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "A cement factory releases airborne particulates that increase asthma rates in neighbouring residential estates. Which condition best describes this market failure at the free-market equilibrium?",
        options: [
          "Marginal social cost exceeds marginal private cost, leading to overproduction relative to the social optimum.",
          "Marginal private benefit exceeds marginal social benefit, leading to underproduction relative to the social optimum.",
          "Marginal social benefit exceeds marginal private benefit, leading to overproduction relative to the social optimum.",
          "Marginal private cost exceeds marginal social cost, leading to underproduction relative to the social optimum.",
        ],
        answerIndex: 0,
        hints: [
          "Identify whether the uncompensated third-party harm comes from *producing* cement or *consuming* it.",
          "An unpriced external production cost pushes the social cost curve above the private supply curve.",
        ],
        explanation:
          "Airborne pollution from manufacturing is a **negative externality of production**: {{MSC > MPC}}, so producers ignore third-party health damages and overproduce ({{Q_m > Q^*}}). Negative consumption externalities split {{MPB}} and {{MSB}} instead, while positive externalities cause underallocation.",
      },
      {
        id: "2b-market-failure-power-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "On a correctly drawn diagram of a positive externality of consumption (such as childhood vaccinations), where does the shaded deadweight welfare loss triangle sit?",
        options: [
          "To the right of the social optimum Q*, with its sharp vertex pointing right away from the market output.",
          "Between Qₘ and Q*, with its vertical base sitting at Q* and its sharp vertex pointing left toward Qₘ.",
          "Between Qₘ and Q*, with its vertical base sitting at Qₘ and its sharp vertex pointing right toward Q*.",
          "To the left of the market output Qₘ, bounded between the horizontal price line and the vertical cost axis.",
        ],
        answerIndex: 2,
        hints: [
          "Does a positive externality cause underallocation (Qₘ < Q*) or overallocation (Qₘ > Q*)?",
          "Remember the geometric rule: the arrowhead of every welfare loss triangle always points toward Q*.",
        ],
        explanation:
          "Positive consumption externalities cause **underallocation** ({{Q_m < Q^*}}) because {{MSB > MPB}}. Every forgone unit between {{Q_m}} and {{Q^*}} forfeits net social gain ({{MSB - MSC}}), forming a triangle whose vertical base lies at {{Q_m}} and whose sharp tip points **right toward {{Q^*}}**.",
      },
      {
        id: "2b-market-failure-power-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Why is an indirect Pigouvian tax on petrol often criticised for reducing driving very little in the short run while raising equity concerns?",
        options: [
          "Demand for petrol is highly price-elastic, so producers absorb almost all of the tax and cut supply sharply.",
          "Demand for petrol is price-inelastic, so quantity falls slightly while poorer commuters spend a higher income share.",
          "Supply of petrol is perfectly inelastic, so consumer prices remain unchanged while government tax revenue falls to zero.",
          "Petrol generates positive consumption externalities, so taxing it shifts the market further away from the social optimum.",
        ],
        answerIndex: 1,
        hints: [
          "How responsive are commuters to higher fuel prices in the short run when public transit alternatives are limited?",
          "Consider both the quantity response and who bears the larger proportional income burden of a flat indirect tax.",
        ],
        explanation:
          "Short-run petrol demand is **price-inelastic** ({{|PED| < 1}}), so a carbon or fuel tax causes only a modest drop in driving while passing most of the burden onto consumers. Because lower-income households spend a higher fraction of income on fuel, the tax is **regressive** unless revenues are recycled into rebates or public transport.",
      },
      {
        id: "2b-market-failure-power-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "A steel market has {{MPB = MSB = 80 - Q}} and {{MPC = 20 + Q}}. Steel production imposes a constant marginal external cost of $12 per tonne ({{MSC = 32 + Q}}). What is the deadweight welfare loss at the free-market equilibrium?",
        options: ["$18", "$48", "$72", "$36"],
        answerIndex: 3,
        hints: [
          "Solve {{MPC = MPB}} to find free-market output {{Q_m}}, then solve {{MSC = MSB}} to find {{Q^*}}.",
          "Use the triangle area formula: {{1/2 * (Q_m - Q^*) * MEC}}.",
        ],
        explanation:
          "Free-market equilibrium: {{20 + Q = 80 - Q}} → {{Q_m = 30}}. Social optimum: {{32 + Q = 80 - Q}} → {{Q^* = 24}}. The overproduction is {{30 - 24 = 6}} tonnes and the vertical external cost gap is $12, so welfare loss = {{1/2 * 6 * 12 = $36}}. Forgetting the {{1/2}} factor gives the tempting distractor $72.",
      },
      {
        id: "2b-market-failure-power-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "What is the primary allocative advantage of a cap-and-trade tradable permit scheme over uniform command-and-control emissions limits?",
        options: [
          "Firms with low abatement costs cut pollution more deeply and sell spare permits, minimising total compliance cost.",
          "Every firm is legally forced to reduce its emissions by the exact same percentage regardless of clean-tech costs.",
          "Permit prices automatically fall to zero during economic booms so industrial output is never constrained.",
          "Government regulators never need to monitor factory emissions or enforce penalties once permits are distributed.",
        ],
        answerIndex: 0,
        hints: [
          "Think about what happens when Firm A can cut a tonne of CO₂ for $15 while Firm B needs $70.",
          "Trading permits allows abatement to occur wherever it is cheapest.",
        ],
        explanation:
          "Under cap-and-trade (like the EU ETS), firms with cheap abatement options cut emissions deeply and sell surplus permits to firms with high abatement costs. Society reaches the same total emissions cap at the **lowest possible total resource cost**, whereas uniform standards force inefficient cuts on high-cost plants.",
      },
      {
        id: "2b-market-failure-power-m1-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Which pair of economic characteristics defines a common pool resource (CPR) such as open-ocean bluefin tuna stocks?",
        options: [
          "Non-rivalrous in consumption and excludable to non-payers.",
          "Non-rivalrous in consumption and non-excludable to non-payers.",
          "Rivalrous in consumption and non-excludable to non-payers.",
          "Rivalrous in consumption and excludable to non-payers.",
        ],
        answerIndex: 2,
        hints: [
          "If one trawler catches a tuna, can another trawler catch that same fish?",
          "Can anyone cheaply fence off international ocean waters to block outside fishing fleets?",
        ],
        explanation:
          "Common pool resources are **rivalrous** (one user's harvest reduces what remains for others) and **non-excludable** (it is difficult or costly to prevent access). Non-rivalrous + non-excludable describes pure public goods; rivalrous + excludable describes private goods.",
      },
      {
        id: "2b-market-failure-power-m1-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Which key conclusion did Nobel laureate Elinor Ostrom establish through her empirical research on common pool resources?",
        options: [
          "Common pool resources always collapse unless completely privatised into corporate ownership.",
          "Local communities can sustainably manage shared resources via collective self-governance and graduated sanctions.",
          "Centralised nationalisation is the sole policy capable of preventing overfishing and deforestation.",
          "Rivalrous resources automatically reach allocative efficiency whenever markets are left completely unregulated.",
        ],
        answerIndex: 1,
        hints: [
          "Recall how Ostrom challenged Garrett Hardin's claim that only privatisation or central state control works.",
          "Think about her real-world studies of Swiss Alpine meadows and community irrigation networks.",
        ],
        explanation:
          "Elinor Ostrom demonstrated that local stakeholders can avoid the Tragedy of the Commons through **collective self-governance** — clear resource boundaries, locally tailored rules, community monitoring, and graduated sanctions — without necessarily resorting to privatisation or top-down central control.",
      },
      {
        id: "2b-market-failure-power-m1-q08",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Why does a completely unregulated free market fail to supply pure public goods like national flood-defence barriers?",
        options: [
          "Consumers place zero marginal benefit on flood protection once private insurance markets are established.",
          "Marginal costs of extending flood protection to each extra resident rise steeply toward infinity.",
          "Government competition laws prohibit private engineering firms from constructing public infrastructure.",
          "Non-excludability creates a free-rider problem, preventing private firms from earning profitable revenue.",
        ],
        answerIndex: 3,
        hints: [
          "Once a sea wall protects a coastal city, can a private builder exclude residents who refuse to pay?",
          "Connect non-excludability directly to private firms' profit incentive.",
        ],
        explanation:
          "Because pure public goods are **non-excludable**, rational individuals wait for others to pay and enjoy the benefit for free (**free-rider problem**). Unable to collect revenue to cover costs, profit-seeking firms supply zero — causing a **missing market**.",
      },
      {
        id: "2b-market-failure-power-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Why are state-funded public hospitals classified as merit goods rather than pure public goods in IB Economics?",
        options: [
          "Hospital beds and doctors' time are rivalrous and patients can be excluded at the door.",
          "Healthcare generates negative consumption externalities that reduce workforce productivity.",
          "Private hospitals cannot legally operate alongside government-run healthcare systems.",
          "Emergency medical treatment is completely non-rivalrous even during severe disease outbreaks.",
        ],
        answerIndex: 0,
        hints: [
          "Test healthcare against the two strict definitions: rivalry and excludability.",
          "Does one patient occupying an operating theatre reduce availability for another patient?",
        ],
        explanation:
          "Being government-funded does **not** make something a pure public good. Hospital beds, medicines, and doctors' appointments are **rivalrous** and **excludable**; governments subsidise or directly provide healthcare because it is a **merit good** with strong positive consumption externalities and equity value.",
      },
      {
        id: "2b-market-failure-power-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Four shops along a pedestrian alley value a shared security street lamp (pure public good) at $60, $80, $50, and $70 respectively. Installing the lamp costs $220. What is the net social welfare effect of providing the lamp?",
        options: [
          "A net social loss of $140, because the highest individual valuation ($80) falls far short of $220.",
          "A net social gain of $40, because non-rivalrous benefits sum vertically to $260 against a $220 cost.",
          "A net social loss of $155, because the average shop valuation ($65) is well below the $220 cost.",
          "Zero net social effect, because free-riding eliminates all private marginal benefits to the four shops.",
        ],
        answerIndex: 1,
        hints: [
          "Because the street lamp is non-rivalrous, all four shops enjoy its light simultaneously.",
          "Add all four marginal benefits together and compare the sum to the $220 cost.",
        ],
        explanation:
          "For a non-rivalrous public good, marginal social benefit is the **vertical sum** of individual marginal benefits: {{$60 + $80 + $50 + $70 = $260}}. Comparing {{$260}} to the cost of {{$220}} yields a **net social gain of $40**, even though no single shop would pay $220 alone.",
      },
      {
        id: "2b-market-failure-power-m1-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "An uncongested private toll expressway allows drivers to travel without slowing other motorists down, yet electronic gantries charge every vehicle entering. How is this road best classified?",
        options: [
          "A pure public good, because roads are essential national transport infrastructure.",
          "A common pool resource, because drivers share the same tarmac surface.",
          "A club (toll) good, because it is excludable via gantries yet currently non-rivalrous.",
          "A demerit good, because private operators earn revenue from commuter journeys.",
        ],
        answerIndex: 2,
        hints: [
          "Check excludability first: can non-payers be blocked or billed by the gantry?",
          "Check rivalry next: when traffic flows freely (uncongested), does one extra car reduce road space for others?",
        ],
        explanation:
          "An uncongested toll expressway is **excludable** (gantries charge users) and **non-rivalrous** (one extra car does not slow others), placing it squarely in the **club (toll) good** quadrant. Note that during severe rush-hour gridlock, rivalry sets in and it behaves like a private good.",
      },
      {
        id: "2b-market-failure-power-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "A pharmaceutical company's open-access research spills over to help rival labs develop cheaper clean-energy catalysts without compensation. Which market failure diagram applies?",
        options: [
          "Negative production externality where MSC lies above MPC and the free market overproduces.",
          "Negative consumption externality where MPB lies above MSB and the free market overconsumes.",
          "Positive consumption externality where MSB lies above MPB and consumers underconsume.",
          "Positive production externality where MPC lies above MSC and the free market underproduces.",
        ],
        answerIndex: 3,
        hints: [
          "Ask two questions: is the spillover beneficial or harmful? Does it arise during *production* (research and development) or *consumption*?",
          "When production creates external benefits, true social cost is lower than private cost (MSC < MPC).",
        ],
        explanation:
          "Uncompensated R&D spillovers to other firms are a **positive externality of production**: subtracting the external production benefit makes {{MSC < MPC}}. Because firms consider only {{MPC}}, the market underproduces ({{Q_m < Q^*}}), justifying R&D subsidies or grants.",
      },
      {
        id: "2b-market-failure-power-m1-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "When a government imposes a specific indirect tax on sugary soft drinks (a demerit good), what is the main graphical effect on the negative consumption externality diagram?",
        options: [
          "The private supply curve shifts vertically up from MPC to MPC + tax, raising price and cutting output toward Q*.",
          "The marginal social benefit curve shifts horizontally right until it overlaps with the marginal private benefit curve.",
          "The marginal private benefit curve shifts vertically upward by the tax, expanding consumption beyond Qₘ.",
          "The marginal social cost curve shifts vertically downward, eliminating the external health burden automatically.",
        ],
        answerIndex: 0,
        hints: [
          "Does an indirect excise tax collected from producers shift the supply curve (MPC) or directly change consumer preferences (MPB)?",
          "Trace where the new tax-inclusive supply curve intersects MPB.",
        ],
        explanation:
          "An indirect tax on a demerit good raises firms' per-unit costs, shifting {{MPC}} vertically upward to {{MPC + tax}}. Consumers pay a higher price and cut consumption from {{Q_m}} toward {{Q^*}}, reducing the welfare loss — even though the underlying external harm per drink ({{MPB - MSB}}) itself did not change.",
      },
      {
        id: "2b-market-failure-power-m1-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "For adult vocational courses, {{MPB = 90 - Q}}, {{MSB = 114 - Q}} (constant external benefit of $24 per place), and {{MPC = MSC = 18 + Q}}. What is the deadweight welfare loss in the unregulated free market?",
        options: ["$288", "$144", "$72", "$192"],
        answerIndex: 1,
        hints: [
          "Find {{Q_m}} where {{MPB = MPC}} and {{Q^*}} where {{MSB = MSC}}.",
          "Compute the area of the welfare loss triangle: {{1/2 * (Q^* - Q_m) * MEB}}.",
        ],
        explanation:
          "Free-market output: {{90 - Q = 18 + Q}} → {{2Q = 72}} → {{Q_m = 36}}. Social optimum: {{114 - Q = 18 + Q}} → {{2Q = 96}} → {{Q^* = 48}}. Underallocation is {{48 - 36 = 12}} places and vertical gap {{MEB = $24}}, so welfare loss = {{1/2 * 12 * 24 = $144}}. Omitting {{1/2}} gives $288.",
      },
      {
        id: "2b-market-failure-power-m1-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Even after a government decides to directly provide a pure public good out of tax revenue, why may allocative inefficiency still persist?",
        options: [
          "Private competitors inevitably enter the market and trigger destructive price wars below marginal cost.",
          "General taxation immediately transforms non-rivalrous goods into rivalrous common pool resources.",
          "Without market price signals, voters may misstate preferences, causing government over- or under-provision.",
          "Direct government provision guarantees that marginal social cost falls permanently to zero.",
        ],
        answerIndex: 2,
        hints: [
          "How does a city council actually know whether residents value a new park at $5 million or $15 million?",
          "Think about information limits and government failure when there are no market prices.",
        ],
        explanation:
          "Because public goods lack market prices, governments must estimate citizens' true willingness to pay through surveys, elections, or cost–benefit studies. Citizens may strategically overstate or understate benefits, leading to **government failure** via over-provision or under-provision, plus the opportunity cost of taxation.",
      },
      {
        id: "2b-market-failure-power-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Urban petrol-scooter commuting creates smog and traffic delays: {{MPB = 70 - Q}}, constant external consumption cost is $16 per trip (so {{MSB = 54 - Q}}), and {{MPC = MSC = 10 + Q}}. What are the free-market quantity {{Q_m}} and socially optimal quantity {{Q^*}}?",
        options: [
          "{{Q_m = 22}} trips and {{Q^* = 30}} trips.",
          "{{Q_m = 30}} trips and {{Q^* = 38}} trips.",
          "{{Q_m = 38}} trips and {{Q^* = 30}} trips.",
          "{{Q_m = 30}} trips and {{Q^* = 22}} trips.",
        ],
        answerIndex: 3,
        hints: [
          "Free-market equilibrium equates private curves ({{MPB = MPC}}); the social optimum equates social curves ({{MSB = MSC}}).",
          "Solve {{70 - Q = 10 + Q}} for {{Q_m}} and {{54 - Q = 10 + Q}} for {{Q^*}}.",
        ],
        explanation:
          "Setting {{MPB = MPC}} gives {{70 - Q = 10 + Q}} → {{Q_m = 30}} trips. Setting {{MSB = MSC}} gives {{54 - Q = 10 + Q}} → {{Q^* = 22}} trips, showing overconsumption of 8 trips. Common student traps are adding $16 to {{MPB}} (yielding 38) or swapping {{Q_m}} and {{Q^*}}.",
      },
      {
        id: "2b-market-failure-power-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "A government grants a generous per-unit subsidy for university nursing places (a merit good), yet teaching capacity is highly price-inelastic in the short run. What is the main unintended drawback?",
        options: [
          "Enrolment expands only slightly while universities capture most of the subsidy and government budget costs mount.",
          "Tuition fees drop by more than the full subsidy, creating immediate excess capacity across all lecture theatres.",
          "Marginal social benefit falls below marginal private benefit, turning higher education into a demerit good.",
          "Private universities shut down immediately because subsidies always reduce total revenue received by providers.",
        ],
        answerIndex: 0,
        hints: [
          "Draw a steep (price-inelastic) supply curve shifting downward vertically by the per-unit subsidy.",
          "Check both how much equilibrium quantity expands and who captures most of the subsidy gain.",
        ],
        explanation:
          "When supply is price-inelastic, a per-unit subsidy lifts equilibrium output only modestly while most of the subsidy is captured by producers as higher net revenue, imposing a heavy **opportunity cost** on the government budget. A common misconception is assuming subsidies automatically drop consumer price by the entire per-unit amount.",
      },
      {
        id: "2b-market-failure-power-m1-q18",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Suppose encryption technology made it possible to block non-payers from receiving a coastal lighthouse's navigation signal. Why would charging ships a positive access fee still create allocative inefficiency?",
        options: [
          "Lighthouses suffer diminishing marginal returns whenever several passing ships view the signal simultaneously.",
          "Charging any access fee makes the signal rivalrous and immediately triggers the Tragedy of the Commons.",
          "Serving one extra ship has zero marginal cost ({{MC = 0}}), so a positive fee excludes ships with positive benefit.",
          "Shipping firms always overconsume navigation signals whenever providers introduce a positive user charge.",
        ],
        answerIndex: 2,
        hints: [
          "Remember that a navigation signal remains **non-rivalrous** even if encryption makes it excludable.",
          "Compare the marginal cost of letting one additional ship use the signal with the fee charged.",
        ],
        explanation:
          "Because a non-rivalrous good has zero marginal cost for an additional user ({{MC = 0}}), allocative efficiency ({{P = MC}}) requires a zero price; charging a positive fee excludes ships whose marginal benefit is positive yet below the fee. Students often forget that non-rivalry alone causes inefficiency under positive pricing, even when excludability is solved.",
      },
      {
        id: "2b-market-failure-power-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "An environmental agency enforces a legal ceiling capping each factory at 50 tonnes of sulfur dioxide annually, with zero penalty below that limit. What is a major drawback of this command-and-control standard?",
        options: [
          "It forces every regulated factory to cut output to zero even when marginal social benefit exceeds social cost.",
          "Once a plant hits the 50-tonne ceiling, it has zero financial incentive to innovate and cut emissions further.",
          "It automatically equalises marginal abatement costs across every factory regardless of plant age or technology.",
          "It generates excessive indirect tax revenue that agencies cannot legally spend on clean-energy subsidies.",
        ],
        answerIndex: 1,
        hints: [
          "Compare a fixed legal limit against a per-unit carbon tax or tradable permit system.",
          "Ask whether a factory that could cheaply drop emissions from 50 tonnes to 30 tonnes gets any reward for doing so.",
        ],
        explanation:
          "Legislation and uniform emissions standards offer certainty up to the legal cap, yet give **zero ongoing incentive** to reduce pollution *below* the limit and incur heavy monitoring costs. A frequent trap is assuming uniform legal limits equalise abatement costs across firms — that cost-minimising advantage belongs to cap-and-trade permits or Pigouvian taxes.",
      },
      {
        id: "2b-market-failure-power-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "A municipality funds public street lighting from general taxation while paying a private engineering firm chosen via competitive tender to install and maintain the lamps. What economic rationale explains this 'contracting out' model?",
        options: [
          "Private contractors turn street lighting into an excludable private good by billing pedestrians per walk.",
          "Contracting out removes the opportunity cost of taxation because private firms donate the street lamps.",
          "Competitive tenders reveal exact citizen willingness to pay through market prices, eliminating government failure.",
          "Tax funding solves the free-rider problem while competitive bidding captures private-sector cost efficiency.",
        ],
        answerIndex: 3,
        hints: [
          "Separate two distinct roles: **funding** the non-excludable good versus **producing/maintaining** it.",
          "Why might competitive private tenders lower installation costs relative to a state monopoly department?",
        ],
        explanation:
          "**Contracting out** combines tax funding (which overcomes the free-rider problem and missing market) with competitive tenders among private firms (which harness private cost discipline and technical efficiency). A classic confusion is thinking contracting out makes a pure public good excludable or automatically reveals citizens' true marginal valuations.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M2: ASYMMETRIC INFO, FIRM COSTS, REVENUES, PC & MONOPOLY (HL)
  // AnswerIndex spread: 0:4, 1:4, 2:3, 3:4
  // ===========================================================================
  {
    id: "2b-market-failure-power-m2",
    title: "Paper M2 · Asymmetric Info, Firm Costs, Perfect Competition & Monopoly (HL)",
    level: "HL",
    questions: [
      {
        id: "2b-market-failure-power-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "After purchasing comprehensive zero-excess car insurance, a driver begins parking in unlit high-theft alleys and driving faster in heavy rain. Which market failure does this illustrate?",
        options: [
          "Adverse selection, because the driver hid poor driving history before buying the policy.",
          "Positive production externality, because faster driving reduces urban traffic congestion.",
          "Free-rider problem, because car insurance is non-excludable and non-rivalrous.",
          "Moral hazard, because insurance alters behaviour toward higher risk after the contract is signed.",
        ],
        answerIndex: 3,
        hints: [
          "Check the timing: did the risky behaviour happen *before* buying insurance or *after* being insured?",
          "Hidden action after a contract is signed is one of the two HL types of asymmetric information.",
        ],
        explanation:
          "**Moral hazard** occurs when one party takes greater risks *after* a transaction because another party (here, the insurer) bears the financial cost of bad outcomes. Requiring deductibles (excesses) and no-claims bonuses aligns incentives to curb moral hazard.",
      },
      {
        id: "2b-market-failure-power-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "In a used-bicycle market with asymmetric information, 30% of bikes are mint-condition units worth $900 to buyers and 70% have hidden frame defects worth $400 to buyers. What is the maximum expected value an uninformed risk-neutral buyer will offer?",
        options: ["$650", "$550", "$490", "$750"],
        answerIndex: 1,
        hints: [
          "Weight each bike's value by its probability of being drawn: {{E(V) = p_H V_H + p_L V_L}}.",
          "Compute {{0.3 * 900 + 0.7 * 400}} carefully.",
        ],
        explanation:
          "An uninformed risk-neutral buyer offers the probability-weighted expected value: {{0.3($900) + 0.7($400) = $270 + $280 = $550}}. Taking a simple unweighted average gives the distractor $650, while swapping the weights gives $750.",
      },
      {
        id: "2b-market-failure-power-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Which pair correctly matches an example of **signalling** followed by an example of **screening** in markets with asymmetric information?",
        options: [
          "A certified dealership offering a 3-year powertrain warranty; an insurer requiring a pre-policy medical exam.",
          "A bank running credit-score checks on loan applicants; an applicant hiding prior loan defaults from the bank.",
          "A government setting minimum restaurant hygiene laws; a consumer reading online restaurant reviews.",
          "An employer administering a coding aptitude test; a car buyer demanding a lower price for every used vehicle.",
        ],
        answerIndex: 0,
        hints: [
          "Who acts in **signalling** — the *informed* side or the *uninformed* side?",
          "Who acts in **screening** — the *uninformed* side testing or filtering the informed side?",
        ],
        explanation:
          "**Signalling** is initiated by the *informed* party to credibly reveal high quality (a dealer's 3-year warranty is too costly for a lemon seller to mimic). **Screening** is initiated by the *uninformed* party to uncover hidden traits (an insurer's medical exam separates low-risk from high-risk buyers).",
      },
      {
        id: "2b-market-failure-power-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "Why does a firm's short-run marginal cost (MC) curve eventually slope upward as output expands?",
        options: [
          "Long-run diseconomies of scale raise managerial bureaucracy across all newly built factories.",
          "Average fixed costs rise steadily as total fixed rent is divided over larger production volumes.",
          "The law of diminishing marginal returns causes each extra worker to add less output to fixed capital.",
          "Falling market prices force the firm to spend more per unit on raw materials and packaging.",
        ],
        answerIndex: 2,
        hints: [
          "In the *short run*, at least one input (like factory floor space or machines) is fixed.",
          "Connect falling Marginal Product (MP) directly to rising Marginal Cost (MC).",
        ],
        explanation:
          "In the short run, adding variable labour to fixed capital eventually causes **diminishing marginal returns** (falling {{MP}}). Because each extra worker earns the same wage yet adds fewer extra units, the cost per additional unit ({{MC = w / MP}}) rises steeply. Diseconomies of scale apply only in the **long run**.",
      },
      {
        id: "2b-market-failure-power-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "Which mathematical relationship between marginal cost (MC) and average total cost (AC) is ALWAYS true for a standard U-shaped cost curve?",
        options: [
          "Whenever MC is rising, AC must also be rising at the exact same output level.",
          "Whenever MC exceeds AC, AC is falling toward its long-run minimum point.",
          "MC cuts AC to the left of AC's minimum point because fixed costs decline continuously.",
          "Whenever MC lies below AC, AC is falling, and MC intersects AC precisely at AC's minimum.",
        ],
        answerIndex: 3,
        hints: [
          "Think of your test average: if your next test score (marginal) is lower than your current average, does your average rise or fall?",
          "What happens the exact instant marginal equals average?",
        ],
        explanation:
          "Just like exam scores, whenever the marginal cost of an extra unit is **below** current average cost ({{MC < AC}}), producing it pulls {{AC}} downward; whenever {{MC > AC}}, it pulls {{AC}} upward. Therefore {{MC}} must intersect {{AC}} (and {{AVC}}) at its exact **minimum point**.",
      },
      {
        id: "2b-market-failure-power-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A workshop has total fixed cost of $200. At 10 units of output, total variable cost is $450. When output rises to 11 units, total cost becomes $715. What are AC at 10 units and MC of the 11th unit?",
        options: [
          "AC at 10 units = $65; MC of the 11th unit = $65.",
          "AC at 10 units = $45; MC of the 11th unit = $65.",
          "AC at 10 units = $65; MC of the 11th unit = $265.",
          "AC at 10 units = $45; MC of the 11th unit = $71.50.",
        ],
        answerIndex: 0,
        hints: [
          "First find total cost at 10 units: {{TC = TFC + TVC}}.",
          "Then compute {{AC = TC / Q}} at 10 units and {{MC = TC(11) - TC(10)}}.",
        ],
        explanation:
          "At {{Q = 10}}, {{TC = $200 + $450 = $650}}, giving {{AC = $650 / 10 = $65}} (using {{TVC}} alone gives {{AVC = $45}}, a classic slip). Increasing output from 10 to 11 raises {{TC}} from $650 to $715, so {{MC = $715 - $650 = $65}}.",
      },
      {
        id: "2b-market-failure-power-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "Why does a monopolist's marginal revenue (MR) curve lie strictly below its downward-sloping demand (AR) curve for every positive quantity?",
        options: [
          "Higher output raises fixed production costs, which are subtracted directly from marginal revenue.",
          "To sell an extra unit, the firm must cut price not only on that unit but on all earlier units too.",
          "A monopolist faces a perfectly price-elastic demand curve that forces price equal to marginal cost.",
          "Total revenue falls continuously from the very first unit sold whenever demand slopes downward.",
        ],
        answerIndex: 1,
        hints: [
          "Assuming a single uniform price, what happens to the price charged to existing customers when you cut price to attract one more buyer?",
          "Compare the revenue gained on the extra unit with the revenue lost on earlier units.",
        ],
        explanation:
          "Without price discrimination, cutting price to sell one more unit reduces revenue on all infra-marginal (earlier) units already being sold. Thus the net revenue gained ({{MR}}) is strictly less than the price received for the extra unit ({{P = AR}}).",
      },
      {
        id: "2b-market-failure-power-m2-q08",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A firm with downward-sloping linear demand decides to switch its objective from **profit maximization** to **total revenue maximization**. Which output rule should it now follow?",
        options: [
          "Produce where price equals average total cost ({{P = AC}}).",
          "Produce where marginal cost equals average total cost ({{MC = AC}}).",
          "Produce where price equals marginal cost ({{P = MC}}).",
          "Produce where marginal revenue equals zero ({{MR = 0}}).",
        ],
        answerIndex: 3,
        hints: [
          "As long as selling one extra unit adds positive revenue ({{MR > 0}}), total revenue keeps climbing.",
          "Where does total revenue stop rising and reach its peak?",
        ],
        explanation:
          "Total revenue increases while {{MR > 0}} and falls once {{MR < 0}}, so {{TR}} reaches its maximum precisely where **{{MR = 0}}** (which also corresponds to unit price elasticity, {{|PED| = 1}}). By contrast, {{P = AC}} corresponds to sales maximization subject to normal profit.",
      },
      {
        id: "2b-market-failure-power-m2-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A price-making software firm faces linear inverse demand {{P = 80 - 3Q}}. What is its marginal revenue (MR) at {{Q = 10}} units?",
        options: ["$50", "$35", "$20", "$30"],
        answerIndex: 2,
        hints: [
          "For any linear inverse demand {{P = a - bQ}}, the marginal revenue curve has the same vertical intercept and twice the slope: {{MR = a - 2bQ}}.",
          "Substitute {{Q = 10}} into {{MR = 80 - 6Q}}.",
        ],
        explanation:
          "With {{P = 80 - 3Q}}, {{TR = 80Q - 3Q^2}} and {{MR = 80 - 6Q}}. At {{Q = 10}}, {{MR = 80 - 6(10) = $20}}. Plugging {{Q = 10}} into the demand curve instead gives average revenue {{P = $50}}, not marginal revenue.",
      },
      {
        id: "2b-market-failure-power-m2-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "In the long run, how does a perfectly competitive industry adjust if existing firms are initially earning abnormal (supernormal) profit?",
        options: [
          "New firms enter freely, shifting industry supply right and lowering market price until only normal profit remains.",
          "Existing firms restrict output to protect high prices, keeping abnormal profits intact permanently.",
          "Industry demand shifts steadily leftward as consumers refuse to buy homogeneous goods at high prices.",
          "Firms merge into larger plants to raise barriers to entry until price rises above marginal cost.",
        ],
        answerIndex: 0,
        hints: [
          "What attracts outside entrepreneurs when existing firms earn abnormal profit and barriers to entry are zero?",
          "Trace what happens to industry supply and the horizontal price line faced by each firm.",
        ],
        explanation:
          "Zero barriers to entry allow new firms to enter in pursuit of abnormal profit. Industry supply shifts right, driving market equilibrium price down until every firm's horizontal {{P = AR = MR}} line touches the minimum of {{AC}}, restoring **normal profit** ({{P = MC = min AC}}).",
      },
      {
        id: "2b-market-failure-power-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "At its {{MC = MR}} output of 50 units, a perfectly competitive firm sells at market price $14, with total fixed cost $500 and total variable cost $600. What is its optimal short-run decision?",
        options: [
          "Shut down immediately, because making any economic loss is worse than earning zero revenue.",
          "Continue operating in the short run, because P ($14) exceeds AVC ($12), trimming its loss to $400.",
          "Shut down immediately, because total cost ($1,100) exceeds total revenue ($700) by $400.",
          "Continue operating indefinitely in both short and long run, because it earns $100 of abnormal profit.",
        ],
        answerIndex: 1,
        hints: [
          "Calculate {{AVC = TVC / Q}} and compare it with market price {{P = $14}}.",
          "Compare total loss if operating ({{TR - TC}}) against total loss if shutting down ({{-TFC}}).",
        ],
        explanation:
          "Here {{AVC = $600 / 50 = $12}} and {{AC = $1,100 / 50 = $22}}. Operating yields {{TR = $700}}, covering all $600 of variable cost plus $100 toward fixed cost — limiting the short-run loss to **$400**, which beats shutting down and losing the full **$500** fixed cost.",
      },
      {
        id: "2b-market-failure-power-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "Which statement accurately explains why a **natural monopoly** (such as a municipal water-pipe network) creates a policy dilemma for regulators?",
        options: [
          "Minimum efficient scale occurs at very low output, so small firms always achieve lower average costs.",
          "Marginal cost lies far above average cost everywhere, causing huge profits under marginal-cost pricing.",
          "Consumers have perfectly elastic demand for tap water, making any price regulation completely unnecessary.",
          "Because LRAC falls across total market demand, MC lies below AC, so setting P = MC forces the firm into a loss.",
        ],
        answerIndex: 3,
        hints: [
          "When average cost is falling everywhere, must marginal cost sit *above* or *below* average cost?",
          "Check whether the firm breaks even if regulators require allocatively efficient pricing ({{P = MC}}).",
        ],
        explanation:
          "In a natural monopoly, huge fixed infrastructure costs make {{LRAC}} decline throughout the entire relevant range of market demand, which implies {{MC < AC}} everywhere. Forcing allocative efficiency ({{P = MC}}) leaves {{P < AC}}, requiring a **government subsidy** — or else regulators must settle for **fair-return pricing ({{P = AC}})**.",
      },
      {
        id: "2b-market-failure-power-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "In comparing long-run equilibrium in perfect competition with a profit-maximising monopoly (assuming identical cost curves), which outcome holds?",
        options: [
          "Perfect competition achieves both allocative and productive efficiency; monopoly charges a higher price and restricts output.",
          "Monopoly achieves productive efficiency via abnormal profits, while perfect competition suffers permanent deadweight loss.",
          "Both structures set price equal to marginal cost, but monopoly produces a larger quantity due to market power.",
          "Perfect competition earns persistent abnormal profit, whereas monopoly always breaks even at normal profit.",
        ],
        answerIndex: 0,
        hints: [
          "Compare {{P = MC = min AC}} in long-run perfect competition against {{P_m > MC}} and {{Q_m < Q_{pc}}} in monopoly.",
          "Check both allocative efficiency ({{P = MC}}) and productive efficiency (producing at minimum {{AC}}).",
        ],
        explanation:
          "Long-run perfect competition satisfies **allocative efficiency** ({{P = MC}}) and **productive efficiency** (minimum {{AC}}) at normal profit. Assuming the same cost curves, a profit-maximising monopoly restricts output to {{MC = MR}}, charges {{P_m > MC}}, earns abnormal profit, and creates deadweight loss.",
      },
      {
        id: "2b-market-failure-power-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A monopolist faces linear inverse demand {{P = 60 - Q}} (so {{MR = 60 - 2Q}}), constant marginal cost {{MC = $12}}, and fixed cost {{TFC = $200}}. What is the deadweight welfare loss created by this monopoly compared with perfect competition?",
        options: ["$576", "$376", "$288", "$144"],
        answerIndex: 2,
        hints: [
          "Find monopoly output {{Q_m}} (set {{MC = MR}}) and monopoly price {{P_m}} (substitute {{Q_m}} into demand).",
          "Find competitive output {{Q_{pc}}} (set {{P = MC}}), then compute {{DWL = 1/2 * (P_m - MC) * (Q_{pc} - Q_m)}}.",
        ],
        explanation:
          "Monopoly sets {{60 - 2Q = 12}} → {{Q_m = 24}} and charges {{P_m = 60 - 24 = $36}}. Competitive output sets {{60 - Q = 12}} → {{Q_{pc} = 48}}. Therefore {{DWL = 1/2 * (36 - 12) * (48 - 24) = 1/2 * 24 * 24 = $288}}. Note $376 is the monopolist's abnormal profit, while $576 omits the {{1/2}}.",
      },
      {
        id: "2b-market-failure-power-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "Under what economic argument (associated with Joseph Schumpeter) might a large monopoly deliver greater long-term consumer welfare than atomistic perfect competition?",
        options: [
          "Monopolists always voluntarily set prices equal to marginal cost to maximise community surplus.",
          "Persistent abnormal profits and scale provide both the funds and patent incentives for breakthrough R&D (dynamic efficiency).",
          "Monopolists cannot experience X-inefficiency because zero competition forces strict internal cost discipline.",
          "Monopolies automatically eliminate asymmetric information and negative production externalities in every market.",
        ],
        answerIndex: 1,
        hints: [
          "Compare *static* efficiency today with *dynamic* efficiency over time through innovation.",
          "Could tiny firms earning only normal profit afford billion-dollar vaccine or semiconductor R&D labs?",
        ],
        explanation:
          "Schumpeter argued that **dynamic efficiency** (product and process innovation over time) often requires the financial reserves of abnormal profits and temporary patent protection — allowing large firms to fund high-risk R&D that tiny perfectly competitive firms earning only normal profit could never undertake.",
      },
      {
        id: "2b-market-failure-power-m2-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "A health insurer sells a single flat-rate policy without medical screening. Because applicants with hidden chronic conditions sign up disproportionately, the insurer hikes premiums the next year. What happens next under adverse selection?",
        options: [
          "High-risk buyers cancel their policies first, allowing premiums to fall smoothly back to competitive levels.",
          "All remaining buyers adopt healthier habits because higher premiums automatically eliminate moral hazard.",
          "Low-risk customers exit as premiums exceed their expected claims, driving average risk and premiums higher still.",
          "The insurer reaches allocative efficiency because flat-rate pricing removes asymmetric information for both sides.",
        ],
        answerIndex: 2,
        hints: [
          "Think about who finds the higher flat-rate premium least worth paying: a healthy low-risk buyer or a high-risk buyer?",
          "Trace how the pool's average claim cost shifts once healthy buyers drop out.",
        ],
        explanation:
          "When buyers know more about their own health than insurers (**adverse selection**), raising flat-rate premiums drives out low-risk customers first, worsening the insured pool and pushing premiums even higher — causing severe underallocation of insurance. Students often confuse this pre-contract pool deterioration with post-contract **moral hazard**.",
      },
      {
        id: "2b-market-failure-power-m2-q17",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A perfectly competitive bakery reports $90,000 in annual accounting profit, yet its owner gave up a $90,000 salaried chef position to run the shop. In IB Economics, what profit outcome is the bakery achieving?",
        options: [
          "Normal profit (zero economic profit), because revenue just covers all explicit and implicit opportunity costs.",
          "Abnormal profit of $90,000, because accounting profit is strictly positive and exceeds total fixed cost.",
          "An economic loss of $90,000, because the forgone chef salary must be deducted twice from annual revenue.",
          "Short-run shut-down conditions, because earning zero economic profit forces the owner to close immediately.",
        ],
        answerIndex: 0,
        hints: [
          "Remember that economic cost includes BOTH explicit expenses and implicit **opportunity costs** (such as forgone wages).",
          "Subtract the owner's $90,000 opportunity cost from the $90,000 accounting profit.",
        ],
        explanation:
          "**Normal profit** ({{TR = TC}}, {{P = AC}}) means **zero economic profit** — the firm earns positive accounting profit just equal to the owner's next best alternative return ($90,000), keeping the entrepreneur in the industry. A very common misconception is mistaking normal profit for $0 accounting profit or a reason to shut down.",
      },
      {
        id: "2b-market-failure-power-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "After expanding from two factories to twelve across a continent, a logistics conglomerate experiences rising Long-Run Average Cost ({{LRAC}}) due to bureaucratic layers, poor communication, and worker alienation. Which economic concept explains this?",
        options: [
          "The short-run law of diminishing marginal returns caused by crowding workers onto a fixed fleet of trucks.",
          "Minimum Efficient Scale, which always causes long-run average costs to jump sharply once output doubles.",
          "Internal economies of scale, where bulk purchasing and specialisation steadily raise average unit costs.",
          "Diseconomies of scale, where coordination and management breakdowns raise LRAC when all inputs are variable.",
        ],
        answerIndex: 3,
        hints: [
          "Notice that the firm built ten new factories, meaning **all** factors of production are variable (the **long run**).",
          "Which concept explains the *upward-sloping* portion of the {{LRAC}} curve?",
        ],
        explanation:
          "**Diseconomies of scale** occur in the **long run** (all inputs variable) when giant size breeds bureaucracy, communication breakdowns, and worker alienation, driving {{LRAC}} upward. The classic IB HL exam trap is blaming rising {{LRAC}} on **diminishing marginal returns**, which applies strictly in the **short run** with at least one fixed input.",
      },
      {
        id: "2b-market-failure-power-m2-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A patented robotics monopolist faces inverse demand {{P = 150 - 3Q}} (so {{MR = 150 - 6Q}}), constant marginal cost {{MC = $30}}, and fixed cost {{TFC = $500}}. What are its profit-maximising price {{P_m}} and maximum abnormal profit?",
        options: [
          "{{P_m = $90}} and abnormal profit = $1,200.",
          "{{P_m = $30}} and abnormal profit = $700.",
          "{{P_m = $90}} and abnormal profit = $700.",
          "{{P_m = $60}} and abnormal profit = $100.",
        ],
        answerIndex: 2,
        hints: [
          "Set {{MC = MR}} ({{30 = 150 - 6Q}}) to find {{Q_m}}, then travel straight up to the demand curve {{P = 150 - 3Q}} for {{P_m}}.",
          "Calculate {{TR = P_m * Q_m}} and subtract full {{TC = TFC + MC * Q_m}} (don't forget {{TFC = $500}}!).",
        ],
        explanation:
          "Setting {{150 - 6Q = 30}} yields {{Q_m = 20}}. Reading price off {{D = AR}} gives {{P_m = 150 - 3(20) = $90}}. Thus {{TR = $90 * 20 = $1,800}} and {{TC = $500 + $30(20) = $1,100}}, yielding abnormal profit = **$700**. Forgetting fixed costs gives the tempting trap $1,200, while reading price off {{MC = MR}} gives the wrong price $30.",
      },
      {
        id: "2b-market-failure-power-m2-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "Instead of squeezing maximum profit from buyers, salaried executives of a listed retailer target a satisfactory dividend for shareholders while keeping staff happy and funding green community projects. Which firm objective best fits this behaviour?",
        options: [
          "Strict profit maximization, because every expenditure on staff morale must occur where MC equals MR.",
          "Satisficing paired with Corporate Social Responsibility (CSR), balancing stakeholder goals under divorced ownership.",
          "Perfectly competitive break-even pricing, because publicly listed retailers always face horizontal demand curves.",
          "Predatory limit pricing, because community spending is used solely to force smaller neighbourhood rivals to exit.",
        ],
        answerIndex: 1,
        hints: [
          "Recall Herbert Simon's concept for managers aiming at 'good enough' profit rather than maximum profit.",
          "Link the separation of shareholders (owners) and salaried executives (managers) to multi-stakeholder objectives.",
        ],
        explanation:
          "When ownership is separated from managerial control, executives often pursue **satisficing** (earning enough profit to satisfy shareholders without maximising) alongside **Corporate Social Responsibility (CSR)** to build goodwill with employees and society. Students often assume every real-world firm strictly sets {{MC = MR}}, ignoring alternative IB HL firm objectives.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M3: MONOPOLISTIC COMP, OLIGOPOLY, GAME THEORY & EQUITY (HL + SYNTHESIS)
  // AnswerIndex spread: 0:3, 1:4, 2:4, 3:4
  // ===========================================================================
  {
    id: "2b-market-failure-power-m3",
    title: "Paper M3 · Monopolistic Competition, Oligopoly, Game Theory & Equity (HL)",
    level: "HL",
    questions: [
      {
        id: "2b-market-failure-power-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Which key structural difference separates **monopolistic competition** from **perfect competition**?",
        options: [
          "Monopolistic competition features insurmountable barriers to entry and only two dominant suppliers.",
          "Firms in monopolistic competition earn guaranteed abnormal profits in the long run.",
          "Firms in monopolistic competition sell differentiated products, giving each a downward-sloping demand curve.",
          "Firms in monopolistic competition act as pure price takers facing a horizontal marginal revenue curve.",
        ],
        answerIndex: 2,
        hints: [
          "Both structures have many firms and low barriers to entry — so what gives a local café limited price-setting power?",
          "Contrast homogeneous wheat with branded artisan coffee.",
        ],
        explanation:
          "Both markets have many firms and low barriers, but firms in **monopolistic competition** sell **differentiated products** (brand, taste, location, design). Differentiation gives each firm modest market power and a downward-sloping, fairly elastic {{D = AR}} curve.",
      },
      {
        id: "2b-market-failure-power-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "In long-run equilibrium under monopolistic competition, why does a firm display **excess capacity**?",
        options: [
          "Because the firm produces strictly to the right of minimum AC, suffering severe diseconomies of scale.",
          "Because high barriers to entry allow the firm to earn permanent abnormal profits well above AC.",
          "Because the firm sets price below average variable cost to deter new entrants from opening nearby.",
          "Because the downward-sloping D = AR curve is tangent to the falling section of AC, so Qₘc < Q at min AC.",
        ],
        answerIndex: 3,
        hints: [
          "Can a downward-sloping straight line ever be tangent to the exact bottom (horizontal tangent) of a U-shaped curve?",
          "Compare the tangency output {{Q_{mc}}} with the productively efficient output at minimum {{AC}}.",
        ],
        explanation:
          "Because {{D = AR}} slopes downward, its point of tangency with U-shaped {{AC}} (normal profit, {{P = AC}}) MUST occur on the **downward-sloping** flank of {{AC}}, to the left of minimum {{AC}}. The gap {{Q_{min AC} - Q_{mc}}} is **excess capacity** — the price society pays for product variety.",
      },
      {
        id: "2b-market-failure-power-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "How does a firm's demand curve in monopolistic competition adjust in the long run if incumbents initially earn abnormal profit?",
        options: [
          "Existing firms leave the industry, shifting each remaining firm's demand curve rightward and steeper.",
          "New rivals enter with close substitutes, shifting each incumbent's demand curve left until tangent to AC.",
          "Barriers to entry tighten automatically, lifting each incumbent's demand curve further above AC.",
          "Each firm's demand curve turns perfectly horizontal as product differentiation disappears overnight.",
        ],
        answerIndex: 1,
        hints: [
          "Low barriers to entry allow new cafés or boutiques to open whenever incumbents earn abnormal profit.",
          "When more close substitutes compete for the same shoppers, what happens to an existing firm's share of demand?",
        ],
        explanation:
          "Abnormal profit attracts new entrants offering close substitutes. Each incumbent loses some customers, shifting its {{D = AR}} curve **leftward** (and making it slightly flatter/more elastic) until {{D = AR}} is just tangent to {{AC}}, eliminating abnormal profit.",
      },
      {
        id: "2b-market-failure-power-m3-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "In a telecommunications market with total annual revenue of $400 million, the five largest operators earn $110m, $82m, $64m, $44m, and $36m. What is the 4-firm concentration ratio ({{CR_4}})?",
        options: ["75%", "84%", "64%", "69%"],
        answerIndex: 0,
        hints: [
          "Sum the revenues of the **four** largest firms only (exclude the 5th firm!).",
          "Divide that sum by total industry revenue ($400m) and multiply by 100.",
        ],
        explanation:
          "Top four revenues sum to {{110 + 82 + 64 + 44 = $300}} million. Therefore {{CR_4 = (300 / 400) * 100 = 75%}}, indicating a highly concentrated oligopoly. Including the 5th firm gives {{CR_5 = 84%}}; using only the top 3 gives {{CR_3 = 64%}}.",
      },
      {
        id: "2b-market-failure-power-m3-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "What distinguishes **tacit (informal) collusion** from a **formal cartel** in an oligopoly?",
        options: [
          "Tacit collusion always reduces prices to marginal cost, whereas cartels raise prices above marginal cost.",
          "Formal cartels are always legal under antitrust law, whereas tacit collusion carries automatic criminal fines.",
          "Tacit collusion coordinates behaviour without explicit agreements (e.g. price leadership), making it harder to prosecute.",
          "Formal cartels occur only in monopolistic competition, whereas tacit collusion occurs only in pure monopolies.",
        ],
        answerIndex: 2,
        hints: [
          "Think about the paper trail (emails, secret meetings, written quotas) vs unspoken parallel pricing.",
          "Why do competition authorities struggle more to prosecute price leadership than formal price-fixing rings?",
        ],
        explanation:
          "**Formal collusion (cartels)** involves explicit agreements on prices or output quotas (illegal in most jurisdictions). **Tacit collusion** achieves similar high prices without explicit communication — for example via **dominant-firm price leadership** — making legal proof of conspiracy far harder.",
      },
      {
        id: "2b-market-failure-power-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Why do non-collusive oligopolists often display **price rigidity** and compete fiercely through branding, loyalty apps, and product features instead of cutting prices?",
        options: [
          "Advertising is always free for dominant firms, whereas lowering prices incurs government antitrust penalties.",
          "Oligopolists cannot observe rival prices, so they set prices randomly without considering competitor reactions.",
          "Consumers in oligopolistic markets ignore prices completely and respond solely to television commercials.",
          "Firms fear price cuts will be matched immediately, triggering a destructive price war that slashes industry profits.",
        ],
        answerIndex: 3,
        hints: [
          "Think about mutual interdependence: what happens if Airline A cuts its Singapore–Sydney fare by 20%?",
          "Contrast the permanence of a retaliatory price war with the stickiness of brand loyalty.",
        ],
        explanation:
          "Because of **mutual interdependence**, a unilateral price cut is quickly matched by rivals, eroding everyone's profit margin without expanding market share — whereas a price hike goes unmatched and loses customers. Oligopolists therefore keep prices relatively stable and battle via **non-price competition**.",
      },
      {
        id: "2b-market-failure-power-m3-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Two duopolists, Firm X and Firm Y, decide simultaneously whether to **Advertise** or **Not Advertise**. Payoffs (Firm X, Firm Y) in $ million are: (Advertise, Advertise) = (45, 45); (Advertise, Don't) = (80, 20); (Don't, Advertise) = (20, 80); (Don't, Don't) = (65, 65). What is the unique Nash equilibrium?",
        options: [
          "(Don't, Don't) with payoffs ($65m, $65m), because combined industry profit is highest at $130m.",
          "(Advertise, Advertise) with payoffs ($45m, $45m), because Advertise is a strictly dominant strategy for both.",
          "(Advertise, Don't) with payoffs ($80m, $20m), because Firm X earns the single highest individual payoff.",
          "No Nash equilibrium exists, because both firms prefer different outcomes depending on rival spending.",
        ],
        answerIndex: 1,
        hints: [
          "Check Firm X's best response if Firm Y advertises (45 vs 20), then if Firm Y does not advertise (80 vs 65).",
          "Check Firm Y symmetrically: can either firm gain by unilaterally switching away from (Advertise, Advertise)?",
        ],
        explanation:
          "Whether its rival advertises ({{45 > 20}}) or does not ({{80 > 65}}), **Advertise** yields a higher payoff — making it a strictly dominant strategy for BOTH firms. Thus **(Advertise, Advertise)** at **($45m, $45m)** is the unique Nash equilibrium, even though mutual restraint would pay $65m each.",
      },
      {
        id: "2b-market-failure-power-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Using Prisoner's Dilemma logic, why do competition authorities offer **leniency (whistleblower) programmes** that waive fines for the first cartel member to confess?",
        options: [
          "Leniency legally converts illegal private cartels into regulated state-owned natural monopolies.",
          "Leniency raises the joint collusive profit earned by loyal cartel members who keep prices high.",
          "Leniency boosts the payoff from defecting and raises the penalty of staying silent, destabilising cartel trust.",
          "Leniency eliminates barriers to entry instantly by subsidising small start-up competitors.",
        ],
        answerIndex: 2,
        hints: [
          "Think about how a payoff matrix changes when confessing avoids a giant fine while staying quiet risks huge penalties if your rival confesses first.",
          "Does leniency strengthen or weaken the temptation to defect from a cartel?",
        ],
        explanation:
          "Leniency programmes directly weaponise the **Prisoner's Dilemma** against cartels: confessing first grants immunity (raising the defection payoff) while staying loyal risks massive fines if a rival blows the whistle first — turning defection into the dominant strategy and shattering cartel stability.",
      },
      {
        id: "2b-market-failure-power-m3-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Which statement best distinguishes **equity** from **equality** in IB Economics (Unit 2.12)?",
        options: [
          "Equity is a normative concept of fairness, whereas equality is a positive, measurable sameness of outcomes.",
          "Equity means everyone receives identical income, whereas equality allows uneven incomes based on effort.",
          "Equity can be measured strictly with concentration ratios, whereas equality applies only to public goods.",
          "Equity is achieved automatically by competitive markets, whereas equality always causes negative externalities.",
        ],
        answerIndex: 0,
        hints: [
          "Recall positive vs normative statements from Unit 1: which word involves value judgements about fairness?",
          "Can a society consider some unequal pay *fair* (equitable) if it reflects harder training or risk?",
        ],
        explanation:
          "**Equality** is an objective, measurable state where everyone receives identical shares; **equity** is a **normative** concept rooted in fairness (which may judge progressive support for disadvantaged groups fair even when outcomes are not strictly identical).",
      },
      {
        id: "2b-market-failure-power-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Why does even a perfectly competitive free market fail to guarantee an **equitable** distribution of goods and services?",
        options: [
          "Perfectly competitive firms charge prices far above marginal cost, capturing monopoly rents.",
          "Perfect competition suffers from chronic excess capacity and wasteful brand advertising.",
          "Free markets prohibit governments from collecting statistics on household wealth and wages.",
          "Markets allocate goods strictly by effective demand ('dollar votes'), reflecting unequal initial wealth and endowments.",
        ],
        answerIndex: 3,
        hints: [
          "Ask: who gets goods in a price-mechanism allocation — those with the greatest *need* or those with willingness AND *ability to pay*?",
          "Consider households born without land, financial wealth, or access to quality education.",
        ],
        explanation:
          "The price mechanism responds only to **effective demand** (willingness backed by ability to pay). Because households begin with starkly unequal factor endowments (wealth, inheritance, education, health), even allocatively efficient free markets can leave low-income families unable to afford essentials.",
      },
      {
        id: "2b-market-failure-power-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "How does unregulated monopoly power specifically worsen **inequity** in an economy?",
        options: [
          "Monopolies always pay workers wages far above the competitive market rate across all skill levels.",
          "Charging P > MC transfers consumer surplus from buyers — disproportionately hurting lower-income households — to wealthier owners.",
          "Monopolies expand output beyond the social optimum, forcing low-income households to overconsume necessities.",
          "Monopolies eliminate shareholder dividends by earning only normal profit in the long run.",
        ],
        answerIndex: 1,
        hints: [
          "Who pays the higher monopoly price {{P_m}}, and who receives the resulting abnormal profit rectangle?",
          "Consider the distributional impact when a monopoly sells essential medicines, broadband, or utilities.",
        ],
        explanation:
          "By setting {{P_m > MC}}, a monopolist converts part of **consumer surplus** into **abnormal profit**. Because lower-income buyers spend a larger share of income on essentials while corporate equity is predominantly held by higher-income households, monopoly pricing widens income and wealth inequality.",
      },
      {
        id: "2b-market-failure-power-m3-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A dominant firm faces inverse demand {{P = 100 - 2Q}} (so {{MR = 100 - 4Q}}) and constant {{MC = $20}}. Compared with profit maximization ({{MC = MR}}), how do output and price change if managers switch to **revenue maximization** ({{MR = 0}})?",
        options: [
          "Output falls by 5 units (from 20 to 15) and price rises by $10 (from $60 to $70).",
          "Output doubles (from 20 to 40) and price falls by $40 (from $60 to $20).",
          "Output rises by 5 units (from 20 to 25) and price falls by $10 (from $60 to $50).",
          "Output rises by 10 units (from 20 to 30) and price falls by $20 (from $60 to $40).",
        ],
        answerIndex: 2,
        hints: [
          "Solve {{MC = MR}} ({{20 = 100 - 4Q}}) for profit-maximising output and substitute into {{P = 100 - 2Q}}.",
          "Now solve {{MR = 0}} ({{100 - 4Q = 0}}) for revenue-maximising output and compute the new price.",
        ],
        explanation:
          "Profit maximization: {{100 - 4Q = 20}} → {{Q = 20}}, {{P = 100 - 40 = $60}}. Revenue maximization: {{100 - 4Q = 0}} → {{Q = 25}}, {{P = 100 - 50 = $50}}. Thus output increases by **5 units** and price falls by **$10** (notice {{Q = 40}}, {{P = $20}} is the competitive {{P = MC}} outcome, not revenue maximization).",
      },
      {
        id: "2b-market-failure-power-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Why might a competition authority (such as Singapore's CCCS or the UK CMA) occasionally **approve** a horizontal merger between two medium-sized firms even though it raises {{CR_4}} slightly?",
        options: [
          "Antitrust laws forbid regulators from reviewing horizontal mergers unless {{CR_4}} already equals 100%.",
          "Higher concentration ratios automatically eliminate all forms of tacit collusion and price rigidity.",
          "Mergers always guarantee that the combined firm sets price equal to marginal cost in the long run.",
          "Substantial internal economies of scale or R&D synergies could lower LRAC enough to benefit consumers and rival a dominant leader.",
        ],
        answerIndex: 3,
        hints: [
          "Think about the classic IB evaluation trade-off between static market power and cost-reducing economies of scale.",
          "Could two smaller rivals merging create a stronger challenger against a dominant market leader?",
        ],
        explanation:
          "Regulators weigh higher market concentration against **efficiency defences**: if two mid-sized rivals merge to reach Minimum Efficient Scale, lower {{LRAC}}, fund joint R&D, and more effectively challenge a dominant incumbent, consumer prices and innovation may actually improve.",
      },
      {
        id: "2b-market-failure-power-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "A government introduces a per-unit carbon tax on domestic steelmakers, yet global carbon emissions barely decline because steel buyers switch to cheaper untaxed imports from loosely regulated countries. Which evaluation point does this illustrate?",
        options: [
          "Carbon leakage undermining unilateral domestic Pigouvian policies without international coordination or border carbon adjustments.",
          "The free-rider problem of pure public goods eliminating all private demand for steel products.",
          "Moral hazard encouraging domestic steelmakers to expand coal combustion to earn higher tax rebates.",
          "Adverse selection causing low-pollution steel mills to conceal their production costs from customs officers.",
        ],
        answerIndex: 0,
        hints: [
          "What happens to global emissions when a strict national carbon price simply shifts polluting production across a border?",
          "Consider why the EU launched its Carbon Border Adjustment Mechanism (CBAM).",
        ],
        explanation:
          "**Carbon leakage** occurs when unilateral domestic carbon pricing drives production (and emissions) to countries with weaker climate policies — a high-scoring IB evaluation point showing why international agreements or border carbon adjustments (like the EU CBAM) are often needed alongside domestic taxes.",
      },
      {
        id: "2b-market-failure-power-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Which market-structure comparison is **completely accurate** regarding long-run abnormal profit and allocative efficiency?",
        options: [
          "Both monopolistic competition and monopoly earn long-run abnormal profit and fail allocative efficiency.",
          "Neither perfect competition nor monopolistic competition earns long-run abnormal profit, yet only perfect competition is allocatively efficient.",
          "Both perfect competition and oligopoly achieve allocative efficiency in the long run because barriers to entry are low.",
          "Only monopolistic competition achieves productive efficiency in the long run, whereas perfect competition carries excess capacity.",
        ],
        answerIndex: 1,
        hints: [
          "Check which two structures have *low/zero barriers to entry*, eliminating long-run abnormal profit.",
          "Now check which of those two sets {{P = MC}} vs {{P > MC}}.",
        ],
        explanation:
          "Both **perfect competition** and **monopolistic competition** have low/no entry barriers, driving long-run economic profit to **normal profit**. However, only **perfect competition** achieves allocative efficiency ({{P = MC}}) and productive efficiency (min {{AC}}), because product differentiation in monopolistic competition leaves {{P > MC}} and excess capacity.",
      },
      {
        id: "2b-market-failure-power-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "A sharp jump in commercial rents pushes typical cafés in a monopolistically competitive district into short-run economic losses ({{P < AC}}). How does the market adjust back to long-run equilibrium?",
        options: [
          "Loss-making cafés exit over time, shifting each surviving café's demand curve right until D = AR is tangent to AC.",
          "New cafés open rapidly in vacant shops, shifting each incumbent's demand curve left until P equals MC.",
          "Surviving cafés erect legal patents to block rivals and secure permanent abnormal profits in the long run.",
          "Each café immediately drops output to zero while market demand shifts upward to touch minimum AC.",
        ],
        answerIndex: 0,
        hints: [
          "Low barriers to exit mean loss-making cafés will leave the district in the long run.",
          "When rival cafés close down, what happens to the customer base of the remaining cafés?",
        ],
        explanation:
          "With low barriers to exit, loss-making cafés close in the long run, transferring their customers to surviving rivals. Each remaining café's {{D = AR}} curve shifts **rightward** (and becomes slightly steeper) until {{D = AR}} is tangent to {{AC}}, restoring **normal profit**. A frequent trap is reversing the shift leftward (which happens when *new firms enter* after abnormal profit).",
      },
      {
        id: "2b-market-failure-power-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "A utilities regulator sets an {{RPI - X}} price cap on a privatised electricity grid (where {{RPI}} is retail inflation and {{X}} is an expected annual efficiency gain). Why does this cap incentivise productive efficiency?",
        options: [
          "It guarantees the utility a fixed percentage profit markup over whatever operating costs it reports.",
          "It forbids the grid operator from earning any profit whenever annual inflation exceeds the factor X.",
          "It forces the utility to split into hundreds of tiny price-taking firms building duplicate power cables.",
          "Since permitted price hikes lag inflation by X, the firm keeps extra profit only by cutting unit costs faster than X.",
        ],
        answerIndex: 3,
        hints: [
          "Notice that the allowed price ceiling does **not** automatically rise if the firm becomes wasteful.",
          "How can the regulated monopoly boost its profit margin when its maximum price is capped at {{RPI - X}}?",
        ],
        explanation:
          "Under {{RPI - X}} price-cap regulation, the firm's real price must fall by {{X%}} each year; because it retains any cost savings achieved beyond {{X}}, management has a sharp profit incentive to cut waste and curb X-inefficiency. Students often confuse {{RPI - X}} with cost-plus rate-of-return regulation (which rewards padded costs).",
      },
      {
        id: "2b-market-failure-power-m3-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "A parcel-delivery industry generates $500 million in annual sales, with the top four couriers earning $155m, $115m, $80m, and $50m. If Firm 3 and Firm 4 merge, by how many percentage points does the 3-firm concentration ratio ({{CR_3}}) rise?",
        options: [
          "5 percentage points (rising from 70% to 75%).",
          "10 percentage points (rising from 70% to 80%).",
          "16 percentage points (rising from 64% to 80%).",
          "26 percentage points (rising from 54% to 80%).",
        ],
        answerIndex: 1,
        hints: [
          "First compute pre-merger {{CR_3}} using only the top three firms: {{(155 + 115 + 80) / 500 * 100%}}.",
          "Combine Firm 3 ($80m) and Firm 4 ($50m) into one firm ($130m), then sum the new top three firms divided by $500m.",
        ],
        explanation:
          "Pre-merger top three sales = {{155 + 115 + 80 = $350m}}, giving {{CR_3 = 70%}}. After Firm 3 and Firm 4 merge ({{80 + 50 = $130m}}, becoming the 2nd-largest courier), top three sales = {{155 + 130 + 115 = $400m}}, giving {{CR_3 = 80%}} — a **10 percentage-point** rise (precisely Firm 4's 10% share entering the top three). A common slip is quoting the merged firm's 26% share or Firm 3's 16% share as the change.",
      },
      {
        id: "2b-market-failure-power-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "One-shot Prisoner's Dilemma models predict that cartels should unravel immediately through secret undercutting. Why can real-world cartels such as OPEC+ nevertheless sustain output quotas for years at a time?",
        options: [
          "Repeated interaction, output monitoring, and credible retaliation make ongoing cooperation beat one-time cheating.",
          "Cartel members face zero short-run temptation to pump above quota whenever global oil demand slopes downward.",
          "International antitrust courts legally enforce OPEC+ output ceilings by fining any country that exceeds its quota.",
          "Repeated games remove mutual interdependence, turning oil exporters into perfectly competitive price takers.",
        ],
        answerIndex: 0,
        hints: [
          "Think about how a **repeated game** differs from a one-off game when rivals can observe your output next quarter.",
          "What happens to a cheater's future profits if other OPEC+ producers retaliate with a prolonged price war?",
        ],
        explanation:
          "In **repeated games**, transparent monitoring and credible retaliation (e.g. Saudi Arabia threatening to flood the market if smaller members over-produce) make the long-term loss from a price war outweigh the short-term gain from cheating. A common error is assuming cartels rely on legal court enforcement — formal cartels are illegal in most domestic jurisdictions and OPEC relies on strategic self-enforcement.",
      },
      {
        id: "2b-market-failure-power-m3-q20",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "To correct free-market inequity, a government sharply raises top progressive income-tax rates to expand transfer payments and subsidised healthcare. Which core economic trade-off must policymakers evaluate?",
        options: [
          "Higher progressive income taxes automatically eliminate all positive consumption externalities from healthcare.",
          "Transfer payments transform non-rivalrous pure public goods into rivalrous common pool resources.",
          "Improved equity and merit-good access may come at the cost of weaker work, saving, or investment incentives.",
          "Progressive taxation automatically forces private monopolies to lower prices until price equals marginal cost.",
        ],
        answerIndex: 2,
        hints: [
          "Recall the classic IB Unit 2.12 **equity vs efficiency** trade-off when governments redistribute income.",
          "How might much higher marginal tax rates or generous means-tested benefits affect labour supply and entrepreneurship?",
        ],
        explanation:
          "Correcting market inequity through steep progressive taxes and transfers narrows income gaps and widens access to merit goods, yet policymakers must weigh potential **efficiency costs** — such as lower incentives to work extra hours, save, or invest, plus administrative costs. Students often treat equity policies as costless or confuse fiscal redistribution with antitrust price regulation.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M4: EXTERNALITIES, SUSTAINABILITY & PUBLIC GOODS (SL)
  // AnswerIndex spread: 0:5, 1:5, 2:5, 3:5
  // ===========================================================================
  {
    id: "2b-market-failure-power-m4",
    title: "MCQ Paper 4 · Externalities, Sustainability & Public Goods (SL)",
    level: "SL",
    questions: [
      {
        id: "2b-market-failure-power-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "In IB Economics, which fundamental condition defines allocative efficiency and therefore its absence defines market failure?",
        options: [
          "Marginal private cost equals marginal private benefit ({{MPC = MPB}}), regardless of third-party spillovers.",
          "Marginal social benefit equals marginal social cost ({{MSB = MSC}}), maximising total community surplus.",
          "Average fixed cost equals marginal external cost, ensuring zero pollution across every manufacturing industry.",
          "Total government tax revenue equals total private producer surplus across all domestic markets.",
        ],
        answerIndex: 1,
        hints: [
          "Allocative efficiency counts ALL benefits and ALL costs to society — including uncompensated third parties.",
        ],
        explanation:
          "Allocative efficiency occurs solely where **{{MSB = MSC}}**, maximising community surplus with zero welfare loss. A common trap is assuming free-market equilibrium ({{MPC = MPB}}) guarantees allocative efficiency; whenever an unpriced externality splits private from social curves, {{MSB != MSC}} and market failure occurs.",
      },
      {
        id: "2b-market-failure-power-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Urban rooftop beekeepers harvest honey for sale while their bees pollinate neighbouring community fruit orchards for free without compensation. Which market failure does this represent?",
        options: [
          "A negative externality of production where {{MSC > MPC}} and honey is overproduced.",
          "A negative externality of consumption where {{MPB > MSB}} and honey is overconsumed.",
          "A positive externality of consumption where {{MSB > MPB}} and honey buyers underconsume.",
          "A positive externality of production where {{MPC > MSC}} and honey is underproduced.",
        ],
        answerIndex: 3,
        hints: [
          "Ask whether the third-party spillover (free crop pollination) is beneficial or harmful, and whether it stems from *producing* honey or *eating* honey.",
        ],
        explanation:
          "Free pollination of nearby orchards is an uncompensated third-party benefit created during honey **production** — a **positive externality of production** where {{MSC < MPC}} (so {{MPC > MSC}}), leading to underproduction ({{Q_m < Q^*}}). Students frequently misclassify production spillovers as positive *consumption* externalities ({{MSB > MPB}}).",
      },
      {
        id: "2b-market-failure-power-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Why is the socially optimal level of pollution under a Pigouvian carbon tax almost never zero?",
        options: [
          "Because at {{Q^*}}, positive production still adds marginal social benefit that covers its full marginal social cost.",
          "Because Pigouvian taxes are legally banned from reducing polluting output by more than five percent per year.",
          "Because marginal social cost drops to zero whenever firms pay a positive indirect tax on emissions.",
          "Because consumers place zero marginal benefit on electricity, cement, or freight transport once taxed.",
        ],
        answerIndex: 0,
        hints: [
          "Look at the intersection {{MSC = MSB}} on a negative production externality diagram — is {{Q^*}} located at zero?",
          "Compare the social benefit of essential goods like electricity against their full social cost up to {{Q^*}}.",
        ],
        explanation:
          "Allocative efficiency occurs at {{Q^*}} where {{MSC = MSB}}, not at {{Q = 0}}: for units up to {{Q^*}}, the social benefit of the good exceeds its full production plus pollution cost. A widespread student misconception is assuming an optimal Pigouvian tax should eliminate 100% of pollution and shut down the industry.",
      },
      {
        id: "2b-market-failure-power-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Clean-battery manufacturing creates unpriced technician-training spillovers: {{MPC = 30 + Q}}, {{MSC = 14 + Q}} (constant external benefit of $16 per unit), and {{MPB = MSB = 90 - Q}}. What is the deadweight welfare loss in the unregulated market?",
        options: ["$128", "$32", "$64", "$96"],
        answerIndex: 2,
        hints: [
          "Solve {{MPC = MPB}} ({{30 + Q = 90 - Q}}) for {{Q_m}} and {{MSC = MSB}} ({{14 + Q = 90 - Q}}) for {{Q^*}}.",
          "Apply the welfare loss triangle area formula: {{1/2 * (Q^* - Q_m) * MEB}}.",
        ],
        explanation:
          "Free-market output sets {{30 + Q = 90 - Q}} → {{Q_m = 30}}. Social optimum sets {{14 + Q = 90 - Q}} → {{Q^* = 38}}. Underproduction is {{38 - 30 = 8}} units and vertical gap is {{$16}}, so {{DWL = 1/2 * 8 * 16 = $64}}. Forgetting the {{1/2}} factor yields the tempting distractor $128.",
      },
      {
        id: "2b-market-failure-power-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "What do economists mean by the 'double dividend' of a well-designed Pigouvian carbon tax such as Singapore's Carbon Tax?",
        options: [
          "Firms earn double their normal profit while consumers pay half the original price for electricity.",
          "The tax internalises emissions toward {{Q^*}} while recycling fiscal revenue into green grants or household rebates.",
          "Both supply and demand shift rightward simultaneously, doubling equilibrium output and eliminating scarcity.",
          "Carbon emissions drop immediately to zero while government tax revenue rises infinitely over time.",
        ],
        answerIndex: 1,
        hints: [
          "Think of TWO separate benefits: first, the direct price signal on pollution; second, what the government can do with the collected tax revenue.",
          "Recall how Singapore pairs its rising carbon tax with U-Save household utility rebates and clean-tech grants.",
        ],
        explanation:
          "A **double dividend** occurs when a carbon tax simultaneously corrects the negative externality (moving output from {{Q_m}} toward {{Q^*}}) AND raises revenue that can be recycled into clean-energy subsidies or lump-sum rebates (e.g. Singapore's U-Save rebates) to offset regressivity. Students often mistakenly think tax revenue disappears or doubles firm profits.",
      },
      {
        id: "2b-market-failure-power-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "In the early phases of a cap-and-trade emissions market such as the EU Emissions Trading System (EU ETS), what happens if regulators initially set the total permit cap far too generously?",
        options: [
          "Excess permit supply collapses the market permit price, weakening firms' incentive to invest in clean abatement.",
          "Permit prices skyrocket automatically, forcing even clean renewable utilities to shut down permanently.",
          "Low-abatement-cost firms refuse to trade permits, turning the market into a regulated natural monopoly.",
          "Marginal external cost falls to zero immediately because abundant permits physically absorb greenhouse gases.",
        ],
        answerIndex: 0,
        hints: [
          "Apply basic supply-and-demand logic to the market for tradable pollution permits.",
          "What happens to the equilibrium price of a permit if the government hands out more permits than firms need?",
        ],
        explanation:
          "Setting an overly generous emissions cap floods the market with allowances, driving the equilibrium permit price very low (as seen in early EU ETS phases) and blunting dynamic incentives to decarbonise. A frequent trap is assuming cap-and-trade guarantees high carbon prices regardless of how tightly the cap is set.",
      },
      {
        id: "2b-market-failure-power-m4-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Under Garrett Hardin's Tragedy of the Commons, why does rational individual self-interest cause overexploitation of a shared groundwater aquifer?",
        options: [
          "Farmers are legally required to pump maximum water volumes even when crops need no irrigation.",
          "Groundwater aquifers are non-rivalrous, so one farmer's pumping leaves more water for neighbours.",
          "Private water firms monopolise every aquifer and restrict pumping far below the socially optimal rate.",
          "Each user captures 100% of the private benefit of extra water while spreading depletion costs across everyone.",
        ],
        answerIndex: 3,
        hints: [
          "Compare who receives the private benefit of pumping one extra cubic metre of water versus who bears the long-term depletion cost.",
        ],
        explanation:
          "Because a common pool resource is **rivalrous** and **non-excludable**, each farmer keeps the entire private gain of an extra unit extracted while sharing the resulting resource depletion across all users — driving extraction past the sustainable optimum. Students often confuse CPRs with non-rivalrous public goods (which suffer underprovision, not overexploitation).",
      },
      {
        id: "2b-market-failure-power-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Which institutional feature best exemplifies Elinor Ostrom's findings from the 500-year sustainable governance of Swiss Alpine grazing meadows in Törbel?",
        options: [
          "Auctioning the entire Alpine mountain range to a single foreign agricultural conglomerate.",
          "Banning local farmers from participating in rule-making while imposing distant central-ministry decrees.",
          "Clear community boundaries, locally agreed grazing limits, peer monitoring, and graduated sanctions for cheaters.",
          "Allowing unrestricted open-access grazing by neighbouring towns to maximise short-run milk output.",
        ],
        answerIndex: 2,
        hints: [
          "Recall Ostrom's 'third way' — neither privatisation nor top-down central bureaucracy.",
          "Focus on how local users set, monitor, and enforce shared rules themselves.",
        ],
        explanation:
          "Ostrom documented that Törbel villagers preserved shared Alpine pastures for centuries via **collective self-governance**: defined membership boundaries, participatory stocking limits, peer monitoring, and graduated sanctions. A common student trap is thinking Ostrom endorsed either complete privatisation or top-down central state nationalisation.",
      },
      {
        id: "2b-market-failure-power-m4-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "On a negative consumption externality diagram for cigarettes, how does an effective anti-smoking education campaign and graphic pack warning differ graphically from a specific indirect tax?",
        options: [
          "Education shifts {{MPB}} leftward toward {{MSB}} (cutting quantity and price), whereas a tax shifts {{MPC}} upward.",
          "Education shifts {{MSC}} vertically downward, whereas a tax shifts {{MSB}} horizontally rightward.",
          "Education shifts {{MPC}} vertically upward, whereas a tax shifts {{MPB}} rightward past the social optimum.",
          "Both education campaigns and indirect taxes leave {{MPB}} and {{MPC}} unchanged while lowering {{Q^*}} to zero.",
        ],
        answerIndex: 0,
        hints: [
          "Ask which side of the market changes its behaviour: consumers' perceived private benefit ({{MPB}}) or firms' per-unit production cost ({{MPC}})?",
          "Trace equilibrium price when demand shifts left versus when supply shifts up.",
        ],
        explanation:
          "Education campaigns and graphic warnings directly inform consumers about health harm, shifting **{{MPB}} leftward** toward {{MSB}} (reducing both quantity and market price), whereas an indirect excise tax raises producer costs and shifts **{{MPC}} vertically upward** (raising consumer price). Students frequently mix up which curve each policy moves.",
      },
      {
        id: "2b-market-failure-power-m4-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "An untolled city highway has free-flowing traffic at 2 a.m. yet becomes gridlocked at 8 a.m. rush hour. How does its economic classification change between 2 a.m. and 8 a.m.?",
        options: [
          "From a private good to a club good, because congestion automatically makes the road excludable.",
          "From a pure public good (non-rivalrous, non-excludable) to a common pool resource (rivalrous, non-excludable).",
          "From a common pool resource to a pure public good, because slower cars share the tarmac evenly.",
          "From a club good to a merit good, because commuters value travel more highly during peak hours.",
        ],
        answerIndex: 1,
        hints: [
          "Check excludability first: since the road is *untolled*, is it excludable at either hour?",
          "Check rivalry next: at 2 a.m. one extra car slows nobody down, whereas at 8 a.m. every extra car worsens delays for others.",
        ],
        explanation:
          "Because the highway is untolled, it remains **non-excludable** at both hours. At 2 a.m. it is **non-rivalrous** (behaving like a pure public good), but rush-hour gridlock makes road space **rivalrous**, turning it into a **common pool resource** prone to congestion overexploitation. Students often mistakenly think congestion changes excludability rather than rivalry.",
      },
      {
        id: "2b-market-failure-power-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "How does Singapore's Electronic Road Pricing (ERP) gantry system address rush-hour urban traffic congestion?",
        options: [
          "By converting city expressways into non-excludable public goods funded entirely out of income tax.",
          "By eliminating rivalry among cars so unlimited vehicles can share the same lane simultaneously.",
          "By granting private drivers per-kilometre subsidies that shift private demand for driving rightward.",
          "By introducing excludability and dynamic peak pricing so drivers internalise external congestion costs.",
        ],
        answerIndex: 3,
        hints: [
          "Think about how electronic gantries change both *excludability* and the private cost of entering busy roads during peak periods.",
          "Link the dynamic fee to internalising the external time-delay imposed on other commuters.",
        ],
        explanation:
          "ERP gantries make congested expressways **excludable** and charge higher fees during peak hours, forcing motorists to internalise the external congestion and pollution costs imposed on third parties (converting an overused CPR into a priced, excludable road whose scarce peak capacity is rationed by price). A frequent trap is claiming pricing eliminates rivalry itself rather than managing rivalrous demand.",
      },
      {
        id: "2b-market-failure-power-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Three neighbouring towns value a proposed non-rivalrous, non-excludable harbour fireworks display at $18,000, $22,000, and $15,000 respectively. Staging the event costs $62,000. What is the allocatively efficient decision?",
        options: [
          "Stage the event, because non-rivalrous pure public goods always generate positive net social welfare.",
          "Stage the event, because the $22,000 valuation from the largest town justifies tax-funded provision.",
          "Do not stage the event, because summed social benefit ($55,000) falls short of cost ($62,000) by $7,000.",
          "Let private firms stage the event, because free-riding will automatically raise willingness to pay to $62,000.",
        ],
        answerIndex: 2,
        hints: [
          "Sum all three towns' non-rivalrous marginal benefits vertically: {{18,000 + 22,000 + 15,000}}.",
          "Compare total social benefit against the $62,000 staging cost — should society fund a project where {{MSC > MSB}}?",
        ],
        explanation:
          "Total marginal social benefit is {{$18,000 + $22,000 + $15,000 = $55,000}}, which is **$7,000 below** the $62,000 resource cost — so funding it causes a net welfare loss of $7,000. A classic student trap is assuming that because something is a pure public good, the government should *always* provide it regardless of cost-benefit comparison.",
      },
      {
        id: "2b-market-failure-power-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "On a negative production externality diagram, what does the vertical distance between {{MSC}} and {{MSB}} at any output unit between {{Q^*}} and {{Q_m}} economically measure?",
        options: [
          "The net social surplus gained by society from producing that additional unit of output.",
          "The net social welfare destroyed by producing that unit, since its social cost exceeds its social benefit.",
          "The total government tax revenue automatically collected from the firm at the unregulated output.",
          "The private accounting profit earned by the firm after subtracting all external environmental harm.",
        ],
        answerIndex: 1,
        hints: [
          "For every unit strictly to the right of {{Q^*}}, notice that the {{MSC}} curve sits *above* the {{MSB}} curve.",
          "Recall how summing those vertical gaps from {{Q^*}} to {{Q_m}} sweeps out the deadweight welfare loss triangle.",
        ],
        explanation:
          "Beyond {{Q^*}}, {{MSC > MSB}}, so the vertical gap {{MSC - MSB}} on each overproduced unit represents the exact **net social welfare destroyed** by producing it; summing all those slices from {{Q^*}} to {{Q_m}} creates the welfare loss triangle pointing left to {{Q^*}}. Students often mistakenly treat the gap as extra profit or total tax revenue.",
      },
      {
        id: "2b-market-failure-power-m4-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "In a timber-pulp market, {{MPB = MSB = 110 - Q}}, {{MPC = 10 + Q}}, and river pollution imposes a constant external cost of $20 per tonne ({{MSC = 30 + Q}}). If the government imposes the optimal $20 Pigouvian tax, what are the new equilibrium price {{P^*}} and total tax revenue?",
        options: [
          "{{P^* = $60}} and total tax revenue = $1,000.",
          "{{P^* = $70}} and total tax revenue = $1,000.",
          "{{P^* = $80}} and total tax revenue = $800.",
          "{{P^* = $70}} and total tax revenue = $800.",
        ],
        answerIndex: 3,
        hints: [
          "First find the post-tax socially optimal quantity {{Q^*}} by solving {{MSC = MSB}} ({{30 + Q = 110 - Q}}).",
          "Substitute {{Q^*}} into {{P = 110 - Q}} for {{P^*}}, then multiply the $20 tax by **{{Q^*}}** (not {{Q_m}}!).",
        ],
        explanation:
          "With the $20 tax, {{MPC + tax = MSC = 30 + Q}}. Setting {{30 + Q = 110 - Q}} gives {{Q^* = 40}} tonnes and {{P^* = 110 - 40 = $70}}. Total tax revenue is {{$20 * 40 = $800}}. A classic calculation trap is multiplying the $20 tax by the pre-tax free-market output ({{Q_m = 50}}), wrongly giving $1,000.",
      },
      {
        id: "2b-market-failure-power-m4-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Although state primary schools are tax-funded and free at the point of entry, IB economists classify primary schooling as a **merit good** rather than a **pure public good**. Which reason explains this?",
        options: [
          "Classroom desks and teacher time are rivalrous, and schools can practically exclude non-enrolled pupils.",
          "Primary schooling generates zero positive externalities for wider society once students graduate.",
          "Services financed by government taxation can never meet the definition of a pure public good.",
          "Households are legally barred from paying for independent schools or private after-school tutors.",
        ],
        answerIndex: 0,
        hints: [
          "Apply the strict two-part economic test (**rivalrous?** and **excludable?**) rather than asking who pays the bill.",
          "Does filling a classroom seat reduce space for another pupil, and can a school require enrolment registration?",
        ],
        explanation:
          "Primary schooling is **rivalrous** (limited seats and teacher attention) and **excludable** (schools control admissions), so it fails both tests of a pure public good; governments fund it because it is a **merit good** with strong positive consumption externalities and equity benefits. Confusing 'publicly funded' with 'pure public good' is one of the top IB exam errors.",
      },
      {
        id: "2b-market-failure-power-m4-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "For sugary energy drinks, {{MPB = 100 - Q}}, {{MSB = 76 - Q}} (constant external health cost of $24 per pack), and {{MPC = MSC = 16 + Q}}. If the government levies the optimal $24 excise tax on firms to reach {{Q^*}}, what price do consumers pay and what net price do firms keep?",
        options: [
          "Consumers pay $58 and firms keep $34 per pack.",
          "Consumers pay $82 and firms keep $58 per pack.",
          "Consumers pay $70 and firms keep $46 per pack.",
          "Consumers pay $76 and firms keep $52 per pack.",
        ],
        answerIndex: 2,
        hints: [
          "Find {{Q^*}} from {{MSB = MSC}} ({{76 - Q = 16 + Q}}), or equivalently set {{MPC + 24 = MPB}} ({{40 + Q = 100 - Q}}).",
          "Read consumer price off {{MPB = 100 - Q}} at {{Q^*}}, then subtract the $24 tax to find the net price firms keep.",
        ],
        explanation:
          "Social optimum sets {{76 - Q = 16 + Q}} → {{Q^* = 30}} packs (down from {{Q_m = 42}} at {{P_m = $58}}). At {{Q^* = 30}}, consumers pay {{P_c = 100 - 30 = $70}} on {{MPB}}, and after remitting the $24 tax firms keep {{P_p = 70 - 24 = $46}} (matching {{MPC = 16 + 30 = $46}}). A common error is adding the entire $24 tax onto $58 (giving $82), ignoring tax incidence sharing.",
      },
      {
        id: "2b-market-failure-power-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Why is it exceptionally difficult in practice for governments to set a Pigouvian carbon tax at the exact allocatively efficient rate ({{t^* = MEC(Q^*)}})?",
        options: [
          "Carbon taxes always shift market demand rightward, making equilibrium quantity impossible to observe.",
          "Pigouvian taxes are legally restricted to covering only factories' private accounting electricity bills.",
          "Marginal external cost equals zero whenever energy producers operate under competitive market structures.",
          "Assigning a precise monetary value to long-run global climate and third-party health harm is highly uncertain.",
        ],
        answerIndex: 3,
        hints: [
          "Think about the information a finance ministry needs to convert tonnes of CO₂ into an exact dollar damage figure per tonne.",
          "Consider future climate damages spread across decades and multiple countries.",
        ],
        explanation:
          "Setting {{t^* = MEC(Q^*)}} requires measuring the exact monetary value of distant climate, ecological, and respiratory damages — a major **measurement and valuation problem** that risks setting the tax too low (under-correcting) or too high (over-correcting). Students often overlook this practical information constraint when evaluating Pigouvian taxes.",
      },
      {
        id: "2b-market-failure-power-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Which sequence correctly lists one **private good**, one **club good**, one **common pool resource**, and one **pure public good** in that exact order?",
        options: [
          "A takeaway espresso; a password-protected Netflix stream; a shared groundwater aquifer; national military defence.",
          "A public hospital bed; a coastal lighthouse beam; a takeaway espresso; an uncongested subscription gym.",
          "National military defence; a shared groundwater aquifer; a Netflix stream; a takeaway espresso.",
          "A takeaway espresso; open-ocean bluefin tuna; municipal street lighting; an uncongested toll expressway.",
        ],
        answerIndex: 0,
        hints: [
          "Check the 2×2 grid in order: (1) Rivalrous+Excludable, (2) Non-rivalrous+Excludable, (3) Rivalrous+Non-excludable, (4) Non-rivalrous+Non-excludable.",
          "Test the second and third items carefully to avoid swapping club goods with common pool resources.",
        ],
        explanation:
          "Takeaway espresso is rivalrous & excludable (**private**); Netflix is non-rivalrous & excludable (**club**); a shared aquifer is rivalrous & non-excludable (**CPR**); national defence is non-rivalrous & non-excludable (**pure public**). A frequent trap is swapping club goods (toll roads/streaming) with common pool resources (open-ocean fish).",
      },
      {
        id: "2b-market-failure-power-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "For preventive dental check-ups, {{MPB = 80 - Q}}, {{MSB = 104 - Q}} (constant external benefit of $24 per visit), and {{MPC = MSC = 20 + Q}}. If the government pays clinics the optimal $24 per-visit subsidy, what price do patients pay and what total price do clinics receive?",
        options: [
          "Patients pay $26 and clinics receive $50 per visit.",
          "Patients pay $50 and clinics receive $74 per visit.",
          "Patients pay $38 and clinics receive $62 per visit.",
          "Patients pay $42 and clinics receive $66 per visit.",
        ],
        answerIndex: 2,
        hints: [
          "Find {{Q^*}} from {{MSB = MSC}} ({{104 - Q = 20 + Q}}).",
          "At {{Q^*}}, read patient out-of-pocket price off {{MPB = 80 - Q}}, then add the $24 subsidy to get total clinic revenue per visit.",
        ],
        explanation:
          "Free-market equilibrium is {{Q_m = 30}}, {{P_m = $50}}. Social optimum sets {{104 - Q = 20 + Q}} → {{Q^* = 42}} visits. At {{Q^* = 42}}, patients pay {{80 - 42 = $38}} on {{MPB}}, while clinics receive {{38 + 24 = $62}} (matching {{MPC = 20 + 42 = $62}}). Subtracting the entire $24 subsidy from $50 ($26) is the classic trap of ignoring subsidy sharing.",
      },
      {
        id: "2b-market-failure-power-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Why does assigning private property rights frequently fail as a standalone remedy for protecting the Earth's atmosphere or migratory open-ocean tuna stocks?",
        options: [
          "Both resources are completely non-rivalrous, so intense harvesting never lowers stock availability.",
          "Mobile, border-crossing resources cannot practically be fenced off or split into enforceable private parcels.",
          "Privatisation immediately turns global fisheries into non-excludable pure public goods with missing markets.",
          "Elinor Ostrom proved that property rights always increase resource depletion compared with open access.",
        ],
        answerIndex: 1,
        hints: [
          "Think about how easy it is to fence a small private pasture compared with fencing migrating fish or atmospheric air currents.",
          "Connect physical mobility and international borders directly to the cost of enforcing exclusion.",
        ],
        explanation:
          "Privatisation requires clear, enforceable boundaries; because fish migrate across international waters and carbon mixes globally throughout the atmosphere, dividing them into private parcels is practically impossible, necessitating international treaties, quotas, carbon pricing, or collective governance. Students often mistakenly claim privatisation makes goods *less* excludable.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M5: ASYMMETRIC INFO, FIRM COSTS, PERFECT COMPETITION & MONOPOLY (HL)
  // AnswerIndex spread: 0:5, 1:5, 2:5, 3:5
  // ===========================================================================
  {
    id: "2b-market-failure-power-m5",
    title: "MCQ Paper 5 · Asymmetric Info, Firm Costs, Perfect Competition & Monopoly (HL)",
    level: "HL",
    questions: [
      {
        id: "2b-market-failure-power-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "In a used-camera market, 40% are pristine units worth $1,000 to buyers (sellers require at least $850) and 60% are faulty units worth $400 to buyers (sellers accept $300). If uninformed risk-neutral buyers offer expected value, what happens?",
        options: [
          "Buyers offer $700, both camera grades trade actively, and allocative efficiency is achieved.",
          "Buyers offer $850, faulty-camera sellers exit, and only pristine units remain on the market.",
          "Buyers offer $640, pristine-camera sellers withdraw since $640 < $850, and only faulty units remain.",
          "Buyers offer $760, forcing faulty-camera sellers to double prices until information becomes symmetric.",
        ],
        answerIndex: 2,
        hints: [
          "Calculate expected value {{E(V) = 0.4($1,000) + 0.6($400)}} and compare it with pristine sellers' $850 reservation price.",
        ],
        explanation:
          "Uninformed buyers offer {{E(V) = 0.4($1,000) + 0.6($400) = $400 + $240 = $640}}. Because {{$640 < $850}}, pristine-camera owners exit the market, leaving only faulty cameras (**adverse selection**). Common calculation traps are taking an unweighted average ($700) or swapping the 0.4 and 0.6 weights ($760).",
      },
      {
        id: "2b-market-failure-power-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "How does Singapore's mandatory display of government-inspected hygiene grades (A, B, C) on hawker stalls reduce market failure?",
        options: [
          "It gives diners verified quality information, reducing adverse selection and motivating cleaner kitchen standards.",
          "It transforms private hawker meals into non-rivalrous pure public goods financed solely via taxation.",
          "It guarantees that every food stall operates as a perfectly competitive firm earning long-run abnormal profit.",
          "It eliminates post-contract moral hazard in banking by enforcing stricter capital-adequacy buffers.",
        ],
        answerIndex: 0,
        hints: [
          "Before eating, the stall owner knows how clean the kitchen is while the diner does not.",
          "Connect government-verified information provision directly to narrowing pre-transaction asymmetric information.",
        ],
        explanation:
          "Direct government provision of verified hygiene grades shrinks **asymmetric information** between food sellers and diners, allowing consumers to distinguish clean kitchens from risky ones and rewarding stalls that invest in food safety. Students often confuse government information provision with turning private meals into pure public goods.",
      },
      {
        id: "2b-market-failure-power-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Why do motor insurers routinely require policyholders to pay a $600 deductible (excess) on every crash claim and reward claim-free years with no-claims bonuses?",
        options: [
          "To intensify adverse selection so that only high-risk drivers choose to purchase comprehensive policies.",
          "To convert private motor insurance into a non-excludable public good supplied by general taxation.",
          "To remove all financial downside for insured motorists after signing, encouraging faster urban commuting.",
          "To ensure insured drivers share accident losses after signing, aligning incentives toward safer driving.",
        ],
        answerIndex: 3,
        hints: [
          "Identify whether reckless driving *after* buying insurance is adverse selection or **moral hazard**.",
          "Ask how paying the first $600 of repairs changes a driver's post-contract incentive to drive carefully.",
        ],
        explanation:
          "Deductibles (excesses) and no-claims bonuses are private **screening** and incentive-alignment tools that force insured motorists to bear part of any crash loss, curbing post-contract **moral hazard**. A frequent trap is claiming deductibles *increase* adverse selection rather than mitigating asymmetric information.",
      },
      {
        id: "2b-market-failure-power-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "After the 2008 Global Financial Crisis, regulators enforced stricter Basel III capital-adequacy rules requiring major banks to hold larger shareholder-equity buffers against risky loans. Which specific market failure does this target?",
        options: [
          "Negative consumption externalities caused when households overuse debit cards in retail shops.",
          "Moral hazard at 'too-big-to-fail' banks, ensuring owners absorb major losses before any taxpayer bailout.",
          "The free-rider problem arising because commercial bank loans are non-rivalrous and non-excludable.",
          "Long-run diseconomies of scale caused by banks employing too few compliance officers per branch.",
        ],
        answerIndex: 1,
        hints: [
          "Recall why systemically important banks took excessive subprime leverage prior to 2008.",
          "Connect larger equity buffers to forcing bank shareholders — not taxpayers — to bear downside risk.",
        ],
        explanation:
          "Higher Basel III capital buffers force bank shareholders to keep more of their own funds at risk, directly curbing **moral hazard** created by implicit 'too-big-to-fail' bailout expectations. Students sometimes mislabel bank bailout risk-taking as *adverse selection* instead of post-guarantee hidden action (**moral hazard**).",
      },
      {
        id: "2b-market-failure-power-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "In a graduate job market where recruiters cannot directly observe applicants' true work ethic before hiring, why can earning a demanding university honours degree serve as an effective **signal**?",
        options: [
          "Employers award the degree after hiring, making it a form of post-contract government screening.",
          "University degrees eliminate all wage differences across sectors, producing strict income equality.",
          "High-productivity applicants complete demanding degrees at lower effort cost, credibly separating themselves.",
          "Degrees are non-excludable public goods that every job seeker receives automatically without tuition costs.",
        ],
        answerIndex: 2,
        hints: [
          "Remember that **signalling** is undertaken by the *informed* side (the job candidate).",
          "For a signal to be credible, it must be easier or less costly for a high-ability candidate to acquire than for a low-ability one.",
        ],
        explanation:
          "An informed job applicant uses a rigorous degree to **signal** high capability to uninformed recruiters; the signal works because completing tough coursework is less costly for high-productivity workers than for low-productivity peers. A classic trap is calling a degree *screening* (screening is an aptitude test run by the uninformed employer).",
      },
      {
        id: "2b-market-failure-power-m5-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A book printer pays $2,400 monthly in fixed warehouse rent. As monthly print volume expands from 100 to 1,200 books, what happens to Average Fixed Cost ({{AFC}}) and the vertical gap between {{AC}} and {{AVC}}?",
        options: [
          "AFC stays fixed at $2,400, so the vertical distance between AC and AVC stays constant at every output.",
          "AFC climbs steeply due to diminishing marginal returns, pulling AC further above AVC at high output.",
          "AFC reaches zero at 200 books, causing the AC and AVC curves to cross and reverse positions.",
          "AFC declines continuously as rent spreads over more books, so AC converges closer toward AVC.",
        ],
        answerIndex: 3,
        hints: [
          "Use the identity {{AC = AVC + AFC}}, where {{AFC = TFC / Q}}.",
        ],
        explanation:
          "Because {{TFC}} ($2,400) is constant while {{Q}} grows, {{AFC = 2,400 / Q}} falls continuously (from $24 to $2 per book). Since {{AC - AVC = AFC}}, the vertical gap between {{AC}} and {{AVC}} narrows steadily without ever reaching zero. Students often mistakenly think {{AC}} and {{AVC}} stay parallel or intersect.",
      },
      {
        id: "2b-market-failure-power-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A coffee bar pays every barista $20 per hour. Hiring the 3rd barista lifts hourly output from 30 to 40 cups, while hiring the 4th barista lifts output from 40 to 45 cups. How does marginal cost per cup change between the 3rd and 4th barista?",
        options: [
          "Marginal cost doubles from $2.00 to $4.00 per cup as diminishing marginal returns halve marginal product.",
          "Marginal cost falls from $4.00 to $2.00 per cup as total output expands from 40 to 45 cups.",
          "Marginal cost stays flat at $20.00 per cup because every barista receives the exact same hourly wage.",
          "Marginal cost drops from $2.00 to $0.50 per cup as fixed machine rent spreads over 5 extra cups.",
        ],
        answerIndex: 0,
        hints: [
          "Compute Marginal Product ({{MP}}) for each barista: 3rd barista adds 10 cups; 4th barista adds 5 cups.",
          "Divide the extra labour cost ($20) by each barista's extra cups ({{MC = ΔTVC / ΔQ}}).",
        ],
        explanation:
          "The 3rd barista adds {{MP = 10}} cups for $20 → {{MC = $20 / 10 = $2.00/cup}}. The 4th barista adds {{MP = 5}} cups for $20 → {{MC = $20 / 5 = $4.00/cup}}, showing why {{MC}} mirrors falling {{MP}} under diminishing marginal returns. A common slip is quoting the $20 hourly wage itself as {{MC}} without dividing by extra cups.",
      },
      {
        id: "2b-market-failure-power-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "What does the **Minimum Efficient Scale (MES)** represent on a firm's Long-Run Average Cost ({{LRAC}}) curve?",
        options: [
          "The absolute maximum output a firm can manufacture before total revenue falls to zero.",
          "The smallest level of output at which economies of scale are fully exhausted and minimum LRAC is reached.",
          "The short-run output where marginal cost crosses average variable cost, triggering immediate shut-down.",
          "The exact output where average fixed cost equals marginal revenue for a perfectly competitive firm.",
        ],
        answerIndex: 1,
        hints: [
          "Locate the point on the {{LRAC}} curve where falling costs (economies of scale) level off into constant returns to scale.",
          "Think about why a high MES relative to market demand creates a natural barrier to entry.",
        ],
        explanation:
          "**Minimum Efficient Scale (MES)** is the lowest output achieving minimum {{LRAC}} — where internal economies of scale finish and constant returns to scale begin. Students often confuse MES with the short-run shut-down point ({{min AVC}}) or the maximum technical capacity of a factory.",
      },
      {
        id: "2b-market-failure-power-m5-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "At its current production of 60 units, a firm calculates that {{MR = $45}} and {{MC = $32}} (with {{MC}} rising). What should a profit-maximising manager do?",
        options: [
          "Reduce output immediately, because selling the 60th unit lowers total economic profit by $13.",
          "Hold output fixed at 60 units, because the $13 gap between MR and MC guarantees peak profit.",
          "Shut down in the short run, because marginal revenue does not yet equal average total cost.",
          "Expand output until rising MC equals MR, since extra units currently add more to revenue than cost.",
        ],
        answerIndex: 3,
        hints: [
          "Ask what happens to total profit if producing one more unit brings in $45 of revenue while costing only $32.",
          "Keep adding units until the marginal gain shrinks to zero ({{MC = MR}}).",
        ],
        explanation:
          "Whenever {{MR > MC}}, producing an extra unit adds more to total revenue than to total cost (lifting profit by {{MR - MC}}), so the firm should **expand output** until rising {{MC}} catches up to {{MR}}. A frequent misconception is thinking profit peaks where the vertical gap {{MR - MC}} is widest rather than where {{MR = MC}}.",
      },
      {
        id: "2b-market-failure-power-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "Why are an individual perfectly competitive firm's Average Revenue ({{AR}}) and Marginal Revenue ({{MR}}) curves identical and perfectly horizontal at the ruling market price?",
        options: [
          "Each firm is tiny relative to industry supply and can sell any output at the market price without cutting price.",
          "Total market demand for agricultural goods is always perfectly horizontal across every price level.",
          "Government price regulators legally fix every competitive firm's marginal revenue equal to fixed cost.",
          "Homogeneous products have zero variable cost, keeping both market price and marginal cost flat.",
        ],
        answerIndex: 0,
        hints: [
          "Contrast the **industry** demand curve (downward-sloping) with a single **price-taking firm's** demand curve.",
          "If every extra unit sells for the exact same market price {{P}}, what is {{ΔTR / ΔQ}}?",
        ],
        explanation:
          "Because each firm supplies a negligible share of a homogeneous market, it is a **price taker**: selling one more unit never requires lowering price on prior units, so {{P = D = AR = MR}} is horizontal. A classic IB exam mistake is drawing a horizontal *industry* demand curve — industry demand still slopes downward!",
      },
      {
        id: "2b-market-failure-power-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A permanent drop in consumer tastes pushes typical farms in a perfectly competitive grain market into short-run economic losses ({{AVC < P < AC}}). How does the industry restore long-run equilibrium?",
        options: [
          "Every farm shuts down instantly in the short run, reducing national grain production permanently to zero.",
          "New farms enter to buy cheaper farmland, shifting industry supply rightward and lowering prices further.",
          "Loss-making farms exit in the long run, shifting industry supply left and lifting market price back to min AC.",
          "Surviving farms brand their grain to make their demand curves downward-sloping above average cost.",
        ],
        answerIndex: 2,
        hints: [
          "Notice {{P > AVC}} in the short run, so farms stay open briefly — then ask what happens when fixed leases expire in the **long run**.",
          "Trace how exit shifts the **industry supply** curve and lifts each survivor's horizontal price line.",
        ],
        explanation:
          "When {{P < AC}}, zero exit barriers allow loss-making farms to leave the industry in the long run, shifting industry supply **leftward** and pushing market price back up until remaining farms earn **normal profit** at {{P = MC = min AC}}. Students often wrongly claim farms immediately shut down in the short run even though {{P > AVC}}.",
      },
      {
        id: "2b-market-failure-power-m5-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "At its {{MC = MR}} output of 40 units, a perfectly competitive textile workshop faces market price $11, with {{TFC = $320}} and {{TVC = $520}}. What is its optimal short-run decision and resulting economic loss?",
        options: [
          "Continue operating in the short run to limit its economic loss to $400.",
          "Shut down immediately in the short run, capping its economic loss at fixed cost ($320).",
          "Continue operating in the short run because market price ($11) exceeds average fixed cost ($8).",
          "Shut down immediately in the short run to achieve normal profit ($0 economic loss).",
        ],
        answerIndex: 1,
        hints: [
          "Calculate {{AVC = TVC / Q = $520 / 40}} and compare it directly with market price {{P = $11}}.",
          "Compare the loss from staying open ({{TR - TC}}) against the loss from shutting down ({{-TFC}}).",
        ],
        explanation:
          "Here {{AVC = $520 / 40 = $13}}, so **{{P ($11) < AVC ($13)}}** (equivalently {{TR = $440 < TVC = $520}}). Staying open loses {{$440 - $840 = -$400}}, whereas shutting down caps the short-run loss at {{TFC = $320}} — saving $80! Comparing {{P}} against {{AFC ($8)}} or assuming shut-down gives $0 loss are classic HL traps.",
      },
      {
        id: "2b-market-failure-power-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "Which set of market conditions acts as a **barrier to entry** enabling a profit-maximising monopolist to sustain abnormal profit in the long run?",
        options: [
          "Legal patents, huge economies of scale, and exclusive ownership of essential inputs blocking rivals.",
          "Perfect buyer information and homogeneous products allowing customers to switch suppliers costlessly.",
          "Tiny fixed setup costs and low Minimum Efficient Scale permitting start-ups to enter and exit overnight.",
          "Short-run diminishing marginal returns forcing the monopolist to price strictly at minimum AC.",
        ],
        answerIndex: 0,
        hints: [
          "In perfect competition, abnormal profit vanishes because rivals enter — so what stops rivals from entering a monopoly?",
          "Recall the key IB barriers to entry: economies of scale, patents, legal franchises, control of key inputs, aggressive pricing.",
        ],
        explanation:
          "High **barriers to entry** — such as patents, massive economies of scale, legal licences, or sole control of scarce inputs — prevent competitors from entering and bidding away a monopolist's abnormal profits. Students often confuse perfect information and low setup costs (conditions of *perfect competition*) with monopoly barriers.",
      },
      {
        id: "2b-market-failure-power-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "What does **X-inefficiency** describe when evaluating an unregulated monopoly?",
        options: [
          "Pricing below average variable cost during a downturn to shrink total fixed expenses.",
          "Operating at the lowest point of the average cost curve while setting price equal to marginal cost.",
          "Allowing average costs to drift above the lowest technically achievable AC due to weak competitive pressure.",
          "Reinvesting abnormal profits into breakthrough R&D that lowers the industry's LRAC curve over time.",
        ],
        answerIndex: 2,
        hints: [
          "Think about what happens to managerial cost discipline when a firm faces zero threat from rivals.",
          "Compare actual production costs against the technically lowest possible {{AC}} curve.",
        ],
        explanation:
          "**X-inefficiency** occurs when a sheltered monopolist grows complacent — tolerating padded budgets, outdated workflows, and slack management so actual unit costs sit strictly **above** the lowest feasible {{AC}} curve. Students frequently confuse X-inefficiency with *dynamic efficiency* (innovation that lowers costs over time) or allocative inefficiency ({{P > MC}}).",
      },
      {
        id: "2b-market-failure-power-m5-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A natural-monopoly district-heating utility faces inverse demand {{P = 110 - Q}}, constant marginal cost {{MC = $30}}, and fixed network cost {{TFC = $1,200}}. If regulators mandate marginal-cost pricing ({{P = MC}}), what output is supplied and what lump-sum subsidy lets it break even?",
        options: [
          "{{Q = 40}} units and a lump-sum subsidy of $1,200.",
          "{{Q = 80}} units and $0 subsidy, because {{P = MC}} guarantees normal profit.",
          "{{Q = 40}} units and a lump-sum subsidy of $400.",
          "{{Q = 80}} units and a lump-sum subsidy of $1,200 to cover fixed network costs.",
        ],
        answerIndex: 3,
        hints: [
          "Solve {{P = MC}} ({{110 - Q = 30}}) for the regulated allocatively efficient output {{Q}}.",
          "Compute {{TR = P * Q}} and {{TC = TFC + MC * Q}} at that output to find the exact economic loss needing a subsidy.",
        ],
        explanation:
          "Setting {{110 - Q = 30}} yields {{Q = 80}} units at {{P = $30}}. Here {{TR = $30 * 80 = $2,400}} while {{TC = $1,200 + $30(80) = $3,600}}, creating a **$1,200 loss** (equal to {{TFC}}) that must be covered by a lump-sum subsidy. Solving {{MC = MR}} instead gives the unregulated monopoly output {{Q_m = 40}} (profit $400), a classic trap.",
      },
      {
        id: "2b-market-failure-power-m5-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A regional cinema monopoly faces inverse demand {{P = 40 - 0.5Q}} (so {{MR = 40 - Q}}) and constant marginal cost {{MC = $8}}. At which output does it maximise **profit**, and at which output does it maximise **total revenue**?",
        options: [
          "Profit maximised at 40 tickets; total revenue maximised at 64 tickets.",
          "Profit maximised at 32 tickets; total revenue maximised at 40 tickets.",
          "Profit maximised at 32 tickets; total revenue maximised at 64 tickets.",
          "Profit maximised at 40 tickets; total revenue maximised at 32 tickets.",
        ],
        answerIndex: 1,
        hints: [
          "Use {{MC = MR}} ({{8 = 40 - Q}}) for profit maximization.",
          "Use {{MR = 0}} ({{40 - Q = 0}}) for total revenue maximization (and note {{P = MC}} gives the competitive benchmark, not revenue max).",
        ],
        explanation:
          "Profit maximization sets {{40 - Q = 8}} → {{Q = 32}} tickets. Total revenue maximization sets {{MR = 0}}: {{40 - Q = 0}} → {{Q = 40}} tickets. The tempting distractor 64 tickets solves {{P = MC}} ({{40 - 0.5Q = 8}}), which is the allocatively efficient competitive output rather than revenue maximization.",
      },
      {
        id: "2b-market-failure-power-m5-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "When managers of a dominant firm switch from profit maximization ({{MC = MR}}) to Baumol's **sales maximization** subject to normal profit ({{AR = AC}}), how do market outcomes change?",
        options: [
          "Output falls sharply, price rises higher above AC, and long-run abnormal profits double.",
          "Output stays identical to {{MC = MR}}, while the firm raises price to absorb consumer surplus.",
          "Output expands, price drops to average cost, economic profit falls to normal profit, and consumer surplus grows.",
          "Output collapses to zero unless regulators pay an annual subsidy equal to total fixed cost.",
        ],
        answerIndex: 2,
        hints: [
          "Trace rightward along the downward-sloping {{D = AR}} curve from the {{MC = MR}} output until {{D = AR}} intersects {{AC}}.",
          "Check what happens to price, quantity, abnormal profit, and consumer welfare as output moves right.",
        ],
        explanation:
          "Moving from {{MC = MR}} to the highest output where {{AR = AC}} expands sales volume and cuts price to {{AC}}, reducing abnormal profit to **normal profit** while expanding consumer surplus and trimming deadweight loss. Students often mix up sales maximization ({{AR = AC}}) with profit maximization or claim it requires a subsidy.",
      },
      {
        id: "2b-market-failure-power-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A start-up holds a sole patent monopoly over a niche electric boat motor, yet weak buyer demand puts its {{D = AR}} curve entirely below {{AC}} (though above {{AVC}} at {{MC = MR}}). What is true?",
        options: [
          "This scenario is impossible because a sole patent holder automatically earns abnormal profit regardless of demand.",
          "The monopolist should hike price above AC immediately because monopolies always face perfectly inelastic demand.",
          "The monopolist must shut down immediately in the short run because patent monopolies cannot legally lose money.",
          "The monopolist minimises short-run loss at MC = MR, stays open since P > AVC, and exits in the long run if demand stays low.",
        ],
        answerIndex: 3,
        hints: [
          "Being the only seller guarantees no direct rivals — does it force consumers to buy a product they barely want?",
          "Apply the exact same {{MC = MR}} and {{P >= AVC}} short-run shut-down rules to a loss-making monopoly.",
        ],
        explanation:
          "Monopoly power does **not** guarantee abnormal profit: if demand is too weak relative to costs ({{P < AC}}), the monopolist produces at {{MC = MR}} to **minimise its short-run loss** (staying open while {{P >= AVC}}) and exits in the long run if costs or demand do not improve. Believing monopolies can *never* make losses is a classic IB HL trap.",
      },
      {
        id: "2b-market-failure-power-m5-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Which real-world scenario illustrates **asymmetric information** rather than merely shared uncertainty facing both sides equally?",
        options: [
          "Neither a wheat farmer nor a flour mill knows whether next month's unforecasted storm will damage crops.",
          "A used-car dealer knows a sedan suffered hidden flood damage while the buyer believes it is fault-free.",
          "Two rival airlines both lack reliable forecasts of global jet-fuel prices five years into the future.",
          "Every resident in a valley knows the exact value of a storm levee yet declines to pay voluntarily.",
        ],
        answerIndex: 1,
        hints: [
          "Look for the strict imbalance: **one party** to the transaction holds materially better information than the **other party**.",
          "Eliminate cases where *both* sides are equally ignorant about random future events.",
        ],
        explanation:
          "**Asymmetric information** requires an informational *imbalance* between buyer and seller (the dealer knows about hidden flood damage; the buyer does not). When neither side knows future weather or oil prices, both face symmetric uncertainty rather than asymmetric information — a subtle distinction examiners test regularly.",
      },
      {
        id: "2b-market-failure-power-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A pharmaceutical monopolist faces inverse demand {{P = 100 - Q}} (so {{MR = 100 - 2Q}}) and constant {{MC = AC = $20}} (zero fixed cost). Relative to perfect competition ({{P = MC}}), how much consumer surplus is transferred into abnormal profit and how much becomes deadweight loss?",
        options: [
          "$1,600 transferred into abnormal profit and $800 lost as deadweight welfare loss.",
          "$800 transferred into abnormal profit and $1,600 lost as deadweight welfare loss.",
          "$1,600 transferred into abnormal profit and $1,600 lost as deadweight welfare loss.",
          "$2,400 transferred into abnormal profit and $400 lost as deadweight welfare loss.",
        ],
        answerIndex: 0,
        hints: [
          "Find monopoly {{Q_m}} ({{100 - 2Q = 20}}) and {{P_m}}, plus competitive {{Q_{pc}}} ({{100 - Q = 20}}).",
          "Transferred consumer surplus = profit rectangle {{(P_m - MC) * Q_m}}; deadweight loss = triangle {{1/2 * (P_m - MC) * (Q_{pc} - Q_m)}}.",
        ],
        explanation:
          "Competitive output is {{Q_{pc} = 80}} at {{P = $20}}. Monopoly sets {{100 - 2Q = 20}} → {{Q_m = 40}} at {{P_m = $60}}. Consumer surplus transferred into abnormal profit = {{(60 - 20) * 40 = $1,600}}, while deadweight loss = {{1/2 * (60 - 20) * (80 - 40) = $800}}. Omitting {{1/2}} in DWL wrongly gives $1,600 for both.",
      },
    ],
  },

  // ===========================================================================
  // PAPER M6: OLIGOPOLY, GAME THEORY, EQUITY & FULL UNIT SYNTHESIS (HL)
  // AnswerIndex spread: 0:5, 1:5, 2:5, 3:5
  // ===========================================================================
  {
    id: "2b-market-failure-power-m6",
    title: "MCQ Paper 6 · Oligopoly, Game Theory, Equity & Full Unit Synthesis (HL)",
    level: "HL",
    questions: [
      {
        id: "2b-market-failure-power-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Why does an individual artisan café in **monopolistic competition** face a flatter (more price-elastic) demand curve than a pure **monopoly**?",
        options: [
          "Because cafés sell strictly identical commodities with zero brand or location differentiation.",
          "Because insurmountable barriers to entry prevent competing cafés from opening nearby.",
          "Because price-taking cafés cannot legally change their drink prices without municipal approval.",
          "Because numerous close — though differentiated — substitutes let buyers switch readily if price rises.",
        ],
        answerIndex: 3,
        hints: [
          "Recall the key determinant of price elasticity of demand (PED): number and closeness of substitutes.",
        ],
        explanation:
          "Firms in **monopolistic competition** differentiate their products (flavour, décor, location), giving a downward-sloping {{D = AR}} curve, yet the presence of **many close substitutes** makes demand relatively **price-elastic** compared with a monopoly selling a unique product. Students often confuse monopolistic competition's flatter demand with perfect competition's *horizontal* demand.",
      },
      {
        id: "2b-market-failure-power-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "At long-run equilibrium for a firm in **monopolistic competition**, which exact set of diagram conditions holds simultaneously?",
        options: [
          "{{P = MC}} and {{P = min AC}}, delivering both allocative efficiency and productive efficiency.",
          "{{P = AC}} (normal profit) alongside {{P > MC}} and {{Q_{mc} < Q_{min AC}}} (excess capacity).",
          "{{P > AC}} (abnormal profit) alongside {{P = MC}} and {{Q_{mc} = Q_{min AC}}} (full capacity).",
          "{{P < AC}} (economic loss) alongside {{P = AVC}} and zero brand differentiation across firms.",
        ],
        answerIndex: 1,
        hints: [
          "Check profit first: low entry barriers eliminate abnormal profit in the long run ({{P = AC}}).",
          "Check efficiency next: since {{D = AR}} slopes downward, it is tangent to the *falling* section of {{AC}}, strictly to the left of min {{AC}}.",
        ],
        explanation:
          "In long-run monopolistic competition, entry/exit ensures **normal profit** ({{P = AC}}), while tangency on the falling part of {{AC}} implies **{{P > MC}}** (allocative inefficiency) and **{{Q_{mc} < Q_{min AC}}}** (productive inefficiency / excess capacity). A common exam mistake is placing the tangency at minimum {{AC}}.",
      },
      {
        id: "2b-market-failure-power-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "When three dominant cement producers form a formal cartel to fix prices and allocate production quotas, what collective market outcome are they attempting to replicate?",
        options: [
          "Long-run perfect competition, setting industry price equal to minimum average total cost.",
          "Sales maximization, expanding combined cement volume until industry average revenue equals average cost.",
          "A single profit-maximising monopoly, restricting joint output to industry MC = MR for abnormal profit.",
          "Natural monopoly marginal-cost pricing, setting industry price equal to marginal cost for community surplus.",
        ],
        answerIndex: 2,
        hints: [
          "Think about why independent rivals coordinate prices and restrict joint output instead of competing.",
          "Which single-firm pricing rule maximises combined industry profit?",
        ],
        explanation:
          "A **collusive oligopoly (cartel)** acts like a **shared monopoly**, restricting collective output to where industry {{MC = MR}} and holding price well above {{MC}} to capture joint abnormal profit. Students occasionally assume cartels try to maximise total sales volume rather than joint economic profit.",
      },
      {
        id: "2b-market-failure-power-m6-q04",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Two telecom operators, NovaTel and PeakNet, simultaneously pick **Premium** or **Budget**. Annual payoffs (NovaTel, PeakNet) in $ million are: (Premium, Premium) = (80, 60); (Premium, Budget) = (50, 75); (Budget, Premium) = (95, 45); (Budget, Budget) = (65, 35). Which analysis is correct?",
        options: [
          "Only NovaTel has a dominant strategy (Budget), giving the unique Nash equilibrium (Budget, Premium) at ($95m, $45m).",
          "Both firms have Budget as a dominant strategy, giving the unique Nash equilibrium (Budget, Budget) at ($65m, $35m).",
          "Only PeakNet has a dominant strategy (Budget), giving the unique Nash equilibrium (Premium, Budget) at ($50m, $75m).",
          "Both firms have Premium as a dominant strategy, giving the unique Nash equilibrium (Premium, Premium) at ($80m, $60m).",
        ],
        answerIndex: 0,
        hints: [
          "Check NovaTel (1st number) against BOTH of PeakNet's choices: vs Premium (95 vs 80) and vs Budget (65 vs 50).",
          "Now check PeakNet (2nd number) against BOTH of NovaTel's choices: vs Premium (75 vs 60) and vs Budget (45 vs 35).",
        ],
        explanation:
          "For NovaTel, **Budget** strictly beats Premium whether PeakNet picks Premium ({{95 > 80}}) or Budget ({{65 > 50}}) — so Budget is NovaTel's dominant strategy. For PeakNet, best response is Budget vs Premium ({{75 > 60}}) but **Premium** vs Budget ({{45 > 35}}) — so PeakNet has *no* dominant strategy. Knowing NovaTel plays Budget, PeakNet plays Premium, giving the unique Nash equilibrium **(Budget, Premium) = ($95m, $45m)**. Assuming every 2×2 game must be a symmetric Prisoner's Dilemma is a major HL trap.",
      },
      {
        id: "2b-market-failure-power-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Two different national industries both record a 4-firm concentration ratio ({{CR_4}}) of 76%. Why might Industry A still exhibit significantly stronger price competition than Industry B?",
        options: [
          "Because any concentration ratio below 80% automatically guarantees perfectly competitive pricing.",
          "Because {{CR_4}} omits the largest firm's market share when computing combined concentration.",
          "Because high concentration ratios eliminate mutual interdependence among the top four suppliers.",
          "Because {{CR_4}} ignores size distribution among the top four, entry barriers, and foreign or digital rivals.",
        ],
        answerIndex: 3,
        hints: [
          "Compare a 76% {{CR_4}} split as 70% + 2% + 2% + 2% (near monopoly) versus 19% + 19% + 19% + 19% (four equal rivals).",
          "Consider whether {{CR_4}} captures potential competition from imports or low entry barriers (contestability).",
        ],
        explanation:
          "{{CR_4}} is a useful snapshot of oligopoly power (typically >60% signals concentration), yet it does **not** show how shares are split within the top four, how high entry barriers are, or whether imports and new entrants keep the market contestable. Students often treat a single {{CR_4}} percentage as absolute proof of collusion.",
      },
      {
        id: "2b-market-failure-power-m6-q06",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "A dominant airline temporarily cuts ticket fares below average variable cost on a regional route solely to bankrupt a newly arrived budget carrier, planning to hike fares once the newcomer exits. Which practice is this?",
        options: [
          "Tacit price leadership intended to sustain long-run price stability across competing airlines.",
          "Allocatively efficient marginal-cost pricing mandated under natural-monopoly regulation.",
          "Predatory pricing — an illegal abuse of dominant market power targeted by antitrust regulators.",
          "Dynamic Schumpeterian innovation aimed at permanently lowering the industry's LRAC curve.",
        ],
        answerIndex: 2,
        hints: [
          "Notice the short-run deliberate pricing *below cost* aimed specifically at driving a rival out of business.",
        ],
        explanation:
          "**Predatory pricing** involves a dominant incumbent deliberately pricing below cost in the short run to force smaller rivals out of the market and then exercising monopoly pricing power — an anti-competitive abuse fined heavily by competition authorities like Singapore's CCCS, the UK CMA, and the EU Commission. Students sometimes mislabel predatory cuts as consumer-friendly competition.",
      },
      {
        id: "2b-market-failure-power-m6-q07",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Every January, a nation's largest supermarket chain announces a 4% list-price increase across staple groceries; within 48 hours, the next three major chains match the exact rise without ever speaking to one another. How is this classified?",
        options: [
          "An overt formal cartel enforcing written output quotas and secret revenue-sharing agreements.",
          "Tacit (informal) collusion via dominant-firm price leadership driven by mutual interdependence.",
          "Perfectly competitive price taking because all four supermarkets converge on the same price.",
          "Monopolistic competition long-run equilibrium where excess capacity forces identical price hikes.",
        ],
        answerIndex: 1,
        hints: [
          "Check whether there is any explicit spoken or written agreement between the supermarket executives.",
          "Recall the classic IB example of unspoken parallel pricing following a dominant industry leader.",
        ],
        explanation:
          "Matching a dominant leader's publicly announced price rise without explicit communication is **tacit (informal) collusion** through **price leadership**, allowing oligopolists to lift joint profits while avoiding the clear paper trail of an illegal formal cartel. Students frequently confuse parallel price leadership with an *overt cartel* or *perfect competition*.",
      },
      {
        id: "2b-market-failure-power-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "How can **deregulation** — such as removing restrictive taxi-medallion limits or opening telecom spectrum — discipline dominant incumbents without physically breaking them up?",
        options: [
          "Lowering artificial entry barriers boosts contestability, pressuring incumbents to keep prices closer to AC and innovate.",
          "Removing licensing rules raises setup costs for challengers, protecting incumbents' long-run abnormal profit.",
          "Deregulation converts private transport and mobile services into non-rivalrous pure public goods.",
          "Deregulation legally prohibits incumbents from engaging in any non-price competition such as apps or branding.",
        ],
        answerIndex: 0,
        hints: [
          "Think about how the credible *threat* of new entrants changes a dominant firm's pricing and cost-control behaviour.",
          "Recall how competition authorities use deregulation to raise market **contestability**.",
        ],
        explanation:
          "Removing artificial legal barriers lowers entry costs and makes markets more **contestable**: even if a large incumbent remains, the threat of hit-and-run entrants discourages excessive monopoly markups and X-inefficiency. A common misconception is assuming deregulation *increases* barriers or converts private goods into public goods.",
      },
      {
        id: "2b-market-failure-power-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "In IB Economics Unit 2.12, how do **unequal initial factor endowments** explain why unregulated markets tend to perpetuate inequity across generations?",
        options: [
          "Free markets automatically redistribute inherited land and financial assets equally at each generation.",
          "Competitive labour markets pay identical hourly wages regardless of skills, schooling, or capital ownership.",
          "Households starting with greater wealth, land, and human capital earn higher factor returns and fund superior opportunities for their children.",
          "Unequal initial factor ownership guarantees that perfectly competitive firms earn permanent abnormal profit.",
        ],
        answerIndex: 2,
        hints: [
          "Connect ownership of factors of production (land, capital, human capital) to factor incomes (rent, interest, profit, high wages).",
          "Trace how higher parental income shapes children's health, schooling, and future inheritance.",
        ],
        explanation:
          "Free markets reward factor ownership; households inheriting more financial capital, land, and quality education earn higher factor incomes and can invest heavily in the next generation's human capital, compounding inequality over time. Students often forget that even a *perfectly competitive* market reflects and amplifies unequal starting endowments.",
      },
      {
        id: "2b-market-failure-power-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Why do governments typically pair **direct or subsidised provision of education and healthcare** with **progressive taxation and transfer payments** to promote equity?",
        options: [
          "Because progressive taxes automatically eliminate all deadweight welfare losses across product markets.",
          "Because direct state funding transforms rivalrous healthcare services into pure public goods with zero cost.",
          "Because transfer payments alone compel unregulated monopolies to set prices equal to marginal cost.",
          "Because merit-good access builds long-term human capital and opportunity, while transfers and progressive taxes directly boost low-income purchasing power.",
        ],
        answerIndex: 3,
        hints: [
          "Compare the *immediate* income relief of progressive taxes and cash transfers with the *long-run* opportunity created by schooling and healthcare.",
          "Link both channels to overcoming unequal initial endowments and lack of effective demand ('dollar votes').",
        ],
        explanation:
          "Progressive taxes and transfer payments directly lift poorer households' purchasing power in the short run, while subsidised/direct provision of merit goods like education and healthcare breaks intergenerational poverty by building **human capital** and fairer opportunity. Students often treat cash transfers alone as solving long-term merit-good underallocation.",
      },
      {
        id: "2b-market-failure-power-m6-q11",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Why does a carbon tax on petrol cars cut emissions far more effectively in the long run when combined with government subsidies for public rail and electric-vehicle charging?",
        options: [
          "Affordable clean substitutes make petrol demand far more price-elastic over time while softening regressive burdens.",
          "Subsidising public rail makes petrol demand perfectly inelastic, maximising permanent fuel-tax revenue.",
          "Pairing rail subsidies with fuel taxes eliminates the need to measure carbon emissions anywhere in the economy.",
          "Public transit subsidies shift the marginal social cost of burning petrol downward until it meets private cost.",
        ],
        answerIndex: 0,
        hints: [
          "Recall why short-run petrol taxes struggle: commuters lack realistic alternatives, so {{|PED| < 1}}.",
          "What happens to commuters' price elasticity of demand for petrol once fast, affordable trains and EVs exist?",
        ],
        explanation:
          "Expanding clean substitutes (rail, EV networks) raises the **price elasticity of demand** for petrol over time, so a given carbon tax triggers a much larger shift toward {{Q^*}} while offering lower-income commuters an affordable escape from regressive fuel charges. A common error is claiming clean substitutes make petrol demand *more inelastic*.",
      },
      {
        id: "2b-market-failure-power-m6-q12",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A regulator shifts a natural-monopoly water utility from **marginal-cost pricing ({{P = MC}} with a tax-funded subsidy)** to **fair-return pricing ({{P = AC}})**. What is the direct economic trade-off?",
        options: [
          "Allocative efficiency reaches its absolute maximum while government subsidy expenditure doubles.",
          "Taxpayers avoid ongoing subsidy costs and the utility breaks even, yet a small deadweight loss appears since P > MC.",
          "The utility captures huge abnormal profits while household water tariffs fall below marginal cost.",
          "Productive efficiency is finally achieved at minimum LRAC while water output expands past the social optimum.",
        ],
        answerIndex: 1,
        hints: [
          "Remember that for a natural monopoly, {{LRAC}} is falling across demand, so {{AC > MC}}.",
          "Compare {{P = AC}} against {{P = MC}} on TWO criteria: government budget burden and allocative efficiency.",
        ],
        explanation:
          "Under **fair-return pricing ({{P = AC}})**, the natural monopoly earns normal profit and requires **zero tax-funded subsidy**, freeing public funds — yet because {{AC > MC}}, price exceeds marginal cost and output falls slightly short of the allocative optimum, leaving a modest deadweight loss. Students often mistakenly think {{P = AC}} still achieves full allocative efficiency.",
      },
      {
        id: "2b-market-failure-power-m6-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "A tech insurer launches an unlimited phone-repair subscription with no pre-signup inspection and zero claim fee. Buyers with already cracked screens sign up immediately, and newly covered users stop using protective cases. Which sequence of market failures occurs?",
        options: [
          "Free-rider problem first (non-excludability), followed by Tragedy of the Commons (rivalry).",
          "Moral hazard first (cracked screens before signup), followed by adverse selection (removing cases after signup).",
          "Negative production externality first, followed by managerial X-inefficiency in phone assembly.",
          "Adverse selection first (hidden pre-existing damage before signup), followed by moral hazard (riskier handling after signup).",
        ],
        answerIndex: 3,
        hints: [
          "Use the timing check: **Before** the contract = hidden information; **After** the contract = hidden riskier action.",
          "Match pre-existing cracked screens and post-signup removal of protective cases to the exact HL terms.",
        ],
        explanation:
          "Owners concealing already cracked screens *before* enrolling illustrate **adverse selection** (hidden pre-contract information), while insured owners ditching protective cases *after* enrolling illustrate **moral hazard** (hidden post-contract risky action). Swapping the timing of these two HL concepts is one of the most frequent exam errors.",
      },
      {
        id: "2b-market-failure-power-m6-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "Two duopolists, SolarMax and VoltCo, start in a Prisoner's Dilemma: (High, High) = (80, 80); (High, Low) = (30, 100); (Low, High) = (100, 30); (Low, Low) = (45, 45) ($m). An enforceable industry penalty cuts any unilateral undercutter's payoff by $30m (turning 100 into 70, leaving other cells unchanged). What happens to the Nash equilibria?",
        options: [
          "Neither firm has a dominant strategy anymore, and both (High, High) and (Low, Low) become Nash equilibria.",
          "Low Price stays a strictly dominant strategy for both firms, keeping (Low, Low) as the sole Nash equilibrium.",
          "High Price becomes a strictly dominant strategy for both firms, leaving (High, High) as the sole Nash equilibrium.",
          "Both (High, Low) and (Low, High) become Nash equilibria because unilateral cheating now beats cooperation.",
        ],
        answerIndex: 0,
        hints: [
          "Write down the updated payoff matrix: (High, High) = (80, 80); (High, Low) = (30, 70); (Low, High) = (70, 30); (Low, Low) = (45, 45).",
          "Test unilateral deviations from (High, High) (compare 80 vs 70) AND from (Low, Low) (compare 45 vs 30).",
        ],
        explanation:
          "With the $30m penalty, unilateral cheating yields 70 instead of 100. If your rival plays High, High wins ({{80 > 70}}); if your rival plays Low, Low wins ({{45 > 30}}). Neither firm has a dominant strategy, and **both (High, High) and (Low, Low) are Nash equilibria** since unilateral deviation hurts in either cell. Students often miss that (Low, Low) remains a Nash equilibrium once High stops being strictly dominated.",
      },
      {
        id: "2b-market-failure-power-m6-q15",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A specialty drone manufacturer has Average Total Cost ({{AC}}) of $50 when producing 10 drones, and {{AC}} rises to $55 when producing 11 drones. What is the Marginal Cost ({{MC}}) of the 11th drone?",
        options: [
          "$5, because average total cost increases by $5 per drone.",
          "$105, because total cost rises from $500 to $605 when adding the 11th drone.",
          "$55, because average total cost always equals marginal cost when AC is rising.",
          "$605, because marginal cost equals total cost at the new output level.",
        ],
        answerIndex: 1,
        hints: [
          "First convert Average Total Cost back into Total Cost ({{TC = AC * Q}}) at both 10 drones and 11 drones.",
          "Compute {{MC = TC(11) - TC(10)}}.",
        ],
        explanation:
          "At 10 drones, {{TC = $50 * 10 = $500}}; at 11 drones, {{TC = $55 * 11 = $605}}. Therefore the marginal cost of the 11th drone is {{$605 - $500 = $105}} (which must lie strictly above $55 to pull the average up!). Subtracting averages directly ({{$55 - $50 = $5}}) is the classic quantitative cost-curve trap.",
      },
      {
        id: "2b-market-failure-power-m6-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        guideRef: "externalities-common-pool",
        question:
          "Which policy pair accurately matches an intervention shifting **{{MPC}}** with an intervention shifting **{{MPB}}** on an IB externality diagram?",
        options: [
          "Graphic cigarette health warnings shift MPC; a per-unit carbon tax shifts MPB.",
          "Indoor smoking bans shift MPC downward; a per-unit clean-tech subsidy shifts MPB leftward.",
          "A per-unit Pigouvian tax shifts MPC upward; a public vaccination drive shifts MPB rightward.",
          "Tradable pollution permits shift MPB downward; compulsory education laws shift MPC rightward.",
        ],
        answerIndex: 2,
        hints: [
          "Supply-side price instruments (taxes, subsidies) alter producer marginal cost ({{MPC}}).",
          "Demand-side campaigns, nudges, and warnings alter consumer marginal private benefit ({{MPB}}).",
        ],
        explanation:
          "A per-unit **Pigouvian tax** raises firms' unit production costs, shifting **{{MPC}} upward**, while a public **vaccination awareness campaign** raises consumers' perceived value of immunisation, shifting **{{MPB}} rightward** toward {{MSB}}. Mixing up demand-side campaigns with supply-side tax/subsidy shifts is a common diagram error.",
      },
      {
        id: "2b-market-failure-power-m6-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "A national cloud-storage sector has total annual sales of $250 million. The six largest firms earn $70m, $55m, $40m, $25m, $15m, and $10m respectively. What is {{CR_4}} and what market structure does it signal?",
        options: [
          "{{CR_4 = 76%}}, signalling a highly concentrated oligopoly with strong potential market power.",
          "{{CR_4 = 82%}}, signalling monopolistic competition with negligible barriers to entry.",
          "{{CR_4 = 66%}}, signalling a perfectly competitive market composed of small price takers.",
          "{{CR_4 = 86%}}, signalling a pure natural monopoly controlled by a single producer.",
        ],
        answerIndex: 0,
        hints: [
          "Add ONLY the top **four** firms' revenues ({{70 + 55 + 40 + 25}}) — exclude the 5th and 6th firms!",
          "Divide by total industry sales ($250m), multiply by 100%, and compare against the >60% oligopoly benchmark.",
        ],
        explanation:
          "Top four revenues sum to {{70 + 55 + 40 + 25 = $190m}}, so {{CR_4 = (190 / 250) * 100 = 76%}} — well above the 60% threshold signalling strong oligopoly concentration. Including the 5th firm yields {{CR_5 = 82%}}, using only three firms gives {{CR_3 = 66%}}, and summing all six gives {{CR_6 = 86%}}.",
      },
      {
        id: "2b-market-failure-power-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        question:
          "A dominant semiconductor maker captures economies of scale that lower its constant marginal cost from $36 to $20, while facing linear inverse demand {{P = 100 - 2Q}} (so {{MR = 100 - 4Q}}). Even as a profit-maximising monopolist, how do {{Q_m}} and {{P_m}} change?",
        options: [
          "Output stays fixed at 16 units and price stays at $68 because monopolists never lower prices when costs drop.",
          "Output climbs by 8 units (16 to 24) and price drops by the entire $16 saving ($68 to $52).",
          "Output climbs by 4 units (16 to 20) and price drops by $8 ($68 to $60), passing half the cost cut to buyers.",
          "Output drops by 4 units (20 to 16) and price climbs by $8 ($60 to $68) as economies of scale strengthen.",
        ],
        answerIndex: 2,
        hints: [
          "Solve {{100 - 4Q = 36}} for initial {{Q_m}} and plug into {{P = 100 - 2Q}} for initial {{P_m}}.",
          "Repeat with {{MC = $20}} ({{100 - 4Q = 20}}) and compare the before-and-after price and quantity.",
        ],
        explanation:
          "At {{MC = $36}}: {{100 - 4Q = 36}} → {{Q_m = 16}}, {{P_m = 100 - 32 = $68}}. At {{MC = $20}}: {{100 - 4Q = 20}} → {{Q_m = 20}}, {{P_m = 100 - 40 = $60}}. Thus output increases by **4 units** and price falls by **$8** — showing mathematically why economies of scale can benefit consumers even under monopoly! Assuming monopolists pass on *zero* (or *100%*) of a cost cut are both common traps.",
      },
      {
        id: "2b-market-failure-power-m6-q19",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        guideRef: "public-goods-asymmetric-info",
        question:
          "Why do private market mechanisms such as multi-year warranties and online customer reviews sometimes fail to completely solve asymmetric information in complex fields like medicine or financial advising?",
        options: [
          "Because multi-year warranties and customer reviews are outlawed under competition policy.",
          "Because rational consumers always disregard product warranties whenever prices exceed marginal cost.",
          "Because private signalling automatically converts private medical care into a non-excludable public good.",
          "Because fake reviews, firm exit, and deep technical complexity mean buyers still cannot verify safety without licensing.",
        ],
        answerIndex: 3,
        hints: [
          "Think about whether an ordinary patient can reliably verify a surgeon's competence from star ratings alone.",
          "Consider what happens to a 5-year warranty if a fly-by-night firm shuts down after one year.",
        ],
        explanation:
          "Private signalling and reviews help reduce information gaps, yet **manipulated reviews**, firms disappearing before warranty claims mature, and **deep technical complexity** (e.g. surgery, aviation, financial advice) leave severe residual risk — justifying government **licensing**, mandatory disclosure, and consumer-protection laws. A common trap is treating private signalling as a complete substitute for regulation in high-stakes services.",
      },
      {
        id: "2b-market-failure-power-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        guideRef: "monopolistic-oligopoly-equity-hl",
        question:
          "An unregulated dominant power utility burns high-sulfur coal while charging a steep monopoly markup well above marginal private cost. Which combination of market failures occurs simultaneously?",
        options: [
          "A missing market for a pure public good paired with underallocation of a positive consumption externality.",
          "Abuse of monopoly market power ({{P > MC}} with regressive surplus transfer) paired with a negative production externality ({{MSC > MPC}}).",
          "Monopolistic competition excess capacity paired with adverse selection in household electricity meters.",
          "A common pool resource Tragedy of the Commons paired with perfectly competitive productive efficiency.",
        ],
        answerIndex: 1,
        hints: [
          "Diagnose the **market-structure** failure (dominant utility setting {{P > MC}}) separately from the **environmental** failure (coal pollution).",
          "Recall how both Unit 2.8 (externalities) and Unit 2.11–2.12 (market power and equity) apply simultaneously.",
        ],
        explanation:
          "The utility exhibits **two simultaneous failures**: (1) **monopoly market power** ({{P > MC}}, transferring consumer surplus regressively to shareholders) and (2) a **negative externality of production** ({{MSC > MPC}} from coal pollution). Notably, this creates a subtle IB HL evaluation point: forcing a polluting monopoly to cut price to {{P = MPC}} would actually *worsen* coal emissions unless paired with a Pigouvian carbon tax!",
      },
    ],
  },
];
