import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: EXTERNALITIES, SUSTAINABILITY, PUBLIC GOODS & ASYMMETRIC INFO
  // ===========================================================================
  {
    id: "2b-market-failure-power-p3",
    title: "Written Paper 3 · Externalities, Sustainability, Public Goods & Asymmetric Info",
    level: "SL",
    questions: [
      {
        id: "2b-market-failure-power-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "externalities-common-pool",
        marks: 2,
        question:
          "Define the term *demerit good* and state one reason why free markets over-allocate resources to such goods.",
        hints: [
          "Recall how demerit goods harm both individual consumers and wider society.",
          "Link overconsumption to negative consumption externalities ({{MPB > MSB}}) or imperfect information about long-run harm.",
        ],
        modelAnswer:
          "A demerit good is a product judged undesirable for both individual users and society as a whole (for example, tobacco cigarettes or sugary drinks). Free markets over-allocate resources to demerit goods because buyers ignore spillover costs imposed on uncompensated third parties (negative consumption externalities where MPB > MSB) and often underestimate long-term personal health harm due to imperfect information.",
        markScheme: [
          {
            point: "Accurately defines a demerit good as undesirable for consumers and society (with or without a valid example).",
            keywords: ["undesirable", "harmful", "tobacco", "cigarettes", "sugary"],
          },
          {
            point: "States a valid cause of overallocation: negative consumption externalities (MPB > MSB) or imperfect information about long-run harm.",
            keywords: ["mpb > msb", "third parties", "imperfect information", "underestimate", "spillover"],
          },
        ],
        commonError:
          "Defining a demerit good merely as 'any good that creates pollution during factory production' (confusing demerit goods / negative consumption externalities with negative production externalities).",
      },
      {
        id: "2b-market-failure-power-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "externalities-common-pool",
        marks: 3,
        question:
          "Using an example such as firm-funded technician training or open clean-tech research, explain why a positive externality of production leads to underallocation in a free market.",
        hints: [
          "Identify the uncompensated third-party spillover benefit created during production.",
          "State the curve split ({{MPC > MSC}}) and compare free-market output {{Q_m}} against socially optimal output {{Q^*}}.",
        ],
        modelAnswer:
          "When a firm invests in clean-tech R&D or trains skilled technicians who later share knowledge across other employers, it generates uncompensated spillover benefits for third-party producers. Subtracting this external production benefit from private costs places marginal social cost strictly below marginal private cost (MSC < MPC). Because profit-maximising firms decide output solely where MPC = MPB, the free market produces Qₘ strictly below the socially optimal output Q* where MSC = MSB, creating underproduction and a deadweight welfare loss triangle pointing right toward Q*.",
        markScheme: [
          {
            point: "Identifies uncompensated third-party spillover benefits arising during production (e.g. R&D or workforce training).",
            keywords: ["uncompensated", "spillover", "third-party", "knowledge"],
          },
          {
            point: "States the correct curve split: marginal social cost lies below marginal private cost (MSC < MPC or MPC > MSC).",
            keywords: ["msc < mpc", "mpc > msc", "below marginal private cost"],
          },
          {
            point: "Explains underallocation (Qₘ < Q*) and resulting deadweight welfare loss between Qₘ and Q*.",
            keywords: ["underproduction", "welfare loss", "below the socially optimal", "q*"],
          },
        ],
        commonError:
          "Shifting the demand curve (MSB above MPB) instead of separating supply curves (MSC below MPC) — confusing a positive production externality with a positive consumption externality.",
      },
      {
        id: "2b-market-failure-power-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "externalities-common-pool",
        marks: 4,
        question:
          "In a city petrol market with smog and congestion, inverse private demand is {{MPB = 90 - Q}}, marginal social benefit is {{MSB = 74 - Q}}, and {{MPC = MSC = 10 + Q}}. Show your working to find the free-market output {{Q_m}}, the socially optimal output {{Q^*}}, the deadweight welfare loss, and the optimal per-unit Pigouvian tax.",
        hints: [
          "Equate private curves ({{MPB = MPC}}) for {{Q_m}}, then equate social curves ({{MSB = MSC}}) for {{Q^*}}.",
          "Measure the vertical external cost gap ({{MPB - MSB}}) and apply the triangle area formula {{1/2 * (Q_m - Q^*) * MEC}}.",
        ],
        modelAnswer:
          "1. Free-market equilibrium sets MPB = MPC: 90 − Q = 10 + Q → 2Q = 80 → Qₘ = 40 units (at Pₘ = $50).\n2. Socially optimal equilibrium sets MSB = MSC: 74 − Q = 10 + Q → 2Q = 64 → Q* = 32 units.\n3. Overconsumption is 40 − 32 = 8 units, and the constant vertical external harm gap (MPB − MSB) is 90 − 74 = $16 per unit. Therefore the deadweight welfare loss triangle has area 1/2 × 8 × 16 = $64.\n4. To internalise the externality and shift MPC vertically up to intersect MPB at Q* = 32 (where 10 + Q + t = 90 − Q → 10 + 32 + t = 58), the optimal per-unit Pigouvian tax is t* = $16 per unit.",
        markScheme: [
          {
            point: "Calculates free-market output correctly: Qₘ = 40 units (from 90 − Q = 10 + Q).",
            keywords: ["40", "2q = 80"],
          },
          {
            point: "Calculates socially optimal output correctly: Q* = 32 units (from 74 − Q = 10 + Q).",
            keywords: ["32", "2q = 64"],
          },
          {
            point: "Calculates deadweight welfare loss correctly: $64 (1/2 × 8 × $16).",
            keywords: ["$64", "64"],
          },
          {
            point: "Identifies optimal per-unit Pigouvian tax as $16 per unit (matching constant external harm gap).",
            keywords: ["$16", "t* = $16"],
          },
        ],
        commonError:
          "Forgetting the 1/2 factor in the deadweight welfare loss triangle (writing 8 × 16 = $128 instead of $64), or swapping Qₘ (40) and Q* (32).",
      },
      {
        id: "2b-market-failure-power-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "externalities-common-pool",
        marks: 4,
        question:
          "Explain how a cap-and-trade tradable pollution permit system (such as the EU ETS) reduces industrial emissions at lower total economic cost than uniform command-and-control limits.",
        hints: [
          "Describe how the regulator sets a fixed aggregate emissions cap and distributes or auctions tradable allowances.",
          "Compare how a low-abatement-cost firm and a high-abatement-cost firm respond when permits can be bought and sold, versus under uniform legal ceilings.",
        ],
        modelAnswer:
          "Under a cap-and-trade scheme such as the EU ETS, the government sets a binding total ceiling on industry emissions and issues or auctions tradable permits matching that cap. Because firms differ sharply in clean-technology expenses, plants with low abatement costs cut pollution deeply and sell their surplus permits for profit to older plants facing steep abatement costs. Consequently, emissions cuts concentrate wherever reducing each tonne is cheapest, achieving the exact aggregate environmental target at minimum total resource cost. By contrast, uniform command-and-control ceilings force high-cost factories to make expensive reductions while giving low-cost factories zero incentive to cut pollution below the legal limit.",
        markScheme: [
          {
            point: "Explains the cap-and-trade setup: a binding aggregate emissions ceiling with tradable allowances issued or auctioned.",
            keywords: ["ceiling", "binding", "auctions", "allowances"],
          },
          {
            point: "Explains trading mechanism: low-abatement-cost firms cut more deeply and sell surplus permits to high-cost firms.",
            keywords: ["low abatement", "surplus permits", "sell", "high-cost"],
          },
          {
            point: "Concludes that abatement occurs where cheapest, achieving the target at minimum total economic cost.",
            keywords: ["cheapest", "minimum total", "resource cost"],
          },
          {
            point: "Contrasts with uniform command-and-control limits (which ignore cost differences and give zero incentive below the legal cap).",
            keywords: ["zero incentive", "below the legal", "expensive reductions", "uniform"],
          },
        ],
        commonError:
          "Claiming that cap-and-trade reduces emissions to zero or failing to explain the *permit-trading* transfer from low-abatement-cost firms to high-abatement-cost firms.",
      },
      {
        id: "2b-market-failure-power-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "externalities-common-pool",
        marks: 4,
        question:
          "Explain why a Pigouvian indirect tax on an addictive demerit good such as tobacco cigarettes may reduce consumption only slightly in the short run while raising equity concerns, and suggest one way governments can mitigate this regressive impact.",
        hints: [
          "Link addiction and few close substitutes directly to price-inelastic demand ({{|PED| < 1}}).",
          "Connect inelastic demand to consumer tax incidence and regressive income shares, then propose a targeted revenue-recycling remedy.",
        ],
        modelAnswer:
          "Because nicotine is addictive and has few immediate substitutes, short-run demand for cigarettes is highly price-inelastic (|PED| < 1). When an excise tax shifts MPC upward, quantity demanded contracts only slightly while firms pass most of the tax burden onto buyers through sharply higher retail prices. This raises equity concerns because indirect taxes are regressive: lower-income smokers spend a much larger proportion of their disposable income on the flat per-pack levy than affluent households. Governments can mitigate this regressivity by recycling the substantial tax revenue into free smoking-cessation clinics, targeted healthcare support, or lump-sum rebates for low-income families — capturing a double dividend.",
        markScheme: [
          {
            point: "Identifies highly price-inelastic short-run demand (|PED| < 1) due to addiction / lack of substitutes.",
            keywords: ["price-inelastic", "inelastic", "addictive", "ped"],
          },
          {
            point: "Explains modest quantity drop alongside heavy tax incidence passed to consumers.",
            keywords: ["contracts only slightly", "pass most", "higher retail prices", "burden"],
          },
          {
            point: "Explains equity / regressive burden: lower-income households spend a higher share of income on the flat tax.",
            keywords: ["regressive", "proportion of their", "lower-income", "larger share"],
          },
          {
            point: "Suggests a credible mitigating policy such as recycling tax revenue into cessation programmes, healthcare, or low-income rebates.",
            keywords: ["recycling", "rebates", "cessation", "double dividend"],
          },
        ],
        commonError:
          "Saying the tax is regressive because poorer households pay *more total dollars* than richer households, instead of paying a *higher percentage of their income*.",
      },
      {
        id: "2b-market-failure-power-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "public-goods-asymmetric-info",
        marks: 4,
        question:
          "Explain why state-funded public schools are classified as merit goods rather than pure public goods, and outline one challenge governments face when directly providing a pure public good such as flood defences.",
        hints: [
          "Test public schools against BOTH economic criteria: rivalry and excludability.",
          "Explain why schools are merit goods (positive consumption externalities / equity), then note the missing price-signal or opportunity-cost challenge in funding flood defences.",
        ],
        modelAnswer:
          "Public funding does not define a pure public good; economists test rivalry and excludability. Classroom seats and teacher attention are rivalrous (one pupil occupying a place reduces capacity for another) and excludable (schools can practically restrict enrolment or charge tuition), disqualifying schools from being pure public goods. Instead, schooling is a merit good because it generates powerful positive consumption externalities (higher workforce productivity and civic engagement, MSB > MPB) that markets would underallocate. When governments directly provide true pure public goods such as flood barriers out of taxation, they face a severe information problem: without market prices, policymakers cannot accurately measure citizens' true willingness to pay, risking government failure via over- or under-provision alongside the opportunity cost of tax funds.",
        markScheme: [
          {
            point: "Explains that schooling is rivalrous (finite classroom seats / teacher attention).",
            keywords: ["rivalrous", "reduces capacity", "classroom seats"],
          },
          {
            point: "Explains that schooling is excludable (admissions or fees can block non-payers).",
            keywords: ["excludable", "restrict enrolment", "charge tuition"],
          },
          {
            point: "Justifies merit-good classification via positive consumption externalities (MSB > MPB) / underallocation.",
            keywords: ["positive consumption", "msb > mpb", "underallocate", "productivity"],
          },
          {
            point: "Outlines a valid challenge of direct government provision (lack of price signals / measuring willingness to pay / opportunity cost of taxation).",
            keywords: ["willingness to pay", "without market prices", "opportunity cost", "over- or under-provision"],
          },
        ],
        commonError:
          "Claiming that public schools are pure public goods simply because the government supplies them free of charge out of tax revenue.",
      },
      {
        id: "2b-market-failure-power-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "public-goods-asymmetric-info",
        marks: 4,
        question:
          "Using the concepts of rivalry and excludability, explain how an unpriced urban highway can shift from behaving like a pure public good at midnight to a common pool resource during rush hour, and how Electronic Road Pricing (ERP) addresses this shift.",
        hints: [
          "Notice that an untolled highway is non-excludable at both hours — what changes between midnight and rush hour is **rivalry**.",
          "Explain how ERP gantries restore excludability and price peak congestion.",
        ],
        modelAnswer:
          "Because the highway has no toll booths, it is non-excludable at all times of day. At midnight, traffic flows freely so an extra vehicle does not slow other motorists down; being non-rivalrous and non-excludable, the empty road behaves like a pure public good. During rush hour, however, finite tarmac becomes congested so every extra car delays surrounding drivers — making road space rivalrous while still non-excludable, which reclassifies it as a common pool resource vulnerable to overexploitation (gridlock). Electronic Road Pricing (ERP) installs automated gantries that make the expressway excludable and levy dynamic peak charges, forcing commuters to internalise external congestion costs and shifting traffic to off-peak times or public transit.",
        markScheme: [
          {
            point: "Establishes that the untolled highway is non-excludable at both times of day.",
            keywords: ["non-excludable", "no toll"],
          },
          {
            point: "Explains midnight free-flow traffic is non-rivalrous, matching a pure public good.",
            keywords: ["non-rivalrous", "flows freely", "does not slow"],
          },
          {
            point: "Explains rush-hour congestion creates rivalry, turning the road into an overused common pool resource.",
            keywords: ["rivalrous", "delays", "congested", "overexploitation"],
          },
          {
            point: "Explains how ERP introduces excludability and dynamic peak pricing to internalise external congestion costs.",
            keywords: ["excludable", "dynamic peak", "internalise", "gantries"],
          },
        ],
        commonError:
          "Saying that rush-hour traffic makes the road *excludable* rather than *rivalrous*, or claiming ERP eliminates physical rivalry on the road.",
      },
      {
        id: "2b-market-failure-power-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "public-goods-asymmetric-info",
        marks: 5,
        question:
          "[HL] Using George Akerlof's 'market for lemons' framework, explain step by step how pre-transaction asymmetric information causes high-quality used cars to disappear from the market.",
        hints: [
          "Identify which side holds hidden information *before* the sale (adverse selection).",
          "Trace buyers' discounted expected-value offer → peach sellers' reservation price → exit of peaches → downward spiral to lemons only and allocative inefficiency.",
        ],
        modelAnswer:
          "In Akerlof's used-car market, sellers know before the deal whether a vehicle is a reliable 'peach' or a defective 'lemon', whereas buyers cannot tell them apart — creating pre-transaction asymmetric information (adverse selection). Unable to verify quality, risk-neutral buyers discount their willingness to pay down to the expected average value of a random car, E(V) = p_H V_H + p_L V_L. Because this blended offer falls below the minimum reservation price peach owners require, high-quality sellers withdraw their cars from sale. Rational buyers then deduce that the remaining pool has lower average quality and slash their offers even further until only lemons trade. Mutually beneficial exchanges for reliable vehicles vanish, producing severe underallocation and market failure.",
        markScheme: [
          {
            point: "Identifies pre-transaction asymmetric information (adverse selection) where sellers know hidden car quality better than buyers.",
            keywords: ["adverse selection", "cannot tell", "before the deal", "peach"],
          },
          {
            point: "Explains buyers discount offers to an expected average value E(V) reflecting mixed quality.",
            keywords: ["expected", "average value", "discount", "e(v)"],
          },
          {
            point: "Shows peach owners exit when buyers' blended offer drops below their minimum reservation price.",
            keywords: ["reservation price", "withdraw", "exit", "peach owners"],
          },
          {
            point: "Traces the downward spiral: average quality falls further, buyers cut offers again, leaving mostly/only lemons.",
            keywords: ["remaining pool", "only lemons", "slash their offers"],
          },
          {
            point: "Concludes with allocative inefficiency / underallocation as mutually beneficial high-quality trades disappear.",
            keywords: ["underallocation", "mutually beneficial", "market failure", "vanish"],
          },
        ],
        commonError:
          "Misidentifying Akerlof's lemons market as *moral hazard* (which occurs *after* a transaction) or forgetting to compare buyers' discounted offer against high-quality sellers' minimum reservation price.",
      },
      {
        id: "2b-market-failure-power-p3-q09",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "public-goods-asymmetric-info",
        marks: 4,
        question:
          "[HL] Distinguish between *signalling* and *screening* as private-market responses to asymmetric information, giving a concrete example of each.",
        hints: [
          "Focus clearly on WHO takes the action: the *informed* side versus the *uninformed* side.",
          "Include one concrete, credible IB example for signalling (warranties, degrees, brand reputation) and one for screening (medical exams, deductibles, independent inspections).",
        ],
        modelAnswer:
          "Signalling consists of credible actions initiated by the informed party in a transaction to reveal high quality or low risk to the less-informed side. For example, a used-car dealer offers a multi-year powertrain warranty (or a graduate earns a demanding university degree), which would be too costly for a low-quality seller to mimic. Screening, by contrast, consists of actions initiated by the uninformed party to uncover hidden traits or induce self-selection by the informed side. For instance, a health insurer requires pre-policy medical check-ups and offers tiered deductibles, or a used-car buyer hires an independent mechanic to inspect a vehicle before purchase.",
        markScheme: [
          {
            point: "Defines signalling as credible action initiated by the *informed* party to reveal quality/type.",
            keywords: ["informed party", "reveal", "credible"],
          },
          {
            point: "Provides an accurate example of signalling (e.g. multi-year warranty, university degree, money-back guarantee).",
            keywords: ["warranty", "degree", "guarantee", "reputation"],
          },
          {
            point: "Defines screening as filtering/testing action initiated by the *uninformed* party to uncover hidden traits.",
            keywords: ["uninformed party", "uncover", "self-selection", "filter"],
          },
          {
            point: "Provides an accurate example of screening (e.g. medical check-ups, deductibles/excesses, independent mechanic inspection).",
            keywords: ["medical", "deductibles", "mechanic", "inspect"],
          },
        ],
        commonError:
          "Reversing who acts — for example, labelling an employer's aptitude test as 'signalling' or a seller's warranty as 'screening'.",
      },
      {
        id: "2b-market-failure-power-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "externalities-common-pool",
        marks: 6,
        question:
          "Evaluate the effectiveness of per-unit government subsidies compared with public education campaigns in addressing the underconsumption of a merit good such as preventative healthcare.",
        hints: [
          "Explain the graphical mechanism and main benefit of each policy (subsidy shifts {{MPC}} down; education shifts {{MPB}} right toward {{MSB}}).",
          "Weigh concrete limitations (fiscal opportunity cost and producer subsidy capture under inelastic supply vs slow, uncertain behavioural shifts under education) and reach a contextual judgement.",
        ],
        modelAnswer:
          "Preventative healthcare is a merit good generating positive consumption externalities (MSB > MPB), leaving free-market output Qₘ below Q*. A per-unit subsidy to clinics shifts MPC vertically downward, lowering out-of-pocket patient prices and expanding utilisation directly from Qₘ toward Q* — improving equity for low-income households who lack 'dollar votes'. However, subsidies impose substantial fiscal opportunity costs on the government budget, and if clinical supply is price-inelastic in the short run, providers capture much of the subsidy as higher revenue while volume expands modestly.\n\nPublic education campaigns and behavioural nudges instead directly inform citizens of long-run health benefits, shifting MPB rightward toward MSB at far lower ongoing fiscal expense than permanent subsidies. Yet information campaigns work slowly, face scepticism or behavioural inertia, and cannot help poorer families who already value check-ups yet still cannot afford clinic fees.\n\nOverall, neither tool is fully sufficient alone: targeted subsidies deliver faster short-run uptake and equity gains (especially where affordability binds), whereas education permanently reshapes preferences over the long run — making a combined policy mix most effective.",
        markScheme: [
          {
            point: "Frames preventative healthcare as a merit good with positive consumption externalities (MSB > MPB, Qₘ < Q*).",
            keywords: ["msb > mpb", "positive consumption", "q*"],
          },
          {
            point: "Explains subsidy mechanism (shifts MPC downward, cuts patient price, expands quantity and improves equity).",
            keywords: ["shifts mpc", "downward", "equity", "dollar votes"],
          },
          {
            point: "Evaluates subsidy limitations (fiscal opportunity cost to budget; producer capture if supply is price-inelastic).",
            keywords: ["opportunity cost", "price-inelastic", "capture", "budget"],
          },
          {
            point: "Explains education campaign mechanism and strength (shifts MPB rightward toward MSB at lower fiscal cost).",
            keywords: ["shifts mpb", "rightward", "lower ongoing fiscal"],
          },
          {
            point: "Evaluates education limitations (slow long-run impact, behavioural inertia, does not solve inability to pay).",
            keywords: ["slowly", "inertia", "afford", "inability"],
          },
          {
            point: "Reaches a balanced, contextual synthesis recommending a complementary policy mix across short vs long run.",
            keywords: ["combined", "neither tool", "long run", "short-run"],
          },
        ],
        commonError:
          "Listing pros and cons without distinguishing the distinct graphical shifts (MPC downward vs MPB rightward) or omitting a balanced final judgement.",
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: COSTS, MARKET STRUCTURES, GAME THEORY & EQUITY (HL)
  // ===========================================================================
  {
    id: "2b-market-failure-power-p4",
    title: "Written Paper 4 · Costs, Market Structures, Game Theory & Equity (HL)",
    level: "HL",
    questions: [
      {
        id: "2b-market-failure-power-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        marks: 3,
        question:
          "[HL] Distinguish between the *law of diminishing marginal returns* and *diseconomies of scale*, specifying the time period and cost curve shaped by each.",
        hints: [
          "Contrast the **short run** (at least one fixed input) with the **long run** (all inputs variable).",
          "Name the exact cost curve driven upward by each phenomenon ({{MC}}/{{SRAC}} vs {{LRAC}}).",
        ],
        modelAnswer:
          "The law of diminishing marginal returns is strictly a short-run phenomenon where at least one factor of production (such as capital or floor space) is fixed: adding extra variable workers eventually crowds fixed machinery, causing marginal product (MP) to fall and driving short-run marginal cost (MC) and SRAC upward. Diseconomies of scale, by contrast, occur strictly in the long run when all factors of production are variable: as an enterprise grows overly large, bureaucratic layers, poor communication, and worker alienation push the Long-Run Average Cost (LRAC) curve upward.",
        markScheme: [
          {
            point: "Identifies diminishing marginal returns as a short-run concept with at least one fixed input causing falling MP.",
            keywords: ["short-run", "fixed", "marginal product", "crowds"],
          },
          {
            point: "Identifies diseconomies of scale as a long-run concept where all inputs are variable and bureaucracy/coordination issues raise unit costs.",
            keywords: ["long run", "all factors", "bureaucratic", "communication", "alienation"],
          },
          {
            point: "Matches each concept to its exact cost curve: MC/SRAC for diminishing returns versus LRAC for diseconomies of scale.",
            keywords: ["srac", "lrac", "long-run average cost"],
          },
        ],
        commonError:
          "Claiming that rising LRAC is caused by diminishing marginal returns — a classic HL mistake since no factor is fixed in the long run.",
      },
      {
        id: "2b-market-failure-power-p4-q02",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        marks: 3,
        question:
          "[HL] Explain why a firm's marginal cost ({{MC}}) curve always intersects both its average variable cost ({{AVC}}) and average total cost ({{AC}}) curves at their minimum points.",
        hints: [
          "Compare what happens to an average whenever the extra (marginal) value is *below* the average versus *above* the average.",
          "Conclude what must happen at the exact turning point where the average stops falling and starts rising.",
        ],
        modelAnswer:
          "Marginal cost measures the cost added by producing one extra unit. Whenever MC lies below current AC (or AVC), producing an additional unit costs less than the existing average, pulling the average downward. Conversely, whenever MC rises above AC (or AVC), the extra unit costs more than the existing average, pulling the average upward. Because the average falls while MC < average and rises once MC > average, MC must cross both AVC and AC precisely at their lowest (minimum) turning points.",
        markScheme: [
          {
            point: "Explains that when MC < average (AC or AVC), the cheaper marginal unit pulls the average downward.",
            keywords: ["below", "pulls the average downward", "mc <"],
          },
          {
            point: "Explains that when MC > average (AC or AVC), the costlier marginal unit pulls the average upward.",
            keywords: ["above", "pulls the average upward", "mc >"],
          },
          {
            point: "Concludes mathematically that the exact transition point where MC equals the average must be the minimum turning point.",
            keywords: ["turning point", "lowest", "precisely at"],
          },
        ],
        commonError:
          "Drawing or stating that AC starts rising the moment MC starts rising — AC actually keeps falling even while MC rises, as long as MC still sits below AC.",
      },
      {
        id: "2b-market-failure-power-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        marks: 4,
        question:
          "[HL] During an off-peak season, a competitive coastal ferry operator faces fares below its average total cost ({{P < AC}}). Explain why it is economically rational to keep sailing while {{P >= AVC}}, yet halt operations if fare drops below {{AVC}}.",
        hints: [
          "Remember that total fixed costs ({{TFC}}) are sunk obligations that must be paid in the short run even if output is zero.",
          "Compare total loss when operating against total loss when shutting down ({{-TFC}}) in both price ranges.",
        ],
        modelAnswer:
          "In the short run, a firm must pay its total fixed costs (TFC) even if it produces zero output, so shutting down yields an economic loss equal to TFC. When price sits between AVC and AC (AVC ≤ P < AC), total revenue exceeds total variable cost (TR ≥ TVC): continuing to produce covers all variable expenses and leaves a positive contribution toward fixed rent, making the operating loss strictly smaller than TFC. By contrast, when price drops below average variable cost (P < AVC, or TR < TVC), every unit sold fails even to pay for its own variable inputs, causing the operating loss to exceed TFC — so shutting down immediately minimises short-run losses at TFC (with long-run exit following if P stays below AC).",
        markScheme: [
          {
            point: "Notes that fixed costs (TFC) must still be paid if shut down in the short run, so shut-down loss equals TFC.",
            keywords: ["fixed costs", "tfc", "zero output"],
          },
          {
            point: "Explains why operating is optimal for AVC ≤ P < AC: revenue covers all variable costs and contributes toward TFC.",
            keywords: ["contribution toward", "covers all variable", "tr ≥ tvc", "smaller than tfc"],
          },
          {
            point: "Explains why shutting down is optimal when P < AVC: revenue fails to cover variable costs, making loss larger than TFC.",
            keywords: ["fails even to pay", "exceed tfc", "tr < tvc", "minimises short-run losses"],
          },
          {
            point: "Notes the long-run distinction: if P remains below AC, the firm exits in the long run once fixed obligations expire.",
            keywords: ["long-run exit", "exits in the long run", "stays below ac"],
          },
        ],
        commonError:
          "Assuming any firm making an economic loss (P < AC) should shut down immediately, overlooking that fixed costs still must be paid when closed.",
      },
      {
        id: "2b-market-failure-power-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        marks: 5,
        question:
          "[HL] A patented diagnostics monopolist faces linear inverse demand {{P = 160 - 2Q}} (so {{MR = 160 - 4Q}}), constant marginal cost {{MC = $40}}, and total fixed cost {{TFC = $800}}. Calculate its profit-maximising output {{Q_m}}, price {{P_m}}, maximum abnormal profit, competitive output {{Q_{pc}}}, and deadweight welfare loss.",
        hints: [
          "Solve {{MC = MR}} for {{Q_m}}, then plug {{Q_m}} into the **demand curve** {{P = 160 - 2Q}} for {{P_m}}.",
          "Calculate {{TR - TC}} (remembering {{TFC = $800}}!), then solve {{P = MC}} for {{Q_{pc}}} and compute {{DWL = 1/2 * (P_m - MC) * (Q_{pc} - Q_m)}}.",
        ],
        modelAnswer:
          "1. Profit-maximising output sets MC = MR: 40 = 160 − 4Q → 4Q = 120 → Qₘ = 30 units.\n2. Substitute Qₘ = 30 into the demand curve (D = AR) to get monopoly price: Pₘ = 160 − 2(30) = $100.\n3. Total revenue TR = $100 × 30 = $3,000; total cost TC = TFC + MC × Qₘ = $800 + $40(30) = $2,000. Maximum abnormal profit = $3,000 − $2,000 = $1,000.\n4. Competitive benchmark sets P = MC: 160 − 2Q = 40 → 2Q = 120 → Qₚc = 60 units (at P = $40).\n5. Deadweight welfare loss = 1/2 × (Pₘ − MC) × (Qₚc − Qₘ) = 1/2 × ($100 − $40) × (60 − 30) = 1/2 × 60 × 30 = $900.",
        markScheme: [
          {
            point: "Calculates profit-maximising output correctly: Qₘ = 30 units (from 40 = 160 − 4Q).",
            keywords: ["30 units", "4q = 120"],
          },
          {
            point: "Calculates monopoly price on D = AR correctly: Pₘ = $100.",
            keywords: ["$100", "pₘ = 160"],
          },
          {
            point: "Calculates maximum abnormal profit correctly: $1,000 (TR = $3,000 minus TC = $2,000 including TFC).",
            keywords: ["$1,000", "3,000", "2,000"],
          },
          {
            point: "Calculates competitive output correctly: Qₚc = 60 units (from 160 − 2Q = 40).",
            keywords: ["60 units", "2q = 120"],
          },
          {
            point: "Calculates deadweight welfare loss correctly: $900 (1/2 × 60 × 30).",
            keywords: ["$900", "900"],
          },
        ],
        commonError:
          "Omitting total fixed cost ($800) when calculating abnormal profit (giving $1,800 instead of $1,000), or forgetting the 1/2 factor in deadweight loss (giving $1,800 instead of $900).",
      },
      {
        id: "2b-market-failure-power-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        marks: 4,
        question:
          "[HL] Explain how a firm's price, output, and economic profit change if managers shift their objective from profit maximization ({{MC = MR}}) to revenue maximization ({{MR = 0}}) or sales maximization ({{AR = AC}}).",
        hints: [
          "Recall why salaried managers under divorced ownership and control may care about market share or revenue bonuses.",
          "Trace moving progressively rightward along the downward-sloping {{D = AR}} curve from {{MC = MR}} → {{MR = 0}} → {{AR = AC}}.",
        ],
        modelAnswer:
          "Because salaried executives often have bonuses or prestige tied to turnover and market share (divorce of ownership and control), they may depart from strict profit maximization (MC = MR). Switching to revenue maximization means expanding output further along the demand curve until MR = 0 (where |PED| = 1): quantity rises, price drops, and abnormal profit shrinks slightly while total revenue peaks. Moving even further to Baumol's sales maximization subject to a normal-profit constraint pushes output all the way to where D = AR intersects AC: quantity reaches its highest sustainable level, price falls to equal AC, and abnormal profit disappears completely into normal profit — boosting consumer surplus and lowering deadweight loss.",
        markScheme: [
          {
            point: "Links alternative objectives to divorce of ownership and control / managerial incentives (turnover, market share).",
            keywords: ["ownership", "executives", "market share", "turnover"],
          },
          {
            point: "Explains revenue maximization (MR = 0): output rises, price falls, TR peaks, and abnormal profit falls below its maximum.",
            keywords: ["mr = 0", "total revenue peaks", "shrinks"],
          },
          {
            point: "Explains sales maximization (AR = AC): output expands further still, price drops to AC, and economic profit falls to normal profit.",
            keywords: ["ar intersects ac", "normal profit", "highest sustainable"],
          },
          {
            point: "Identifies the welfare implication: lower prices and higher output increase consumer surplus and shrink deadweight loss.",
            keywords: ["consumer surplus", "deadweight loss", "boosting"],
          },
        ],
        commonError:
          "Confusing revenue maximization (MR = 0) with sales maximization (AR = AC), or thinking profit rises when moving from MC = MR to MR = 0.",
      },
      {
        id: "2b-market-failure-power-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "costs-revenues-perfect-monopoly-hl",
        marks: 4,
        question:
          "[HL] Explain why a natural monopoly (such as an underground water-pipe network) faces a regulatory dilemma if policymakers try to enforce allocatively efficient marginal-cost pricing ({{P = MC}}).",
        hints: [
          "Define a natural monopoly in terms of huge fixed costs and {{LRAC}} falling across the entire market demand.",
          "State where {{MC}} sits relative to falling {{AC}}, show why {{P = MC}} forces a loss, and identify the regulator's two main options.",
        ],
        modelAnswer:
          "A natural monopoly arises when enormous fixed infrastructure costs (like municipal water mains) cause Long-Run Average Cost (LRAC) to fall continuously across the entire range of market demand, meaning a single large supplier achieves far lower unit cost than competing networks. Because average cost is falling everywhere, marginal cost must lie strictly below average cost (MC < AC). Consequently, if regulators compel allocatively efficient pricing at P = MC, price drops below AC and the utility incurs a permanent economic loss, threatening closure unless taxpayers fund an ongoing lump-sum subsidy. Policymakers therefore face a dilemma between financing subsidies out of public budgets (opportunity cost) or compromising on fair-return pricing (P = AC), which breaks even yet leaves a small deadweight loss since P > MC.",
        markScheme: [
          {
            point: "Defines natural monopoly: huge fixed costs cause LRAC to decline across the entire market demand.",
            keywords: ["fixed infrastructure", "fall continuously", "entire range", "lower unit cost"],
          },
          {
            point: "Establishes the cost relationship: falling AC implies MC lies strictly below AC everywhere.",
            keywords: ["mc < ac", "strictly below average cost", "below ac"],
          },
          {
            point: "Shows the consequence of enforcing P = MC: price lies below AC, creating an economic loss requiring a government subsidy.",
            keywords: ["economic loss", "subsidy", "drops below ac"],
          },
          {
            point: "States the regulatory trade-off against fair-return pricing (P = AC): zero subsidy / normal profit, but residual deadweight loss (P > MC).",
            keywords: ["fair-return", "p = ac", "deadweight loss", "opportunity cost"],
          },
        ],
        commonError:
          "Drawing a natural monopoly with a steep U-shaped AC rising before market demand, or claiming P = MC allows the natural monopoly to earn normal profit without a subsidy.",
      },
      {
        id: "2b-market-failure-power-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "monopolistic-oligopoly-equity-hl",
        marks: 4,
        question:
          "[HL] Explain how a monopolistically competitive industry initially earning short-run abnormal profit adjusts to long-run equilibrium.",
        hints: [
          "Identify the structural feature that allows outsiders to respond to short-run abnormal profits ({{P > AC}}).",
          "Trace the exact shift in each incumbent's {{D = AR}} curve until tangency with {{AC}}, and state the long-run profit and efficiency result.",
        ],
        modelAnswer:
          "When existing firms in monopolistic competition earn short-run abnormal profit (P > AC at MC = MR), low barriers to entry attract new rivals offering close differentiated substitutes. As newcomers open nearby and capture market share, each incumbent firm's individual demand curve (D = AR) shifts leftward and becomes slightly more price-elastic (pulling MR left as well). Entry continues until abnormal profits vanish completely — where each firm's downward-sloping D = AR curve becomes tangent to the falling flank of its AC curve directly above MC = MR. In this long-run equilibrium, firms earn only normal profit (P = AC), leaving excess capacity (Qₘc < Q at min AC) and P > MC.",
        markScheme: [
          {
            point: "Explains that low barriers to entry allow new rivals with close substitutes to enter when incumbents earn abnormal profit.",
            keywords: ["low barriers", "new rivals", "substitutes", "attract"],
          },
          {
            point: "Traces the leftward shift (and increased elasticity) of each incumbent's D = AR and MR curves.",
            keywords: ["leftward", "more price-elastic", "market share"],
          },
          {
            point: "Specifies the exact long-run equilibrium condition: D = AR is tangent to the downward-sloping portion of AC directly above MC = MR.",
            keywords: ["tangent", "falling flank", "downward-sloping", "normal profit"],
          },
          {
            point: "Identifies resulting long-run efficiency outcome: normal profit alongside excess capacity and P > MC.",
            keywords: ["excess capacity", "p > mc", "min ac"],
          },
        ],
        commonError:
          "Saying that industry supply shifts right to drive down a horizontal price line (that is the *perfect competition* adjustment, not monopolistic competition's leftward shift of each firm's downward-sloping demand curve).",
      },
      {
        id: "2b-market-failure-power-p4-q08",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "monopolistic-oligopoly-equity-hl",
        marks: 4,
        question:
          "[HL] Explain why non-collusive oligopolies frequently exhibit price rigidity and rely heavily on non-price competition rather than unilateral price cuts.",
        hints: [
          "Anchor your answer in **mutual interdependence** — how rivals react asymmetrically to a price cut versus a price hike.",
          "Explain why firms prefer branding, product launches, warranties, and loyalty programmes over price wars.",
        ],
        modelAnswer:
          "Because an oligopoly is dominated by a few large firms, rivals experience strong mutual interdependence: any pricing decision directly affects competitors' sales and profits. If one firm cuts price to gain market share, rivals swiftly match the cut to defend customers, sparking a destructive price war that shrinks margins and profits across the industry without raising market share. Conversely, if a firm unilaterally hikes price, rivals hold prices steady and steal its buyers. Consequently, non-collusive oligopolists maintain relatively rigid list prices and instead battle intensely through non-price competition — such as advertising, brand differentiation, loyalty apps, R&D, and extended warranties — which builds stickier customer loyalty and is harder for rivals to replicate overnight.",
        markScheme: [
          {
            point: "Defines mutual interdependence among a few dominant rivals.",
            keywords: ["mutual interdependence", "few large", "directly affects"],
          },
          {
            point: "Explains rival reaction to a unilateral price cut: matched immediately, triggering a profit-destroying price war.",
            keywords: ["price war", "match the cut", "shrinks margins"],
          },
          {
            point: "Explains rival reaction to a unilateral price rise: unmatched by rivals, causing steep loss of customers.",
            keywords: ["hold prices steady", "steal", "unilaterally hikes"],
          },
          {
            point: "Links price rigidity to fierce non-price competition (branding, R&D, loyalty apps, warranties) that creates stickier brand loyalty.",
            keywords: ["non-price competition", "branding", "loyalty", "warranties", "r&d"],
          },
        ],
        commonError:
          "Explaining only why firms avoid price *cuts* without mentioning why unilateral price *increases* also backfire — both halves explain price rigidity.",
      },
      {
        id: "2b-market-failure-power-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "monopolistic-oligopoly-equity-hl",
        marks: 5,
        question:
          "[HL] A domestic airline sector records total annual sales of $50 billion, with the five largest airlines reporting sales of $14.0bn, $10.5bn, $7.5bn, $5.5bn, and $4.5bn. Calculate the pre-merger and post-merger 4-firm concentration ratio ({{CR_4}}) if Airline 4 and Airline 5 merge, and outline one efficiency argument a competition authority might still weigh before blocking the merger.",
        hints: [
          "For pre-merger {{CR_4}}, sum only the top **four** airlines ($14.0 + $10.5 + $7.5 + $5.5) and divide by $50bn.",
          "After Airline 4 ($5.5bn) and Airline 5 ($4.5bn) combine into a $10.0bn carrier, rank the new top four, compute post-merger {{CR_4}}, and note potential economies of scale or stronger rivalry against the top two carriers.",
        ],
        modelAnswer:
          "1. Pre-merger top-four combined sales = $14.0bn + $10.5bn + $7.5bn + $5.5bn = $37.5bn.\n2. Pre-merger CR₄ = ($37.5bn / $50bn) × 100% = 75% (already a concentrated oligopoly above 60%).\n3. Merging Airline 4 and Airline 5 creates a combined carrier with $5.5bn + $4.5bn = $10.0bn in sales (20% market share, becoming the 3rd-largest airline).\n4. Post-merger top-four combined sales = $14.0bn + $10.5bn + $10.0bn + $7.5bn = $42.0bn, lifting CR₄ to ($42.0bn / $50bn) × 100% = 84% (a rise of 9 percentage points).\n5. Even though higher concentration raises collusion risks, a competition authority (such as Singapore's CCCS or the UK CMA) might weigh an efficiency defence: pooling fleets, routes, and maintenance could unlock economies of scale, lower LRAC, and create a stronger 20% challenger capable of competing aggressively against the two market leaders.",
        markScheme: [
          {
            point: "Computes pre-merger top-four sales ($37.5bn) and pre-merger CR₄ = 75%.",
            keywords: ["75%", "37.5"],
          },
          {
            point: "Combines Airline 4 and Airline 5 accurately into a $10.0bn (20% share) merged carrier.",
            keywords: ["10.0", "20%"],
          },
          {
            point: "Computes post-merger top-four sales ($42.0bn) and post-merger CR₄ = 84%.",
            keywords: ["84%", "42.0"],
          },
          {
            point: "Identifies the exact increase of 9 percentage points (signalling heightened oligopoly concentration).",
            keywords: ["9 percentage", "84%"],
          },
          {
            point: "Outlines a valid efficiency defence: economies of scale / lower LRAC / stronger challenger against top market leaders.",
            keywords: ["economies of scale", "lrac", "challenger", "efficiency defence"],
          },
        ],
        commonError:
          "Including Airline 5 inside the pre-merger CR₄ sum (computing CR₅ = 84% before the merger) or forgetting that the merged $10.0bn airline overtakes the $7.5bn airline inside the top four.",
      },
      {
        id: "2b-market-failure-power-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "monopolistic-oligopoly-equity-hl",
        marks: 6,
        question:
          "[HL] Distinguish between *equity* and *equality*, and evaluate the trade-offs governments face when using progressive taxation, transfer payments, and direct merit-good provision to correct free-market inequity.",
        hints: [
          "Define **equality** (positive, identical shares) versus **equity** (normative, fairness) clearly first.",
          "Explain why free markets fail equity (unequal endowments, effective demand / dollar votes, market power), then weigh the equity benefits of fiscal redistribution and merit goods against efficiency/incentive and budgetary trade-offs.",
        ],
        modelAnswer:
          "Equality is a positive, measurable state in which everyone receives identical income or wealth shares, whereas equity is a normative concept meaning fairness — which may accept some unequal rewards for effort while guaranteeing basic needs and fair opportunity. Even perfectly competitive markets fail to deliver equity because households start with unequal factor endowments (wealth, inheritance, education), resources follow effective demand ('dollar votes') rather than human need, and monopoly power transfers consumer surplus upward to wealthier shareholders.\n\nTo correct inequity, governments combine progressive income taxes (higher marginal rates on top earners) and targeted transfer payments (unemployment support, family allowances) with subsidised or direct provision of merit goods like public education and healthcare. Progressive taxes and transfers directly boost low-income purchasing power and reduce poverty immediately, while universal schooling and healthcare build long-run human capital and intergenerational mobility.\n\nHowever, steep redistribution creates sharp equity–efficiency trade-offs: high marginal tax rates and generous means-tested transfers can dampen incentives to work extra hours, save, or invest (risking brain drain or capital flight), while universal merit-good programmes carry heavy fiscal opportunity costs and administrative bureaucracy. Consequently, effective policy rarely maximises strict equality; instead, governments seek a balanced mix — pairing moderately progressive taxes with high-return public education, healthcare, and competition enforcement — to expand fair opportunity while preserving dynamic economic incentives.",
        markScheme: [
          {
            point: "Accurately distinguishes positive equality (identical shares) from normative equity (fairness).",
            keywords: ["normative", "fairness", "identical", "positive"],
          },
          {
            point: "Explains why unregulated markets fail equity (unequal initial endowments, effective demand / dollar votes, or market power).",
            keywords: ["endowments", "dollar votes", "effective demand", "shareholders"],
          },
          {
            point: "Explains how progressive taxes and transfer payments directly lift poorer households' purchasing power.",
            keywords: ["purchasing power", "poverty", "marginal rates", "allowances"],
          },
          {
            point: "Explains how direct/subsidised merit-good provision (education/healthcare) improves long-run human capital and opportunity.",
            keywords: ["human capital", "mobility", "universal schooling", "opportunity"],
          },
          {
            point: "Evaluates efficiency and fiscal trade-offs (work/investment disincentives, capital flight/brain drain, budget opportunity cost).",
            keywords: ["disincentives", "dampen incentives", "brain drain", "bureaucracy"],
          },
          {
            point: "Delivers a nuanced synthesis balancing equity gains against efficiency incentives through a moderate, targeted policy mix.",
            keywords: ["balanced mix", "preserving dynamic", "strict equality", "targeted"],
          },
        ],
        commonError:
          "Treating equity and equality as synonyms or asserting that progressive taxes and transfers have zero effect on labour supply, saving, or government budgets.",
      },
    ],
  },
];
