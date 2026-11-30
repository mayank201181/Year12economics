import type { Paper } from "../../types";

export const mcqPapers: Paper[] = [
  // =========================================================================
  // PAPER 1: MICRO QUANTITATIVE MODELLING (15 MCQs — answerIndex: 4,4,4,3)
  // =========================================================================
  {
    id: "5-hl-paper3-policy-quant-m1",
    title: "HL Paper 3 MCQ Set 1: Micro Quantitative Modelling",
    level: "HL",
    questions: [
      {
        id: "5-hl-paper3-policy-quant-m1-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A competitive market is described by {{Q_d = 180 - 6P}} and {{Q_s = -20 + 4P}}, where {{P}} is in dollars and {{Q}} is in units per day. What are the free-market equilibrium price and quantity?",
        options: [
          "Pe = $20 and Qe = 60 units",
          "Pe = $16 and Qe = 84 units",
          "Pe = $25 and Qe = 80 units",
          "Pe = $20 and Qe = 80 units",
        ],
        answerIndex: 0,
        explanation:
          "Equating demand and supply gives 180 − 6P = −20 + 4P, so 10P = 200 and Pe = $20. Substituting into both equations confirms Qe = 180 − 6(20) = 60 and −20 + 4(20) = 60. Choosing $16 comes from mistakenly subtracting 20 instead of adding 20 to 180.",
        hints: [
          "Set Qd equal to Qs and collect the P terms on one side.",
          "180 + 20 = 4P + 6P gives 200 = 10P; then substitute Pe back into both equations.",
        ],
        strategy: "Solve linear equilibrium and cross-check both curves",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "Linear demand is {{Q_d = 240 - 8P}} and market equilibrium occurs at {{P_e = $18}} and {{Q_e = 96}} units. What is total consumer surplus at equilibrium?",
        options: [
          "$1,152",
          "$576",
          "$864",
          "$432",
        ],
        answerIndex: 1,
        explanation:
          "First find the demand price intercept by setting Qd = 0: 240 − 8P = 0 gives Pmax = $30. Consumer surplus is the triangle 1/2 × Qe × (Pmax − Pe) = 1/2 × 96 × (30 − 18) = 48 × 12 = $576. Omitting the 1/2 factor produces the $1,152 trap.",
        hints: [
          "Find the vertical (price) intercept of demand by setting Qd = 0.",
          "Apply the triangle area formula CS = 1/2 × Qe × (Pmax − Pe).",
        ],
        strategy: "Find price intercept before computing surplus triangles",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A linear supply function is {{Q_s = 20 + 5P}}, and market equilibrium is {{P_e = $16}} and {{Q_e = 100}} units. What is total producer surplus at equilibrium?",
        options: [
          "$800",
          "$640",
          "$960",
          "$1,600",
        ],
        answerIndex: 2,
        explanation:
          "Because the constant c = 20 is positive, the supply curve meets the horizontal (quantity) axis at Q = 20 when P = 0. Producer surplus is therefore a trapezoid bounded by Q = 20 at P = 0 and Q = 100 at P = 16: area = 1/2 × (20 + 100) × 16 = 60 × 16 = $960. Treating it as a simple triangle 1/2 × 100 × 16 understates PS at $800.",
        hints: [
          "Check where Qs = 20 + 5P touches the axes: when P = 0, what is Qs?",
          "Since Qs = 20 at P = 0, Producer Surplus is a trapezoid: 1/2 × (c + Qe) × Pe.",
        ],
        strategy: "Check sign of c to choose triangle vs trapezoid PS",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Derive",
        guideRef: "p3-micro-quantitative",
        question:
          "Before government intervention, a market's supply equation is {{Q_s = -30 + 5P}}. The government imposes a **$6 per-unit specific indirect tax** on producers. What is the new post-tax supply equation {{Q_s'}}?",
        options: [
          "Qs' = −36 + 5P",
          "Qs' = −24 + 5P",
          "Qs' = 0 + 5P",
          "Qs' = −60 + 5P",
        ],
        answerIndex: 3,
        explanation:
          "Under a $6 per-unit tax, producers keep (P − 6) per unit sold. Substituting (P − 6) for P gives Qs' = −30 + 5(P − 6) = −30 + 5P − 30 = −60 + 5P. Simply subtracting 6 from −30 shifts quantity horizontally by 6 instead of shifting price vertically by $6.",
        hints: [
          "For a specific tax t, replace P with (P − t) inside the supply equation.",
          "Expand −30 + 5(P − 6) carefully.",
        ],
        strategy: "Shift supply in the P-direction: P → (P − t)",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "Demand is {{Q_d = 150 - 3P}} and supply is {{Q_s = -10 + 5P}} (pre-tax {{P_e = $20}}, {{Q_e = 90}}). If the government imposes an **$8 specific tax** per unit, what are the consumer price {{P_c}} and net producer price {{P_p}}?",
        options: [
          "Pc = $25 and Pp = $17",
          "Pc = $24 and Pp = $16",
          "Pc = $28 and Pp = $20",
          "Pc = $23 and Pp = $15",
        ],
        answerIndex: 0,
        explanation:
          "Post-tax supply is Qs' = −10 + 5(P − 8) = −50 + 5P. Equating 150 − 3Pc = −50 + 5Pc gives 8Pc = 200, so Pc = $25 and Pp = 25 − 8 = $17. Checking quantities confirms Qd(25) = 75 and Qs(17) = 75. Assuming consumers bear half the tax ($24 and $16) ignores the different slopes of demand and supply.",
        hints: [
          "Write Qs' = −10 + 5(P − 8) and simplify the constant term first.",
          "Set 150 − 3Pc equal to your new Qs' to find Pc, then subtract $8 to get Pp.",
        ],
        strategy: "Solve post-tax equilibrium and check Pc − Pp = t",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "In the market {{Q_d = 150 - 3P}} and {{Q_s = -10 + 5P}}, the government imposes an **$8 specific tax** per unit on producers. What are the total **consumer tax burden** and **deadweight welfare loss**?",
        options: [
          "Consumer burden = $225; DWL = $60",
          "Consumer burden = $375; DWL = $60",
          "Consumer burden = $375; DWL = $120",
          "Consumer burden = $600; DWL = $120",
        ],
        answerIndex: 1,
        explanation:
          "Consumers pay $5 above the original $20 price on 75 taxed units, so consumer burden = (25 − 20) × 75 = $375 (producers pay (20 − 17) × 75 = $225; total revenue = $600). Deadweight loss is the triangle 1/2 × t × (Qe − Qt) = 1/2 × 8 × (90 − 75) = $60. Forgetting the 1/2 gives $120.",
        hints: [
          "Consumer burden is (Pc − Pe) multiplied by the post-tax quantity Qt.",
          "DWL is the triangle 1/2 × tax wedge × fall in quantity.",
        ],
        strategy: "Separate tax revenue rectangles from DWL triangle",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A market has {{Q_d = 140 - 2P}} and {{Q_s = -20 + 6P}} (initial {{P_e = $20}}, {{Q_e = 100}}). The government introduces a **$4 per-unit subsidy** to producers. What is the government's total subsidy expenditure?",
        options: [
          "$400",
          "$416",
          "$424",
          "$440",
        ],
        answerIndex: 2,
        explanation:
          "With a $4 subsidy, producers receive (P + 4), so Qs' = −20 + 6(P + 4) = 4 + 6P. Setting 140 − 2Pc = 4 + 6Pc yields 8Pc = 136, so Pc = $17 and Qsub = 140 − 2(17) = 106 units. Total subsidy cost = $4 × 106 = $424. Multiplying $4 by the pre-subsidy quantity 100 underestimates expenditure at $400.",
        hints: [
          "For a per-unit subsidy s, replace P with (P + s) in Qs.",
          "Solve for the new equilibrium quantity Qsub first, then multiply by $4.",
        ],
        strategy: "Always multiply subsidy s by the NEW expanded quantity",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "In a competitive market with no externalities, a **$4 per-unit subsidy** lowers consumer price from $20 to $17, raises producer price to $21, and expands output from 100 to 106 units. What is the deadweight welfare loss of overproduction?",
        options: [
          "$24",
          "$18",
          "$36",
          "$12",
        ],
        answerIndex: 3,
        explanation:
          "Every unit between 100 and 106 has marginal cost above marginal benefit by a vertical gap rising from $0 to $4, creating a deadweight loss triangle of area 1/2 × s × (Qsub − Qe) = 1/2 × 4 × (106 − 100) = $12. Omitting the 1/2 factor doubles the answer to $24.",
        hints: [
          "Identify the base (Qsub − Qe) and vertical height (subsidy s) of the welfare-loss triangle.",
          "Compute DWL = 1/2 × s × ΔQ.",
        ],
        strategy: "Subsidy DWL uses the exact same 1/2 × wedge × ΔQ geometry",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A music-streaming firm cuts its monthly subscription price from **$20 to $16**, and subscribers rise from **500 to 650**. What is the price elasticity of demand magnitude (|PED|) and the resulting change in total revenue?",
        options: [
          "|PED| = 1.50 and total revenue increases by $400",
          "|PED| = 0.67 and total revenue decreases by $400",
          "|PED| = 1.50 and total revenue decreases by $400",
          "|PED| = 1.25 and total revenue increases by $600",
        ],
        answerIndex: 0,
        explanation:
          "%ΔQd = (150 / 500) × 100 = +30% and %ΔP = (−4 / 20) × 100 = −20%, giving |PED| = 30 / 20 = 1.50 (price elastic). Because demand is elastic, a price cut raises total revenue: TR1 = $20 × 500 = $10,000 while TR2 = $16 × 650 = $10,400 (+$400). Inverting the ratio produces the 0.67 error.",
        hints: [
          "Compute %ΔQd and %ΔP from their initial values before dividing.",
          "Check TR1 = P1 × Q1 vs TR2 = P2 × Q2 directly.",
        ],
        strategy: "Cross-check PED elasticity regime against Total Revenue test",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "p3-micro-quantitative",
        question:
          "When average annual household income rises from **$40,000 to $46,000**, annual consumption of instant noodles falls from **80 packs to 74 packs**. What is the YED and good classification?",
        options: [
          "YED = +0.50 (normal necessity good)",
          "YED = −0.50 (inferior good)",
          "YED = −2.00 (inferior luxury good)",
          "YED = −0.46 (normal necessity good)",
        ],
        answerIndex: 1,
        explanation:
          "%ΔY = (6,000 / 40,000) × 100 = +15%, while %ΔQd = (−6 / 80) × 100 = −7.5%. Therefore YED = −7.5% / +15% = −0.50. Because YED is strictly negative, instant noodles are an inferior good; dropping the minus sign misclassifies them as normal.",
        hints: [
          "Always preserve the + or − sign when calculating YED.",
          "Divide %ΔQd (−7.5%) by %ΔY (+15%).",
        ],
        strategy: "Keep sign on YED: negative = inferior, positive = normal",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A monopolist produces at its profit-maximising output of **20 units** where {{MC = MR = $15}}. At {{Q = 20}}, price ({{AR}}) is **$28**, average total cost ({{AC}}) is **$21**, and average variable cost ({{AVC}}) is **$16**. What is the firm's economic profit?",
        options: [
          "$260 abnormal profit",
          "$240 abnormal profit",
          "$140 abnormal profit",
          "$100 normal profit",
        ],
        answerIndex: 2,
        explanation:
          "Economic profit equals (AR − AC) × Q = ($28 − $21) × 20 = $140 abnormal profit. Using MC ($15) or AVC ($16) instead of AC ($21) omits fixed costs and overstates profit at $260 or $240.",
        hints: [
          "Economic profit uses total cost per unit (AC), not MC or AVC.",
          "Apply Profit = (AR − AC) × Q*.",
        ],
        strategy: "Profit rectangle always spans vertically from AR down to AC",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "p3-micro-quantitative",
        question:
          "A perfectly competitive firm faces a market price of **$14**. At its {{MC = MR}} output of **50 units**, {{AC = $19}} and {{AVC = $12}}. What is the firm's profit-maximising (loss-minimising) short-run decision?",
        options: [
          "Shut down immediately because price is below average total cost, losing $250",
          "Continue producing in the short run and earn an abnormal profit of $100",
          "Shut down immediately because fixed costs are $250 per period",
          "Continue producing in the short run to lose $250 rather than $350 if shut down",
        ],
        answerIndex: 3,
        explanation:
          "Total fixed cost is (AC − AVC) × Q = ($19 − $12) × 50 = $350, which the firm loses if it shuts down. By continuing to produce at P = $14 > AVC = $12, it covers all variable costs and contributes $2 per unit ($100 total) toward fixed costs, cutting its short-run loss to ($14 − $19) × 50 = −$250.",
        hints: [
          "Compare market price ($14) against AVC ($12) to test the short-run shut-down condition.",
          "Compute TFC = (AC − AVC) × Q to compare the shut-down loss against the operating loss.",
        ],
        strategy: "In the short run, operate whenever P ≥ AVC because TFC is sunk",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "The rental housing market has {{Q_d = 100 - 2P}} and {{Q_s = -20 + 3P}} (equilibrium {{P_e = $24}}, {{Q_e = 52}}). If authorities impose a binding **price ceiling of $18**, what is the resulting shortage?",
        options: [
          "30 units",
          "18 units",
          "12 units",
          "64 units",
        ],
        answerIndex: 0,
        explanation:
          "At P = $18, quantity demanded rises to Qd = 100 − 2(18) = 64 units while quantity supplied contracts to Qs = −20 + 3(18) = 34 units. Excess demand (shortage) is Qd − Qs = 64 − 34 = 30 units. Taking only Qd − Qe (12) or Qe − Qs (18) captures only half of the gap.",
        hints: [
          "Evaluate BOTH Qd and Qs at the ceiling price P = 18.",
          "Shortage equals Qd(18) minus Qs(18).",
        ],
        strategy: "Always evaluate both curves at a binding price control",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "p3-micro-quantitative",
        question:
          "For linear demand {{Q_d = 100 - 2P}} and linear supply {{Q_s = -20 + 3P}}, what percentage of **any** specific indirect tax {{t}} is borne by consumers?",
        options: [
          "40%",
          "60%",
          "50%",
          "67%",
        ],
        answerIndex: 1,
        explanation:
          "With Qd = a − bP (b = 2) and Qs = c + dP (d = 3), the consumer price increase is ΔPc = [d / (b + d)] × t = [3 / (2 + 3)] × t = 0.60t, so consumers bear 60% of the tax burden and producers bear 40% (b / [b + d]). Swapping b and d gives the producer share (40%).",
        hints: [
          "Test with a simple tax such as t = $5, or use the linear incidence ratio d / (b + d).",
          "Demand slope coefficient is b = 2 and supply slope coefficient is d = 3.",
        ],
        strategy: "Linear tax incidence: consumer share = d / (b + d)",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "p3-micro-quantitative",
        question:
          "A firm faces the linear inverse demand curve {{P = 60 - 3Q}}. At what output {{Q}} is the firm's **total revenue** maximised?",
        options: [
          "Q = 20 units",
          "Q = 15 units",
          "Q = 10 units",
          "Q = 12 units",
        ],
        answerIndex: 2,
        explanation:
          "Total revenue is TR = P × Q = 60Q − 3Q², so marginal revenue has twice the slope of demand: MR = 60 − 6Q. Setting MR = 0 gives 6Q = 60, hence Q = 10 units (midpoint of the Q-intercept 20, yielding maximum TR = $300). Choosing Q = 20 gives P = $0 and TR = $0.",
        hints: [
          "For a linear demand curve P = α − βQ, MR has the same P-intercept and twice the slope: MR = α − 2βQ.",
          "Set MR = 0 (or locate the exact midpoint between Q = 0 and the horizontal intercept Q = 20).",
        ],
        strategy: "Revenue maximisation occurs at MR = 0 (midpoint of linear demand)",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "The domestic wheat market has {{Q_d = 180 - 4P}} and {{Q_s = -20 + 6P}} ({{Q}} in thousands of tonnes, {{P}} in $/tonne; equilibrium {{P_e = $20}}, {{Q_e = 100k}}). Authorities impose a binding **price floor of $25/tonne** and purchase all unsold surplus at $25/tonne. What are the **excess supply** and **government purchase expenditure**?",
        options: [
          "Excess supply = 30k tonnes; government cost = $0.75 million",
          "Excess supply = 50k tonnes; government cost = $1.00 million",
          "Excess supply = 20k tonnes; government cost = $0.50 million",
          "Excess supply = 50k tonnes; government cost = $1.25 million",
        ],
        answerIndex: 3,
        explanation:
          "At the $25 floor, Qd = 180 − 4(25) = 80k tonnes while Qs = −20 + 6(25) = 130k tonnes, creating excess supply of 130k − 80k = 50k tonnes. Purchasing all 50,000 unsold tonnes at the guaranteed $25 floor costs $25 × 50,000 = $1.25 million. Multiplying by the old $20 equilibrium price causes the $1.00 million error, while taking only Qs − Qe understates the surplus at 30k tonnes.",
        hints: [
          "Evaluate both Qd and Qs at the binding floor price P = $25 to find excess supply (Qs − Qd).",
          "Multiply the entire unsold surplus by the guaranteed floor price ($25), not the old equilibrium price ($20).",
        ],
        strategy: "Evaluate both curves at the floor price and multiply surplus by Pfloor",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A solar-inverter manufacturer's weekly supply follows {{Q_s = -30 + 5P}}. When market price increases from **$10 to $14**, what is the **price elasticity of supply (PES)** and its classification?",
        options: [
          "PES = 2.50 (price elastic supply)",
          "PES = 0.40 (price inelastic supply)",
          "PES = 1.25 (price elastic supply)",
          "PES = 5.00 (price elastic supply)",
        ],
        answerIndex: 0,
        explanation:
          "At P = $10, Qs = −30 + 50 = 20 units; at P = $14, Qs = −30 + 70 = 40 units. Thus %ΔQs = (20 / 20) × 100 = +100% and %ΔP = (4 / 10) × 100 = +40%, giving PES = 100% / 40% = 2.50 (> 1, price elastic). Inverting the ratio (%ΔP / %ΔQs) yields the 0.40 trap, while picking 5.00 confuses the supply slope coefficient d with PES.",
        hints: [
          "Substitute P = 10 and P = 14 into Qs = −30 + 5P to get Q1 and Q2.",
          "Calculate %ΔQs / %ΔP using initial values as denominators.",
        ],
        strategy: "Never equate linear supply slope d with PES; compute %ΔQs / %ΔP",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A market is modelled by {{Q_d = 180 - 3P}} and {{Q_s = -20 + 7P}} (initial {{P_e = $20}}, {{Q_e = 120}}). If the government grants a **$10 per-unit subsidy** to producers, what are the post-subsidy consumer price {{P_c}}, producer price {{P_p}}, and consumer share of the subsidy?",
        options: [
          "Pc = $17, Pp = $27, with consumers capturing 30% of the subsidy",
          "Pc = $15, Pp = $25, with consumers capturing 50% of the subsidy",
          "Pc = $13, Pp = $23, with consumers capturing 70% of the subsidy",
          "Pc = $10, Pp = $20, with consumers capturing 100% of the subsidy",
        ],
        answerIndex: 2,
        explanation:
          "Under a $10 subsidy, Qs' = −20 + 7(P + 10) = 50 + 7P. Equating 180 − 3Pc = 50 + 7Pc gives 10Pc = 130, so Pc = $13 (a $7 price drop, or 70% of the $10 subsidy) and Pp = $13 + $10 = $23 (a $3 gain, or 30%). Assuming an equal 50% split ($15 and $25) ignores that demand is steeper (b = 3) than supply (d = 7), while swapping b and d produces the 30% trap.",
        hints: [
          "Substitute (P + 10) for P in Qs = −20 + 7P and solve 180 − 3Pc = Qs'.",
          "Compare (Pe − Pc) against the $10 subsidy — notice the consumer share equals the linear incidence ratio 7 / (3 + 7) = 70%.",
        ],
        strategy: "Shift supply with (P + s) and verify incidence ratio d / (b + d)",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "p3-micro-quantitative",
        question:
          "A boutique ferry operator reports the following daily schedule: at {{Q = 4}}, {{P = $30, TC = $90}}; at {{Q = 5}}, {{P = $28, TC = $102}}; at {{Q = 6}}, {{P = $26, TC = $118}}; at {{Q = 7}}, {{P = $24, TC = $138}}. At which output does the firm satisfy {{MC = MR}}, and what is its abnormal profit?",
        options: [
          "Q = 5 units with abnormal profit of $40",
          "Q = 6 units with abnormal profit of $38",
          "Q = 7 units with abnormal profit of $30",
          "Q = 6 units with abnormal profit of $16",
        ],
        answerIndex: 1,
        explanation:
          "Compute TR = P × Q at each output: TR(4) = $120, TR(5) = $140 (MR = $20; MC = $12), TR(6) = $156 (MR = $16; MC = $16), and TR(7) = $168 (MR = $12; MC = $20). Thus MC = MR = $16 at Q = 6, where abnormal profit is TR − TC = $156 − $118 = $38. Choosing $16 confuses marginal revenue/cost with economic profit, while picking Q = 7 chases higher total revenue at lower profit ($30).",
        hints: [
          "Calculate TR = P × Q for Q = 4, 5, 6, and 7, then find MR = ΔTR and MC = ΔTC between consecutive units.",
          "Locate where MC = MR, then calculate economic profit directly as TR − TC.",
        ],
        strategy: "Cross-check MC = MR alongside TR − TC on discrete firm tables",
      },
      {
        id: "5-hl-paper3-policy-quant-m1-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A competitive market has {{Q_d = 160 - 4P}} and {{Q_s = -20 + 2P}}. After a **$6 per-unit specific tax** is imposed, equilibrium moves to {{P_c = $32}}, {{P_p = $26}}, and {{Q_t = 32}} units. What is **post-tax producer surplus**?",
        options: [
          "$400",
          "$352",
          "$416",
          "$256",
        ],
        answerIndex: 3,
        explanation:
          "From original supply Qs = −20 + 2P, the vertical price intercept (Qs = 0) is Pmin = $10. After the tax, producers sell Qt = 32 units at net price Pp = $26, giving post-tax producer surplus = 1/2 × 32 × ($26 − $10) = 16 × 16 = $256. Using consumer price Pc ($32) instead of net price Pp inflates PS to $352, omitting Pmin ($10) gives $416, and $400 is the pre-tax producer surplus.",
        hints: [
          "Find the vertical supply intercept Pmin by setting −20 + 2P = 0.",
          "Use the net price producers actually keep (Pp = $26) inside PS = 1/2 × Qt × (Pp − Pmin).",
        ],
        strategy: "Always pair post-tax PS with net producer price Pp, not consumer price Pc",
      },
    ],
  },

  // =========================================================================
  // PAPER 2: MACRO QUANTITATIVE MODELLING (15 MCQs — answerIndex: 3,4,4,4)
  // =========================================================================
  {
    id: "5-hl-paper3-policy-quant-m2",
    title: "HL Paper 3 MCQ Set 2: Macro Modelling & Fiscal Multiplier",
    level: "HL",
    questions: [
      {
        id: "5-hl-paper3-policy-quant-m2-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "Country X reports Nominal GDP of **$550 billion** in 2025 with a GDP deflator of **110** (base year = 100). What is Country X's Real GDP in base-year dollars?",
        options: [
          "$605 billion",
          "$500 billion",
          "$495 billion",
          "$440 billion",
        ],
        answerIndex: 1,
        explanation:
          "Real GDP = (Nominal GDP / GDP Deflator) × 100 = (550 / 110) × 100 = $500 billion. Multiplying by 1.10 instead of dividing inflates the figure to $605 billion, while subtracting 10% directly yields the wrong $495 billion approximation.",
        hints: [
          "Use Real GDP = (Nominal GDP / Deflator) × 100.",
          "Divide 550 by 1.10.",
        ],
        strategy: "Deflate nominal figures by dividing by (Deflator / 100)",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "An economy's Consumer Price Index (CPI) rises from **125.0** in 2024 to **130.0** in 2025. What is the annual CPI inflation rate in 2025?",
        options: [
          "5.0%",
          "3.85%",
          "4.0%",
          "4.5%",
        ],
        answerIndex: 2,
        explanation:
          "Annual inflation is the percentage change from the starting index: [(130.0 − 125.0) / 125.0] × 100 = (5 / 125) × 100 = 4.0%. Subtracting index points directly (130 − 125 = 5.0%) is valid only when starting from base 100, and dividing by 130 gives 3.85%.",
        hints: [
          "Inflation is a percentage change relative to the initial year's CPI, not raw index-point difference.",
          "Compute [(130 − 125) / 125] × 100.",
        ],
        strategy: "Always divide CPI change by the starting CPI",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "A country has a working-age population of **20.0 million**, of whom **11.4 million** are employed, **0.6 million** are unemployed and actively seeking work, and **8.0 million** are economically inactive. What are the unemployment rate and labour-force participation rate (LFPR)?",
        options: [
          "Unemployment rate = 3.0%; LFPR = 57.0%",
          "Unemployment rate = 5.3%; LFPR = 60.0%",
          "Unemployment rate = 3.0%; LFPR = 60.0%",
          "Unemployment rate = 5.0%; LFPR = 60.0%",
        ],
        answerIndex: 3,
        explanation:
          "Labour Force = Employed + Unemployed = 11.4 + 0.6 = 12.0 million. Unemployment rate = (0.6 / 12.0) × 100 = 5.0%, and LFPR = (12.0 / 20.0) × 100 = 60.0%. Dividing 0.6 by the 20.0 million working-age population gives the incorrect 3.0% figure.",
        hints: [
          "First find the Labour Force = Employed + Unemployed (exclude economically inactive).",
          "Unemployment rate uses Labour Force as denominator; LFPR uses Working-Age Population.",
        ],
        strategy: "Match the exact denominator for Unemployment vs LFPR",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "A CPI basket has three weighted categories: **Food (weight 0.25, index 120)**, **Housing (weight 0.45, index 108)**, and **Services (weight 0.30, index 110)**. What is the overall weighted CPI?",
        options: [
          "111.6",
          "112.7",
          "110.8",
          "113.4",
        ],
        answerIndex: 0,
        explanation:
          "Weighted CPI = (0.25 × 120) + (0.45 × 108) + (0.30 × 110) = 30.0 + 48.6 + 33.0 = 111.6. Taking an unweighted simple average (120 + 108 + 110) / 3 = 112.7 ignores the heavy 45% housing weight.",
        hints: [
          "Multiply each category's index by its exact decimal weight, then sum all three products.",
          "Check that the weights sum to 0.25 + 0.45 + 0.30 = 1.00.",
        ],
        strategy: "Compute weighted sum rather than unweighted average",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "In Year 1, Nominal GDP is **$200 billion**, the GDP deflator is **100**, and population is **10.0 million**. In Year 2, Nominal GDP is **$231 billion**, the GDP deflator is **110**, and population is **10.5 million**. What is the percentage growth in **Real GDP per capita**?",
        options: [
          "+5.0%",
          "+10.0%",
          "0.0%",
          "+15.5%",
        ],
        answerIndex: 2,
        explanation:
          "Year 1 Real GDP = $200 bn, so Real GDP per capita = $200 bn / 10 m = $20,000. Year 2 Real GDP = (231 / 110) × 100 = $210 bn (+5.0% real GDP growth), and dividing by 10.5 million gives $20,000 per capita — exactly 0.0% real per-capita growth!",
        hints: [
          "Convert Nominal GDP to Real GDP in BOTH years before dividing by each year's population.",
          "Compare Year 2 Real GDP per capita ($210 bn / 10.5 m) with Year 1 ($200 bn / 10.0 m).",
        ],
        strategy: "Deflate first, divide by population second, take % change last",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "Progressive income tax brackets are: **$0–$15,000 at 0%**, **$15,001–$45,000 at 10%**, and **above $45,000 at 20%**. How much total income tax does a worker earning **$65,000** pay?",
        options: [
          "$13,000",
          "$10,000",
          "$8,500",
          "$7,000",
        ],
        answerIndex: 3,
        explanation:
          "Slice income bracket by bracket: first $15,000 at 0% = $0; next $30,000 ($15,001 to $45,000) at 10% = $3,000; top $20,000 ($45,001 to $65,000) at 20% = $4,000. Total tax = $7,000. Multiplying all $65,000 by the 20% marginal rate creates the $13,000 error.",
        hints: [
          "Never apply the 20% marginal rate to the entire $65,000 income.",
          "Compute tax on three slices: $15,000 at 0%, $30,000 at 10%, and $20,000 at 20%.",
        ],
        strategy: "Slice progressive income tax band by band",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "Using the same brackets (**$0–$15,000 at 0%**, **$15,001–$45,000 at 10%**, **above $45,000 at 20%**), what are the **average tax rate (ATR)** and **marginal tax rate (MTR)** for a worker earning **$70,000**?",
        options: [
          "ATR = 20.00% and MTR = 11.43%",
          "ATR = 11.43% and MTR = 20.00%",
          "ATR = 14.29% and MTR = 20.00%",
          "ATR = 10.00% and MTR = 20.00%",
        ],
        answerIndex: 1,
        explanation:
          "Total tax = ($15,000 × 0%) + ($30,000 × 10%) + ($25,000 × 20%) = $0 + $3,000 + $5,000 = $8,000. ATR = ($8,000 / $70,000) × 100 = 11.43%, while MTR is the top-bracket rate on the next dollar earned (20.00%). For any income above the tax-free threshold in a progressive system, ATR lies strictly below MTR.",
        hints: [
          "Find total tax paid across the three brackets for $70,000 first.",
          "ATR = (Total Tax / Gross Income) × 100%; MTR = top bracket rate.",
        ],
        strategy: "Check progressivity rule: ATR < MTR",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "p3-macro-quantitative",
        question:
          "Household A earns **$25,000** and spends **$20,000** on goods carrying a flat **10% VAT**. Household B earns **$100,000** and spends **$50,000** on the same taxed goods. What does comparing their indirect tax burdens prove?",
        options: [
          "The VAT is regressive because A pays 8.0% of income while B pays 5.0% of income",
          "The VAT is progressive because B pays $5,000 in tax while A pays only $2,000",
          "The VAT is proportional because both households face the identical 10% statutory rate",
          "The VAT is progressive because B has a lower average propensity to consume than A",
        ],
        answerIndex: 0,
        explanation:
          "Classification as progressive, proportional, or regressive depends on tax paid as a **percentage of income**, not absolute dollars or the statutory sales rate. A pays $2,000 / $25,000 = 8.0% of income whereas B pays $5,000 / $100,000 = 5.0%, proving the flat VAT is regressive.",
        hints: [
          "Calculate indirect tax paid as a percentage of each household's gross income.",
          "If the percentage of income paid in tax falls as income rises, the tax is regressive.",
        ],
        strategy: "Judge tax equity by tax paid as a share of gross income",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "An open economy has {{MPS = 0.10}}, {{MPT = 0.20}}, and {{MPM = 0.20}}. What is the value of the Keynesian spending multiplier {{k}}?",
        options: [
          "10.0",
          "3.33",
          "5.0",
          "2.0",
        ],
        answerIndex: 3,
        explanation:
          "Total marginal propensity to withdraw is MPW = MPS + MPT + MPM = 0.10 + 0.20 + 0.20 = 0.50. Hence k = 1 / 0.50 = 2.0. Omitting taxes and imports gives the inflated closed-economy trap k = 1 / 0.10 = 10.0.",
        hints: [
          "Sum all three marginal leakages: MPS + MPT + MPM.",
          "Take the reciprocal k = 1 / MPW.",
        ],
        strategy: "Always include all three leaks (S, T, M) in open-economy k",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "Actual Real GDP is **$640 billion**, full-employment Real GDP is **$700 billion**, and the marginal propensity to consume domestically is {{MPC_d = 0.75}}. Assuming no crowding out or price-level rise, what initial increase in government spending {{Delta G}} closes the deflationary gap?",
        options: [
          "$60 billion",
          "$15 billion",
          "$20 billion",
          "$45 billion",
        ],
        answerIndex: 1,
        explanation:
          "First compute the multiplier k = 1 / (1 − 0.75) = 4.0. The deflationary gap is $700 bn − $640 bn = $60 bn. Required initial injection ΔG = Gap / k = $60 bn / 4.0 = $15 bn. Multiplying 60 × 0.75 ($45 bn) confuses ΔG with induced consumption.",
        hints: [
          "Calculate k = 1 / (1 − MPCd) and the size of the deflationary gap (Yf − Y1).",
          "Divide the gap by k to find required ΔG.",
        ],
        strategy: "Gap-closing rule: ΔG = (Yf − Y1) / k",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Predict",
        guideRef: "p3-macro-quantitative",
        question:
          "Initially an economy has {{MPS = 0.10}}, {{MPT = 0.15}}, and {{MPM = 0.15}}. Higher interest rates cause households to increase {{MPS}} to **0.20** while {{MPT}} and {{MPM}} remain unchanged. How does the spending multiplier change?",
        options: [
          "It rises from 2.0 to 2.5",
          "It falls from 4.0 to 2.5",
          "It falls from 2.5 to 2.0",
          "It falls from 10.0 to 5.0",
        ],
        answerIndex: 2,
        explanation:
          "Initially MPW = 0.10 + 0.15 + 0.15 = 0.40, giving k1 = 1 / 0.40 = 2.5. When MPS rises to 0.20, new MPW = 0.20 + 0.15 + 0.15 = 0.50, reducing the multiplier to k2 = 1 / 0.50 = 2.0. Larger leakages always shrink the multiplier.",
        hints: [
          "Calculate MPW before and after MPS rises from 0.10 to 0.20.",
          "Compare 1 / 0.40 with 1 / 0.50.",
        ],
        strategy: "Higher leakages strictly reduce k",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "In Base Year 1, an economy's Nominal GDP and Real GDP both equal **$500 billion**. In Year 2, Nominal GDP reaches **$530 billion** while Real GDP reaches **$510 billion**. What is the Year 2 GDP deflator (to 2 d.p.)?",
        options: [
          "106.00",
          "102.00",
          "96.23",
          "103.92",
        ],
        answerIndex: 3,
        explanation:
          "GDP Deflator = (Nominal GDP / Real GDP) × 100 = (530 / 510) × 100 = 103.92, reflecting 3.92% economy-wide inflation. Dividing Real by Nominal gives the inverted 96.23 error, while 106.00 ignores real output growth.",
        hints: [
          "Recall GDP Deflator = (Nominal GDP / Real GDP) × 100.",
          "Check that Nominal > Real implies a deflator strictly above 100.",
        ],
        strategy: "Check direction: inflation means Deflator > 100",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "National accounts show {{C = $310 bn}}, {{I = $95 bn}}, {{G = $110 bn}}, {{X = $85 bn}}, {{M = $100 bn}}, and net factor income from abroad {{= -$25 bn}}. What are **GDP** and **GNI**?",
        options: [
          "GDP = $500 bn and GNI = $475 bn",
          "GDP = $500 bn and GNI = $525 bn",
          "GDP = $530 bn and GNI = $505 bn",
          "GDP = $700 bn and GNI = $675 bn",
        ],
        answerIndex: 0,
        explanation:
          "GDP = C + I + G + (X − M) = 310 + 95 + 110 + (85 − 100) = $500 bn. GNI = GDP + net factor income from abroad = 500 + (−25) = $475 bn (common in FDI-heavy economies where foreign multinationals repatriate profits). Adding M instead of subtracting it inflates GDP to $700 bn.",
        hints: [
          "Remember imports (M) are SUBTRACTED in GDP = C + I + G + X − M.",
          "Add signed net factor income from abroad to GDP to obtain GNI.",
        ],
        strategy: "Keep exact signs on (X − M) and net factor income",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Explain",
        guideRef: "p3-macro-quantitative",
        question:
          "An economy lies on the **upward-sloping** section of its Keynesian AS curve with {{k = 2.5}}. When the government injects **$10 billion** of new spending, why does Real GDP increase by **less than $25 billion**?",
        options: [
          "Because the Keynesian multiplier formula only applies to private investment, not government spending",
          "Because part of the $25 billion AD increase is absorbed into a higher price level as spare capacity tightens",
          "Because upward-sloping AS causes household MPS to become negative during expansions",
          "Because government spending shifts the Keynesian AS curve leftwards by an identical $25 billion",
        ],
        answerIndex: 1,
        explanation:
          "The textbook formula ΔY = k × ΔG measures the horizontal shift of Aggregate Demand ($25 bn) at a constant price level. On the upward-sloping Keynesian AS segment, tightening bottlenecks push up factor prices and the general price level, absorbing part of the AD boost into demand-pull inflation rather than real output.",
        hints: [
          "Distinguish the horizontal shift of AD (k × ΔG) from the actual change in equilibrium Real GDP along an upward-sloping AS.",
          "What happens to the price level when AD rises near full capacity?",
        ],
        strategy: "Connect multiplier algebra directly to AD/AS slope",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "A country has a labour force of **5.0 million** with **400,000** unemployed (an **8.0%** unemployment rate). During a prolonged slump, **100,000** unemployed workers become discouraged and stop looking for jobs. What is the new measured unemployment rate (to 2 d.p.)?",
        options: [
          "6.00%",
          "8.00%",
          "6.12%",
          "7.84%",
        ],
        answerIndex: 2,
        explanation:
          "Discouraged workers leave BOTH the unemployed count and the labour force! New unemployed = 300,000 and new labour force = 4,900,000, giving (300,000 / 4,900,000) × 100 = 6.12%. Keeping the denominator at 5.0 million yields the wrong 6.00% figure.",
        hints: [
          "When workers stop actively searching, they exit both the numerator AND the denominator.",
          "Divide 300,000 by 4,900,000 and multiply by 100.",
        ],
        strategy: "Adjust BOTH numerator and denominator for discouraged workers",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "A fixed CPI basket of household goods costs **$400 in Base Year 1**, **$440 in Year 2**, and **$462 in Year 3**. What are the **Year 3 CPI** and the **Year 3 annual inflation rate**?",
        options: [
          "CPI = 115.5 and Year 3 inflation = 5.0%",
          "CPI = 115.5 and Year 3 inflation = 5.5%",
          "CPI = 105.0 and Year 3 inflation = 5.0%",
          "CPI = 115.5 and Year 3 inflation = 15.5%",
        ],
        answerIndex: 0,
        explanation:
          "Relative to Base Year 1 ($400), Year 2 CPI = (440 / 400) × 100 = 110.0 and Year 3 CPI = (462 / 400) × 100 = 115.5. Year 3 annual inflation is the percentage change from Year 2's CPI: [(115.5 − 110.0) / 110.0] × 100 = 5.0%. Subtracting index points directly (115.5 − 110.0) gives the classic 5.5% trap, while 15.5% measures cumulative two-year inflation since Year 1.",
        hints: [
          "Compute both Year 2 CPI and Year 3 CPI using Base Year 1 ($400) as the denominator.",
          "Calculate Year 3 annual inflation using [(CPI3 − CPI2) / CPI2] × 100%, never raw index subtraction.",
        ],
        strategy: "Anchor CPI to the base year, then divide annual CPI change by the prior year",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "In a small open economy, households spend **75% of every extra dollar of national income** on consumption overall (leaving {{MPS + MPT = 0.25}}), of which **0.25** goes toward **imported goods** ({{MPM = 0.25}}). What is the open-economy Keynesian spending multiplier {{k}}?",
        options: [
          "4.0",
          "1.33",
          "3.0",
          "2.0",
        ],
        answerIndex: 3,
        explanation:
          "Because total consumption spending (0.75) includes imports (0.25), domestic re-spending is MPCd = 0.75 − 0.25 = 0.50 — equivalently, total withdrawals are MPW = MPS + MPT + MPM = 0.25 + 0.25 = 0.50. Hence k = 1 / 0.50 = 2.0. Plugging total MPC (0.75) straight into 1 / (1 − 0.75) ignores import leakages and creates the inflated 4.0 trap.",
        hints: [
          "Separate total consumption (0.75) into domestic consumption (MPCd) and import spending (MPM = 0.25).",
          "Verify via k = 1 / (MPS + MPT + MPM) using MPS + MPT = 0.25 and MPM = 0.25.",
        ],
        strategy: "Always verify k = 1 / (MPS + MPT + MPM) when total MPC is quoted alongside MPM",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "An overheating economy operates at actual Real GDP of **$850 billion** versus full-employment Real GDP ({{Y_f}}) of **$810 billion**, with {{MPS = 0.15}}, {{MPT = 0.15}}, and {{MPM = 0.20}}. Assuming constant prices along the contraction path, what change in government spending {{Delta G}} eliminates this **inflationary gap**?",
        options: [
          "Increase government spending by $20 billion",
          "Reduce government spending by $20 billion",
          "Reduce government spending by $40 billion",
          "Reduce government spending by $80 billion",
        ],
        answerIndex: 1,
        explanation:
          "Total marginal withdrawals are MPW = 0.15 + 0.15 + 0.20 = 0.50, giving multiplier k = 1 / 0.50 = 2.0. To close the +$40 billion inflationary gap ($850 bn − $810 bn), Aggregate Demand must contract by $40 billion, requiring ΔG = −$40 bn / 2.0 = −$20 billion. Cutting by $40 billion ignores the multiplier, and increasing spending by $20 billion worsens overheating.",
        hints: [
          "First determine whether the economy needs expansionary or contractionary fiscal policy (Y1 > Yf).",
          "Find k = 1 / (MPS + MPT + MPM) and divide the $40 billion gap by k.",
        ],
        strategy: "Match fiscal direction to the gap sign before dividing by k",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "Progressive income tax brackets are **$0–$10,000 at 0%**, **$10,001–$50,000 at 20%**, and **above $50,000 at 30%**. Authorities raise the zero-tax threshold to **$20,000** (keeping $20,001–$50,000 at 20% and above $50,000 at 30%). How do **ATR** and **MTR** change for a worker earning **$100,000**?",
        options: [
          "ATR falls from 23.0% to 21.0%, while MTR remains unchanged at 30.0%",
          "ATR falls from 23.0% to 20.0%, while MTR falls from 30.0% to 20.0%",
          "Both ATR and MTR fall by 2.0 percentage points to 21.0% and 28.0%",
          "ATR rises from 21.0% to 23.0%, while MTR remains unchanged at 30.0%",
        ],
        answerIndex: 0,
        explanation:
          "Before reform, tax on $100,000 is ($10k × 0%) + ($40k × 20%) + ($50k × 30%) = $23,000 (ATR = 23.0%, MTR = 30.0%). After raising the tax-free allowance to $20,000, $10,000 shifts from 20% to 0%, cutting tax by $2,000 to $21,000 (ATR = 21.0%), while the next dollar above $100,000 still faces the unchanged 30.0% top-bracket MTR. Assuming MTR falls to 20.0% or 28.0% confuses average rate reductions with marginal bracket rates.",
        hints: [
          "Compute total tax on $100,000 before and after the threshold widens from $10,000 to $20,000.",
          "Check which bracket applies to the 100,001st dollar before and after reform to determine MTR.",
        ],
        strategy: "Raising the personal allowance lowers ATR without changing top-bracket MTR",
      },
      {
        id: "5-hl-paper3-policy-quant-m2-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "In Year 1, Nominal GDP is **$480 billion** with a GDP deflator of **120**. In Year 2, Nominal GDP rises to **$507 billion**, while the GDP deflator climbs to **130**. What is the exact **Real GDP growth rate** in Year 2?",
        options: [
          "+5.63%",
          "−4.38%",
          "−2.50%",
          "+2.50%",
        ],
        answerIndex: 2,
        explanation:
          "Convert both years to base-year dollars first: Year 1 Real GDP = (480 / 120) × 100 = $400 billion, and Year 2 Real GDP = (507 / 130) × 100 = $390 billion. Thus Real GDP growth = [(390 − 400) / 400] × 100 = −2.50% (a real recession despite +5.63% nominal growth, because inflation rose 8.33%). Subtracting 10 raw deflator points from 5.63% creates the −4.38% error.",
        hints: [
          "Deflate Year 1 Nominal GDP by 120 and Year 2 Nominal GDP by 130 before taking any percentage change.",
          "Compute [(Real GDP2 − Real GDP1) / Real GDP1] × 100%.",
        ],
        strategy: "Deflate BOTH years first; positive nominal growth can hide a real contraction",
      },
    ],
  },

  // =========================================================================
  // PAPER 3: GLOBAL MODELLING & 10M POLICY (15 MCQs — answerIndex: 4,3,4,4)
  // =========================================================================
  {
    id: "5-hl-paper3-policy-quant-m3",
    title: "HL Paper 3 MCQ Set 3: Global Modelling & 10-Mark Policy Synthesis",
    level: "HL",
    questions: [
      {
        id: "5-hl-paper3-policy-quant-m3-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Determine",
        guideRef: "p3-global-quantitative",
        question:
          "With identical resources, **Country A** can produce **40 cars OR 80 laptops**, while **Country B** can produce **30 cars OR 90 laptops**. Which country holds comparative advantage in **cars**, and at what opportunity cost?",
        options: [
          "Country B, at an opportunity cost of 0.33 laptops per car",
          "Country A, at an opportunity cost of 0.50 laptops per car",
          "Country A, at an opportunity cost of 2.00 laptops per car",
          "Country B, at an opportunity cost of 3.00 laptops per car",
        ],
        answerIndex: 2,
        explanation:
          "For an output table, OC(1 car) = Max laptops / Max cars. Country A gives up 80 / 40 = 2.00 laptops per car, whereas Country B gives up 90 / 30 = 3.00 laptops per car. Because 2.00 < 3.00, Country A has the comparative advantage in cars. Dividing cars by laptops gives the opportunity cost of laptops instead.",
        hints: [
          "Output table rule: opportunity cost of 1 car = (max laptops) / (max cars).",
          "Compare Country A's opportunity cost of 1 car against Country B's.",
        ],
        strategy: "Output table: divide the OTHER good by the target good",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "p3-global-quantitative",
        question:
          "For two trading partners where **Country X** has an opportunity cost of **2.0 laptops** per car and **Country Y** has an opportunity cost of **3.0 laptops** per car, which terms of trade allow **both** countries to gain strictly from specialisation and trade?",
        options: [
          "1 car exchanges for 2.5 laptops",
          "1 car exchanges for 1.8 laptops",
          "1 car exchanges for 3.2 laptops",
          "1 car exchanges for 2.0 laptops",
        ],
        answerIndex: 0,
        explanation:
          "Mutually beneficial terms of trade must lie strictly between the two domestic opportunity costs (between 2.0 and 3.0 laptops per car). At 1 car = 2.5 laptops, exporter A receives 2.5 > 2.0 laptops while importer B pays 2.5 < 3.0 laptops. At exactly 2.0, Country A gains zero surplus from trade.",
        hints: [
          "Exporter A needs strictly MORE than 2.0 laptops per car; importer B needs to pay strictly LESS than 3.0.",
          "Pick the ratio strictly inside the interval (2.0, 3.0).",
        ],
        strategy: "Terms of trade must sit strictly between the two domestic OCs",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "An **input table** shows labour hours required per tonne: **Country P** needs **4 hours per tonne of steel** and **8 hours per tonne of copper**; **Country Q** needs **6 hours per steel** and **6 hours per copper**. What is Country P's opportunity cost of producing 1 tonne of steel?",
        options: [
          "2.00 tonnes of copper",
          "1.50 tonnes of copper",
          "1.00 tonne of copper",
          "0.50 tonnes of copper",
        ],
        answerIndex: 3,
        explanation:
          "Because this is an INPUT (hours-per-unit) table, diverting 4 hours to make 1 tonne of steel sacrifices only 4 / 8 = 0.50 tonnes of copper! Blindly applying the output-table rule (8 / 4 = 2.00) flips the answer upside down.",
        hints: [
          "Check whether the table gives output per resource or input hours per unit!",
          "In 4 hours (enough for 1 steel), how much copper could Country P make if 1 copper needs 8 hours?",
        ],
        strategy: "Input table rule: OC(1 X) = Hours(X) / Hours(Y)",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "Sugar trades at world price **$400/tonne** (domestic supply {{Q_1 = 30}} thousand tonnes; demand {{Q_2 = 120}} thousand tonnes). A **$100/tonne tariff** lifts domestic price to **$500/tonne**, changing domestic supply to {{Q_3 = 45}} thousand and demand to {{Q_4 = 100}} thousand. What is government tariff revenue?",
        options: [
          "$9.00 million",
          "$5.50 million",
          "$10.00 million",
          "$4.50 million",
        ],
        answerIndex: 1,
        explanation:
          "Government collects $100 on each post-tariff imported tonne: imports = Q4 − Q3 = 100k − 45k = 55k tonnes, so revenue = $100 × 55,000 = $5,500,000 ($5.50 million). Using pre-tariff imports (90k) overstates revenue at $9.00 million.",
        hints: [
          "Tariff revenue is collected ONLY on post-tariff imports (Q4 − Q3).",
          "Multiply $100/tonne by (100,000 − 45,000) tonnes.",
        ],
        strategy: "Tariff revenue rectangle c = t × (Q4 − Q3)",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "For the same **$100/tonne sugar tariff** ({{Q_1 = 30k}} → {{Q_3 = 45k}}; {{Q_2 = 120k}} → {{Q_4 = 100k}}), what is the **total deadweight welfare loss**?",
        options: [
          "$1.75 million",
          "$0.75 million",
          "$1.00 million",
          "$3.50 million",
        ],
        answerIndex: 0,
        explanation:
          "Production inefficiency DWL = 1/2 × (45k − 30k) × $100 = $750k, and consumption loss DWL = 1/2 × (120k − 100k) × $100 = $1,000k. Summing both triangles gives total DWL = $1,750k ($1.75 million). Reporting only one triangle gives $0.75m or $1.00m, and omitting the 1/2 doubles the answer to $3.50m.",
        hints: [
          "A tariff creates TWO deadweight loss triangles: production inefficiency (Q3 − Q1) and consumption loss (Q2 − Q4).",
          "Compute 1/2 × 100 × [(45k − 30k) + (120k − 100k)].",
        ],
        strategy: "Sum BOTH tariff DWL triangles (b + d)",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "Under that same **$100/tonne sugar tariff** raising domestic supply from {{Q_1 = 30}} thousand tonnes to {{Q_3 = 45}} thousand tonnes, what is the gain in **domestic producer surplus**?",
        options: [
          "$4.50 million",
          "$3.00 million",
          "$3.75 million",
          "$2.25 million",
        ],
        answerIndex: 2,
        explanation:
          "Domestic producer surplus gain is the trapezoid a = 1/2 × (Q1 + Q3) × t = 1/2 × (30k + 45k) × $100 = 37.5k × $100 = $3.75 million. Taking the full rectangle Q3 × $100 ($4.50m) mistakenly includes the $0.75m production DWL triangle inside producer surplus.",
        hints: [
          "Domestic producer surplus gain is a trapezoid bounded by Q1 and Q3.",
          "Apply 1/2 × (Q1 + Q3) × t.",
        ],
        strategy: "Producer gain under a tariff is always a trapezoid, not a rectangle",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "p3-global-quantitative",
        question:
          "Suppose the government replaces that **$100/tonne sugar tariff** with an unauctioned **import quota of 55 thousand tonnes** where foreign exporters capture the resulting quota rent. How does the domestic economy's net welfare loss compare to the tariff?",
        options: [
          "Net domestic welfare loss shrinks to zero because no tariff is collected",
          "Net domestic welfare loss stays identical at $1.75 million",
          "Net domestic welfare loss falls by $1.00 million as consumption recovers",
          "Net domestic welfare loss rises by $5.50 million to $7.25 million",
        ],
        answerIndex: 3,
        explanation:
          "Because the domestic price still rises by $100/tonne, areas b ($0.75m) and d ($1.00m) remain deadweight losses. In addition, rectangle c ($5.50m) transfers to foreign exporters as quota rent instead of staying with the domestic government, lifting total domestic net welfare loss to $1.75m + $5.50m = $7.25 million.",
        hints: [
          "Compare who receives rectangle c ($5.50 million) under a tariff versus a foreign-held quota.",
          "Add the leaked quota rent c to the two deadweight loss triangles b + d.",
        ],
        strategy: "Tariff domestic welfare loss = b + d; foreign-rent quota = b + c + d",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "The exchange rate changes from **1 EUR = 1.25 USD** to **1 EUR = 1.00 USD**. What is the exact percentage **appreciation of the USD** against the EUR?",
        options: [
          "+25.0%",
          "+20.0%",
          "−20.0%",
          "+12.5%",
        ],
        answerIndex: 0,
        explanation:
          "Invert the quotes to express EUR per 1 USD: initially 1 USD = 1 / 1.25 = 0.80 EUR, and afterward 1 USD = 1 / 1.00 = 1.00 EUR. Thus %ΔUSD = [(1.00 − 0.80) / 0.80] × 100 = +25.0%. The 20.0% figure is the depreciation of the EUR, not the appreciation of the USD.",
        hints: [
          "Convert both quotes into EUR per 1 USD before taking the percentage change.",
          "Check [(1.25 / 1.00) − 1] × 100%.",
        ],
        strategy: "Invert the exchange rate before finding % change of the quote currency",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "A nation's Balance of Payments reports: **Trade in goods −$32 bn**, **Trade in services +$14 bn**, **Net primary income +$3 bn**, **Net secondary income −$5 bn**, **Capital account +$2 bn**, and **Net errors & omissions +$1 bn**. What is its **Financial Account** balance?",
        options: [
          "−$17 billion",
          "+$20 billion",
          "+$17 billion",
          "+$23 billion",
        ],
        answerIndex: 2,
        explanation:
          "Current Account = −32 + 14 + 3 − 5 = −$20 bn. Since CA + KA + FA + NEO = 0, we solve −20 + 2 + FA + 1 = 0, yielding FA = +$17 billion (a net financial inflow financing the current-account deficit). Ignoring KA and NEO gives the wrong +$20 bn figure.",
        hints: [
          "Sum all four Current Account components carefully with signs.",
          "Solve CA + KA + FA + NEO = 0 for FA.",
        ],
        strategy: "Use the complete BoP zero-sum identity including KA and NEO",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Predict",
        guideRef: "p3-global-quantitative",
        question:
          "Following a currency depreciation, a country's short-run elasticities are {{|PED_X| = 0.45}} and {{|PED_M| = 0.40}}, rising after 18 months to {{|PED_X| = 0.80}} and {{|PED_M| = 0.65}}. What does the Marshall–Lerner condition predict?",
        options: [
          "The trade balance improves immediately and then deteriorates after 18 months",
          "The trade balance improves immediately and continues improving monotonically",
          "The trade balance worsens permanently because each single elasticity stays below 1",
          "The trade balance worsens initially and then improves after 18 months (J-curve)",
        ],
        answerIndex: 3,
        explanation:
          "Marshall–Lerner tests the SUM |PEDx| + |PEDm| > 1. In the short run, 0.45 + 0.40 = 0.85 < 1 (fixed contracts keep trade volumes sticky while import bills jump), so the Current Account worsens. After 18 months, 0.80 + 0.65 = 1.45 > 1, so net exports improve — tracing out the J-curve.",
        hints: [
          "Check the sum |PEDx| + |PEDm| separately in the short run and after 18 months.",
          "Marshall–Lerner compares the sum against 1.0, not each elasticity individually.",
        ],
        strategy: "Evaluate |PEDx| + |PEDm| across both time horizons",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "Which approach to the compulsory **10-mark HL Paper 3 Policy Recommendation** is most closely aligned with reaching **Band 9–10**?",
        options: [
          "Listing four separate demand- and supply-side policies with brief general descriptions of each",
          "Committing to one primary policy anchored in stimulus data and earlier calculations, plus trade-off evaluation",
          "Importing three memorised real-world country examples from Paper 1 revision instead of using the tables",
          "Arguing that free markets self-correct so no government intervention should ever be recommended",
        ],
        answerIndex: 1,
        explanation:
          "Band 9–10 requires a decisive commitment to ONE coherent primary policy (optionally backed by one targeted complement), tightly justified using the unseen stimulus text, data tables, and prior Paper 3 calculations, paired with balanced trade-off evaluation. Shopping lists of four policies cap responses in Band 3–4.",
        hints: [
          "Recall the first two letters of D-A-T-E-C: Decide and Anchor.",
          "Paper 3 uses the stimulus text and your calculations — not external memorised Paper 1 examples.",
        ],
        strategy: "Apply D-A-T-E-C to distinguish Band 9–10 from Band 3–4",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "A Paper 3 stimulus describes a small economy with **95% debt-to-GDP**, **7.2% cost-push inflation**, **0.6% real growth**, and {{MPM = 0.42}}. Why would recommending a large debt-funded fiscal stimulus be poorly justified?",
        options: [
          "High MPM shrinks the domestic multiplier while high debt raises borrowing risks and extra AD fuels 7.2% inflation",
          "High MPM raises the spending multiplier above 5, causing uncontrollable deflation across domestic sectors",
          "Debt-funded fiscal stimulus directly shifts LRAS leftwards and eliminates all structural unemployment",
          "Cost-push inflation guarantees that fiscal multipliers are infinite whenever debt exceeds 90% of GDP",
        ],
        answerIndex: 0,
        explanation:
          "With MPM = 0.42 alone, k is strictly below 2.4 (likely closer to 1.2–1.5 once MPS and MPT are added), meaning fiscal stimulus leaks abroad and worsens the trade balance. Worse, 95% debt-to-GDP creates severe crowding-out/sovereign-yield risk, and expanding AD aggravates existing 7.2% inflation.",
        hints: [
          "Use all three numbers together: what does MPM = 0.42 do to k, what does 95% debt constrain, and what does 7.2% inflation warn against?",
          "Expansionary AD policies conflict directly with high existing inflation.",
        ],
        strategy: "Screen candidate policies against ALL stimulus constraints",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Recommend",
        guideRef: "p3-ten-mark-policy",
        question:
          "Earlier Paper 3 parts calculate fuel {{|PED| = 0.25}} and show low-income households spend **6.8%** of income on fuel versus **1.9%** for high-income households. Which recommendation best demonstrates **Band 9–10 synthesis** to cut carbon emissions?",
        options: [
          "Impose an immediate flat fuel tax with no transfers, arguing that |PED| = 0.25 guarantees massive short-run emission cuts",
          "Remove all fuel taxes permanently so household purchasing power rises and carbon emissions automatically fall",
          "Ban private cars overnight regardless of rural transport availability or administrative enforcement costs",
          "Pair a gradually rising carbon tax with recycled low-income rebates and public-transit subsidies to offset regressivity",
        ],
        answerIndex: 3,
        explanation:
          "Low |PED| = 0.25 means a standalone carbon tax cuts fuel use modestly in the short run while inflicting a heavily regressive burden (6.8% vs 1.9% income share). Pairing the Pigouvian tax with targeted low-income revenue recycling fixes equity, while public-transit investment raises long-run PED by expanding substitutes.",
        hints: [
          "Look for a policy that explicitly addresses BOTH |PED| = 0.25 and the 6.8% vs 1.9% regressive burden.",
          "Think of the 'C' in D-A-T-E-C: a complementary measure that neutralises the main limitation.",
        ],
        strategy: "Pair Pigouvian taxes with revenue recycling + substitute expansion",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Distinguish",
        guideRef: "p3-ten-mark-policy",
        question:
          "How does the use of evidence in **HL Paper 3's 10-mark Policy Recommendation** fundamentally differ from **Paper 1 Part (b)'s 15-mark essay**?",
        options: [
          "Paper 3 prohibits economic diagrams and theory, whereas Paper 1 prohibits any numerical references",
          "Paper 3 anchors justification in the unseen stimulus data and prior calculations, whereas Paper 1 requires external real-world examples",
          "Paper 3 awards full marks for balanced description without recommending a policy, whereas Paper 1 requires a single policy",
          "Paper 3 allows candidates to skip evaluation completely provided every earlier calculation was accurate",
        ],
        answerIndex: 1,
        explanation:
          "In Paper 1 Part (b), candidates must bring their own external real-world country/policy examples to unlock top bands. In HL Paper 3's 10-mark recommendation, examiners expect explicit synthesis of the provided text, data tables, and the candidate's own earlier quantitative answers — paired with rigorous theory and evaluation.",
        hints: [
          "Ask where the evidence comes from in Paper 1 (no stimulus) versus Paper 3 (full unseen data booklet).",
          "Both papers still require economic theory and evaluation, just anchored in different evidence sources.",
        ],
        strategy: "Never mix up Paper 1 external examples with Paper 3 stimulus synthesis",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "On a 10-mark Policy Question, a candidate recommends targeted vocational retraining for a country with **9.1% structural unemployment** and **Gini = 0.47**, accurately citing stimulus figures and explaining the rightward {{LRAS}} shift — but never discusses limitations, time lags, or opportunity costs. Which markband outcome is most likely?",
        options: [
          "Band 9–10 (top markband) because data integration and diagram theory are both completely accurate",
          "Band 1–2 (1–2 marks) because vocational retraining is never an appropriate policy for structural unemployment",
          "Band 5–6 because reaching Band 9–10 requires effective, balanced evaluation of policy trade-offs and constraints",
          "Band 0 because a single policy without four alternative options cannot receive any credit on Paper 3",
        ],
        answerIndex: 2,
        explanation:
          "Clear commitment, accurate stimulus anchoring, and solid LRAS transmission lift an answer into Band 5–6 (synthesis present but evaluation lacking balance), but the official Band 9–10 descriptor demands nuanced evaluation of limitations, stakeholder trade-offs, short- vs long-run lags, and assumptions. One-sided advocacy cannot reach top band.",
        hints: [
          "Check which D-A-T-E-C pillars the candidate hit (D, A, T) and which crucial pillars were omitted (E, C).",
          "In IB AO3 questions, strong analysis without evaluation caps out in the upper-middle band.",
        ],
        strategy: "Evaluation (E + C) is the gatekeeper from Band 5–6 to Band 9–10",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "Country K reports **Current Account = +$14 bn**, **Capital Account = $0 bn**, **Net FDI = −$4 bn**, **Net Portfolio Investment = −$5 bn**, and **Net Errors & Omissions = $0 bn**. What must its **official reserve assets** entry be, and what does it represent?",
        options: [
          "+$5 billion, representing a $5 billion accumulation of official foreign exchange reserves",
          "−$5 billion, representing a $5 billion accumulation of official foreign exchange reserves",
          "−$5 billion, representing a $5 billion drawdown and sale of official foreign exchange reserves",
          "+$14 billion, representing a $14 billion drawdown to offset the Current Account surplus",
        ],
        answerIndex: 1,
        explanation:
          "By the BoP identity CA + KA + FA + NEO = 0, we have 14 + 0 + (−4 − 5 + Reserves) + 0 = 0, so Reserves = −$5 billion. Under the IB credit/debit sign convention, buying (accumulating) foreign reserve assets is a financial outflow entered with a minus (−) sign, whereas selling (drawing down) reserves enters with a plus (+) sign. Treating reserve accumulation as +$5 billion reverses the sign convention.",
        hints: [
          "Solve CA + KA + (Net FDI + Net Portfolio + Official Reserves) + NEO = 0 for Official Reserves.",
          "Recall that accumulating foreign reserves is recorded as a debit (−), while selling reserves is a credit (+).",
        ],
        strategy: "Apply CA + KA + FA + NEO = 0 and remember reserve accumulation is minus (−)",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "Imported coffee faces a **$50/tonne tariff** raising domestic price from $300 to $350. Domestic supply expands from {{Q_1 = 20}} thousand to {{Q_3 = 30}} thousand tonnes, while domestic demand contracts from {{Q_2 = 100}} thousand to {{Q_4 = 80}} thousand tonnes. What is the **total loss in consumer surplus**?",
        options: [
          "$4.50 million",
          "$4.00 million",
          "$5.00 million",
          "$2.50 million",
        ],
        answerIndex: 0,
        explanation:
          "Consumer surplus falls by trapezoid a + b + c + d = 1/2 × (Q2 + Q4) × t = 1/2 × (100k + 80k) × $50 = 90k × $50 = $4.50 million. Checking all four components confirms PS gain ($1.25m) + Prod DWL ($0.25m) + Tariff revenue ($2.50m) + Cons DWL ($0.50m) = $4.50 million. Computing Q4 × $50 ($4.00m) omits consumption DWL, while Q2 × $50 ($5.00m) overstates the loss.",
        hints: [
          "Apply the consumer surplus loss trapezoid formula: 1/2 × (Q2 + Q4) × t.",
          "Cross-check your answer by summing areas a + b + c + d.",
        ],
        strategy: "Verify tariff CS loss via both 1/2(Q2 + Q4)t and a + b + c + d",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "A Japanese hospital imports a German MRI scanner priced at **€80,000**. Over the quarter, the exchange rate moves from **1 EUR = 160 JPY** to **1 EUR = 144 JPY**. How does the scanner's yen price change, and which currency appreciated?",
        options: [
          "Rises by ¥1.28 million because the EUR appreciated against the JPY",
          "Falls by ¥1.28 million because the EUR appreciated against the JPY",
          "Rises by ¥1.42 million because the JPY depreciated against the EUR",
          "Falls by ¥1.28 million because the JPY appreciated against the EUR",
        ],
        answerIndex: 3,
        explanation:
          "Initially the scanner costs €80,000 × 160 = ¥12.80 million; afterward it costs €80,000 × 144 = ¥11.52 million, a fall of ¥1.28 million. Because 1 EUR now buys fewer yen (144 instead of 160), the EUR depreciated and the JPY appreciated — making euro-priced imports cheaper in yen. Attributing the drop to EUR appreciation reverses which currency strengthened.",
        hints: [
          "Convert €80,000 into JPY at both 160 JPY/EUR and 144 JPY/EUR and compare.",
          "If 1 EUR buys fewer JPY than before, decide whether JPY became stronger or weaker.",
        ],
        strategy: "Write units on every forex conversion and check which currency buys more",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Recommend",
        guideRef: "p3-ten-mark-policy",
        question:
          "A Paper 3 stimulus reports a **−$18 bn Current Account deficit**, **7.4% inflation**, **3.8% unemployment**, short-run {{|PED_X| + |PED_M| = 0.78}}, and long-run {{|PED_X| + |PED_M| = 1.35}}. If you recommend **currency depreciation**, which complementary measure best neutralises its primary risk?",
        options: [
          "Large debt-funded fiscal stimulus to expand household spending on imported consumer goods immediately",
          "Targeted monetary restraint or supply-side bottleneck relief to contain imported inflation during the J-curve lag",
          "Imposing steep export taxes on domestic factories to prevent foreign export volumes from rising too quickly",
          "Replacing all stimulus references with three memorised historical case studies from Paper 1 revision",
        ],
        answerIndex: 1,
        explanation:
          "Currency depreciation raises imported raw-material and consumer prices, threatening to push 7.4% inflation even higher while the short-run elasticity sum (0.78 < 1) triggers a temporary J-curve worsening. Pairing depreciation with tighter monetary policy or cost-lowering supply-side bottleneck relief anchors inflation expectations so real competitiveness persists. Expanding fiscal demand would worsen both 7.4% inflation and the −$18 bn deficit.",
        hints: [
          "Identify the biggest macro constraint in the stimulus (7.4% inflation + 3.8% unemployment) that depreciation risks aggravating.",
          "Choose a complement aligned with the Tinbergen Principle that fixes that specific side effect.",
        ],
        strategy: "Match the complementary measure directly to the primary policy's biggest risk",
      },
      {
        id: "5-hl-paper3-policy-quant-m3-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "In earlier Paper 3 sub-parts, you calculated {{k = 2.5}} (from {{MPS = 0.15}}, {{MPT = 0.15}}, {{MPM = 0.10}}) and recommended a **$12 billion** public transit package to close a **$30 billion** deflationary gap. Which quantitative evaluation point adds the sharpest Band 9–10 insight?",
        options: [
          "If importing rail rolling stock lifts MPM from 0.10 to 0.30, k rises to 5.0 and overheats GDP by $30 billion",
          "Regardless of how much machinery is imported, a $12 billion public project always delivers the full $30 billion GDP gain",
          "If importing rail rolling stock lifts MPM from 0.10 to 0.30, k falls to 1.67 and GDP rises by $20 billion, leaving a $10 billion shortfall",
          "If importing rail rolling stock lifts MPM from 0.10 to 0.30, the Current Account shifts into surplus because imports expand GDP",
        ],
        answerIndex: 2,
        explanation:
          "Raising MPM from 0.10 to 0.30 lifts total marginal withdrawals from 0.40 to 0.60, shrinking the multiplier from 2.5 to 1 / 0.60 = 1.67. Consequently, the $12 billion injection expands Real GDP by only $12 bn × (5/3) = $20 billion, leaving a $10 billion unclosed gap — razor-sharp quantitative SLAP evaluation! Claiming higher MPM raises k reverses the leakage relationship.",
        hints: [
          "Recompute MPW = 0.15 + 0.15 + 0.30 and take its reciprocal k = 1 / MPW.",
          "Multiply the new multiplier by $12 billion and compare against the $30 billion deflationary gap.",
        ],
        strategy: "Run a quick parameter-sensitivity check (e.g. higher MPM) for Band 9–10 evaluation",
      },
    ],
  },

  // =========================================================================
  // PAPER 4: APPLIED MICRO, FIRM SCHEDULES & TAX-SUBSIDY GEOMETRY (20 MCQs)
  // answerIndex sequence: [2,0,3,1,0,2,1,3,2,0,3,1,1,3,0,2,0,3,1,2] -> 5,5,5,5
  // =========================================================================
  {
    id: "5-hl-paper3-policy-quant-m4",
    title: "MCQ Paper 4: Applied Micro, Firm Schedules & Tax-Subsidy Geometry",
    level: "HL",
    questions: [
      {
        id: "5-hl-paper3-policy-quant-m4-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A linear market is described by {{Q_d = 360 - 9P}} and {{Q_s = -45 + 9P}}. What are the vertical (price) intercepts of demand ({{P_{max}}}) and supply ({{P_{min}}})?",
        options: [
          "Pmax = $360 and Pmin = −$45",
          "Pmax = $45 and Pmin = $9",
          "Pmax = $40 and Pmin = $5",
          "Pmax = $40 and Pmin = −$5",
        ],
        answerIndex: 2,
        explanation:
          "Vertical price intercepts occur where Q = 0. Setting 360 − 9P = 0 yields Pmax = 360 / 9 = $40, and setting −45 + 9P = 0 yields 9P = 45, so Pmin = $5. Reading the constants ($360 and −$45) gives horizontal quantity intercepts instead, while keeping a negative sign (−$5) ignores moving −45 across the equals sign.",
        hints: [
          "Set Qd = 0 to solve for Pmax = a / b, and set Qs = 0 to solve for Pmin = −c / d.",
          "Check both intercepts by plugging them back into Qd and Qs to confirm Q = 0.",
        ],
        strategy: "Always set Q = 0 to locate vertical price intercepts before computing surplus",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "Linear demand is {{Q_d = 120 - 3P}} and linear supply is {{Q_s = -40 + 5P}}. What is **total social surplus** (consumer surplus plus producer surplus) at free-market equilibrium?",
        options: [
          "$960",
          "$600",
          "$1,920",
          "$1,200",
        ],
        answerIndex: 0,
        explanation:
          "Equating 120 − 3P = −40 + 5P gives 8P = 160, so Pe = $20 and Qe = 60 units. Demand intercept Pmax = 120 / 3 = $40 and supply intercept Pmin = 40 / 5 = $8. Thus CS = 1/2 × 60 × (40 − 20) = $600 and PS = 1/2 × 60 × (20 − 8) = $360, giving total social surplus = $960 (or 1/2 × 60 × [40 − 8]). Omitting the 1/2 produces $1,920, while assuming Pmin = $0 inflates the total to $1,200.",
        hints: [
          "Solve for Pe and Qe first, then find Pmax = a / b and Pmin = −c / d.",
          "Add CS = 1/2 × Qe × (Pmax − Pe) and PS = 1/2 × Qe × (Pe − Pmin).",
        ],
        strategy: "Total social surplus (when c < 0) equals 1/2 × Qe × (Pmax − Pmin)",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Derive",
        guideRef: "p3-micro-quantitative",
        question:
          "Before government intervention, supply for home solar batteries is {{Q_s = -15 + 4P}}. The government grants a **$7 per-unit subsidy** to installers. What is the post-subsidy supply equation {{Q_s'}}?",
        options: [
          "Qs' = −8 + 4P",
          "Qs' = −43 + 4P",
          "Qs' = −22 + 4P",
          "Qs' = 13 + 4P",
        ],
        answerIndex: 3,
        explanation:
          "Under a $7 per-unit subsidy, installers receive (P + 7) per unit sold. Substituting (P + 7) for P gives Qs' = −15 + 4(P + 7) = −15 + 4P + 28 = 13 + 4P. Adding 7 directly to −15 gives the wrong −8 + 4P equation, while substituting (P − 7) applies a tax shift instead of a subsidy shift.",
        hints: [
          "For a per-unit subsidy s, producers earn (P + s) per unit, so replace P with (P + 7).",
          "Expand −15 + 4(P + 7) carefully and combine the constant terms.",
        ],
        strategy: "Subsidy shifts supply in the P-direction: replace P with (P + s)",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A market has {{Q_d = 210 - 5P}} and {{Q_s = -30 + 3P}} (pre-tax {{P_e = $30}}, {{Q_e = 60}}). If the government levies an **$8 per-unit specific tax** on producers, what are the **producer tax burden** and **total government tax revenue**?",
        options: [
          "Producer burden = $135; Total revenue = $360",
          "Producer burden = $225; Total revenue = $360",
          "Producer burden = $300; Total revenue = $480",
          "Producer burden = $180; Total revenue = $360",
        ],
        answerIndex: 1,
        explanation:
          "Post-tax supply is Qs' = −30 + 3(P − 8) = −54 + 3P. Solving 210 − 5Pc = −54 + 3Pc yields 8Pc = 264, so Pc = $33, Pp = $25, and Qt = 210 − 5(33) = 45 units. Producers suffer a $5 price drop ($30 − $25) across 45 units, paying $225, while total government revenue is $8 × 45 = $360. Choosing $135 reports the consumers' share ($3 × 45), and using Qe = 60 inflates revenue to $480.",
        hints: [
          "Find post-tax Pc, Pp = Pc − 8, and Qt using Qs' = −30 + 3(P − 8).",
          "Producer tax burden is (Pe − Pp) × Qt; total revenue is $8 × Qt.",
        ],
        strategy: "Check that Consumer burden + Producer burden = Total tax revenue",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "Demand is {{Q_d = 100 - 2P}} and supply is {{Q_s = -20 + 2P}} (pre-tax {{P_e = $30}}, {{Q_e = 40}}). The government imposes a **$10 specific indirect tax**, shifting equilibrium to {{P_c = $35}} and {{Q_t = 30}}. By how much does **consumer surplus** change?",
        options: [
          "Consumer surplus falls by $175 (from $400 to $225)",
          "Consumer surplus falls by $150 (from $400 to $250)",
          "Consumer surplus falls by $200 (from $400 to $200)",
          "Consumer surplus falls by $350 (from $400 to $50)",
        ],
        answerIndex: 0,
        explanation:
          "Demand intercepts Pmax = 100 / 2 = $50. Pre-tax CS = 1/2 × 40 × (50 − 30) = $400, and post-tax CS = 1/2 × 30 × (50 − 35) = $225, so CS falls by $175 (confirming trapezoid 1/2 × [40 + 30] × $5 = $175). Subtracting only the $150 consumer tax rectangle (30 × $5) omits the $25 consumer deadweight-loss triangle.",
        hints: [
          "Find Pmax = 100 / 2 = $50, then compute both pre-tax CS and post-tax CS triangles.",
          "Notice ΔCS equals consumer tax burden ($150) PLUS consumer deadweight loss ($25).",
        ],
        strategy: "Compute pre- and post-tax CS triangles separately and cross-check via trapezoid",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A market has {{Q_d = 130 - 2P}} and {{Q_s = 10 + 4P}} (pre-subsidy {{P_e = $20}}, {{Q_e = 90}}). After a **$6 per-unit subsidy**, equilibrium moves to {{P_c = $16}}, {{P_p = $22}}, and {{Q_{sub} = 98}}. What is **post-subsidy producer surplus**?",
        options: [
          "$1,078",
          "$864",
          "$1,188",
          "$1,000",
        ],
        answerIndex: 2,
        explanation:
          "Because the original supply equation Qs = 10 + 4P has a positive horizontal intercept c = 10 at P = 0, producer surplus is a trapezoid. After the subsidy, firms sell Qsub = 98 units at effective price Pp = $22, giving post-subsidy PS = 1/2 × (10 + 98) × $22 = 54 × 22 = $1,188. Using triangle formula 1/2 × 98 × 22 misses the base rectangle and gives $1,078, while using Pc ($16) gives $864.",
        hints: [
          "Check the sign of c = +10 in Qs = 10 + 4P: producer surplus is a trapezoid, not a triangle!",
          "Evaluate 1/2 × (c + Qsub) × Pp using producer price Pp = $22.",
        ],
        strategy: "When c > 0, apply trapezoid PS = 1/2 × (c + Q) × Pp",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "p3-micro-quantitative",
        question:
          "In a market with {{Q_d = 180 - 3P}} and {{Q_s = -20 + 7P}} (pre-tax {{P_e = $20}}, {{Q_e = 120}}), a specific indirect tax raises the consumer price to **$27**. What per-unit tax {{t}} was imposed, and what net price {{P_p}} do producers keep?",
        options: [
          "t = $7 and Pp = $20",
          "t = $10 and Pp = $17",
          "t = $14 and Pp = $13",
          "t = $23.33 and Pp = $3.67",
        ],
        answerIndex: 1,
        explanation:
          "At Pc = $27, quantity demanded falls to Qt = 180 − 3(27) = 99 units. Plugging Qt = 99 into original supply −20 + 7Pp = 99 gives 7Pp = 119, so Pp = $17 and the tax wedge is t = Pc − Pp = $27 − $17 = $10 (confirming consumer share d / [b + d] = 7 / 10 = $7 / $10). Assuming t = $7 mistakenly supposes consumers bear 100% of the tax.",
        hints: [
          "Plug Pc = $27 into Qd to find post-tax quantity Qt, then solve Qs(Pp) = Qt for Pp.",
          "Alternatively, use the linear incidence ratio ΔPc = [d / (b + d)] × t.",
        ],
        strategy: "Work backwards from Pc → Qt → Pp to find the vertical tax wedge t = Pc − Pp",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "An eco-resort finds that when average regional household income rises from **$50,000 to $55,000**, annual bookings increase from **400 nights to 472 nights**. What is the **YED** and good classification?",
        options: [
          "YED = +0.56 (normal necessity good)",
          "YED = −1.80 (inferior good)",
          "YED = +1.52 (normal luxury good)",
          "YED = +1.80 (normal luxury good)",
        ],
        answerIndex: 3,
        explanation:
          "%ΔY = ($5,000 / $50,000) × 100 = +10.0% and %ΔQd = (72 / 400) × 100 = +18.0%, giving YED = +18.0% / +10.0% = +1.80. Because YED > +1, eco-resort stays are income elastic (a normal luxury good). Inverting the formula (%ΔY / %ΔQd) gives the 0.56 necessity trap, while dividing by final quantities produces 1.52.",
        hints: [
          "Compute %ΔQd using initial bookings (400) and %ΔY using initial income ($50,000).",
          "Keep the sign on YED: YED > +1 classifies the service as a normal luxury good.",
        ],
        strategy: "YED = %ΔQd / %ΔY with initial values as base; > 1 indicates a luxury",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A commuter ferry operator raises its fare from **$8 to $10**, and daily passengers fall from **1,000 to 900**. What are the **price elasticity of demand magnitude (|PED|)** and the change in daily total revenue?",
        options: [
          "|PED| = 2.50 and total revenue increases by $1,000",
          "|PED| = 0.40 and total revenue decreases by $1,000",
          "|PED| = 0.40 and total revenue increases by $1,000",
          "|PED| = 0.50 and total revenue increases by $800",
        ],
        answerIndex: 2,
        explanation:
          "%ΔQd = (−100 / 1,000) × 100 = −10% and %ΔP = (+2 / 8) × 100 = +25%, yielding |PED| = 10% / 25% = 0.40 (price inelastic). Because demand is inelastic, raising price lifts total revenue: TR1 = $8 × 1,000 = $8,000 while TR2 = $10 × 900 = $9,000 (+$1,000). Inverting the ratio yields the elastic 2.50 error.",
        hints: [
          "Calculate %ΔQd (−10%) and %ΔP (+25%) from their initial figures before dividing.",
          "Verify direction via direct multiplication: $8 × 1,000 versus $10 × 900.",
        ],
        strategy: "Price-inelastic demand (|PED| < 1) moves price and total revenue in the same direction",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "p3-micro-quantitative",
        question:
          "During an off-peak month, a ceramic studio's best positive output yields **total revenue {{TR = $1,100}}**, **total variable cost {{TVC = $1,300}}**, and **total fixed cost {{TFC = $500}}**. What is its loss-minimising **short-run action**?",
        options: [
          "Shut down temporarily to cap its monthly loss at $500 instead of losing $700 by operating",
          "Continue operating because $1,100 of sales revenue still helps cover part of its $500 fixed rent",
          "Shut down temporarily so that its total short-run economic loss falls immediately to $0",
          "Continue operating because its short-run operating loss is only $200 compared with $500 shut down",
        ],
        answerIndex: 0,
        explanation:
          "Because TR ($1,100) is strictly less than TVC ($1,300) — equivalently P < AVC — staying open fails to cover variable inputs by $200 and still incurs $500 of fixed costs, losing $700 in total ($1,100 − $1,800). Shutting down temporarily brings variable cost to $0 and limits the loss strictly to unavoidable fixed costs ($500), saving $200. Believing shut-down produces a $0 loss forgets that fixed costs are sunk in the short run.",
        hints: [
          "Test the short-run shut-down condition by comparing TR ($1,100) directly against TVC ($1,300).",
          "Compare total operating loss (TR − TVC − TFC) against the shut-down loss (−TFC).",
        ],
        strategy: "Shut down immediately in the short run whenever TR < TVC (P < AVC)",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A monopolistically competitive café has daily fixed costs of **$300** and constant {{MC = AVC = $4}} per latte. If it sells **150 lattes per day** and earns exactly **normal profit** ({{AR = AC}}), what price does it charge per latte?",
        options: [
          "$4.00",
          "$2.00",
          "$8.00",
          "$6.00",
        ],
        answerIndex: 3,
        explanation:
          "Total daily cost is TC = TFC + TVC = $300 + ($4 × 150) = $900, giving AC = $900 / 150 = $6.00 per latte (equivalently AFC $2 + AVC $4 = $6). Normal profit occurs when total revenue equals total economic cost (P = AR = AC = $6.00). Charging $4.00 covers only variable cost and loses $300 of fixed costs.",
        hints: [
          "Calculate total cost TC = TFC + (AVC × Q), then divide by Q = 150 to obtain AC.",
          "Recall that normal profit (zero abnormal economic profit) occurs when P = AR = AC.",
        ],
        strategy: "Normal profit means AR = AC (covering both fixed and variable costs)",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A regional water utility faces inverse demand {{P = 80 - 2Q}} (so {{MR = 80 - 4Q}}), fixed costs of **$100**, and constant marginal cost {{MC = $16}}. What are its **profit-maximising output {{Q^*}}** and **abnormal profit**?",
        options: [
          "Q* = 16 units and abnormal profit = $512",
          "Q* = 16 units and abnormal profit = $412",
          "Q* = 32 units and abnormal profit = −$100",
          "Q* = 20 units and abnormal profit = $380",
        ],
        answerIndex: 1,
        explanation:
          "Profit maximisation requires MR = MC: 80 − 4Q = 16 gives 4Q = 64, so Q* = 16 units and price P* = 80 − 2(16) = $48. Total revenue is $48 × 16 = $768 and total cost is TFC + MC × Q = $100 + $16(16) = $356, leaving abnormal profit = $768 − $356 = $412. Subtracting MC instead of AC omits the $100 fixed cost ($512 trap), while Q = 32 sets P = MC.",
        hints: [
          "Set MR = MC (80 − 4Q = 16) to find Q*, then substitute Q* into demand to find P*.",
          "Include the $100 fixed cost inside TC = 100 + 16Q* before computing TR − TC.",
        ],
        strategy: "Never ignore fixed costs when computing monopoly abnormal profit (TR − TC)",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A software monopolist faces inverse demand {{P = 120 - 4Q}} (so {{MR = 120 - 8Q}}) and constant {{MC = AC = $24}}. How much **economic profit is sacrificed** if managers shift from profit maximisation ({{MC = MR}}) to revenue maximisation ({{MR = 0}})?",
        options: [
          "$0, because revenue maximisation always earns the exact same profit as MC = MR",
          "$36, as economic profit drops from $576 at Q = 12 down to $540 at Q = 15",
          "$72, as economic profit drops from $576 at Q = 12 down to $504 at Q = 24",
          "$144, as economic profit drops from $576 at Q = 12 down to $432 at Q = 15",
        ],
        answerIndex: 1,
        explanation:
          "At MC = MR (120 − 8Q = 24), Q = 12, P = $72, and Profit = ($72 − $24) × 12 = $576. At revenue maximisation (MR = 120 − 8Q = 0), Q = 15, P = $60, TR peaks at $900, and Profit = ($60 − $24) × 15 = $540 — a profit trade-off of $36 for 3 extra units of market share. Setting P = MC (Q = 24) yields zero profit rather than $504.",
        hints: [
          "Solve MR = MC for profit-maximising output and compute (P − AC) × Q.",
          "Solve MR = 0 for revenue-maximising output, compute profit there, and subtract the two profits.",
        ],
        strategy: "Quantify the profit-vs-market-share trade-off by evaluating both MC = MR and MR = 0",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Derive",
        guideRef: "p3-micro-quantitative",
        question:
          "Pre-tax supply is {{Q_s = -20 + 5P}}. Instead of a specific tax, the government levies a **25% ad valorem tax** on producers' net price so {{P_p = P_c / 1.25 = 0.8P_c}}. What is the post-tax supply equation {{Q_s'}} in terms of consumer price {{P}}?",
        options: [
          "Qs' = −20 + 6.25P",
          "Qs' = −25 + 5P",
          "Qs' = −16 + 4P",
          "Qs' = −20 + 4P",
        ],
        answerIndex: 3,
        explanation:
          "Because producers retain 0.8P out of every consumer price P, substitute 0.8P directly for P inside supply: Qs' = −20 + 5(0.8P) = −20 + 4P. Notice an ad valorem tax pivots supply steeper (changing slope coefficient d from 5 to 4 while keeping constant −20 intact). Multiplying −20 by 0.8 gives the −16 + 4P trap, and multiplying P by 1.25 shifts supply the wrong way.",
        hints: [
          "Replace only the variable P with P / (1 + 0.25) = 0.8P inside Qs = −20 + 5P.",
          "Do not multiply the constant term (−20) by 0.8.",
        ],
        strategy: "Ad valorem tax τ substitutes P / (1 + τ) for P, pivoting supply steeper",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "A market has {{Q_d = 140 - 2P}} and {{Q_s = -10 + 3P}} (equilibrium {{P_e = $30}}, {{Q_e = 80}}). Authorities impose a binding **price ceiling of $20**. Assuming efficient rationing to highest-value buyers, what is the **deadweight welfare loss**?",
        options: [
          "$375",
          "$750",
          "$150",
          "$225",
        ],
        answerIndex: 0,
        explanation:
          "At the $20 ceiling, quantity traded is capped by supply at Qs = −10 + 3(20) = 50 units (30 units below Qe = 80). Along demand, willingness to pay for the 50th unit is 50 = 140 − 2Pd, so Pd = $45, giving a vertical marginal-benefit minus marginal-cost wedge of $45 − $20 = $25. Thus DWL = 1/2 × $25 × 30 = $375. Using only (Pe − Pceil) = $10 gives $150 (producer DWL alone), while forgetting 1/2 doubles DWL to $750.",
        hints: [
          "Find Qs at the $20 ceiling, then plug that Q into demand to find buyers' marginal willingness to pay Pd.",
          "Compute the full DWL triangle 1/2 × (Pd − Pceil) × (Qe − Qs).",
        ],
        strategy: "Price-ceiling DWL spans BOTH above and below Pe: height = Pd(Qs) − Pceil",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-micro-quantitative",
        question:
          "Chemical production generates a constant **marginal external cost of $12 per unit**, causing free-market output ({{Q_m = 90}}) to exceed socially optimal output ({{Q_{opt} = 70}}). How does net social welfare change when a **$12 Pigouvian tax** restores {{Q_{opt} = 70}}?",
        options: [
          "Net social welfare falls by $120 because every indirect tax imposes deadweight welfare loss",
          "Net social welfare rises by $240 because total external damage is a rectangle of $12 × 20 units",
          "Net social welfare rises by $120 as the tax eliminates the overproduction welfare-loss triangle",
          "Net social welfare stays unchanged because tax revenue merely transfers surplus to the state",
        ],
        answerIndex: 2,
        explanation:
          "Between Qopt = 70 and Qm = 90, marginal social cost exceeds marginal social benefit by a vertical distance rising from $0 at Q = 70 to $12 at Q = 90, creating an initial externality welfare-loss triangle of 1/2 × $12 × (90 − 70) = $120. Internalising the $12 externality shrinks output to 70 and eliminates that $120 loss (raising net social welfare by $120). Treating the loss as a $240 rectangle forgets the 1/2 triangle geometry.",
        hints: [
          "Recall that under a negative production externality, overproduction creates a welfare-loss triangle between Qopt and Qm.",
          "Compute 1/2 × MEC × (Qm − Qopt) and note whether removing overproduction raises or lowers welfare.",
        ],
        strategy: "A Pigouvian tax equal to MEC eliminates the externality triangle 1/2 × MEC × ΔQ",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Recommend",
        guideRef: "p3-ten-mark-policy",
        question:
          "Micro Paper 3 calculations show sugary drinks have {{|PED| = 0.35}}, cross-price elasticity with bottled water is {{+0.15}}, and low-income families buy **60%** of total volume. Which opening recommendation best applies D-A-T-E-C's **Decide + Anchor** pillars?",
        options: [
          "Commit to a tiered specific sugar tax incentivising reformulation, paired with low-income nutrition vouchers anchored in |PED| = 0.35 and 60% share",
          "List five equal policies—sugar taxes, ad bans, price ceilings, tariffs, and subsidies—without selecting any single primary measure",
          "Recommend an uncompensated flat sugar tax, claiming |PED| = 0.35 guarantees consumers will immediately slash sugary drink volume by 80%",
          "Recommend a binding price ceiling on sugary drinks so low-income households can purchase larger volumes at reduced prices",
        ],
        answerIndex: 0,
        explanation:
          "Band 9–10 demands committing upfront to ONE coherent primary instrument anchored in the exact stimulus data: because |PED| = 0.35 is highly inelastic and low-income families buy 60% of volume, a tiered manufacturer levy encourages sugar reformulation while targeted vouchers offset regressivity. Listing five equal tools caps marks in Band 3–4, and claiming |PED| = 0.35 yields an 80% drop contradicts inelastic demand.",
        hints: [
          "Check which option commits to ONE primary policy while explicitly addressing both |PED| = 0.35 and the 60% low-income share.",
          "Avoid shopping lists and verify that elasticity logic matches |PED| < 1.",
        ],
        strategy: "Anchor your single primary recommendation directly in calculated elasticity and equity data",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "On a 10-mark Paper 3 recommendation advocating a specific carbon tax on domestic cement factories, which evaluation point best applies the **Assumptions & Measurement (A in SLAP)** criterion?",
        options: [
          "Cement producers operate under perfect competition, so buyers can never bear any portion of an indirect tax",
          "Imposing a specific carbon tax shifts cement supply rightwards and steadily reduces retail construction prices",
          "Carbon taxes collect zero fiscal revenue whenever short-run demand for cement is relatively price inelastic",
          "Measuring the exact monetary marginal external cost per tonne suffers from information failure, risking under-correction or excess DWL",
        ],
        answerIndex: 3,
        explanation:
          "Setting an optimal Pigouvian tax assumes authorities know the precise dollar value of marginal external damage per tonne of CO2. In practice, severe information failure makes exact valuation uncertain — setting the tax too low leaves residual overproduction, whereas setting it too high over-contracts output and creates avoidable deadweight loss. Inelastic demand actually generates larger (not zero) tax revenue.",
        hints: [
          "Think about the key real-world informational assumption required to set a Pigouvian tax exactly equal to MEC.",
          "Eliminate statements that violate basic supply-shift or elasticity-revenue theory.",
        ],
        strategy: "Challenge informational and elasticity assumptions explicitly under SLAP evaluation",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "Earlier Paper 3 parts show a regional rail utility has falling {{AC}} ({{MC < AC}}) across market demand and earns **$480k/day** abnormal profit at {{MC = MR}}. Why might a Band 9–10 Policy Recommendation favour **fair-return pricing ({{P = AC}})** over **marginal-cost pricing ({{P = MC}})**?",
        options: [
          "Because P = AC maximises abnormal monopoly profit whereas P = MC forces immediate market exit",
          "Because P = MC causes permanent losses where MC < AC, requiring ongoing taxpayer subsidies, whereas P = AC expands output while staying financially self-sustaining",
          "Because P = AC achieves full allocative efficiency (P = MC) with zero deadweight loss even under falling average costs",
          "Because natural monopolies always produce where MC lies above AC, making P = AC strictly cheaper than P = MC",
        ],
        answerIndex: 1,
        explanation:
          "In a natural monopoly with economies of scale, MC lies strictly below AC across relevant output. Enforcing allocatively efficient P = MC pushes price below AC, inflicting perpetual operating losses that require distorting taxpayer subsidies with opportunity cost. Fair-return regulation (P = AC) eliminates abnormal profit, substantially expands ridership beyond MC = MR, and keeps the utility self-financing (though leaving a small residual DWL).",
        hints: [
          "Check what happens to economic profit (AR − AC) × Q when a regulator forces P = MC in a region where MC < AC.",
          "Compare the fiscal constraint of ongoing subsidies against normal profit at P = AC.",
        ],
        strategy: "Weigh allocative efficiency against fiscal sustainability when regulating natural monopolies",
      },
      {
        id: "5-hl-paper3-policy-quant-m4-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "Stimulus calculations show a proposed rent ceiling would create a **30,000-unit housing shortage**, while short-run housing supply has {{PES = 0.25}}. Why does briefly contrasting **rent ceilings** against **social-housing construction** strengthen a Band 9–10 recommendation?",
        options: [
          "It signals examiners that recommending both a strict rent freeze and a housing tax together automatically earns full marks",
          "It proves that binding rent ceilings permanently eliminate housing shortages whenever short-run PES sits below 1.0",
          "It justifies why expanding supply resolves the root 30,000-unit shortage rather than worsening rationing and parallel markets, without diluting commitment",
          "It eliminates the need to evaluate construction time lags, fiscal costs, or stakeholder trade-offs of public housing",
        ],
        answerIndex: 2,
        explanation:
          "Top-band Paper 3 synthesis requires showing not only how your recommended policy works, but why it outperforms the obvious competing option in the stimulus data. Two crisp sentences showing that a rent ceiling locks in a 30,000-unit shortage and black-market rationing sharpens the case for targeted supply expansion while keeping commitment squarely on ONE primary policy (and still requiring SLAP evaluation of construction lags and fiscal cost).",
        hints: [
          "Recall how rejecting a mismatched alternative in 2–3 sentences elevates synthesis without turning into a shopping list.",
          "Check whether rejecting an alternative removes the requirement to evaluate your own policy's limitations.",
        ],
        strategy: "Contrast your primary policy briefly against a flawed alternative to sharpen synthesis",
      },
    ],
  },

  // =========================================================================
  // PAPER 5: MACRO DEFLATORS, TAX SYSTEMS & MULTIPLIER DYNAMICS (20 MCQs)
  // answerIndex sequence: [1,3,0,2,3,1,2,0,1,3,0,2,2,0,1,3,3,1,2,0] -> 5,5,5,5
  // =========================================================================
  {
    id: "5-hl-paper3-policy-quant-m5",
    title: "MCQ Paper 5: Macro Deflators, Tax Systems & Multiplier Dynamics",
    level: "HL",
    questions: [
      {
        id: "5-hl-paper3-policy-quant-m5-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "Country M records Real GDP of **$450 billion** and a GDP deflator of **112** (base year = 100). What is Country M's **Nominal GDP** in current dollars?",
        options: [
          "$401.8 billion",
          "$504.0 billion",
          "$462.0 billion",
          "$562.0 billion",
        ],
        answerIndex: 1,
        explanation:
          "Rearranging Real GDP = (Nominal GDP / GDP Deflator) × 100 gives Nominal GDP = Real GDP × (Deflator / 100) = $450 bn × 1.12 = $504.0 billion. Dividing by 1.12 yields $401.8 billion (mistakenly deflating a figure that is already real), while adding 12 directly gives the $462.0 billion trap.",
        hints: [
          "Rearrange Real GDP = (Nominal GDP / Deflator) × 100 to isolate Nominal GDP.",
          "Because the deflator is above 100, Nominal GDP must exceed Real GDP ($450 billion).",
        ],
        strategy: "Check direction: when Deflator > 100, Nominal GDP > Real GDP",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "A nation has a working-age population of **25.0 million**, a labour-force participation rate (LFPR) of **64.0%**, and **15.2 million** employed workers. How many workers are **unemployed**, and what is the **unemployment rate**?",
        options: [
          "0.8 million unemployed; unemployment rate = 3.2%",
          "9.8 million unemployed; unemployment rate = 39.2%",
          "0.8 million unemployed; unemployment rate = 5.3%",
          "0.8 million unemployed; unemployment rate = 5.0%",
        ],
        answerIndex: 3,
        explanation:
          "First find the Labour Force = 64.0% × 25.0 million = 16.0 million. Unemployed = Labour Force − Employed = 16.0 − 15.2 = 0.8 million, giving Unemployment rate = (0.8 / 16.0) × 100 = 5.0%. Dividing 0.8 by the 25.0m working-age population causes the 3.2% error, and dividing by 15.2m employed gives 5.3%.",
        hints: [
          "Multiply Working-Age Population (25.0m) by LFPR (0.64) to get the Labour Force.",
          "Subtract Employed (15.2m) from the Labour Force to get Unemployed, then divide by the Labour Force.",
        ],
        strategy: "Always recover Labour Force from LFPR before computing the unemployment rate",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "An economy's Consumer Price Index (CPI) falls from **120.0** in 2024 to **117.6** in 2025. What is the **annual rate of price-level change** in 2025?",
        options: [
          "−2.0% (2.0% deflation)",
          "−2.4% (2.4% deflation)",
          "−2.04% (2.04% deflation)",
          "+17.6% (17.6% inflation)",
        ],
        answerIndex: 0,
        explanation:
          "Annual price-level change = [(117.6 − 120.0) / 120.0] × 100 = (−2.4 / 120.0) × 100 = −2.0% (2.0% deflation). Subtracting index points directly (117.6 − 120.0 = −2.4%) forgets to divide by the initial 120.0 CPI, while dividing by 117.6 produces −2.04%.",
        hints: [
          "Apply [(CPI2 − CPI1) / CPI1] × 100% using 120.0 as the initial denominator.",
          "A negative percentage change indicates deflation (falling average price level).",
        ],
        strategy: "Divide CPI change by starting CPI whether prices rise or fall",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "A weighted CPI basket comprises **Food (weight 0.30, index 110)**, **Housing (weight 0.50, index unknown)**, and **Transport (weight 0.20, index 125)**. If the overall weighted CPI equals **115.0**, what is the **Housing index**?",
        options: [
          "110.0",
          "117.5",
          "114.0",
          "115.0",
        ],
        answerIndex: 2,
        explanation:
          "Set up the weighted CPI equation: 0.30(110) + 0.50(H) + 0.20(125) = 115.0. Simplifying gives 33.0 + 0.50H + 25.0 = 115.0, so 0.50H = 57.0 and H = 114.0. Taking the simple midpoint of Food and Transport (117.5) ignores both the overall CPI target and the 0.50 Housing weight.",
        hints: [
          "Write 0.30(110) + 0.50(H) + 0.20(125) = 115.0.",
          "Subtract 33.0 and 25.0 from 115.0, then divide by 0.50.",
        ],
        strategy: "Use sum(w_i × I_i) = CPI to solve backwards for any missing category index",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "Under a progressive tax schedule (**$0–$12,000 at 0%**, **$12,001–$42,000 at 15%**, **$42,001–$82,000 at 25%**, **above $82,000 at 40%**), a promotion raises an engineer's annual salary from **$72,000 to $92,000**. How much **additional income tax** is paid on this **$20,000 raise**, and what is the effective tax rate on the raise?",
        options: [
          "Additional tax = $8,000 (40.0% of the raise)",
          "Additional tax = $5,000 (25.0% of the raise)",
          "Additional tax = $17,500 (87.5% of the raise)",
          "Additional tax = $6,500 (32.5% of the raise)",
        ],
        answerIndex: 3,
        explanation:
          "Only the extra dollars inside each bracket are taxed at that bracket's rate: the first $10,000 of the raise ($72,001 to $82,000) is taxed at 25% ($2,500), and the remaining $10,000 ($82,001 to $92,000) is taxed at 40% ($4,000). Total extra tax = $6,500, or ($6,500 / $20,000) × 100 = 32.5% of the raise. Charging 40% across the entire $20,000 ($8,000) forgets the $10,000 room left in the 25% band, while $17,500 (87.5% of the raise) has no basis in bracket arithmetic, since entering a higher bracket never raises the tax on income already taxed in lower bands.",
        hints: [
          "Split the $20,000 raise at the $82,000 bracket boundary: $10,000 stays in the 25% band and $10,000 enters the 40% band.",
          "Sum the extra tax from both slices, then divide by $20,000 to get the effective rate on the raise.",
        ],
        strategy: "Crossing a progressive bracket boundary raises tax ONLY on dollars above the threshold",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "A teacher earns **$50,000** gross income, pays **$6,000** in personal income tax, and spends **$35,000** (pre-tax) on consumption subject to an **8% GST**. What is the teacher's **combined direct and indirect tax burden** as a percentage of gross income?",
        options: [
          "20.0%",
          "17.6%",
          "12.0%",
          "19.04%",
        ],
        answerIndex: 1,
        explanation:
          "Indirect GST paid is 8% × $35,000 = $2,800. Adding direct income tax ($6,000) gives combined tax paid = $8,800, which represents ($8,800 / $50,000) × 100 = 17.6% of gross income. Simply adding 12% ATR + 8% GST = 20.0% falsely assumes 100% of gross income was spent on taxed items, while applying 8% to all $44,000 disposable income gives 19.04%.",
        hints: [
          "Calculate GST paid in dollars (8% of the $35,000 actually spent on taxed goods) and add $6,000 income tax.",
          "Divide combined total tax paid by gross income ($50,000) and multiply by 100.",
        ],
        strategy: "Never add statutory indirect tax rates directly to ATR — sum tax dollars first",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Determine",
        guideRef: "p3-macro-quantitative",
        question:
          "Taxpayer 1 earns **$30,000** and pays **$4,500** in income tax; Taxpayer 2 earns **$90,000** and pays **$13,500** in income tax. How is this tax system classified?",
        options: [
          "Progressive, because Taxpayer 2 pays $9,000 more in total tax dollars than Taxpayer 1",
          "Regressive, because Taxpayer 2 keeps $76,500 after tax compared with $25,500 for Taxpayer 1",
          "Proportional, because both taxpayers pay an identical 15.0% average tax rate on gross income",
          "Progressive, because Taxpayer 2's total tax bill triples whenever gross income triples",
        ],
        answerIndex: 2,
        explanation:
          "Tax classification depends on how the average tax rate (ATR) changes as income rises. Taxpayer 1 pays ($4,500 / $30,000) × 100 = 15.0% and Taxpayer 2 pays ($13,500 / $90,000) × 100 = 15.0%. Because ATR stays constant across income levels, the system is proportional (flat). Judging by absolute tax dollars paid ($13,500 vs $4,500) is a classic exam trap.",
        hints: [
          "Compute ATR = (Tax Paid / Gross Income) × 100% for both Taxpayer 1 and Taxpayer 2.",
          "Compare whether ATR rises (progressive), stays constant (proportional), or falls (regressive) as income grows.",
        ],
        strategy: "Classify taxes strictly by the direction of ATR as income rises, never raw dollars",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "An open economy has {{MPS = 0.08}}, {{MPT = 0.12}}, and {{MPM = 0.20}}. Surging overseas orders boost semiconductor exports ({{Delta X}}) by **$15 billion**. Assuming ample spare capacity along flat Keynesian AS, by how much does **Real GDP** expand?",
        options: [
          "$37.5 billion",
          "$75.0 billion",
          "$6.0 billion",
          "$187.5 billion",
        ],
        answerIndex: 0,
        explanation:
          "Total marginal withdrawals are MPW = 0.08 + 0.12 + 0.20 = 0.40, giving open-economy multiplier k = 1 / 0.40 = 2.5. Any autonomous injection (ΔG, ΔI, or ΔX) multiplies by k: ΔY = 2.5 × $15 bn = $37.5 billion. Omitting MPM = 0.20 inflates k to 5.0 ($75.0 bn), while dividing $15 bn by 2.5 gives the $6.0 bn error.",
        hints: [
          "Remember the multiplier applies to exports (ΔX) just as it does to ΔG or ΔI.",
          "Compute k = 1 / (MPS + MPT + MPM), then multiply k by $15 billion.",
        ],
        strategy: "Apply ΔY = k × ΔInjection uniformly to autonomous ΔG, ΔI, and ΔX",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "Along the flat section of Keynesian AS, a **$16 billion** rise in private investment expands Real GDP by **$40 billion**. If {{MPS = 0.12}} and {{MPT = 0.18}}, what is the economy's **marginal propensity to import ({{MPM}})**?",
        options: [
          "0.30",
          "0.10",
          "0.60",
          "0.20",
        ],
        answerIndex: 1,
        explanation:
          "Observed multiplier k = ΔY / ΔI = $40 bn / $16 bn = 2.5, implying total marginal withdrawals MPW = 1 / 2.5 = 0.40. Since MPW = MPS + MPT + MPM, we solve 0.12 + 0.18 + MPM = 0.40, giving MPM = 0.10. Choosing 0.60 reports domestic MPCd (1 − 0.40) instead of MPM, while 0.30 simply sums MPS + MPT.",
        hints: [
          "Recover k = ΔY / ΔI first, then take MPW = 1 / k.",
          "Subtract (MPS + MPT) from MPW to isolate MPM.",
        ],
        strategy: "Invert the observed multiplier k to solve for any missing marginal leakage",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "In the Republic of Nordia, aggregate Nominal GDP rose from **$330.0 billion** in 2023 (deflator **110**) to **$388.8 billion** in 2024 (deflator **120**), while demographic ageing shrank total population from **12.5 million** to **12.0 million**. By what exact percentage did **Real GDP per capita** expand?",
        options: [
          "+17.82%",
          "+8.00%",
          "+4.00%",
          "+12.50%",
        ],
        answerIndex: 3,
        explanation:
          "First deflate both years: 2023 Real GDP = ($330.0 bn / 110) × 100 = $300.0 bn ($300.0 bn / 12.5m = $24,000 per capita), and 2024 Real GDP = ($388.8 bn / 120) × 100 = $324.0 bn ($324.0 bn / 12.0m = $27,000 per capita). Exact per-capita real expansion = [($27,000 − $24,000) / $24,000] × 100 = +12.50%. Because population fell by 4%, Real GDP per capita grew faster than aggregate Real GDP (+8.00%); +17.82% ignores both inflation and population.",
        hints: [
          "Convert both 2023 and 2024 Nominal GDP figures into Real GDP using their respective deflators (110 and 120).",
          "Divide each year's Real GDP by its matching population (12.5m vs 12.0m) BEFORE computing percentage change.",
        ],
        strategy: "When population shrinks, Real GDP per capita grows faster than total Real GDP",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Compare",
        guideRef: "p3-macro-quantitative",
        question:
          "An open economy has {{MPC_d = 0.60}} ({{MPW = 0.40}}, spending multiplier {{k = 2.5}}). Comparing a **$10 billion government spending rise ({{Delta G}})** against a **$10 billion lump-sum income tax cut ({{Delta T}})** at constant prices, how do their total Aggregate Demand impacts compare?",
        options: [
          "Government spending boosts AD by $25 billion, whereas the tax cut boosts AD by $15 billion because 40% leaks out in round one",
          "Both policies boost AD by exactly $25 billion because both inject an identical $10 billion into the economy",
          "The tax cut boosts AD by $25 billion, whereas government spending boosts AD by only $15 billion due to leakages",
          "Government spending boosts AD by $25 billion, whereas the tax cut boosts AD by only $6 billion with no further rounds",
        ],
        answerIndex: 0,
        explanation:
          "Direct government spending injects the entire $10 billion into domestic demand immediately, expanding AD by k × ΔG = 2.5 × $10 bn = $25 billion. With a $10 billion tax cut, households leak 40% into savings, taxes, and imports immediately, re-spending only MPCd × $10 bn = $6 billion in round one, which multiplies to 2.5 × $6 bn = $15 billion. Treating both as $25 billion ignores first-round household leakages.",
        hints: [
          "Compare round-one domestic spending for ΔG ($10 bn) versus ΔT (MPCd × $10 bn = $6 bn).",
          "Multiply each round-one domestic injection by k = 2.5.",
        ],
        strategy: "Tax cuts have a smaller multiplier than ΔG because round-one spending is only MPCd × ΔT",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "Country R has a working-age population of **10.0 million**, with **5.7 million** employed and **0.3 million** unemployed (labour force **6.0 million**). In June, **250,000** graduating students enter the labour force and begin actively seeking jobs (none hired yet). What are the new **unemployment rate** and **LFPR**?",
        options: [
          "Unemployment rate = 9.17%; LFPR = 60.00%",
          "Unemployment rate = 5.50%; LFPR = 62.50%",
          "Unemployment rate = 8.80%; LFPR = 62.50%",
          "Unemployment rate = 4.00%; LFPR = 62.50%",
        ],
        answerIndex: 2,
        explanation:
          "Full-time students were previously economically inactive; once they start actively searching, they enter BOTH the unemployed count and the labour force. New unemployed = 0.30m + 0.25m = 0.55 million and new labour force = 6.00m + 0.25m = 6.25 million. Thus Unemployment rate = (0.55 / 6.25) × 100 = 8.80%, and LFPR = (6.25 / 10.0) × 100 = 62.50%. Keeping the denominator at 6.0m causes the 9.17% trap.",
        hints: [
          "Add the 0.25 million actively searching graduates to BOTH Unemployed and Labour Force.",
          "Compute (0.55 / 6.25) × 100% for unemployment and (6.25 / 10.0) × 100% for LFPR.",
        ],
        strategy: "New active job-seekers increase both numerator and denominator of the unemployment rate",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "An economy with {{MPC_d = 0.75}} (spending multiplier {{k = 4.0}}) simultaneously **increases government spending by $8 billion** AND **raises lump-sum taxes by $8 billion** to keep its budget deficit unchanged. Assuming flat Keynesian AS, what is the **net change in Aggregate Demand**?",
        options: [
          "$0 billion, because the $8 billion tax hike completely cancels the $8 billion spending injection",
          "+$32 billion, because only government spending enters the Keynesian multiplier process",
          "+$8 billion, because government spending adds $32 billion while the tax hike cuts AD by $24 billion",
          "−$8 billion, because higher taxes always contract household consumption by more than the tax collected",
        ],
        answerIndex: 2,
        explanation:
          "Higher G shifts AD right by k × ΔG = 4.0 × $8 bn = +$32 billion. The $8 billion tax hike cuts round-one domestic spending by MPCd × $8 bn = $6 billion, shifting AD left by 4.0 × $6 bn = −$24 billion. Net ΔAD = +$32 bn − $24 bn = +$8 billion (confirming the balanced-budget multiplier equals 1.0). Assuming $0 billion forgets that part of the tax hike comes out of leakages rather than domestic spending.",
        hints: [
          "Compute the expansionary AD shift from +$8 bn of G (k × 8) separately from the contractionary AD shift from +$8 bn of T (k × MPCd × 8).",
          "Subtract the tax contraction from the spending expansion.",
        ],
        strategy: "Combine +kΔG and −k(MPCd)ΔT separately when G and T change simultaneously",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "An economy has {{MPC_d = 0.60}} ({{MPW = 0.40}}). Following a **$500 million** public grid injection, what is the **cumulative increase in domestic spending across the first three rounds** (initial injection + Round 2 + Round 3), and what is the **final total increase** across all rounds?",
        options: [
          "$980 million after three rounds, converging to $1,250 million in total",
          "$1,100 million after three rounds, converging to $1,250 million in total",
          "$980 million after three rounds, converging to $833 million in total",
          "$480 million after three rounds, converging to $1,250 million in total",
        ],
        answerIndex: 0,
        explanation:
          "Round 1 = $500m; Round 2 = 0.60 × $500m = $300m; Round 3 = 0.60 × $300m = $180m. Summing all three rounds yields $500m + $300m + $180m = $980 million. The infinite geometric series converges to k × $500m = (1 / 0.40) × $500m = $1,250 million. Omitting the initial $500m gives $480m, while dividing by 0.60 instead of 0.40 yields $833m.",
        hints: [
          "Multiply each round by MPCd = 0.60: $500m → $300m → $180m, then sum all three.",
          "Compute the final converged total using k = 1 / (1 − 0.60) = 2.5.",
        ],
        strategy: "Trace the geometric series ΔG + cΔG + c²ΔG ... = ΔG / (1 − c)",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-macro-quantitative",
        question:
          "National accounts show {{C = $420 bn}}, {{I = $130 bn}}, {{G = $150 bn}}, {{X = $180 bn}}, {{M = $160 bn}}, and **GNI = $755 billion**. What are **GDP** and **net factor income from abroad**?",
        options: [
          "GDP = $720 bn and net factor income from abroad = −$35 bn",
          "GDP = $720 bn and net factor income from abroad = +$35 bn",
          "GDP = $700 bn and net factor income from abroad = +$55 bn",
          "GDP = $1,040 bn and net factor income from abroad = −$285 bn",
        ],
        answerIndex: 1,
        explanation:
          "GDP = C + I + G + (X − M) = 420 + 130 + 150 + (180 − 160) = $720 billion. Since GNI = GDP + net factor income from abroad, net factor income = $755 bn − $720 bn = +$35 billion (citizens and domestic firms earn $35 bn more abroad than foreign factors repatriate home). Reversing the subtraction causes the −$35 bn sign error, while adding M gives $1,040 bn.",
        hints: [
          "Calculate GDP = C + I + G + X − M carefully, ensuring imports M ($160 bn) are subtracted.",
          "Solve GNI = GDP + Net Factor Income for the missing signed balance.",
        ],
        strategy: "GNI > GDP always implies positive net factor income from abroad",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Analyse",
        guideRef: "p3-macro-quantitative",
        question:
          "Household Low earns **$20,000** (spending **$12,000 on food** and **$6,000 on non-food**), while Household High earns **$100,000** (spending **$15,000 on food** and **$45,000 on non-food**). If authorities **exempt food** from a **10% VAT**, how do their VAT burdens (% of gross income) compare?",
        options: [
          "Low pays 9.0% of income and High pays 6.0%, keeping the VAT strongly regressive",
          "Low pays 6.0% of income and High pays 1.5%, making the VAT even more regressive",
          "Both households pay 10.0% of income, turning the revised VAT into a proportional tax",
          "Low pays 3.0% of income and High pays 4.5%, removing the VAT's regressivity between them",
        ],
        answerIndex: 3,
        explanation:
          "With food zero-rated, 10% VAT applies only to non-food spending: Low pays 10% × $6,000 = $600 ($600 / $20,000 = 3.0% of income), whereas High pays 10% × $45,000 = $4,500 ($4,500 / $100,000 = 4.5% of income). Exempting staple food shrinks Low's tax share sharply (from 9.0% down to 3.0%), making the revised VAT progressive across these two households. Reporting 9.0% vs 6.0% forgets to exempt food.",
        hints: [
          "Apply the 10% VAT ONLY to non-food spending ($6,000 for Low; $45,000 for High).",
          "Divide each household's VAT bill by its gross income ($20,000 vs $100,000) to compare percentages.",
        ],
        strategy: "Test indirect tax equity by comparing taxed expenditure ÷ gross income",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Justify",
        guideRef: "p3-ten-mark-policy",
        question:
          "A macro Paper 3 stimulus gives **central bank base rate = 0.25%**, **business confidence = −18 (depressed)**, **debt-to-GDP = 34%**, **deflationary gap = $24 bn**, and **{{k = 2.0}}**. Why does recommending **$12 bn in fiscal infrastructure** outperform recommending **monetary easing**?",
        options: [
          "Because monetary policy always shifts LRAS leftwards whenever public debt sits below 50% of GDP",
          "Because a $12 bn infrastructure programme has zero implementation lag and zero opportunity cost",
          "Because cutting interest rates raises household MPS sharply and shrinks the spending multiplier",
          "Because 0.25% rates sit near the zero lower bound amid weak confidence, whereas 34% debt lets $12 bn of fiscal spending close the $24 bn gap via k = 2.0",
        ],
        answerIndex: 3,
        explanation:
          "Near the 0.25% zero lower bound with deeply pessimistic business confidence (−18), further interest-rate cuts struggle to stimulate private investment (liquidity-trap conditions). By contrast, 34% debt-to-GDP offers ample fiscal space, and using the calculated multiplier k = 2.0, a $12 bn public injection generates $24 bn of AD to close the gap while building productive capital. Infrastructure still carries implementation lags, so claiming zero lag is inaccurate.",
        hints: [
          "Anchor in ALL four key stimulus indicators: 0.25% rate, −18 confidence, 34% debt, and $24 bn / 2.0 = $12 bn.",
          "Eliminate any option claiming infrastructure has zero time lag or zero opportunity cost.",
        ],
        strategy: "Use stimulus constraints (zero lower bound vs low debt) to justify fiscal over monetary policy",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Recommend",
        guideRef: "p3-ten-mark-policy",
        question:
          "Stimulus indicators show **real GDP growth = 4.6%**, **unemployment = 2.9%** (well below the **4.5%** natural rate), **CPI inflation = 6.4%**, **central bank base rate = 2.5%**, and **debt-to-GDP = 62%**. Which single primary policy is best anchored in these data?",
        options: [
          "Expansionary fiscal stimulus to push unemployment further below 2.9% and accelerate output growth",
          "Contractionary monetary policy raising interest rates above 2.5% to cool excess AD and curb 6.4% inflation",
          "Cutting personal income taxes across every bracket to boost household consumption spending immediately",
          "Imposing broad import tariffs to lower domestic consumer prices and relieve labour-market shortages",
        ],
        answerIndex: 1,
        explanation:
          "Unemployment at 2.9% (below the 4.5% natural rate) alongside 4.6% growth and 6.4% inflation signals an overheating inflationary gap driven by excess AD. With the policy rate still low at 2.5% (a negative real interest rate), raising interest rates directly cools C and I with minimal political delay. Expansionary fiscal policy or tax cuts would intensify demand-pull inflation, and tariffs raise domestic prices further.",
        hints: [
          "Compare actual unemployment (2.9%) with the natural rate (4.5%) and CPI inflation (6.4%) to diagnose the output gap.",
          "Identify which single demand-side lever cools overheating fastest when the base rate is only 2.5%.",
        ],
        strategy: "Diagnose inflationary vs deflationary gaps from unemployment, growth, and CPI first",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "Country T faces **debt-to-GDP = 98%**, **10-year bond yields = 7.8%**, **CPI inflation = 4.2%**, and **6.5% structural unemployment** in former coal regions. In a 10-mark recommendation advocating **budget-neutral retraining funded by cutting fossil-fuel subsidies**, why is citing **98% debt** and **7.8% yields** vital?",
        options: [
          "It shows that Country T can borrow unlimited deficit funds cheaply without crowding out private investment",
          "It proves that regional structural unemployment in coal towns is eliminated fastest by rapid rate cuts",
          "It justifies avoiding new debt-funded deficit spending due to severe crowding-out and debt-servicing risks while preserving fiscal sustainability",
          "It demonstrates that cutting fossil-fuel subsidies reduces tax collections and forces debt above 100%",
        ],
        answerIndex: 2,
        explanation:
          "With public debt near 98% of GDP and investors already demanding 7.8% bond yields, extra deficit borrowing risks acute crowding out, soaring interest payments, and loss of market confidence. Anchoring the retraining recommendation in budget-neutral reallocation (phasing out fossil-fuel subsidies to fund green-skills retraining) respects Country T's fiscal constraint while directly tackling structural mismatch without adding deficit-financed demand to 4.2% inflation.",
        hints: [
          "Connect 98% debt and 7.8% sovereign yields to the Priorities & Fiscal Constraints (P) pillar of SLAP.",
          "Notice how budget-neutral reallocation funds supply-side reform without widening the deficit.",
        ],
        strategy: "Design budget-neutral supply-side recommendations whenever debt and bond yields are stretched",
      },
      {
        id: "5-hl-paper3-policy-quant-m5-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "Stimulus data show an economy entering a recession with a steeply progressive tax code ({{ATR = 14%}}, {{MTR = 35%}}, {{MPT = 0.22}}). How should a candidate synthesise this tax-structure data inside a **Band 9–10 Policy Recommendation**?",
        options: [
          "Recognise that high MPT = 0.22 cushions disposable income via automatic stabilisers during the slump, yet shrinks k so discretionary fiscal stimulus must be calibrated larger",
          "Argue that progressive income taxes deepen recessions because laid-off workers automatically pay higher average tax rates when earnings drop",
          "Claim that MPT = 0.22 pushes the open-economy Keynesian multiplier above 5.0, eliminating any need for fiscal calibration",
          "Recommend abolishing progressive income tax in favour of a flat 25% VAT to raise equity and boost consumption among poorer households",
        ],
        answerIndex: 0,
        explanation:
          "A steeply progressive tax system (high MPT = 0.22) acts as an automatic stabiliser: as household incomes fall in a downturn, workers slide into lower brackets so tax bills fall faster than gross income, cushioning consumption. Simultaneously, however, MPT = 0.22 adds to total withdrawals (MPW = MPS + MPT + MPM), shrinking the multiplier k — meaning any discretionary ΔG needed to close a given gap must be sized larger. Replacing progressive tax with a flat 25% VAT would be heavily regressive.",
        hints: [
          "Consider BOTH effects of high MPT = 0.22: its automatic-stabiliser cushion in a slump AND its mathematical effect on k = 1 / (MPS + MPT + MPM).",
          "Check whether progressive taxes raise or lower ATR when incomes fall.",
        ],
        strategy: "Link tax parameters (MPT, ATR, MTR) simultaneously to automatic stabilisers and multiplier size",
      },
    ],
  },

  // =========================================================================
  // PAPER 6: GLOBAL TRADE WELFARE, FOREX-BoP & 10-MARK POLICY MASTERY (20 MCQs)
  // answerIndex sequence: [3,1,2,0,1,0,3,2,0,2,1,3,3,2,0,1,2,0,3,1] -> 5,5,5,5
  // =========================================================================
  {
    id: "5-hl-paper3-policy-quant-m6",
    title: "MCQ Paper 6: Global Trade Welfare, Forex-BoP & 10-Mark Policy Mastery",
    level: "HL",
    questions: [
      {
        id: "5-hl-paper3-policy-quant-m6-q01",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Determine",
        guideRef: "p3-global-quantitative",
        question:
          "With identical resources, **Nation M** can produce **80 tonnes of rice OR 40 turbines**, whereas **Nation N** can produce **30 tonnes of rice OR 30 turbines**. Which statement accurately identifies absolute and comparative advantage?",
        options: [
          "Nation M holds both absolute and comparative advantage in both goods, preventing mutual gains from trade",
          "Nation M holds comparative advantage in turbines (OC = 2.0 rice) and Nation N in rice (OC = 1.0 turbine)",
          "Nation N holds absolute advantage in turbines because its opportunity cost is lower than Nation M's",
          "Nation M holds absolute advantage in both goods, yet Nation N holds comparative advantage in turbines (OC = 1.0 vs 2.0 rice)",
        ],
        answerIndex: 3,
        explanation:
          "Nation M can produce strictly more of both rice (80 > 30) and turbines (40 > 30), giving it absolute advantage in both. However, comparing opportunity costs: Nation M gives up 80 / 40 = 2.0 tonnes of rice per turbine (and 0.50 turbines per rice), whereas Nation N gives up only 30 / 30 = 1.0 tonne of rice per turbine. Because 1.0 < 2.0, Nation N has comparative advantage in turbines (and Nation M in rice). Confusing absolute advantage with comparative advantage leads to the false claim that no trade gains exist.",
        hints: [
          "Compare maximum output numbers directly for absolute advantage, then compute Max Rice / Max Turbines for each country.",
          "Remember a country can hold absolute advantage in both goods yet still gain by specialising where its opportunity cost is lower.",
        ],
        strategy: "Separate absolute advantage (max output) from comparative advantage (lower opportunity cost)",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q02",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "An **input table** records labour hours required per unit: **Country U** requires **6 hours per bicycle** and **3 hours per drone**; **Country V** requires **10 hours per bicycle** and **2 hours per drone**. Which country should export **bicycles**, and at what opportunity cost?",
        options: [
          "Country V should export bicycles at an opportunity cost of 0.20 drones",
          "Country U should export bicycles at an opportunity cost of 2.00 drones",
          "Country U should export bicycles at an opportunity cost of 0.50 drones",
          "Country V should export bicycles at an opportunity cost of 5.00 drones",
        ],
        answerIndex: 1,
        explanation:
          "On an INPUT (hours-per-unit) table, OC(1 bicycle) = Hours(bicycle) / Hours(drone). In 6 hours, Country U sacrifices 6 / 3 = 2.00 drones per bicycle, whereas in 10 hours, Country V sacrifices 10 / 2 = 5.00 drones per bicycle. Because 2.00 < 5.00, Country U has comparative advantage in and should export bicycles. Applying the output-table formula backwards (3 / 6 = 0.50) flips the opportunity cost upside down.",
        hints: [
          "Verify that this is an INPUT table (labour hours per unit), so OC(1 X) = Hours(X) / Hours(Y).",
          "Ask: how many drones could Country U produce in the 6 hours needed to build 1 bicycle?",
        ],
        strategy: "Input table rule: OC(1 X) = Hours for X ÷ Hours for Y",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q03",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "**Nation Alpha** has a domestic opportunity cost of **1.50 units of cheese per bottle of wine**, while **Nation Beta** has an opportunity cost of **3.00 units of cheese per bottle of wine**. If Alpha specialises in wine and exports **15 bottles** at the Terms of Trade **1 wine = 2.00 cheese**, how much **net cheese does Alpha gain** above its domestic opportunity cost?",
        options: [
          "30.0 units of cheese",
          "15.0 units of cheese",
          "7.5 units of cheese",
          "0.5 units of cheese",
        ],
        answerIndex: 2,
        explanation:
          "Exporting 15 bottles of wine at 1 wine = 2.00 cheese brings Alpha 15 × 2.00 = 30.0 units of cheese. Making those 15 bottles domestically sacrificed 15 × 1.50 = 22.5 units of cheese, so Alpha's net gain above its domestic PPC is 30.0 − 22.5 = 7.5 units of cheese (0.50 extra cheese per bottle × 15 bottles). Reporting 30.0 units counts gross imports without subtracting opportunity cost, while 15.0 units is Beta's gain (45.0 − 30.0).",
        hints: [
          "Compute how much cheese Alpha receives for 15 bottles of wine at 1 wine = 2.00 cheese.",
          "Subtract the cheese Alpha gave up domestically (15 × 1.50) to isolate the net gain from trade.",
        ],
        strategy: "Net gain from trade = (ToT − domestic OC) × exported quantity",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q04",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "A small importing country has domestic demand {{Q_d = 300 - 3P}} and domestic supply {{Q_s = -20 + 2P}} ({{Q}} in thousands of units, {{P}} in $), facing world price {{P_w = $40}}. If authorities impose a **$10 specific tariff** raising domestic price to **$50**, by how much do **imports fall**, and what is **tariff revenue**?",
        options: [
          "Imports fall by 50 thousand units; tariff revenue = $700 thousand",
          "Imports fall by 30 thousand units; tariff revenue = $1,200 thousand",
          "Imports fall by 50 thousand units; tariff revenue = $500 thousand",
          "Imports fall by 20 thousand units; tariff revenue = $700 thousand",
        ],
        answerIndex: 0,
        explanation:
          "At Pw = $40: Q1 = −20 + 2(40) = 60k and Q2 = 300 − 3(40) = 180k, so free-trade imports = 120k units. At P = $50: Q3 = −20 + 2(50) = 80k and Q4 = 300 − 3(50) = 150k, so post-tariff imports = 70k units. Imports contract by 120k − 70k = 50 thousand units (20k more domestic output + 30k less demand), and tariff revenue = $10 × 70k = $700 thousand. Multiplying $10 by the 50k import drop gives the $500k error, while using 120k pre-tariff imports gives $1,200k.",
        hints: [
          "Plug P = 40 into both Qs and Qd to find free-trade imports (Q2 − Q1), then repeat at P = 50 for (Q4 − Q3).",
          "Multiply the $10 tariff strictly by post-tariff imports (Q4 − Q3).",
        ],
        strategy: "Evaluate Q1, Q2, Q3, Q4 explicitly from the linear equations before computing areas",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q05",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "At world price **$100**, domestic supply is {{Q_1 = 20k}} and domestic demand is {{Q_2 = 90k}}. Instead of a **$20 tariff** (which would cut demand to {{Q_4 = 75k}}), the government grants domestic firms a **$20/unit production subsidy** raising domestic supply to {{Q_3 = 30k}} while consumer price remains **$100**. What are **subsidy expenditure** and **deadweight welfare loss**?",
        options: [
          "Subsidy cost = $400 thousand; DWL = $250 thousand",
          "Subsidy cost = $600 thousand; DWL = $100 thousand",
          "Subsidy cost = $200 thousand; DWL = $100 thousand",
          "Subsidy cost = $600 thousand; DWL = $250 thousand",
        ],
        answerIndex: 1,
        explanation:
          "Government pays $20 on every domestically produced unit Q3 = 30k, costing $20 × 30,000 = $600 thousand. Because buyers still pay the $100 world price and consume all 90k units, consumption deadweight loss is $0! The sole welfare loss is production inefficiency triangle b = 1/2 × (30k − 20k) × $20 = $100 thousand. Including the tariff's $150k consumption loss produces the $250k trap, while paying the subsidy only on the extra 10k units understates cost at $200k.",
        hints: [
          "Subsidy expenditure equals s × Q3 (paid on ALL domestic output, not just Q3 − Q1).",
          "Because consumer price stays at Pw = $100, check whether consumption DWL triangle d exists.",
        ],
        strategy: "Domestic production subsidies eliminate consumption DWL (d = 0) while costing s × Q3",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q06",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "p3-global-quantitative",
        question:
          "An import quota of **40 thousand tonnes** raises domestic price by **$30/tonne** above {{P_w}}, moving {{Q_1 = 15k}} to {{Q_3 = 25k}} and {{Q_2 = 85k}} to {{Q_4 = 65k}}. If the government **auctions the quota licences competitively** instead of allocating them free to foreign exporters, how does **domestic net welfare loss** change?",
        options: [
          "Domestic net welfare loss falls by $1.20 million (from $1.65 million to $0.45 million) as the treasury captures quota rent",
          "Domestic net welfare loss falls to $0.00 million because competitive licence auctions eliminate both DWL triangles",
          "Domestic net welfare loss remains fixed at $1.65 million because quota rent always flows overseas regardless of auctioning",
          "Domestic net welfare loss rises by $1.20 million (to $2.85 million) because domestic buyers must pay the auction fee twice",
        ],
        answerIndex: 0,
        explanation:
          "Production DWL is 1/2 × 10k × $30 = $0.15m and consumption DWL is 1/2 × 20k × $30 = $0.30m (combined b + d = $0.45m), while quota rent rectangle c = 40k × $30 = $1.20m. When foreign exporters capture c unauctioned, domestic net loss is b + c + d = $1.65m; auctioning licences competitively transfers the $1.20m rent back to the domestic government, cutting domestic net welfare loss down to $0.45m (matching an equivalent tariff). Auctioning cannot remove triangles b and d.",
        hints: [
          "Compute triangles b and d alongside quota rent rectangle c = 40k × $30.",
          "Compare who retains rectangle c under free foreign allocation versus competitive government auctions.",
        ],
        strategy: "Auctioned import quotas keep rent c at home, matching a tariff's domestic DWL (b + d)",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q07",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "The exchange rate changes from **1 GBP = 1.80 AUD** to **1 GBP = 2.25 AUD**. What are the exact percentage **appreciation of GBP** and **depreciation of AUD**?",
        options: [
          "GBP appreciates by 25.0% and AUD depreciates by 25.0%",
          "GBP appreciates by 20.0% and AUD depreciates by 25.0%",
          "GBP depreciates by 25.0% and AUD appreciates by 20.0%",
          "GBP appreciates by 25.0% and AUD depreciates by 20.0%",
        ],
        answerIndex: 3,
        explanation:
          "Base currency GBP rises by [(2.25 − 1.80) / 1.80] × 100 = +25.0%. For the quote currency AUD, invert to GBP per 1 AUD (or apply [(e1 / e2) − 1] × 100): [(1.80 / 2.25) − 1] × 100 = (0.80 − 1) × 100 = −20.0% (AUD depreciates by 20.0%). Assuming symmetric ±25.0% changes ignores the reciprocal shift in denominator.",
        hints: [
          "Calculate %ΔGBP directly from 1.80 → 2.25.",
          "Use [(e1 / e2) − 1] × 100% (or invert both quotes into GBP per 1 AUD) to find %ΔAUD.",
        ],
        strategy: "Bilateral forex swings are asymmetric: +25% on one currency corresponds to −20% on its partner",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q08",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "A Singaporean medical-device exporter sells **4,000 diagnostic kits** to US clinics at a fixed contract price of **$250 USD per kit**. Over the year, the exchange rate moves from **1 USD = 1.35 SGD** to **1 USD = 1.25 SGD** while sales volume stays fixed. How does the firm's **SGD export revenue** change?",
        options: [
          "Rises by S$100,000 because each US dollar now converts into more Singapore dollars",
          "Falls by S$80,000 because the Singapore dollar appreciated by exactly 8.0% over the year",
          "Falls by S$100,000 (from S$1.35 million to S$1.25 million) as the SGD appreciates",
          "Stays unchanged at S$1.00 million because the USD invoice price and quantity did not change",
        ],
        answerIndex: 2,
        explanation:
          "Total USD revenue is 4,000 × $250 = $1.00 million USD. At 1.35 SGD/USD, the firm receives S$1.35 million; at 1.25 SGD/USD (a stronger SGD), it receives S$1.25 million — a loss of S$100,000 (−7.41%). Even though the SGD appreciated by [(1.35 / 1.25) − 1] = +8.0%, domestic revenue falls by the USD's 7.41% depreciation (S$100k, not S$80k).",
        hints: [
          "Multiply $1.00 million USD by 1.35 SGD/USD and by 1.25 SGD/USD to compare SGD revenues directly.",
          "Check which direction the SGD moved when 1 USD buys fewer SGD.",
        ],
        strategy: "Convert fixed foreign-currency invoices directly at both exchange rates",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q09",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "Country L reports: **Goods exports $90 bn**, **Goods imports $118 bn**, **Services exports $42 bn**, **Services imports $30 bn**, **Primary income credits $14 bn**, **Primary income debits $22 bn**, **Net secondary income +$6 bn**, and **Net FDI +$25 bn**. What is Country L's **Current Account balance**?",
        options: [
          "−$18 billion",
          "+$7 billion",
          "−$24 billion",
          "−$16 billion",
        ],
        answerIndex: 0,
        explanation:
          "Current Account = Goods (90 − 118 = −28) + Services (42 − 30 = +12) + Primary income (14 − 22 = −8) + Secondary income (+6) = −$18 billion. Net FDI (+$25 bn) belongs strictly inside the Financial Account, NOT the Current Account — mistakenly including FDI produces the +$7 billion trap, while stopping after Goods + Services gives −$16 billion.",
        hints: [
          "Sum all four Current Account sub-balances: Goods, Services, Primary Income, and Secondary Income.",
          "Carefully exclude any Financial Account entry (such as Net FDI) from your Current Account sum.",
        ],
        strategy: "Keep Financial Account items (FDI, portfolio, reserves) strictly outside Current Account totals",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q10",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "During a statistical audit of Country D's external ledger, statisticians tally a **−$19.4 bn** Current Account deficit, **+$0.8 bn** in Capital transfers, **+$11.5 bn** in inward FDI, **+$8.2 bn** in portfolio inflows, and **−$1.7 bn** in official reserve accumulation. What balancing figure is required for **Net Errors & Omissions**?",
        options: [
          "−$0.6 billion",
          "−$2.8 billion",
          "+$0.6 billion",
          "+$1.4 billion",
        ],
        answerIndex: 2,
        explanation:
          "First compute the Financial Account balance keeping the minus sign on reserve accumulation: FA = +11.5 + 8.2 − 1.7 = +$18.0 bn. Applying CA + KA + FA + NEO = 0 gives −19.4 + 0.8 + 18.0 + NEO = 0, so −0.6 + NEO = 0 and NEO = +$0.6 billion. Treating reserve accumulation as +$1.7 bn yields the −$2.8 bn error, while omitting Capital transfers (+$0.8 bn) gives +$1.4 bn.",
        hints: [
          "Sum inward FDI (+11.5), portfolio inflows (+8.2), and official reserve accumulation (−1.7) to get FA.",
          "Substitute CA, KA, and FA into CA + KA + FA + NEO = 0 and solve for Net Errors & Omissions.",
        ],
        strategy: "Include every Financial Account line (keeping signed reserves) inside CA + KA + FA + NEO = 0",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q11",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Calculate",
        guideRef: "p3-global-quantitative",
        question:
          "A **$50/tonne import tariff** generates a **production inefficiency DWL of $250 thousand**, a **consumption DWL of $375 thousand**, and **post-tariff imports of 40 thousand tonnes**. If initial domestic supply was {{Q_1 = 20}} thousand tonnes, what is the **total loss in domestic consumer surplus**?",
        options: [
          "$2.625 million",
          "$3.875 million",
          "$3.625 million",
          "$4.250 million",
        ],
        answerIndex: 1,
        explanation:
          "From production DWL 1/2 × (Q3 − 20k) × $50 = $250k, we recover Q3 − 20k = 10k, so Q3 = 30k tonnes. Domestic producer gain a = 1/2 × (20k + 30k) × $50 = $1,250k ($1.250m), and tariff revenue c = 40k × $50 = $2,000k ($2.000m). Summing the CS Loss identity a + b + c + d gives $1.250m + $0.250m + $2.000m + $0.375m = $3.875 million. Forgetting producer gain a causes the $2.625 million trap.",
        hints: [
          "Solve 1/2 × (Q3 − 20k) × $50 = $250k to find Q3, then compute domestic producer surplus gain a = 1/2(Q1 + Q3)t.",
          "Apply the exact identity CS Loss = a + b + c + d (with revenue c = 40k × $50).",
        ],
        strategy: "Reverse-engineer missing tariff quantities from DWL triangles and verify via a + b + c + d",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q12",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Determine",
        guideRef: "p3-global-quantitative",
        question:
          "Country S runs a **Current Account deficit of −$10 bn** with **Capital Account = $0 bn**, **Net FDI + Portfolio inflows = +$6 bn**, and **NEO = $0 bn**. To stop its currency from depreciating under a managed float, what forex intervention must the central bank execute, and how does it enter the Financial Account?",
        options: [
          "Buy $4 billion of foreign currency, recorded as −$4 billion in official reserve assets",
          "Sell $4 billion of foreign currency, recorded as −$4 billion in official reserve assets",
          "Buy $4 billion of foreign currency, recorded as +$4 billion in official reserve assets",
          "Sell $4 billion of foreign currency to buy domestic currency, recorded as +$4 billion in official reserve assets",
        ],
        answerIndex: 3,
        explanation:
          "Before intervention, CA + private FA = −$10 bn + $6 bn = −$4 bn excess supply of domestic currency pushing the exchange rate down. To support its currency, the central bank must sell (draw down) $4 billion of foreign exchange reserves to buy domestic currency — bringing funds into the external accounts as a credit (+$4 billion) so −10 + 6 + 4 = 0. Recording reserve sales with a minus sign reverses BoP accounting.",
        hints: [
          "Check the sign needed in −10 + 0 + 6 + Official Reserves = 0.",
          "Link a credit (+) in official reserve assets to selling foreign currency reserves to support the domestic currency.",
        ],
        strategy: "Reserve drawdown (sale) = credit (+) supporting the home currency; accumulation = debit (−)",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q13",
        kind: "mcq",
        level: "HL",
        difficulty: "warmup",
        commandTerm: "Identify",
        guideRef: "p3-ten-mark-policy",
        question:
          "Which summary accurately states the official **IB Diploma Economics HL Paper 3** exam structure and Policy Recommendation weighting?",
        options: [
          "20% of HL grade; 1 hour 15 minutes; choose 1 of 3 case studies (40 marks) with one optional 15-mark essay",
          "30% of HL grade; 2 hours 15 minutes; 3 compulsory 20-mark case studies containing no policy recommendations",
          "35% of HL grade; 1 hour 45 minutes; 2 compulsory case studies where policy questions total only 10 of 60 marks",
          "30% of HL grade; 1 hour 45 minutes; 2 compulsory 30-mark case studies (60 marks), ending each with a compulsory 10-mark Policy Recommendation",
        ],
        answerIndex: 3,
        explanation:
          "HL Paper 3 accounts for 30% of the IB HL Economics grade, lasts 1 hour 45 minutes, and consists of 2 compulsory 30-mark quantitative case studies (60 marks total). Because EACH case study finishes with a compulsory 10-mark Policy Recommendation, those two answers represent 20 of 60 marks (one-third of the entire paper). Confusing Paper 3 with Paper 1's optional-question format is a common exam-prep mistake.",
        hints: [
          "Recall the exact Paper 3 timing (1h 45m), total marks (60), and number of compulsory 10-mark policy questions (2).",
          "Check what fraction of 60 marks comes from the two Policy Recommendations (20 / 60 = 33%).",
        ],
        strategy: "Know the exact HL Paper 3 blueprint: 30% weight, 1h 45m, 2 × 30m (including 2 × 10m Policy)",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q14",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "On a 10-mark HL Paper 3 Policy Recommendation, a candidate writes: *\"The government could raise tariffs, lower interest rates, increase education spending, or cut corporate taxes,\"* briefly describing each with only one passing reference to the stimulus table and no trade-off evaluation. Which markband outcome applies?",
        options: [
          "Band 9–10, because listing four distinct policy branches shows wide knowledge of the IB syllabus",
          "Band 5–6, because accurate textbook definitions outweigh the lack of commitment or data anchoring",
          "Band 3–4, because an unfocused policy list with superficial data use and no evaluation caps marks in Band 2",
          "Band 0, because mentioning more than one policy automatically disqualifies the response from earning credit",
        ],
        answerIndex: 2,
        explanation:
          "Under the official IB HL Paper 3 10-mark markbands, Band 2 (3–4 marks) captures answers that identify a policy or list multiple unfocused policies with basic theory, superficial use of stimulus data, and little or no evaluation. Reaching Band 5–6 requires explaining an appropriate policy with some relevant text/data; reaching Band 9–10 adds thorough causal transmission, quantitative synthesis, and SLAP evaluation.",
        hints: [
          "Match the candidate's three traits ('shopping list', superficial data, zero evaluation) directly to the 10-mark markband table.",
          "Remember shopping-list answers still earn some credit (not Band 0) but are firmly capped below Band 5–6.",
        ],
        strategy: "Avoid policy shopping lists — decisive commitment to ONE primary policy unlocks upper bands",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q15",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Analyse",
        guideRef: "p3-ten-mark-policy",
        question:
          "A trade stimulus reports that a **25% steel tariff** protects **4,000 domestic steelworkers**, while downstream vehicle manufacturers employ **45,000 workers** and trading partners threaten **WTO-authorised retaliation** on electronics exports. Which dimensions of the **SLAP** evaluation framework are directly anchored here?",
        options: [
          "Stakeholders (45,000 downstream auto workers harmed vs 4,000 steelworkers aided) and Priorities/External Constraints (WTO retaliation)",
          "Implementation lags in monetary policy transmission only, because import tariffs never generate stakeholder conflicts",
          "Zero-lower-bound liquidity-trap constraints, because steel tariffs operate exclusively through central bank reserve channels",
          "Statistical labour-force distortion from discouraged workers, because tariffs remove steelworkers from the labour force",
        ],
        answerIndex: 0,
        explanation:
          "SLAP stands for Stakeholders, Lags (SR vs LR), Assumptions/Elasticities, and Priorities/Fiscal-External Constraints. Weighing 4,000 protected steel jobs against 45,000 downstream automotive workers facing higher input costs directly anchors Stakeholders (S), while citing WTO retaliation risk on electronics exports anchors External Constraints (P). Linking tariffs to liquidity traps or discouraged-worker statistics misapplies unrelated macro concepts.",
        hints: [
          "Unpack the acronym SLAP: Stakeholders, Lags, Assumptions/Elasticities, Priorities/Constraints.",
          "Match the 4,000 vs 45,000 job comparison and the WTO retaliation threat to their exact SLAP letters.",
        ],
        strategy: "Use stimulus stakeholder counts and external retaliation risks directly inside SLAP evaluation",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q16",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Explain",
        guideRef: "p3-ten-mark-policy",
        question:
          "Why do IB HL Paper 3 examiners strongly advise budgeting **15–18 minutes per 10-mark Policy Recommendation** rather than spending 95 of 105 minutes solely on numerical sub-parts?",
        options: [
          "Because numerical calculation sub-parts account for only 10% of Paper 3 while policy questions account for 90%",
          "Because each 10-mark Policy Recommendation is worth one-sixth of the exam (20/60 combined), so rushing Question 2's policy answer can drop an IB grade boundary",
          "Because graphing calculators are collected during the final 30 minutes, preventing any late quantitative checking",
          "Because examiners grade Question 2's Policy Recommendation first and ignore earlier sub-parts if it lacks outside Paper 1 examples",
        ],
        answerIndex: 1,
        explanation:
          "At 10 marks each across two compulsory case studies, the Policy Recommendations constitute 20 of 60 marks (33.3% of Paper 3). Dropping 7–9 marks by leaving Question 2's recommendation rushed in the final 5 minutes forfeits up to 15% of the entire paper — easily shifting a candidate down a full IB grade band. Budgeting ~36 minutes across both policy questions protects top-band synthesis.",
        hints: [
          "Calculate what percentage of the 60-mark exam is at stake across the two 10-mark recommendations.",
          "Recall the guide's exam-mistake warning about running out of time on Question 2's policy question.",
        ],
        strategy: "Protect ~18 minutes per 10-mark Policy Recommendation (36 of 105 minutes total)",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q17",
        kind: "mcq",
        level: "HL",
        difficulty: "core",
        commandTerm: "Justify",
        guideRef: "p3-ten-mark-policy",
        question:
          "Country E has **low public debt (32% of GDP)**, strong tax collection, heavy downstream industrial demand for steel, and potential comparative advantage once furnaces upgrade. Why does recommending a **time-limited domestic modernisation subsidy** outperform a **steel tariff**?",
        options: [
          "Because a production subsidy collects higher customs revenue than a tariff while raising steel prices for buyers",
          "Because a production subsidy eliminates both production inefficiency DWL and treasury opportunity cost completely",
          "Because 32% debt headroom funds the subsidy while keeping domestic steel at the world price, avoiding consumption DWL and downstream input inflation",
          "Because tariffs violate the Balance of Payments accounting identity whereas subsidies automatically create a Current Account surplus",
        ],
        answerIndex: 2,
        explanation:
          "Unlike a tariff, a domestic production subsidy expands local output while leaving the domestic price anchored at Pw — completely avoiding consumption deadweight loss triangle d and protecting downstream factories from higher steel costs and WTO tariff retaliation. Country E's low 32% debt-to-GDP makes the fiscal outlay affordable, though production DWL triangle b and opportunity cost still need evaluation.",
        hints: [
          "Compare how consumer/downstream price and triangle d behave under a tariff versus a domestic production subsidy.",
          "Check why 32% debt-to-GDP is a crucial stimulus anchor supporting subsidy feasibility.",
        ],
        strategy: "Check fiscal headroom (debt/GDP) before recommending subsidies over tariffs",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q18",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "A low-income developing economy reports **public debt = 88% of GDP**, **tax-to-GDP ratio = 11%** (large informal sector), and restricted bond-market access. In evaluating a **temporary infant-industry tariff** against a **domestic production subsidy**, which trade-off is most economically rigorous?",
        options: [
          "Although a subsidy avoids consumption DWL, severe fiscal constraints (88% debt, 11% tax base) make subsidies infeasible, whereas a tariff raises border revenue while shielding infant firms",
          "A subsidy is strictly impossible in developing countries because domestic subsidies always lift consumer prices above the world price",
          "A tariff generates zero production or consumption deadweight loss whenever a developing economy's tax-to-GDP ratio sits below 15%",
          "Financing permanent subsidies with foreign borrowing lowers debt-to-GDP automatically through higher consumption DWL",
        ],
        answerIndex: 0,
        explanation:
          "Theory shows a subsidy avoids consumption DWL (triangle d), yet real-world Paper 3 evaluation weighs fiscal constraints (P in SLAP): with 88% debt and a tiny 11% formal tax base, the treasury lacks revenue to fund subsidies without destabilising debt. A modest, sunset-claused border tariff is administratively simpler to collect and generates fiscal revenue (area c), though still incurring triangles b + d and retaliation/complacency risks.",
        hints: [
          "Notice the sharp contrast with Country E's 32% debt: here debt is 88% and the tax base is only 11% of GDP.",
          "Weigh welfare theory — specifically consumption DWL triangle d — against real-world fiscal and administrative feasibility.",
        ],
        strategy: "Tailor tariff-vs-subsidy evaluation strictly to each stimulus country's fiscal capacity",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q19",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Recommend",
        guideRef: "p3-ten-mark-policy",
        question:
          "Stimulus data reveal a **Current Account deficit of −$16 bn (−7.2% of GDP)** financed mostly by **+$14 bn of volatile short-term portfolio inflows**, **2.4% inflation**, **6.8% unemployment**, and **severe port congestion delaying exports**. Which D-A-T-E-C package best synthesises these constraints?",
        options: [
          "Impose permanent 60% tariffs on all capital machinery imports while printing money to expand household consumption",
          "Enact harsh austerity cuts to shrink GDP by 15% immediately regardless of the existing 6.8% unemployment rate",
          "Raise central bank interest rates to 18% permanently to attract even larger short-term hot-money portfolio inflows",
          "Prioritise targeted export-enabling port and logistics infrastructure investment to raise long-run export competitiveness and stable FDI, paired with gradual currency depreciation",
        ],
        answerIndex: 3,
        explanation:
          "Relying on +$14 bn of volatile hot-money portfolio inflows exposes the country to sudden capital flight, while harsh austerity or 18% interest rates would crush output amid 6.8% unemployment. Targeted port/logistics supply-side investment directly resolves the export bottleneck, shifts LRAS rightwards, attracts steadier long-term FDI, and complements gradual expenditure-switching depreciation (safe given low 2.4% inflation).",
        hints: [
          "Identify the root structural bottleneck (port congestion), the financing vulnerability (+$14 bn hot money), and macro space (low 2.4% inflation, 6.8% unemployment).",
          "Select the single primary strategy + targeted complement that narrows the CA deficit sustainably without causing a deep slump.",
        ],
        strategy: "Align Current Account remedies with inflation headroom, unemployment, and export bottlenecks",
      },
      {
        id: "5-hl-paper3-policy-quant-m6-q20",
        kind: "mcq",
        level: "HL",
        difficulty: "challenge",
        commandTerm: "Evaluate",
        guideRef: "p3-ten-mark-policy",
        question:
          "Across a four-step Paper 3 calculation chain (Nominal GDP → Real GDP → Real GDP per capita → % growth), a student rounds Real GDP per capita from **$21,428.57** down to **$21k** mid-chain and omits **\"million\"** on a tariff-revenue result. How does IB HL Paper 3 marking handle these errors?",
        options: [
          "Full marks are always awarded because Paper 3 markschemes ignore rounding precision and missing scale units",
          "Mid-chain rounding corrupts the final 2 d.p. figure and missing scale units forfeit accuracy marks, so retain ≥4 s.f. and state units",
          "Candidates are required to round every intermediate step to 1 significant figure to stay within examiner tolerances",
          "Scale units are checked exclusively on Paper 1 essays, whereas Paper 3 accepts bare numbers without currency or magnitude",
        ],
        answerIndex: 1,
        explanation:
          "IB HL Paper 3 markschemes strictly penalise missing or misstated units/scale ($ thousand, $ million, $ billion, %) by withholding the final accuracy mark, and rounding aggressively mid-chain ($21,428.57 → $21,000 introduces a 2% distortion) pushes final 2 d.p. growth rates outside markscheme tolerance. Keeping at least 4 significant figures until the last step and writing explicit units beside every line protects every calculation mark.",
        hints: [
          "Recall the two quantitative presentation rules highlighted in the Paper 3 Exam Mistakes checklist.",
          "Think about how a 2% mid-chain rounding jump affects a final 2 d.p. percentage growth rate.",
        ],
        strategy: "Carry ≥4 significant figures through multi-step chains and label exact scale units on every answer",
      },
    ],
  },
];
