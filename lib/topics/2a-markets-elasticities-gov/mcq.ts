import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  // ===========================================================================
  // MCQ PAPER 1: DEMAND, SUPPLY, EQUILIBRIUM & ELASTICITIES
  // ===========================================================================
  {
    id: "2a-markets-elasticities-gov-m1",
    title: "MCQ Paper 1 · Demand, Supply & Elasticities Foundations",
    level: "SL",
    questions: [
      {
        id: "2a-markets-elasticities-gov-m1-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "demand-supply-equilibrium",
        question:
          "The price of fresh mangoes falls from $4.00/kg to $2.80/kg due to a bumper harvest, ceteris paribus. How is the consumer response shown on the demand diagram for mangoes?",
        options: [
          "A downward movement along the existing demand curve (an extension in quantity demanded)",
          "A rightward shift of the entire demand curve caused by higher consumer real income",
          "A leftward shift of the entire demand curve caused by lower willingness to pay",
          "An upward movement along the existing demand curve (a contraction in quantity demanded)",
        ],
        answerIndex: 0,
        explanation:
          "A change in a good's own price never shifts its demand curve; a lower price causes a downward movement along the existing demand curve (an extension in quantity demanded). Shifts only occur when a non-price determinant such as income, tastes, or related goods' prices changes.",
        hints: [
          "Ask whether the trigger is the good's own price or an external non-price determinant.",
          "Own-price changes move you along the existing curve rather than shifting it.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "demand-supply-equilibrium",
        question:
          "Tea and coffee are close substitutes for most consumers. If a frost in major tea-growing regions pushes the price of tea up sharply, what happens in the market for coffee, ceteris paribus?",
        options: [
          "The demand curve for coffee shifts leftwards, lowering equilibrium price and quantity",
          "The demand curve for coffee shifts rightwards, raising equilibrium price and quantity",
          "The supply curve for coffee shifts rightwards, lowering equilibrium price and raising quantity",
          "Quantity demanded of coffee extends downwards along the same coffee demand curve",
        ],
        answerIndex: 1,
        explanation:
          "Because tea is now pricier, consumers switch toward its substitute, coffee, at every price of coffee. This non-price determinant shifts the coffee demand curve rightwards, creating a temporary shortage at the old price and bidding both equilibrium price and quantity upwards.",
        hints: [
          "Is tea's price a price change of coffee itself, or a non-price determinant of coffee demand?",
          "When a substitute becomes more expensive, consumers buy more of the alternative good at every price.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "demand-supply-equilibrium",
        question:
          "In a free competitive market for bicycles, the current selling price lies above the market-clearing equilibrium price. What market adjustment restores equilibrium?",
        options: [
          "Excess demand bids prices higher, causing demand to shift left until stock clears",
          "Excess supply pushes prices higher, causing supply to shift left until stock clears",
          "Excess supply pressures firms to cut prices, extending quantity demanded and contracting quantity supplied",
          "Excess demand pressures firms to cut prices, contracting quantity demanded and extending quantity supplied",
        ],
        answerIndex: 2,
        explanation:
          "Above equilibrium price, quantity supplied exceeds quantity demanded (excess supply / surplus). Unsold inventories pressure firms to cut prices; as price falls, quantity demanded extends downwards along D and quantity supplied contracts downwards along S until Q_d = Q_s. Neither curve shifts.",
        hints: [
          "At a price above equilibrium, compare Q_s and Q_d horizontally.",
          "Unsold stock forces firms to reduce price — does that shift curves or cause movements along them?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "demand-supply-equilibrium",
        question:
          "A sudden semiconductor shortage pushes computer chip prices up by 60%, prompting chipmakers to invest in new fabrication plants to earn higher returns. Which function of the price mechanism does this producer expansion primarily illustrate?",
        options: [
          "The rationing function limiting chips strictly to the lowest-cost producers",
          "The allocative distortion function reducing total community surplus",
          "The redistributive function transferring income from shareholders to buyers",
          "The incentive function motivating firms to expand output for greater profit",
        ],
        answerIndex: 3,
        explanation:
          "Rising prices signal scarcity (signalling function), ration scarce units to the highest-paying buyers (rationing function), and motivate profit-seeking firms to reallocate resources and expand output (incentive function).",
        hints: [
          "Recall the three functions of the price mechanism: signalling, incentive, and rationing.",
          "Which function specifically describes firms reacting to higher potential profit by increasing production?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "demand-supply-equilibrium",
        question:
          "Which condition characterises allocative efficiency in a competitive market with no externalities?",
        options: [
          "Marginal benefit equals marginal cost and total social surplus is maximised",
          "Consumer surplus equals producer surplus and market price equals zero",
          "Average total cost is minimised while firms earn abnormal economic profits",
          "Quantity supplied exceeds quantity demanded so no consumer faces a shortage",
        ],
        answerIndex: 0,
        explanation:
          "Allocative efficiency occurs where society allocates resources to produce the exact quantity where MB = MC (P = MC), maximising total social (community) surplus (CS + PS). Consumer surplus does not have to equal producer surplus — their sum is what is maximised.",
        hints: [
          "Remember D = MB and S = MC in a competitive market without externalities.",
          "At equilibrium, what happens to the sum CS + PS compared to any lower or higher output?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "demand-supply-equilibrium",
        question:
          "A severe drought damages avocado orchards at the same time a widely publicised nutrition study boosts consumer demand for avocados. What is the guaranteed impact on the avocado market?",
        options: [
          "Equilibrium quantity unambiguously falls while equilibrium price is indeterminate",
          "Equilibrium price unambiguously rises while equilibrium quantity is indeterminate",
          "Both equilibrium price and equilibrium quantity unambiguously rise together",
          "Both equilibrium price and equilibrium quantity unambiguously fall together",
        ],
        answerIndex: 1,
        explanation:
          "Drought shifts supply left (higher P, lower Q), while the health study shifts demand right (higher P, higher Q). Both shifts push equilibrium price upwards, so P unambiguously rises; because they pull Q in opposite directions, the net effect on Q depends on which shift is larger.",
        hints: [
          "Trace the individual effect of S shifting left and D shifting right on P and Q separately.",
          "When two shifts push one variable in the same direction and the other in opposite directions, which variable is certain?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "When a bakery raises the price of sourdough loaves from $10 to $12, daily quantity demanded falls from 500 loaves to 450 loaves. What is the Price Elasticity of Demand (PED)?",
        options: [
          "2.00 (price elastic demand)",
          "0.25 (price inelastic demand)",
          "0.50 (price inelastic demand)",
          "1.20 (price elastic demand)",
        ],
        answerIndex: 2,
        explanation:
          "%ΔP = ((12 − 10) / 10) × 100 = +20%. %ΔQ_d = ((450 − 500) / 500) × 100 = −10%. PED = |−10% / +20%| = 0.50. Because 0 < 0.50 < 1, demand is price inelastic. Computing %ΔP / %ΔQ_d upside down gives the tempting distractor 2.00.",
        hints: [
          "Compute %ΔP = ((New − Old) / Old) × 100 and %ΔQ_d similarly.",
          "Remember PED puts quantity change in the numerator: |%ΔQ_d / %ΔP|.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "A boutique hotel faces a PED of 1.6 for weekday rooms. If management increases room prices by 10%, what happens to quantity demanded and total revenue?",
        options: [
          "Quantity demanded falls by 6.25% and total revenue increases",
          "Quantity demanded falls by 10% and total revenue remains unchanged",
          "Quantity demanded falls by 16% and total revenue increases",
          "Quantity demanded falls by 16% and total revenue decreases",
        ],
        answerIndex: 3,
        explanation:
          "With PED = 1.6, a +10% rise in price causes quantity demanded to fall by 1.6 × 10% = 16%. Because the percentage drop in quantity (16%) exceeds the percentage gain in price (10%), total revenue (P × Q) falls (specifically 1.10 × 0.84 = 0.924, down 7.6%).",
        hints: [
          "Rearrange PED = |%ΔQ_d / %ΔP| to find %ΔQ_d = 1.6 × 10%.",
          "When demand is price elastic (PED > 1), do price and total revenue move in the same or opposite direction?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q09",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "As a firm lowers price and moves downwards from left to right along a straight-line downward-sloping demand curve, how do the slope and the PED behave?",
        options: [
          "The slope remains constant while PED decreases continuously toward zero",
          "The slope remains constant while PED remains constant at every point",
          "Both the slope and PED increase continuously toward infinity",
          "The slope decreases continuously while PED remains unitary throughout",
        ],
        answerIndex: 0,
        explanation:
          "A linear demand curve has a constant slope (ΔP/ΔQ), but PED = (ΔQ/ΔP) × (P/Q) depends on the ratio P/Q. Moving down and right lowers P and raises Q, so PED falls continuously from ∞ at the price intercept, through 1 at the midpoint, to 0 at the quantity intercept.",
        hints: [
          "Does a straight line change its gradient from one point to another?",
          "Compare a $1 drop when price is $50 (2%) versus when price is $5 (20%).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "Why is the PED for a specific brand of sparkling mineral water much higher than the PED for drinking water as a broad product category?",
        options: [
          "Drinking water accounts for a larger share of income than a luxury brand",
          "A specific brand has many close substitutes whereas broad drinking water has none",
          "Consumers have a shorter time horizon when buying branded water than tap water",
          "Broad product categories are always defined as luxury goods in economics",
        ],
        answerIndex: 1,
        explanation:
          "The single strongest determinant of PED is the number and closeness of substitutes. Narrowly defined brands have abundant close rivals (other sparkling water brands), making buyers very price-sensitive, whereas broad essentials like drinking water have virtually no substitutes.",
        hints: [
          "Think about the SPLAT determinants of PED.",
          "If Brand X sparkling water doubles in price, what can you buy instead? What if ALL drinking water doubles?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q11",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "Average household income rises by 8%, causing quantity demanded of economy instant noodles to fall by 4%. What is the YED and how are economy instant noodles classified?",
        options: [
          "YED = +0.5; normal necessity good",
          "YED = −2.0; normal luxury good",
          "YED = −0.5; inferior good",
          "YED = +2.0; inferior good",
        ],
        answerIndex: 2,
        explanation:
          "YED = %ΔQ_d / %ΔY = (−4%) / (+8%) = −0.5. Never drop the negative sign on YED: any negative value indicates an inferior good whose demand falls as households earn more and switch to higher-quality meals.",
        hints: [
          "Keep the sign! Is quantity demanded moving in the same or opposite direction as income?",
          "Divide %ΔQ_d (−4%) by %ΔY (+8%).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "Over several decades of steady economic growth, the primary agricultural sector's share of GDP and employment typically declines while the tertiary services sector expands. How does YED explain this structural shift?",
        options: [
          "Agricultural staples are always inferior goods with negative YED as GDP grows",
          "Services have lower YED than basic foods, keeping service prices permanently below food prices",
          "Higher incomes reduce total spending on services while raising farm output proportionally",
          "Basic food has low positive YED (necessities) whereas services have high YED (> 1), attracting resources",
        ],
        answerIndex: 3,
        explanation:
          "Under Engel's Law, basic agricultural products are income-inelastic necessities (0 < YED < 1), so demand grows slowly as incomes rise. Services such as travel, healthcare, finance, and dining have YED > 1, so spending and employment expand much faster in the tertiary sector.",
        hints: [
          "Compare how much extra rice a household buys when income doubles versus extra travel, dining, or entertainment.",
          "Which sector has 0 < YED < 1 and which has YED > 1?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "When the market price of lithium batteries rises from $20 to $25, monthly quantity supplied increases from 400 units to 540 units. What is the Price Elasticity of Supply (PES)?",
        options: [
          "1.40 (price elastic supply)",
          "0.71 (price inelastic supply)",
          "1.75 (price elastic supply)",
          "0.35 (price inelastic supply)",
        ],
        answerIndex: 0,
        explanation:
          "%ΔP = ((25 − 20) / 20) × 100 = +25%. %ΔQ_s = ((540 − 400) / 400) × 100 = +35%. PES = (+35%) / (+25%) = 1.40. Because PES > 1, supply is price elastic. Inverting the ratio gives the trap 0.71.",
        hints: [
          "Find %ΔP from 20 to 25 and %ΔQ_s from 400 to 540 using initial values.",
          "Divide %ΔQ_s by %ΔP.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "A straight-line upward-sloping supply curve intersects the vertical Price axis at $6 (above the origin). What must be true about its PES at every positive output level?",
        options: [
          "PES is less than 1 (price inelastic) at every point",
          "PES is greater than 1 (price elastic) at every point",
          "PES equals exactly 1 (unitary elastic) at every point",
          "PES equals zero (perfectly inelastic) at every point",
        ],
        answerIndex: 1,
        explanation:
          "A useful geometric rule for linear supply curves: cutting the vertical Price axis means PES > 1 everywhere; passing through the origin means PES = 1 everywhere; cutting the horizontal Quantity axis means PES < 1 everywhere.",
        hints: [
          "Test two points on P = 6 + Q, say (Q=2, P=8) and (Q=4, P=10).",
          "Calculate %ΔQ (+100%) versus %ΔP (+25%) — is PES greater or less than 1?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "[HL] Why do global prices of primary commodities such as cocoa beans and crude oil fluctuate far more violently than prices of manufactured consumer electronics?",
        options: [
          "Primary commodities have high PED and high PES, amplifying small supply shifts",
          "Manufactured goods have perfectly inelastic supply due to fixed factory inventories",
          "Primary commodities combine low PED (few substitutes) with low PES (long production lags)",
          "Manufactured goods have negative YED, stabilising consumer expenditure during booms",
        ],
        answerIndex: 2,
        explanation:
          "Primary commodities are essential inputs/foods with few close substitutes (low PED) and face biological growing cycles, land constraints, or mining lags (low PES). When both D and S are very steep, even modest supply or demand shifts trigger dramatic vertical price swings.",
        hints: [
          "Sketch a steep demand curve intersecting a steep supply curve, then shift supply slightly left.",
          "Compare the vertical jump in price against a flat D and flat S diagram.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "demand-supply-equilibrium",
        question:
          "Farmland can be allocated to grow either soybeans or corn (competitive supply). If surging biofuel demand pushes corn prices sharply higher, what happens in the market for soybeans, ceteris paribus?",
        options: [
          "The supply curve of soybeans shifts rightwards, lowering equilibrium price and raising quantity",
          "The demand curve for soybeans shifts rightwards, raising both equilibrium price and quantity",
          "Quantity supplied of soybeans contracts along the existing supply curve with no curve shift",
          "The supply curve of soybeans shifts leftwards, raising equilibrium price and lowering quantity",
        ],
        answerIndex: 3,
        explanation:
          "In competitive supply, two crops compete for the same finite farmland. Higher corn prices make growing corn more profitable, so farmers reallocate land away from soybeans, shifting the soybean supply curve leftwards—raising soybean price and lowering equilibrium quantity. A common trap is confusing competitive supply with joint supply, which shifts the related good's supply rightwards.",
        hints: [
          "Ask whether farmers can grow corn and soybeans simultaneously on the same acre, or must choose between them.",
          "If farmers switch acres into more profitable corn, does soybean supply shift left or right?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "demand-supply-equilibrium",
        question:
          "Espresso machines and speciality coffee pods are strong complements. If a trade disruption makes espresso machines significantly more expensive, what happens in the market for speciality coffee pods, ceteris paribus?",
        options: [
          "Demand for coffee pods shifts rightwards, raising equilibrium price and equilibrium quantity",
          "Demand for coffee pods shifts leftwards, lowering equilibrium price and equilibrium quantity",
          "Supply of coffee pods shifts leftwards, raising equilibrium price and lowering equilibrium quantity",
          "Quantity demanded of coffee pods extends downwards along the unchanged coffee-pod demand curve",
        ],
        answerIndex: 1,
        explanation:
          "Complements are consumed together, so pricier espresso machines reduce purchases of machines and therefore reduce demand for coffee pods at every pod price, shifting pod demand leftwards and lowering both equilibrium price and quantity. Students often mistake complements for substitutes (which shift demand rightwards when a rival's price rises).",
        hints: [
          "Are espresso machines and coffee pods used instead of each other, or jointly together?",
          "Because the price change occurs in espresso machines—not pods themselves—expect a shift of the pod demand curve.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "Why does household demand for table salt typically have a much lower PED than household demand for new passenger cars?",
        options: [
          "Table salt absorbs a tiny share of household income, so even a large percentage price rise barely dents budgets",
          "New passenger cars have far fewer close brand substitutes than household table salt does",
          "Table salt is classified as a normal luxury good whereas new passenger cars are inferior goods",
          "Consumers face a much shorter decision horizon when purchasing passenger cars than when buying table salt",
        ],
        answerIndex: 0,
        explanation:
          "Proportion of consumer income spent is a key determinant of PED: items taking a tiny fraction of budgets (such as table salt or matches) remain strongly price inelastic because a 20% price rise adds mere cents, whereas big-ticket cars absorb huge budget shares and trigger careful comparison shopping. A common misconception is confusing budget share with necessity or claiming cars lack substitutes.",
        hints: [
          "Think about how a 20% price increase feels on a $1 box of salt versus a $30,000 car.",
          "Which determinant of PED compares an item's cost to total household spending?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "On the night of a sold-out stadium concert, the venue's 40,000 seats are completely fixed regardless of last-minute resale prices. What is the PES of concert seats in this momentary run, and what shape is the supply curve?",
        options: [
          "PES equals infinity (perfectly price elastic), shown by a horizontal supply curve",
          "PES equals 1 (unitary price elastic), shown by a ray passing through the origin",
          "PES lies between 0 and 1 (price inelastic), shown by a steeply upward-sloping curve",
          "PES equals 0 (perfectly price inelastic), shown by a vertical supply curve",
        ],
        answerIndex: 3,
        explanation:
          "In the momentary run, quantity supplied cannot change at all (%ΔQ_s = 0) no matter how high price rises, giving PES = 0% / %ΔP = 0—drawn as a vertical supply line at Q = 40,000. Students frequently confuse vertical perfectly inelastic supply (PES = 0) with horizontal perfectly elastic supply (PES = ∞).",
        hints: [
          "If quantity supplied stays locked at 40,000 seats, what is %ΔQ_s in the PES numerator?",
          "Match zero quantity responsiveness to a vertical versus horizontal curve.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m1-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "During a recession, real household incomes fall by 6%. Comparing a discount supermarket selling budget staples (YED = −0.8) with a luxury watchmaker (YED = +2.5), what sales changes should managers anticipate, ceteris paribus?",
        options: [
          "Discount supermarket sales fall by 4.8% while luxury watch sales rise by 15%",
          "Discount supermarket sales fall by 4.8% while luxury watch sales fall by 15%",
          "Discount supermarket sales rise by 4.8% while luxury watch sales fall by 15%",
          "Discount supermarket sales rise by 7.5% while luxury watch sales fall by 2.4%",
        ],
        answerIndex: 2,
        explanation:
          "Rearranging YED = %ΔQ_d / %ΔY gives %ΔQ_d = YED × %ΔY. For the discount supermarket (inferior good), (−0.8) × (−6%) = +4.8% as shoppers trade down; for the luxury watchmaker, (+2.5) × (−6%) = −15%. The most common student trap is dropping the minus signs on YED and %ΔY, wrongly predicting that inferior-good sales decline during recessions, or dividing %ΔY by YED (yielding 7.5% and 2.4%).",
        hints: [
          "Multiply each good's YED by %ΔY = −6%, paying careful attention to negative × negative.",
          "Remember inferior goods (YED < 0) expand when incomes fall during recessions.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 2: PRICE CONTROLS, INDIRECT TAXES, SUBSIDIES & WELFARE
  // ===========================================================================
  {
    id: "2a-markets-elasticities-gov-m2",
    title: "MCQ Paper 2 · Price Controls, Taxes, Subsidies & Welfare",
    level: "SL",
    questions: [
      {
        id: "2a-markets-elasticities-gov-m2-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "government-intervention-welfare",
        question:
          "For a government-imposed price ceiling (maximum price) on staple rice to be binding, where must it be set and what immediate market imbalance does it create?",
        options: [
          "Above the equilibrium price, creating persistent excess supply",
          "Below the equilibrium price, creating persistent excess supply",
          "Above the equilibrium price, creating persistent excess demand",
          "Below the equilibrium price, creating persistent excess demand",
        ],
        answerIndex: 3,
        explanation:
          "A price ceiling is a legal cap above which prices cannot rise. To bind, it must be set below the free-market equilibrium price (P_max < P_e), preventing price from rising to clear the market and causing persistent excess demand (a shortage, Q_d > Q_s).",
        hints: [
          "Think of a ceiling stopping a price from rising upward.",
          "When price is forced below P_e, is Q_d larger or smaller than Q_s?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "government-intervention-welfare",
        question:
          "The equilibrium price of bottled cooking oil is $14. A municipality enacts a legal maximum price of $18 per bottle. What is the direct effect on the market price and quantity traded?",
        options: [
          "No direct effect: the ceiling is non-binding and the market remains at $14",
          "Price jumps to $18, creating a persistent surplus of unsold cooking oil",
          "Price falls below $14, creating long queues and a parallel market",
          "Supply shifts rightwards until equilibrium price matches the $18 cap",
        ],
        answerIndex: 0,
        explanation:
          "Because the legal maximum ($18) is higher than the prevailing market equilibrium ($14), the cap is non-binding. Buyers and sellers continue trading freely at $14 with zero shortage or surplus.",
        hints: [
          "Does a law saying 'you may not charge MORE than $18' stop anyone from trading at $14?",
          "Check whether P_max < P_e or P_max > P_e.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "government-intervention-welfare",
        question:
          "Which outcome is a well-documented unintended consequence of long-term binding rent controls in major cities?",
        options: [
          "Rapid expansion in newly built private rental apartments and rising maintenance quality",
          "Emergence of parallel markets, landlord under-maintenance, and non-price rationing",
          "Accumulation of vacant surplus apartments that the municipality must purchase",
          "Complete elimination of deadweight welfare loss in the housing market",
        ],
        answerIndex: 1,
        explanation:
          "Binding rent ceilings hold rents below equilibrium, reducing the quantity of rental units supplied while raising quantity demanded. Resulting shortages encourage parallel markets (illegal side payments / 'key money'), queues, discrimination, and reduced landlord maintenance.",
        hints: [
          "When landlords earn capped rents below market value and face dozens of applicants per flat, how do incentives change?",
          "Consider quality maintenance and illegal side-payments when shortages persist.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q04",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "government-intervention-welfare",
        question:
          "A government introduces a binding agricultural price floor on wheat above the market equilibrium price to boost farm incomes. What immediate consequence arises?",
        options: [
          "A persistent wheat shortage develops, prompting illegal parallel markets",
          "Consumer surplus expands sharply as bakery bread prices fall",
          "A persistent wheat surplus develops, often requiring costly government purchases",
          "Domestic farmers cut wheat acreage sharply due to lower selling prices",
        ],
        answerIndex: 2,
        explanation:
          "At P_min > P_e, farmers expand quantity supplied while buyers contract quantity demanded, generating a persistent surplus (Q_s > Q_d). Maintaining the floor typically forces the government to buy, store, or subsidise export of the excess crop at substantial taxpayer expense.",
        hints: [
          "Where does a binding price floor sit relative to P_e?",
          "Compare Q_s and Q_d at a price set above equilibrium.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "In a competitive market for low-skilled labour, the government sets a national minimum wage above the market-clearing wage. According to the standard supply-and-demand model, what occurs?",
        options: [
          "A shortage of workers emerges as firms hire more staff at the higher wage",
          "Both employment and total firm profits rise due to lower labour costs",
          "The supply curve of labour shifts leftwards until wages return to equilibrium",
          "Workers who keep jobs earn higher wages, while a labour surplus (unemployment) emerges",
        ],
        answerIndex: 3,
        explanation:
          "A binding minimum wage acts as a price floor in the labour market (W_min > W_e). Quantity of labour supplied rises (more people want jobs) while quantity demanded by firms falls, creating excess supply of labour (unemployment), even as employed workers enjoy higher hourly pay.",
        hints: [
          "In a labour market diagram, who supplies labour (workers) and who demands labour (firms)?",
          "When wage is held above W_e, does Q_s of labour exceed Q_d of labour?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "government-intervention-welfare",
        question:
          "How does the supply-curve shift of a specific (per-unit) indirect tax differ from that of an ad valorem (percentage) indirect tax?",
        options: [
          "A specific tax shifts supply vertically upwards in parallel; an ad valorem tax pivots supply upwards",
          "A specific tax shifts supply vertically downwards; an ad valorem tax shifts demand downwards",
          "A specific tax pivots supply upwards; an ad valorem tax shifts supply upwards in parallel",
          "Both taxes cause identical parallel rightward shifts of the market supply curve",
        ],
        answerIndex: 0,
        explanation:
          "A specific tax adds the same fixed dollar amount ($t) at every quantity, creating a parallel vertical upward shift. An ad valorem tax (such as 10% GST) charges a larger dollar sum at higher prices, causing the vertical gap between S_1 and S_2 to widen as price rises (an upward pivot).",
        hints: [
          "Compare a flat $2 per bottle tax versus a 10% sales tax on a $10 item vs a $100 item.",
          "Does the vertical dollar gap stay constant or grow wider at higher prices?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "A government places a $3 per pack specific indirect tax on cigarettes, where PED = 0.3 and PES = 1.8. How is the economic burden (incidence) of the tax distributed?",
        options: [
          "Producers bear almost the entire burden because the tax is legally collected from sellers",
          "Consumers bear the majority of the burden because demand is much more inelastic than supply",
          "Consumers and producers split the $3 tax evenly regardless of elasticity values",
          "Neither group bears any burden because government revenue offsets total welfare loss",
        ],
        answerIndex: 1,
        explanation:
          "Tax incidence is governed by relative elasticities, not legal collection point. Because PED (0.3) < PES (1.8), buyers are far less responsive to price hikes than sellers, so firms pass most of the $3 tax onto consumers through a steep rise in retail price.",
        hints: [
          "Recall the Golden Rule of Tax Incidence: which side bears more — the elastic or inelastic side?",
          "Compare PED = 0.3 against PES = 1.8.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "Before tax, a market clears at P_e = $20 and Q_e = 300 units. After a $6 per-unit indirect tax is imposed, consumers pay P_c = $24, producers keep P_p = $18, and quantity falls to Q_t = 250 units. What is the total consumer tax burden?",
        options: [
          "$1,500",
          "$500",
          "$1,000",
          "$1,200",
        ],
        answerIndex: 2,
        explanation:
          "Consumers pay P_c − P_e = $24 − $20 = $4 per unit on the 250 units bought after tax, so Consumer Tax Burden = $4 × 250 = $1,000. ($1,500 is total government tax revenue = $6 × 250; $500 is producer tax burden = $2 × 250; $1,200 wrongly multiplies $4 by the pre-tax Q_e = 300.)",
        hints: [
          "First find how much MORE per unit consumers pay compared to the pre-tax price P_e = $20.",
          "Multiply the consumer per-unit burden by the post-tax quantity Q_t = 250 (not Q_e!).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q09",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "government-intervention-welfare",
        question:
          "Suppose a life-saving medication has perfectly price inelastic demand (PED = 0) and upward-sloping supply. If a $5 per-unit specific tax is levied on producers, what happens to consumer price and deadweight welfare loss?",
        options: [
          "Consumer price rises by $2.50 and deadweight loss rises significantly",
          "Consumer price stays unchanged and producers pay the full $5 tax",
          "Consumer price rises by $5 and quantity traded drops sharply, creating huge DWL",
          "Consumer price rises by the full $5, quantity is unchanged, and deadweight loss is zero",
        ],
        answerIndex: 3,
        explanation:
          "With a vertical demand curve (PED = 0), shifting supply upwards by $5 raises market price by the entire $5 while equilibrium quantity stays completely unchanged (Q_t = Q_e). Because no mutually beneficial trades are lost (Q_e − Q_t = 0), DWL = ½ × 5 × 0 = $0.",
        hints: [
          "Sketch a vertical demand curve and shift an upward-sloping supply curve up vertically by $5.",
          "Check whether Q_t differs from Q_e — recall DWL = ½ × t × (Q_e − Q_t).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q10",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Describe",
        guideRef: "government-intervention-welfare",
        question:
          "How does a per-unit government subsidy paid to producers of solar panels affect the supply curve, consumer price, and producer total price received?",
        options: [
          "Supply shifts vertically downwards, consumer price falls, and total producer price rises",
          "Supply shifts vertically upwards, consumer price rises, and total producer price falls",
          "Demand shifts vertically upwards, raising both consumer price and producer price",
          "Supply shifts vertically downwards, causing both consumer price and producer price to fall",
        ],
        answerIndex: 0,
        explanation:
          "A per-unit subsidy lowers marginal production cost by $s, shifting supply vertically downwards (rightwards) from S_1 to S_2 = S_1 − s. Consumers enjoy a lower market price (P_c < P_e), output expands, and producers receive P_p = P_c + s > P_e.",
        hints: [
          "Does a subsidy increase or decrease firms' effective cost per unit?",
          "Remember producers receive BOTH the consumer price P_c AND the government subsidy s.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "A government pays producers a $4 per-unit subsidy on electric bicycles, expanding equilibrium output from 300 units to 350 units per month. What is the monthly government expenditure on the subsidy?",
        options: [
          "$1,200",
          "$1,400",
          "$200",
          "$100",
        ],
        answerIndex: 1,
        explanation:
          "The government must pay $4 on EVERY unit sold after the subsidy (Q_sub = 350), not just the 50 extra units or the old 300 units! Total government cost = $4 × 350 = $1,400. ($100 is the DWL = ½ × 4 × 50; $1,200 uses pre-subsidy Q_e = 300.)",
        hints: [
          "Does the government pay the $4 subsidy only on the 50 extra units, or on every unit sold?",
          "Use Government Cost = s × Q_sub.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "government-intervention-welfare",
        question:
          "In a competitive market with no externalities, why does a per-unit subsidy generate a deadweight welfare loss even though both Consumer Surplus and Producer Surplus increase?",
        options: [
          "Consumers purchase fewer units than at the competitive free-market equilibrium",
          "Producers cut output below allocative efficiency to capture extra subsidy profits",
          "Government expenditure exceeds the combined CS and PS gains because MC exceeds MB beyond Q_e",
          "Subsidies eliminate Producer Surplus completely while transferring all gains to taxpayers",
        ],
        answerIndex: 2,
        explanation:
          "Beyond Q_e, society's marginal cost of producing additional units exceeds consumers' marginal benefit (MC > MB). Consequently, total taxpayer subsidy outlay (s × Q_sub) exceeds the increase in CS + PS by the overproduction DWL triangle ½ × s × (Q_sub − Q_e).",
        hints: [
          "Compare total taxpayer cost against the sum of new Consumer Surplus and Producer Surplus gained.",
          "For units between Q_e and Q_sub, is the S = MC curve above or below the D = MB curve?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "A per-unit subsidy is granted to producers of a staple good whose demand is relatively price inelastic compared to supply (PED < PES). Who captures the larger share of the per-unit subsidy benefit?",
        options: [
          "Producers, because consumer price stays nearly constant while producer price jumps",
          "Government taxpayers, because inelastic demand keeps fiscal subsidy costs minimal",
          "Producers and consumers always divide any per-unit subsidy strictly 50/50",
          "Consumers, because market price falls steeply relative to the smaller rise in producer net price",
        ],
        answerIndex: 3,
        explanation:
          "Just as the more inelastic side bears more of a tax, the more inelastic side captures more of a subsidy! When demand is steeper (PED < PES), shifting S downwards causes a steep vertical drop in consumer price (P_e − P_c) and a smaller rise in producer net price (P_p − P_e).",
        hints: [
          "Draw a steep demand curve and a flatter supply curve, then shift supply vertically downwards.",
          "Compare the drop from P_e to P_c against the rise from P_e to P_p.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "government-intervention-welfare",
        question:
          "Why are specific indirect taxes on everyday essentials such as petrol and cooking gas widely criticised on equity grounds?",
        options: [
          "They are regressive, taking a higher share of income from poorer households who also absorb most of the incidence",
          "They are progressive, discouraging high-income earners from investing in productive capital",
          "They raise consumer surplus disproportionately for wealthy drivers while cutting government revenue",
          "They force producers to bear 100% of the tax burden, driving essential goods out of production",
        ],
        answerIndex: 0,
        explanation:
          "Essentials take up a much higher proportion of a low-income household's budget than a wealthy household's budget (making indirect taxes regressive), and low PED means consumers bear most of the tax via higher retail prices — worsening income equity unless offset by targeted transfers.",
        hints: [
          "Compare the tax paid as a percentage of income for a $20,000 earner vs a $200,000 earner buying the same fuel.",
          "Combine regressivity with the tax incidence rule for inelastic goods.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "When a government imposes a heavy specific indirect tax on a domestically manufactured product with relatively elastic demand, what is the likely impact on workers employed in that industry?",
        options: [
          "Employment expands rapidly as firms hire more staff to pay higher government revenues",
          "Employment tends to fall because lower equilibrium output reduces firms' demand for labour",
          "Wages automatically increase by the full amount of the tax to protect worker welfare",
          "Workers remain completely unaffected because indirect taxes only affect consumer surplus",
        ],
        answerIndex: 1,
        explanation:
          "Because labour is a derived demand tied to output, contracting equilibrium production from Q_e to Q_t (especially sharply when PED is elastic) reduces firms' need for labour, risking lay-offs or reduced working hours.",
        hints: [
          "What happens to quantity produced Q_t compared to Q_e after an indirect tax?",
          "If factories produce substantially fewer units, how does that affect hiring?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q16",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "government-intervention-welfare",
        question:
          "The competitive equilibrium wage for warehouse staff in a region is $19 per hour. Parliament enacts a national minimum wage of $15 per hour. What is the direct effect on this regional warehouse labour market?",
        options: [
          "Hourly wages drop to $15, creating a persistent shortage of warehouse applicants",
          "Hourly wages rise above $19, creating substantial structural unemployment",
          "No direct market effect occurs because the $15 floor lies below equilibrium and is non-binding",
          "Labour demand shifts rightwards until the market clears at exactly $15 per hour",
        ],
        answerIndex: 2,
        explanation:
          "A price floor (minimum wage) only binds when set ABOVE the market-clearing equilibrium (W_min > W_e). Because employers already pay $19 per hour—above the $15 statutory minimum—the law is non-binding and creates zero unemployment or wage change. A frequent student mistake is assuming every minimum wage automatically causes unemployment or pulls wages down to the legal floor.",
        hints: [
          "Does a rule forbidding wages BELOW $15 prevent employers from continuing to pay $19?",
          "Check whether W_min ($15) sits above or below W_e ($19).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "The equilibrium price of heating fuel is $8 per litre with 500 litres traded daily. A binding price ceiling is imposed at $6 per litre, at which suppliers offer 350 litres and buyers demand 650 litres. By how much does daily producer revenue change?",
        options: [
          "Producer revenue falls by $1,900 (from $4,000 down to $2,100)",
          "Producer revenue falls by $100 (from $4,000 down to $3,900)",
          "Producer revenue falls by $1,000 (from $4,000 down to $3,000)",
          "Producer revenue rises by $1,200 (from $4,000 up to $5,200)",
        ],
        answerIndex: 0,
        explanation:
          "Initial producer revenue is $8 × 500 = $4,000. Under a binding ceiling, actual legal sales are constrained by the smaller quantity supplied (Q_s = 350 litres), yielding $6 × 350 = $2,100—a decline of $1,900. The classic trap is multiplying $6 by quantity demanded (650 litres → $3,900) or by pre-ceiling quantity (500 litres → $3,000), ignoring that firms cannot sell units they do not supply.",
        hints: [
          "Under a shortage (Q_d = 650, Q_s = 350), how many litres are actually sold legally?",
          "Subtract initial revenue ($8 × 500) from post-ceiling revenue ($6 × Q_s).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "Before taxation, luxury sailboats clear at $40,000 with 100 boats sold yearly. A $5,000 specific indirect tax is levied on boatbuilders, raising buyer price to $41,000 and cutting sales to 80 boats. What are the producer tax burden per boat and total producer tax burden?",
        options: [
          "$1,000 per boat and $80,000 in total",
          "$4,000 per boat and $400,000 in total",
          "$5,000 per boat and $400,000 in total",
          "$4,000 per boat and $320,000 in total",
        ],
        answerIndex: 3,
        explanation:
          "Because buyers pay $41,000 (only $1,000 above P_e = $40,000), boatbuilders keep P_p = $41,000 − $5,000 = $36,000, absorbing $40,000 − $36,000 = $4,000 per boat (reflecting elastic luxury demand). Across Q_t = 80 boats sold, total producer burden = $4,000 × 80 = $320,000. Common traps are multiplying $4,000 by pre-tax Q_e = 100 ($400,000) or quoting the consumer burden ($1,000/boat, $80,000).",
        hints: [
          "Find producer net price P_p = P_c − t, then compute P_e − P_p for the per-unit producer burden.",
          "Multiply the per-unit producer burden by the post-tax quantity Q_t = 80 (not Q_e = 100).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q19",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "government-intervention-welfare",
        question:
          "Empirical studies frequently observe that modest increases in a national minimum wage cause far smaller job losses than the basic competitive labour-market diagram predicts. Which factor best explains why employment may barely fall?",
        options: [
          "Higher statutory wages shift the labour supply curve leftwards until unemployment disappears",
          "Higher minimum wages always reduce firms' unit labour costs below competitive equilibrium",
          "Higher pay can lift worker productivity and retention, or offset employers' monopsony power",
          "Firms are legally required to hire every worker who enters the labour force at the floor wage",
        ],
        answerIndex: 2,
        explanation:
          "In real-world labour markets, modest minimum-wage rises may cause minimal unemployment when labour demand is inelastic, when higher pay boosts worker morale, retention, and productivity, or when dominant employers hold monopsony wage-setting power. Claiming a wage floor shifts labour supply leftwards confuses a movement along labour supply with a curve shift.",
        hints: [
          "Think about the evaluation nuances in the IB guide for minimum wages beyond the simple textbook diagram.",
          "How do worker productivity gains and monopsony employers change the employment prediction?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m2-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "A wealthy trading bloc maintains a high agricultural price floor on dairy products by buying massive domestic surpluses and selling them overseas at subsidised below-cost prices. What is a major global equity consequence of this surplus disposal?",
        options: [
          "Global dairy prices surge dramatically, enriching smallholder farmers in low-income nations",
          "Subsidised dumping depresses world dairy prices, undercutting unsubsidised farmers in poorer nations",
          "Domestic taxpayers earn net fiscal profits while global allocative efficiency is fully restored",
          "Foreign consumers experience severe dairy shortages because domestic surpluses shrink world supply",
        ],
        answerIndex: 1,
        explanation:
          "Exporting government-bought price-floor surpluses onto world markets at artificially low prices (subsidised dumping) floods global supply and depresses world prices, making it impossible for unsubsidised farmers in developing countries to compete. Students sometimes wrongly assume domestic price floors raise world prices or generate net profits for domestic taxpayers.",
        hints: [
          "What happens to global market supply and world price when a huge surplus is dumped abroad cheaply?",
          "Consider how depressed world prices affect unsubsidised farmers in developing economies.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 3: HL BEHAVIOURAL ECONOMICS & QUANTITATIVE MODELLING
  // ===========================================================================
  {
    id: "2a-markets-elasticities-gov-m3",
    title: "MCQ Paper 3 · HL Behavioural Economics & Quantitative Modelling",
    level: "HL",
    questions: [
      {
        id: "2a-markets-elasticities-gov-m3-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "demand-supply-equilibrium",
        question:
          "[HL] How does the Law of Diminishing Marginal Utility help explain why an individual's demand curve slopes downwards?",
        options: [
          "Total utility falls to zero immediately after consuming the first unit of any good",
          "Each additional unit yields less extra satisfaction, so buyers only purchase more at lower prices",
          "Marginal cost falls with every unit consumed, allowing consumers to pay higher prices",
          "Consumers' nominal wages automatically decline whenever they buy larger quantities",
        ],
        answerIndex: 1,
        explanation:
          "As a consumer consumes successive extra units within a period, the extra satisfaction (marginal utility / marginal benefit) declines. Because a rational consumer only buys a unit if MB ≥ P, price must fall to entice purchase of additional units.",
        hints: [
          "Compare your willingness to pay for your first slice of pizza versus your fifth slice.",
          "Link declining marginal benefit to the price required to buy another unit.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "demand-supply-equilibrium",
        question:
          "[HL] Why does the short-run Law of Diminishing Marginal Returns cause a competitive firm's supply curve to slope upwards?",
        options: [
          "Adding extra workers to fixed capital continually lowers marginal cost as output expands",
          "Fixed capital expands faster than labour in the short run, lifting product prices",
          "Falling marginal product raises marginal cost per extra unit, requiring higher prices to expand output",
          "Consumers demand higher quality when firms produce larger quantities in the short run",
        ],
        answerIndex: 2,
        explanation:
          "When more variable inputs (labour) are added to fixed capital in the short run, marginal product eventually declines. Each extra unit of output requires more labour input, driving up marginal cost (MC); firms only expand output if market price rises to cover higher MC.",
        hints: [
          "Trace the chain: fixed capital + more workers → what happens to Marginal Product (MP)?",
          "When MP falls while wages stay constant, what happens to Marginal Cost (MC)?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "demand-supply-equilibrium",
        question:
          "[HL] A competitive market is given by {{Q_d = 80 - 2P}} and {{Q_s = -10 + P}} (price in $, quantity in single units). What is Consumer Surplus at equilibrium?",
        options: [
          "$300",
          "$200",
          "$400",
          "$100",
        ],
        answerIndex: 3,
        explanation:
          "Set 80 − 2P = −10 + P → 3P = 90 → P_e = $30, so Q_e = 80 − 60 = 20 units. Demand price-intercept (Q_d = 0): P_max = 80 / 2 = $40. Thus CS = ½ × 20 × (40 − 30) = $100. ($200 forgets the ½ factor in the triangle area; $300 wrongly uses P_e instead of P_max − P_e.)",
        hints: [
          "First solve 80 − 2P = −10 + P to find P_e and Q_e.",
          "Set Q_d = 0 to find the vertical price intercept P_max, then use CS = ½ × Q_e × (P_max − P_e).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "demand-supply-equilibrium",
        question:
          "[HL] Given {{Q_d = 100 - 5P}} and {{Q_s = -20 + 5P}} (price in $, quantity in single units), what is Producer Surplus at market equilibrium?",
        options: [
          "$160",
          "$320",
          "$240",
          "$80",
        ],
        answerIndex: 0,
        explanation:
          "Set 100 − 5P = −20 + 5P → 10P = 120 → P_e = $12 and Q_e = 100 − 60 = 40 units. Supply price-intercept (Q_s = 0): 5P = 20 → P_min = $4. Producer Surplus = ½ × 40 × (12 − 4) = $160. ($240 wrongly assumes P_min = 0; $320 forgets the ½.)",
        hints: [
          "Solve for equilibrium (P_e, Q_e), then set Q_s = 0 to find the supply price-intercept P_min.",
          "Compute PS = ½ × Q_e × (P_e − P_min).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q05",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Define",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] Which description best captures Herbert Simon's concept of bounded rationality in behavioural economics?",
        options: [
          "Consumers deliberately minimise utility in order to promote social equality",
          "Consumers face limited time, information, and cognitive power, leading them to use heuristics and satisfice",
          "Consumers possess complete market data yet always choose the highest-priced brand",
          "Consumers maximise long-run lifetime utility using perfect probability calculations",
        ],
        answerIndex: 1,
        explanation:
          "Bounded rationality recognises that human brains have finite cognitive capacity, time, and information. Instead of solving complex optimisation equations, consumers use mental shortcuts (heuristics) and satisfice by selecting a 'good enough' option.",
        hints: [
          "Think about why real shoppers don't calculate marginal utility per dollar across 400 supermarket cereals.",
          "Which key terms pair directly with bounded rationality: heuristics and satisficing?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] In an Ultimatum Game experiment, Player 1 offers to keep $85 of a $100 prize and give $15 to Player 2. Player 2 rejects the offer so both receive $0. Which behavioural concept does Player 2's rejection illustrate?",
        options: [
          "Bounded rationality caused by inability to verify that $15 exceeds $0",
          "Availability bias driven by recent vivid memories of cash prizes",
          "Bounded selfishness, where fairness norms outweigh pure personal monetary gain",
          "Anchoring bias caused by focusing strictly on the $15 payout",
        ],
        answerIndex: 2,
        explanation:
          "Strict rational self-interest predicts accepting any positive amount ($15 > $0). Rejecting an unfair split to punish greed demonstrates bounded selfishness — real people value fairness, reciprocity, and equity alongside monetary payoffs.",
        hints: [
          "Did Player 2 misunderstand arithmetic, or deliberately sacrifice $15 to punish unfairness?",
          "Recall the '3 B's': bounded rationality, bounded self-control, and bounded selfishness.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] A supermarket switches yoghurt labels from 'Contains 10% fat' to '90% fat-free' without altering the recipe, and weekly sales surge by 28%. Which cognitive bias is being exploited?",
        options: [
          "Availability bias",
          "Bounded selfishness",
          "Loss aversion bias",
          "Framing bias",
        ],
        answerIndex: 3,
        explanation:
          "Framing bias occurs when presenting mathematically identical information in a positive versus negative wording alters consumer choices. '90% fat-free' evokes health gains whereas '10% fat' highlights negative attributes.",
        hints: [
          "Notice that the factual nutritional content did not change at all — only how the sentence was worded.",
          "Which bias deals with how identical information is presented?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] An online retailer displays a wristwatch with a crossed-out tag of '$450' right beside a sale price of '$210', persuading shoppers that $210 is an exceptional bargain even though similar watches sell elsewhere for $180. Which bias is this?",
        options: [
          "Anchoring bias, because buyers fixate on the initial $450 reference figure",
          "Availability bias, because buyers recall recent news stories about watch shortages",
          "Bounded self-control, because buyers cannot resist wearing watches immediately",
          "Mandated choice, because buyers are forced to select a delivery option",
        ],
        answerIndex: 0,
        explanation:
          "Anchoring bias causes people to rely excessively on the first piece of numerical information offered (the $450 'anchor') when judging subsequent value, making $210 seem cheap even when $180 rivals exist.",
        hints: [
          "What psychological role does the crossed-out '$450' play?",
          "It acts as an initial numerical reference point that pulls value judgements upwards.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] Immediately after dramatic media footage of a coastal typhoon, homeowners buy far more storm insurance even though long-term meteorological probabilities have not changed. Which cognitive bias best explains this?",
        options: [
          "Status quo bias causing households to leave existing policies untouched",
          "Availability bias causing households to overweight vivid, easily recalled events",
          "Anchoring bias caused by insurers displaying crossed-out premiums",
          "Framing bias caused by quoting monthly rather than annual premiums",
        ],
        answerIndex: 1,
        explanation:
          "Availability bias leads people to assess the likelihood of an event by how easily vivid examples come to mind. Dramatic news coverage makes disasters mentally 'available', causing people to overestimate objective risk.",
        hints: [
          "Why did demand spike specifically right AFTER vivid television footage?",
          "Which bias ties perceived probability to how easily examples pop into memory?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] In Kahneman and Tversky's Prospect Theory, how does loss aversion explain the endowment effect?",
        options: [
          "Consumers value monetary gains twice as intensely as equivalent monetary losses",
          "Consumers ignore sunk costs completely when reselling personal possessions",
          "Giving up an owned item feels like a painful loss, so owners demand more to sell it than they would pay to buy it",
          "Consumers prefer risky gambles with uncertain payoffs over certain equivalent gains",
        ],
        answerIndex: 2,
        explanation:
          "Because losing an item hurts roughly twice as much psychologically as acquiring the exact same item feels good, once a consumer owns a good (making ownership their reference point), parting with it feels like a loss — driving their selling price well above their buying price.",
        hints: [
          "Compare the steepness of the Prospect Theory value curve in the Losses quadrant versus the Gains quadrant.",
          "Does selling something you already own feel like a foregone gain or an active loss?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] A transport authority requires every driver renewing a licence online to actively select either 'Yes, register me as an organ donor' or 'No, do not register me' before submitting the form. Which type of choice architecture is this?",
        options: [
          "Default choice",
          "Restricted choice",
          "Financial disincentive",
          "Mandated choice",
        ],
        answerIndex: 3,
        explanation:
          "Mandated choice requires decision-makers to make an explicit active choice rather than leaving a pre-selected default (default choice) or limiting the number of options to prevent overload (restricted choice).",
        hints: [
          "Notice neither box is pre-ticked, and the user cannot skip the question.",
          "Match active forced decision-making to default, restricted, or mandated choice.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] Why does the separation of ownership from control in large corporations frequently lead managers to pursue profit satisficing rather than strict profit maximization?",
        options: [
          "Salaried managers aim for satisfactory profit to satisfy shareholders while preserving job security and lower stress",
          "Shareholders legally prohibit chief executives from earning abnormal economic profits",
          "Large corporations always know their exact marginal revenue and marginal cost curves",
          "Satisficing automatically guarantees higher short-run dividends than setting MC = MR",
        ],
        answerIndex: 0,
        explanation:
          "Under the principal–agent problem, dispersed shareholders (principals) cannot monitor every managerial decision. Salaried managers (agents) face imperfect data on exact MC/MR and often settle for a 'satisfactory' profit that keeps shareholders quiet while protecting executive perks and stability.",
        hints: [
          "Who owns a publicly listed corporation (principals) and who runs it day-to-day (agents)?",
          "Do their personal incentives align 100% with squeezing every last dollar of profit?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q13",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Derive",
        guideRef: "government-intervention-welfare",
        question:
          "[HL] Before taxation, market supply is {{Q_s = -15 + 3P}}. The government imposes a specific indirect tax of $4 per unit on producers. What is the new post-tax supply equation?",
        options: [
          "{{Q_s' = -19 + 3P}}",
          "{{Q_s' = -27 + 3P}}",
          "{{Q_s' = -3 + 3P}}",
          "{{Q_s' = -15 + 7P}}",
        ],
        answerIndex: 1,
        explanation:
          "After a $4 specific tax, producers only keep net price (P − 4). Substituting into supply gives Q_s' = −15 + 3(P − 4) = −15 + 3P − 12 = −27 + 3P. Subtracting 4 from −15 to get −19 + 3P is the #1 HL Paper 3 algebra mistake!",
        hints: [
          "When consumers pay P, how much does the producer actually keep after paying a $4 tax?",
          "Substitute (P − 4) in place of P inside Q_s = −15 + 3P and expand carefully.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q14",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "[HL] A market has {{Q_d = 120 - 3P}} and {{Q_s = 3P}} (price in $, quantity in single units). The government levies a specific tax of $8 per unit. What is the resulting Deadweight Welfare Loss (DWL)?",
        options: [
          "$96",
          "$384",
          "$48",
          "$24",
        ],
        answerIndex: 2,
        explanation:
          "Pre-tax: 120 − 3P = 3P → P_e = $20, Q_e = 60. Post-tax supply: Q_s' = 3(P − 8) = −24 + 3P. Set 120 − 3P = −24 + 3P → 6P = 144 → P_c = $24, Q_t = 120 − 72 = 48. DWL = ½ × t × (Q_e − Q_t) = ½ × 8 × (60 − 48) = $48. ($96 forgets the ½; $384 is government tax revenue = 8 × 48.)",
        hints: [
          "First find pre-tax Q_e from 120 − 3P = 3P, then substitute (P − 8) into Q_s to find post-tax Q_t.",
          "Use the triangle area formula DWL = ½ × t × (Q_e − Q_t).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "[HL] A market is modelled by {{Q_d = 90 - 2P}} and {{Q_s = -10 + 3P}}. The government introduces a per-unit subsidy of $5 paid to producers. What is the total government expenditure on this subsidy?",
        options: [
          "$250",
          "$30",
          "$15",
          "$280",
        ],
        answerIndex: 3,
        explanation:
          "Post-subsidy supply replaces P with (P + 5): Q_s' = −10 + 3(P + 5) = 5 + 3P. Set 90 − 2P = 5 + 3P → 5P = 85 → P_c = $17, so Q_sub = 90 − 2(17) = 56 units. Total government expenditure = $5 × 56 = $280. ($250 wrongly multiplies $5 by pre-subsidy Q_e = 50; $15 is the DWL = ½ × 5 × 6.)",
        hints: [
          "For a $5 per-unit subsidy, replace P with (P + 5) inside Q_s = −10 + 3P.",
          "Solve Q_d = Q_s' to get P_c and Q_sub, then compute Government Cost = 5 × Q_sub.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q16",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] Under Thaler and Sunstein's libertarian paternalism framework, which government intervention does NOT qualify as a behavioural nudge?",
        options: [
          "Imposing a nationwide legal ban forbidding retailers from selling caffeinated energy drinks",
          "Printing district tax-compliance statistics on reminder letters sent to late taxpayers",
          "Placing fresh fruit and bottled water at eye level near school canteen payment counters",
          "Requiring colour-coded Nutri-Grade (A–D) nutritional labels on packaged drink fronts",
        ],
        answerIndex: 0,
        explanation:
          "True nudges steer decisions predictably while preserving freedom of choice (the 'libertarian' half) and avoiding heavy financial penalties or bans. An outright legal ban removes choice altogether, making it direct command-and-control regulation rather than a nudge. Students often misclassify government-run labels or social-norm letters as non-nudges simply because the state administers them.",
        hints: [
          "Recall the two requirements of a nudge: preserves freedom of choice and avoids heavy financial penalties.",
          "Which measure completely removes an option from consumers instead of gently steering them?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q17",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] When an employer replaces a bewildering menu of 280 workplace retirement funds with 5 curated, clearly labelled risk tiers, employee participation jumps from 42% to 74%. Which choice architecture tool explains this surge?",
        options: [
          "Default choice, because every worker is automatically enrolled without taking action",
          "Mandated choice, because workers must record a forced Yes/No decision before payday",
          "Restricted choice, because narrowing an excessive menu overcomes choice overload and paralysis",
          "Availability framing, because vivid retirement news reports raise perceived pension returns",
        ],
        answerIndex: 2,
        explanation:
          "Under bounded rationality, facing hundreds of complex financial funds triggers choice overload and decision paralysis. Restricted choice deliberately narrows the menu to a manageable, transparent set of curated options while preserving freedom to choose among them. A common trap is confusing restricted choice with default choice (passive pre-selection) or mandated choice (forced active selection).",
        hints: [
          "Notice workers are neither auto-enrolled passively nor forced to answer Yes/No—what changed about the menu?",
          "Which choice architecture tool directly tackles choice overload from too many options?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q18",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] A global sportswear firm voluntarily invests in carbon-neutral factories and fair-trade cotton even though short-run unit costs rise by 6%. How can economists reconcile this Corporate Social Responsibility (CSR) strategy with long-run firm survival?",
        options: [
          "Voluntary ethical standards always lower short-run marginal cost below competitive levels",
          "Stronger brand loyalty, talent attraction, and pre-empting stricter regulation can protect long-run profit",
          "CSR legally exempts publicly listed firms from shareholder ownership and corporate taxes",
          "Ethical commitments immediately eliminate the principal–agent problem across all departments",
        ],
        answerIndex: 1,
        explanation:
          "While CSR sacrifices short-run profit maximization (MC = MR) through higher immediate unit costs, it often reflects strategic long-run profit protection—building strong customer loyalty, attracting socially conscious talent, and pre-empting costly government regulation. Assuming CSR must lower short-run marginal cost misses the short-run versus long-run trade-off.",
        hints: [
          "Distinguish immediate short-run unit costs from long-run reputation, talent, and regulatory benefits.",
          "Why might shareholders still endorse CSR even if this quarter's profit dips slightly?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Derive",
        guideRef: "government-intervention-welfare",
        question:
          "[HL] Prior to government intervention, market supply is {{Q_s = -20 + 4P}}. The government grants producers a $6 per-unit subsidy. What is the new post-subsidy supply equation?",
        options: [
          "{{Q_s' = 4 + 4P}}",
          "{{Q_s' = -14 + 4P}}",
          "{{Q_s' = -44 + 4P}}",
          "{{Q_s' = -20 + 10P}}",
        ],
        answerIndex: 0,
        explanation:
          "With a $6 per-unit subsidy, producers receive total price (P + 6) for every unit sold at consumer price P. Substituting (P + 6) into supply gives Q_s' = −20 + 4(P + 6) = −20 + 4P + 24 = 4 + 4P. The classic Paper 3 trap is adding 6 directly to the constant −20 to obtain −14 + 4P (a horizontal shift of 6 units), or substituting (P − 6) as if it were a tax (giving −44 + 4P).",
        hints: [
          "When consumers pay P and the government adds $6 per unit, what total price do producers receive?",
          "Replace P with (P + 6) inside Q_s = −20 + 4P and expand the bracket carefully.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m3-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "demand-supply-equilibrium",
        question:
          "[HL] The market for handmade ceramic bowls is modelled by {{Q_d = 160 - 4P}} and {{Q_s = 4P}} (price in $, quantity in single bowls). What is Total Social (Community) Surplus at market equilibrium?",
        options: [
          "$800",
          "$3,200",
          "$1,200",
          "$1,600",
        ],
        answerIndex: 3,
        explanation:
          "Setting 160 − 4P = 4P gives 8P = 160, so P_e = $20 and Q_e = 80 bowls. Setting Q_d = 0 gives P_max = 160 / 4 = $40, and setting Q_s = 0 gives P_min = $0. Thus CS = ½ × 80 × (40 − 20) = $800 and PS = ½ × 80 × (20 − 0) = $800, yielding Total Social Surplus = CS + PS = $1,600. Common errors include stopping after finding only CS ($800) or omitting the ½ triangle factor ($3,200).",
        hints: [
          "Solve 160 − 4P = 4P for (P_e, Q_e), then find both vertical intercepts P_max and P_min.",
          "Total Social Surplus equals CS + PS = ½ × Q_e × (P_max − P_min).",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 4: MARKET DYNAMICS, ELASTICITIES & REVENUE ANALYSIS
  // ===========================================================================
  {
    id: "2a-markets-elasticities-gov-m4",
    title: "MCQ Paper 4 · Market Dynamics, Elasticities & Revenue Analysis",
    level: "SL",
    questions: [
      {
        id: "2a-markets-elasticities-gov-m4-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "demand-supply-equilibrium",
        question:
          "Shoppers read credible industry forecasts that chip shortages will push laptop prices up by 25% next month. What happens in the laptop market today, ceteris paribus?",
        options: [
          "Current demand shifts leftwards as buyers wait, lowering today's equilibrium price and quantity",
          "Current demand shifts rightwards as buyers bring purchases forward, raising today's price and quantity",
          "Quantity demanded contracts upward along today's demand curve with no curve shift",
          "Current supply shifts rightwards immediately, lowering today's equilibrium price",
        ],
        answerIndex: 1,
        explanation:
          "Future price expectations are a non-price determinant of current demand. Expecting higher prices next month motivates consumers to buy now rather than later, shifting today's demand curve rightwards and bidding up both current equilibrium price and quantity. Treating future price expectations as a movement along today's demand curve is a frequent misconception.",
        hints: [
          "If you expect laptops to cost 25% more next month, are you more or less likely to buy one today?",
          "Remember that expectations about FUTURE prices shift TODAY'S demand curve.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q02",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "demand-supply-equilibrium",
        question:
          "A surge in festival tourism lifts Lisbon hotel room rates from €110 to €160 per night, prompting hoteliers to open extra renovated rooms. How is this supplier response illustrated on the market supply diagram?",
        options: [
          "A rightward shift of the entire supply curve caused by falling hotel operating costs",
          "A leftward shift of the entire supply curve caused by higher nightly room rates",
          "A downward movement along the existing supply curve (a contraction in quantity supplied)",
          "An upward movement along the existing supply curve (an extension in quantity supplied)",
        ],
        answerIndex: 3,
        explanation:
          "When the good's own market price rises (here driven by a rightward demand shift from tourism), firms respond by moving upwards along their existing supply curve—an extension (increase in quantity supplied), NOT a shift of supply. Saying 'supply shifts right' whenever output rises is one of the most common IB diagram errors.",
        hints: [
          "Did hotel production costs change, or did firms react strictly to a higher room price?",
          "Own-price changes always produce a movement along the existing supply curve.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "demand-supply-equilibrium",
        question:
          "Robotic assembly innovations halve the unit manufacturing cost of domestic heat pumps, ceteris paribus. What is the resulting effect on market equilibrium and Consumer Surplus?",
        options: [
          "Supply shifts rightwards, lowering equilibrium price, raising equilibrium quantity, and expanding Consumer Surplus",
          "Demand shifts rightwards, raising equilibrium price, raising equilibrium quantity, and shrinking Consumer Surplus",
          "Supply shifts leftwards, raising equilibrium price, lowering equilibrium quantity, and shrinking Consumer Surplus",
          "Supply shifts rightwards, lowering equilibrium price and quantity while leaving Consumer Surplus unchanged",
        ],
        answerIndex: 0,
        explanation:
          "Process technology that lowers unit costs shifts the supply curve rightwards. Equilibrium price falls and equilibrium quantity rises; because buyers now pay a lower market price across a larger quantity below the unchanged demand curve, the Consumer Surplus triangle expands substantially. Students sometimes wrongly think lower market prices shrink Consumer Surplus (confusing it with Producer Revenue).",
        hints: [
          "Does cost-saving technology shift the demand curve or the supply curve?",
          "When equilibrium price drops and quantity rises under an unchanged demand curve, what happens to the CS triangle?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "demand-supply-equilibrium",
        question:
          "Rising real incomes boost demand for electric vehicles (a normal good) at the exact same time that cheaper solid-state batteries shift electric vehicle supply rightwards. What is the guaranteed market outcome?",
        options: [
          "Equilibrium price unambiguously rises while equilibrium quantity is indeterminate",
          "Equilibrium price unambiguously falls while equilibrium quantity is indeterminate",
          "Equilibrium quantity unambiguously increases while the net change in equilibrium price is indeterminate",
          "Both equilibrium price and equilibrium quantity unambiguously increase together",
        ],
        answerIndex: 2,
        explanation:
          "Demand shifting right raises P and Q; supply shifting right lowers P and raises Q. Because both shifts push equilibrium quantity upwards, Q unambiguously increases, whereas their opposing pulls on price leave the net change in P indeterminate unless relative shift sizes are known. Claiming price must fall (or must rise) ignores one of the two simultaneous shifts.",
        hints: [
          "Write down the direction of P and Q for D shifting right, and separately for S shifting right.",
          "Which variable moves in the exact same direction under both shifts?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "demand-supply-equilibrium",
        question:
          "Public health campaigns reduce consumer demand for processed white bread at the exact same time that record wheat harvests sharply lower flour costs for bakeries. What is the guaranteed market impact?",
        options: [
          "Equilibrium price unambiguously falls while the net change in equilibrium quantity is indeterminate",
          "Equilibrium quantity unambiguously falls while the net change in equilibrium price is indeterminate",
          "Both equilibrium price and equilibrium quantity unambiguously fall together",
          "Equilibrium price unambiguously rises while equilibrium quantity unambiguously rises",
        ],
        answerIndex: 0,
        explanation:
          "Falling demand shifts D leftwards (lowering P and Q), while cheaper flour shifts S rightwards (lowering P and raising Q). Both shifts push equilibrium price downwards, so P unambiguously falls; because they pull quantity in opposite directions, the net effect on Q is indeterminate. Assuming Q must fall overlooks the output-expanding effect of cheaper flour.",
        hints: [
          "Trace the effects of D shifting left (P↓, Q↓) and S shifting right (P↓, Q↑).",
          "Identify which variable both shifts agree on and which one depends on relative shift magnitude.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "demand-supply-equilibrium",
        question:
          "After a severe storm cuts off deliveries, local stores hold only 200 portable generators for 900 households wanting one. Rising prices allocate those 200 units to buyers with the highest willingness and ability to pay. Which price-mechanism function is this?",
        options: [
          "The incentive function motivating firms to expand long-run factory construction",
          "The signalling function informing foreign suppliers about surplus inventories",
          "The rationing function allocating scarce available units among competing buyers",
          "The redistributive function guaranteeing equal generator access to every household",
        ],
        answerIndex: 2,
        explanation:
          "When scarcity creates excess demand, rising prices perform the rationing function by excluding buyers unwilling or unable to pay more, allocating limited stock to those with the highest willingness and ability to pay. Students often confuse rationing (distributing fixed scarce goods among buyers) with the incentive function (motivating firms to produce more).",
        hints: [
          "Focus on the 200 existing generators being divided among 900 competing households.",
          "Distinguish signalling (information), incentive (profit motivation), and rationing (allocating scarce units).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "demand-supply-equilibrium",
        question:
          "In a competitive market with no externalities, actual output is currently restricted below the competitive equilibrium quantity (Q < Q_e). Why is this output level allocatively inefficient?",
        options: [
          "Society's marginal cost exceeds consumers' marginal benefit (MC > MB), creating wasteful overproduction",
          "Consumers' marginal benefit exceeds society's marginal cost (MB > MC), leaving potential social surplus unrealised",
          "Consumer surplus exceeds producer surplus, violating the requirement that both triangles be identical",
          "Total revenue is below its maximum possible value because demand is necessarily perfectly inelastic",
        ],
        answerIndex: 1,
        explanation:
          "At any output below Q_e, the demand curve (MB) lies vertically above the supply curve (MC), meaning buyers value extra units more than it costs society to produce them (MB > MC). Failing to produce these units leaves mutually beneficial trades unexecuted and social surplus below maximum. Reversing the condition to MC > MB describes overproduction (Q > Q_e), not underproduction.",
        hints: [
          "On a standard D and S diagram, compare the vertical height of D (MB) and S (MC) to the left of Q_e.",
          "If an extra unit gives more benefit than it costs to make, is society better or worse off leaving it unproduced?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "demand-supply-equilibrium",
        question:
          "In a competitive market for concert tickets, the initial selling price sits below the market-clearing equilibrium price. How does an unregulated market automatically eliminate the imbalance?",
        options: [
          "Excess supply forces sellers to cut prices, shifting the demand curve rightwards until Q_d = Q_s",
          "Excess demand shifts the supply curve rightwards and the demand curve leftwards simultaneously",
          "Excess supply causes buyers to bid prices higher, contracting supply until stocks clear",
          "Excess demand bids prices upwards, contracting quantity demanded and extending quantity supplied along the existing curves",
        ],
        answerIndex: 3,
        explanation:
          "At any price below P_e, quantity demanded exceeds quantity supplied (excess demand / shortage). Competing buyers bid prices upwards; the rising price causes a contraction along the demand curve and an extension along the supply curve until Q_d = Q_s at E. Neither curve shifts during disequilibrium adjustment—a very frequent student misconception.",
        hints: [
          "At a price below P_e, is there excess demand (shortage) or excess supply (surplus)?",
          "As price rises to clear the imbalance, do the D and S curves shift or do quantities move along them?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "A cinema lowers evening ticket prices from $16 to $12, and weekly ticket sales rise from 800 to 920. What is the Price Elasticity of Demand (PED)?",
        options: [
          "1.67 (price elastic demand)",
          "0.75 (price inelastic demand)",
          "0.60 (price inelastic demand)",
          "1.20 (price elastic demand)",
        ],
        answerIndex: 2,
        explanation:
          "Using IB initial values: %ΔP = ((12 − 16) / 16) × 100 = −25%, and %ΔQ_d = ((920 − 800) / 800) × 100 = +15%. Thus PED = |+15% / −25%| = 0.60 (price inelastic). Note Total Revenue also fell from $12,800 to $11,040, confirming inelastic demand. Dividing %ΔP by %ΔQ_d upside down produces the classic distractor 1.67.",
        hints: [
          "Calculate %ΔP = ((12 − 16) / 16) × 100 and %ΔQ_d = ((920 − 800) / 800) × 100.",
          "Divide |%ΔQ_d| by |%ΔP| and report the positive magnitude.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "A video streaming platform reduces its monthly subscription price from $20 to $16, and subscribers increase from 50,000 to 70,000. What is the PED and how does monthly Total Revenue change?",
        options: [
          "PED is 2.0 (price elastic) and Total Revenue increases by $120,000",
          "PED is 0.5 (price inelastic) and Total Revenue decreases by $120,000",
          "PED is 2.0 (price elastic) and Total Revenue decreases by $120,000",
          "PED is 1.6 (price elastic) and Total Revenue increases by $200,000",
        ],
        answerIndex: 0,
        explanation:
          "%ΔP = ((16 − 20) / 20) × 100 = −20%; %ΔQ_d = ((70,000 − 50,000) / 50,000) × 100 = +40%; PED = |+40% / −20%| = 2.0 (price elastic). Initial TR = $20 × 50,000 = $1,000,000; new TR = $16 × 70,000 = $1,120,000, a rise of $120,000. Students often assume cutting price lowers revenue, overlooking that when PED > 1 the volume surge dominates.",
        hints: [
          "Compute %ΔP (−20%) and %ΔQ_d (+40%) to find PED.",
          "Compare initial TR ($20 × 50,000) against new TR ($16 × 70,000).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Predict",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "A product faces a unitary elastic demand curve shaped as a rectangular hyperbola where PED equals 1 at every point. If the producer raises the selling price by 15%, what happens to Total Revenue?",
        options: [
          "Total Revenue rises by 15% because buyers cannot substitute away",
          "Total Revenue falls by 15% because quantity demanded drops to zero",
          "Total Revenue rises initially and then drops sharply past the midpoint",
          "Total Revenue remains unchanged because the quantity decline exactly offsets the price rise",
        ],
        answerIndex: 3,
        explanation:
          "Along a rectangular hyperbola (P × Q = constant), PED = 1 everywhere: any percentage increase in price is offset exactly by a proportional decline in quantity demanded so Total Revenue remains completely constant. A common student trap is confusing a rectangular hyperbola with a straight 45-degree demand line, along which PED actually varies from ∞ to 0.",
        hints: [
          "Recall the mathematical property of a rectangular hyperbola demand curve: P × Q stays constant.",
          "When PED = 1 everywhere, can raising or lowering price change Total Revenue?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "A small grain farmer sells standard wheat into a huge competitive exchange at the prevailing market price of $250 per tonne. If this farmer raises their price to $252, buyers purchase zero tonnes from them. Which PED classification describes this farmer's demand curve?",
        options: [
          "Perfectly price inelastic (PED = 0), shown as a vertical demand line",
          "Perfectly price elastic (PED = ∞), shown as a horizontal demand line",
          "Unitary price elastic (PED = 1), shown as a rectangular hyperbola",
          "Relatively price inelastic (0 < PED < 1), shown as a steep downward line",
        ],
        answerIndex: 1,
        explanation:
          "When even the tiniest price increase above the market rate causes quantity demanded to collapse to zero (because infinite identical substitutes exist), demand is perfectly price elastic (PED = ∞), represented by a horizontal line at P = $250. Students often mix up vertical (PED = 0) and horizontal (PED = ∞) extreme curves.",
        hints: [
          "Here %ΔP is tiny (+0.8%) while %ΔQ_d is −100% (dropping to zero)—is the ratio approaching 0 or ∞?",
          "Match extreme buyer sensitivity to a horizontal versus vertical demand curve.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "After a permanent 40% spike in petrol prices, motorists trim fuel purchases by only 5% during the first month, but by 28% three years later. Which determinant of PED best accounts for this widening elasticity?",
        options: [
          "Time period, as drivers gradually switch to electric vehicles, public transit, or shorter commutes",
          "Income elasticity, as petrol automatically turns into an inferior good after three years",
          "Spare capacity, as oil refineries unlock extra unused storage tanks over the long run",
          "Factor mobility, as petrol stations convert into supermarkets during extended price spikes",
        ],
        answerIndex: 0,
        explanation:
          "Demand becomes progressively more price elastic over a longer time period because consumers gain time to break habits, discover substitutes, buy fuel-efficient or electric cars, or relocate near transit. Naming spare capacity or factor mobility mixes up supply-side PES determinants with demand-side PED determinants.",
        hints: [
          "Why can a commuter respond far more strongly to high petrol prices in Year 3 than in Month 1?",
          "Be careful to select a DEMAND-side determinant (PED), not a supply-side determinant (PES).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "A ferry operator currently sets fares on the lower (price inelastic) half of its straight-line downward-sloping demand curve. To move toward maximum Total Revenue, what pricing strategy should management adopt?",
        options: [
          "Lower fares further toward the horizontal intercept where PED approaches zero",
          "Keep fares frozen because Total Revenue stays identical at every point on a linear curve",
          "Lower fares sharply until the firm crosses into the upper elastic half of the curve",
          "Raise fares toward the exact midpoint of the demand curve where PED equals 1",
        ],
        answerIndex: 3,
        explanation:
          "On the lower half of a straight-line demand curve, PED < 1 (inelastic), so price and Total Revenue move in the same direction. Raising fares lifts TR until the firm reaches the midpoint (PED = 1), where Total Revenue peaks. Cutting fares on the inelastic half is a classic mistake that pushes TR even lower.",
        hints: [
          "On the inelastic lower segment (PED < 1), does raising or lowering price increase Total Revenue?",
          "Recall where Total Revenue reaches its peak along a linear demand curve.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q15",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "Average annual household income rises from $40,000 to $48,000, while annual household purchases of toothpaste increase from 20 tubes to 21 tubes. What is the YED and how is toothpaste classified?",
        options: [
          "YED = +4.00; normal luxury good",
          "YED = +0.25; normal necessity good",
          "YED = −0.25; inferior good",
          "YED = +0.25; inferior good",
        ],
        answerIndex: 1,
        explanation:
          "%ΔY = ((48,000 − 40,000) / 40,000) × 100 = +20%, and %ΔQ_d = ((21 − 20) / 20) × 100 = +5%. Thus YED = (+5%) / (+20%) = +0.25. Because 0 < +0.25 < 1, toothpaste is a normal necessity (income inelastic). Two common student traps are inverting the fraction (+4.00) or wrongly labelling any YED below 1 as an inferior good (inferior requires YED < 0).",
        hints: [
          "Compute %ΔY (+20%) and %ΔQ_d (+5%) using the initial values.",
          "Recall: YED < 0 is inferior, 0 < YED < 1 is normal necessity, and YED > 1 is normal luxury.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "A straight-line upward-sloping supply curve intersects the horizontal Quantity axis at Q = 30 units (to the right of the origin). What must be true about its PES at every positive price?",
        options: [
          "PES is greater than 1 (price elastic) at every positive price",
          "PES equals exactly 1 (unitary elastic) at every positive price",
          "PES is less than 1 (price inelastic) at every positive price",
          "PES equals zero (perfectly inelastic) at every positive price",
        ],
        answerIndex: 2,
        explanation:
          "By the geometric rule for linear supply curves, any straight supply line cutting the horizontal Quantity axis (positive quantity intercept) has PES < 1 (price inelastic) everywhere, because %ΔQ_s is always smaller than %ΔP. Students routinely reverse the axis rule and confuse cutting the Quantity axis (PES < 1) with cutting the vertical Price axis (PES > 1).",
        hints: [
          "Test two points on Q = 30 + 2P, such as P = 10 (Q = 50) and P = 20 (Q = 70).",
          "Compare %ΔQ (+40%) with %ΔP (+100%) to check whether PES is below or above 1.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "A furniture workshop has a short-run PES of 0.8 and currently produces 250 dining tables per month. If market table prices rise by 15%, ceteris paribus, what will monthly quantity supplied become?",
        options: [
          "262 tables",
          "297 tables",
          "270 tables",
          "280 tables",
        ],
        answerIndex: 3,
        explanation:
          "Rearranging PES = %ΔQ_s / %ΔP yields %ΔQ_s = PES × %ΔP = 0.8 × 15% = +12%. A 12% expansion on 250 tables adds 0.12 × 250 = 30 tables, lifting output to 280 tables. Common arithmetic traps include adding 12 directly as raw units (262) or dividing 15% by 0.8 (+18.75% → 297).",
        hints: [
          "First find %ΔQ_s = PES × %ΔP = 0.8 × 15%.",
          "Apply that percentage increase to the initial output of 250 tables.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "A garment factory operating at 60% capacity with cross-trained workers has a much higher PES than an oil refinery already running at 99% capacity with specialised equipment. Which two PES determinants directly explain this gap?",
        options: [
          "Unused (spare) capacity and high mobility of factors of production",
          "Number of close consumer substitutes and proportion of income spent",
          "Degree of consumer necessity and short-run income elasticity of demand",
          "Biological growing cycles and consumer expectations of future prices",
        ],
        answerIndex: 0,
        explanation:
          "Firms with ample unused (spare) capacity and mobile, easily reallocated workers and machinery can ramp up output quickly at low extra cost when prices rise, producing high PES. An oil refinery at 99% capacity with specialised capital faces steeply rising marginal costs and low PES. Selecting substitutes or income share confuses PED with PES determinants.",
        hints: [
          "Match 'operating at 60% vs 99%' and 'cross-trained vs specialised' directly to the five determinants of PES.",
          "Eliminate any choices that list demand-side (PED/YED) determinants.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "Linear supply curve S_A is a steep straight ray starting at the origin (0, 0), whereas linear supply curve S_B is a much flatter straight ray also starting at the origin (0, 0). How do their PES values compare?",
        options: [
          "S_B has a higher PES than S_A at every price because S_B has a flatter slope",
          "S_A has a higher PES than S_B at every price because S_A rises more steeply",
          "Both S_A and S_B have unitary elasticity (PES = 1) at every positive price despite different slopes",
          "Both S_A and S_B have PES rising continuously toward infinity as price increases",
        ],
        answerIndex: 2,
        explanation:
          "Any straight supply ray passing through the origin has equation Q_s = dP, meaning Q_s is strictly proportional to P: doubling P always doubles Q_s, so %ΔQ_s = %ΔP and PES = 1 everywhere on BOTH curves! Judging PES solely from visual steepness (claiming flatter S_B is more elastic) is a classic slope-versus-elasticity trap.",
        hints: [
          "Write both rays as Q = dP (e.g. Q = 0.5P for steep S_A and Q = 4P for flat S_B).",
          "Check what percentage Q rises by when P doubles from $10 to $20 on each curve.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m4-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "demand-supply-equilibrium",
        question:
          "In a competitive market for wireless headphones, equilibrium clears at $80 and 500 units per week. The demand curve meets the vertical Price axis at $160, and the supply curve meets the vertical Price axis at $30. What are Consumer Surplus and Producer Surplus?",
        options: [
          "Consumer Surplus is $40,000 and Producer Surplus is $25,000",
          "Consumer Surplus is $20,000 and Producer Surplus is $12,500",
          "Consumer Surplus is $12,500 and Producer Surplus is $20,000",
          "Consumer Surplus is $20,000 and Producer Surplus is $20,000",
        ],
        answerIndex: 1,
        explanation:
          "Consumer Surplus is the upper triangle: CS = ½ × Q_e × (P_max − P_e) = ½ × 500 × ($160 − $80) = 250 × $80 = $20,000. Producer Surplus is the lower triangle: PS = ½ × Q_e × (P_e − P_min) = ½ × 500 × ($80 − $30) = 250 × $50 = $12,500. Common traps include forgetting the ½ triangle factor ($40,000 and $25,000), swapping CS and PS, or assuming P_min = $0 (giving PS = $20,000).",
        hints: [
          "Use CS = ½ × Q_e × (P_max − P_e) for the triangle above $80.",
          "Use PS = ½ × Q_e × (P_e − P_min) with P_min = $30 (not $0!) for the triangle below $80.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 5: GOVERNMENT INTERVENTION, INCIDENCE & POLICY EVALUATION
  // ===========================================================================
  {
    id: "2a-markets-elasticities-gov-m5",
    title: "MCQ Paper 5 · Government Intervention, Incidence & Policy Evaluation",
    level: "SL",
    questions: [
      {
        id: "2a-markets-elasticities-gov-m5-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Identify",
        guideRef: "government-intervention-welfare",
        question:
          "Even when a competitive market for staple grains clears smoothly with zero shortage or surplus, why might a government still choose to intervene?",
        options: [
          "To eliminate all allocative efficiency by shifting both demand and supply curves to the origin",
          "To force competitive equilibrium price higher so firms earn permanent abnormal monopoly profits",
          "To promote equity by making essentials affordable for poorer households, accepting a trade-off with efficiency",
          "To prove that competitive markets always maximise income equality across every demographic group",
        ],
        answerIndex: 2,
        explanation:
          "Allocative efficiency (MB = MC) does NOT guarantee equity: a market-clearing price can still price low-income households out of essential food or housing. Governments therefore intervene to improve equity, support producers/workers, raise revenue, or alter consumption—while weighing the unavoidable equity-versus-efficiency trade-off. Assuming market clearing automatically guarantees fairness confuses efficiency with equity.",
        hints: [
          "Does a market-clearing equilibrium guarantee that low-income families can afford basic food?",
          "Recall the core IB Key Concepts tension: Efficiency versus Equity.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q02",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "A municipal government enforces a binding price ceiling on everyday bread well below market equilibrium. How are consumers as a whole affected?",
        options: [
          "Buyers who obtain bread gain from the lower price, while unserved buyers face shortages, queues, or black markets",
          "Every single consumer gains equally because total bread output expands sharply at the capped price",
          "Every single consumer loses welfare because the statutory ceiling raises official supermarket bread prices",
          "Consumers experience zero change in welfare because landlords and bakeries absorb the entire shortage",
        ],
        answerIndex: 0,
        explanation:
          "A binding ceiling divides consumers into winners and losers: lucky buyers who secure bread at P_max pay less and gain surplus, while unserved buyers left empty-handed by contracted supply (Q_s < Q_e) lose out via long queues, rationing, or paying steep underground prices. Claiming every consumer gains overlooks that output shrinks below equilibrium.",
        hints: [
          "Compare total units available (Q_s) against total units demanded (Q_d) under a binding price ceiling.",
          "Ask whether EVERY shopper wanting bread at P_max actually gets a loaf.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q03",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "government-intervention-welfare",
        question:
          "When a binding price ceiling reduces output in an undistorted competitive market from Q_e down to Q_s, why does a deadweight welfare loss triangle emerge?",
        options: [
          "Government must purchase and destroy unsold surplus units beyond Q_e at taxpayer expense",
          "Society overproduces units whose marginal cost exceeds consumers' marginal benefit (MC > MB)",
          "Producers expand production above Q_e, transferring all social surplus to foreign exporters",
          "Society underproduces units between Q_s and Q_e where marginal benefit exceeds marginal cost (MB > MC)",
        ],
        answerIndex: 3,
        explanation:
          "Because the ceiling lowers output from Q_e down to Q_s, mutually beneficial trades between Q_s and Q_e never occur even though consumers value those units above their marginal cost of production (MB > MC), permanently destroying social surplus. Reversing the cause to overproduction (MC > MB) confuses a price ceiling with a per-unit subsidy or price floor.",
        hints: [
          "Does a binding price ceiling cause underproduction (Q_s < Q_e) or overproduction (Q > Q_e)?",
          "For units to the left of Q_e, is MB higher or lower than MC?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q04",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "Equilibrium rice trades at $2.50/kg (400 tonnes/week). A price ceiling is imposed at $1.80/kg, where farmers supply 280 tonnes and consumers demand 520 tonnes. If desperate buyers will pay up to $3.40/kg on the parallel market for the 280th tonne, what are the weekly shortage and maximum illegal premium above the ceiling?",
        options: [
          "A shortage of 120 tonnes and a maximum illegal premium of $0.90/kg",
          "A shortage of 240 tonnes and a maximum illegal premium of $1.60/kg",
          "A shortage of 240 tonnes and a maximum illegal premium of $0.90/kg",
          "A shortage of 120 tonnes and a maximum illegal premium of $1.60/kg",
        ],
        answerIndex: 1,
        explanation:
          "Weekly shortage = Q_d − Q_s = 520 − 280 = 240 tonnes. The maximum parallel-market premium above the $1.80 legal ceiling is $3.40 − $1.80 = $1.60/kg. Two frequent errors are measuring shortage relative to equilibrium (400 − 280 = 120 tonnes) or subtracting the old $2.50 equilibrium price ($3.40 − $2.50 = $0.90/kg) instead of the $1.80 ceiling.",
        hints: [
          "Shortage at the ceiling price equals Q_d − Q_s (not Q_e − Q_s).",
          "Subtract the $1.80 legal cap from the $3.40 parallel-market willingness to pay.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q05",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "City X and City Y both enact rent caps set 20% below their respective market equilibria. City X has highly elastic rental demand and supply, whereas City Y has highly inelastic rental demand and supply. How do their housing shortages compare?",
        options: [
          "City Y suffers a far larger housing shortage because steeper curves widen horizontal gaps",
          "Both cities experience identical percentage shortages because both caps sit 20% below equilibrium",
          "City X suffers a far larger housing shortage because Q_d expands and Q_s contracts far more strongly",
          "Neither city experiences any shortage because rent ceilings only affect property quality",
        ],
        answerIndex: 2,
        explanation:
          "For any given percentage price reduction below equilibrium, flatter (more elastic) demand and supply curves trigger much larger percentage increases in Q_d and contractions in Q_s—widening the horizontal shortage (Q_d − Q_s) dramatically in City X. Students often misread steeper (inelastic) curves as producing bigger quantity imbalances, when the opposite is true.",
        hints: [
          "Sketch two diagrams with the same 20% price drop below P_e: one with flat curves (elastic), one with steep curves (inelastic).",
          "Compare the horizontal distance between Q_s and Q_d at P_max in both diagrams.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q06",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "Barley clears initially at $150/tonne with 400 tonnes traded. A price floor of $200/tonne is set: private buyers buy 320 tonnes, farmers produce 500 tonnes, and the government buys the entire surplus at $200/tonne. By how much does farmers' total revenue increase?",
        options: [
          "$36,000",
          "$40,000",
          "$4,000",
          "$100,000",
        ],
        answerIndex: 1,
        explanation:
          "Pre-floor farmer revenue = $150 × 400 = $60,000. Under the floor with full government surplus purchasing, farmers sell ALL 500 tonnes at $200/tonne (320 to private buyers = $64,000 plus 180 to government = $36,000), totalling $100,000—an increase of $40,000. Tempting distractors are reporting total new revenue ($100,000), only government outlay ($36,000), or only private buyer revenue change ($4,000).",
        hints: [
          "Calculate initial farmer revenue ($150 × 400) and new total farmer revenue across BOTH private buyers and government ($200 × 500).",
          "Subtract initial revenue from new total revenue to find the increase.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q07",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "A government legislates a binding price floor on coffee beans above equilibrium WITHOUT buying unsold surpluses or enforcing output quotas. What unintended pressure immediately undermines the policy?",
        options: [
          "Unsold bean surpluses tempt desperate farmers to undercut the legal floor in informal markets",
          "Persistent shortages force coffee roasters to bid prices illegally above the statutory floor",
          "Consumers automatically buy the entire excess harvest to prevent agricultural food waste",
          "Farmers reduce quantity supplied below equilibrium, raising market prices naturally above P_min",
        ],
        answerIndex: 0,
        explanation:
          "When P_min > P_e without government purchases, Q_s > Q_d leaves growers holding unsold perishable surpluses. To avoid earning zero on unsold stock, producers face a powerful incentive to secretly offer discounts below P_min in informal markets, undermining the floor. Expecting buyers to bid prices above P_min confuses a price floor surplus with a price ceiling shortage.",
        hints: [
          "If you are a coffee farmer sitting on unsold bags at P_min with no government buyer, what are you tempted to do?",
          "Contrast excess supply (temptation to undercut) with excess demand (temptation to overcharge).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q08",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "A statutory minimum wage is set 15% above equilibrium across two competitive industries: Industry A has strongly inelastic demand for labour, while Industry B has highly elastic demand for labour (easy automation). How do competitive employment losses compare?",
        options: [
          "Industry A suffers much heavier job losses because firms cannot pass wage costs to customers",
          "Both industries experience identical percentage layoffs because the wage floor rose 15% in both",
          "Industry B expands hiring rapidly because elastic labour demand lowers unit wage bills",
          "Industry B suffers much heavier job losses as firms rapidly substitute automated machinery for staff",
        ],
        answerIndex: 3,
        explanation:
          "Elastic demand for labour means firms can easily replace workers with capital (such as self-service kiosks or automated lines) when wages rise, causing a steep contraction in quantity of labour demanded (Q_d) in Industry B compared to Industry A. Thinking inelastic labour demand yields larger layoffs reverses the meaning of elasticity.",
        hints: [
          "Draw a steep labour demand curve for Industry A versus a flat labour demand curve for Industry B and impose the same 15% wage rise.",
          "Which curve shows the larger horizontal drop in workers hired (Q_e − Q_d)?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q09",
        kind: "mcq",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Apply",
        guideRef: "government-intervention-welfare",
        question:
          "A government introduces a 10% ad valorem indirect tax on bicycles. Comparing a $200 commuter bicycle with a $1,000 racing bicycle (pre-tax), how does the vertical shift of the supply curve compare at those two price points?",
        options: [
          "The vertical shift equals $20 at both prices, creating a parallel upward shift of supply",
          "The vertical shift is $20 on the commuter bicycle and $100 on the racing bicycle, pivoting supply upwards",
          "The vertical shift is $100 on the commuter bicycle and $20 on the racing bicycle, flattening supply",
          "The vertical shift is zero on both bicycles because percentage taxes shift demand leftwards instead",
        ],
        answerIndex: 1,
        explanation:
          "Because an ad valorem tax is levied as a fixed percentage (10%) of price, the dollar tax rises proportionally with price: 10% of $200 = $20, while 10% of $1,000 = $100. This widening vertical gap causes S_2 to pivot upwards and diverge from S_1. Treating a percentage tax as a constant dollar parallel shift confuses ad valorem with specific taxes.",
        hints: [
          "Calculate 10% of $200 and 10% of $1,000.",
          "Does the vertical dollar distance between S_1 and S_2 stay constant or widen as price rises?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q10",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "Before taxation, a market clears at P_e = $50 and Q_e = 600 units, where PED equals PES. An $8 specific indirect tax reduces equilibrium quantity to Q_t = 520 units. What are post-tax consumer price P_c, producer net price P_p, and Deadweight Welfare Loss?",
        options: [
          "P_c = $58, P_p = $50, and DWL = $640",
          "P_c = $54, P_p = $46, and DWL = $640",
          "P_c = $54, P_p = $46, and DWL = $320",
          "P_c = $56, P_p = $48, and DWL = $320",
        ],
        answerIndex: 2,
        explanation:
          "When PED = PES, consumers and producers split the $8 tax strictly 50/50 ($4 each): P_c = $50 + $4 = $54 and P_p = $50 − $4 = $46. Deadweight Welfare Loss equals the triangle area ½ × t × (Q_e − Q_t) = ½ × $8 × (600 − 520) = $4 × 80 = $320. Forgetting the ½ triangle factor gives the tempting distractor $640, while passing 100% onto buyers gives P_c = $58.",
        hints: [
          "When PED = PES, how is an $8 specific tax divided between P_c − P_e and P_e − P_p?",
          "Compute DWL = ½ × $8 × (600 − 520).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q11",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "government-intervention-welfare",
        question:
          "Domestic producers of a standardised export commodity face a perfectly price elastic demand curve (PED = ∞, horizontal at $40) and an upward-sloping supply curve. If the government levies a $4 specific tax on producers, who bears the economic incidence?",
        options: [
          "Producers bear 100% of the $4 tax because any price above $40 drops quantity demanded to zero",
          "Consumers bear 100% of the $4 tax because market price jumps immediately from $40 to $44",
          "Consumers and producers divide the $4 tax strictly 50/50 regardless of horizontal demand",
          "Neither group bears any burden because output stays completely unchanged at the pre-tax level",
        ],
        answerIndex: 0,
        explanation:
          "With a horizontal demand curve at $40 (PED = ∞), buyers refuse to pay even one cent above $40, so P_c remains locked at $40 and producers keep P_p = $40 − $4 = $36—absorbing 100% of the tax while quantity contracts along the supply curve. Assuming consumers share the burden overlooks that perfectly elastic buyers have zero tolerance for price hikes.",
        hints: [
          "Sketch a horizontal demand line at $40 and shift an upward-sloping supply curve vertically upwards by $4.",
          "Check the new intersection price P_c and subtract $4 to find producer net price P_p.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q12",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Deduce",
        guideRef: "government-intervention-welfare",
        question:
          "Arena parking bays are strictly fixed at 1,000 spaces (PES = 0, vertical supply) facing downward-sloping demand. If the city imposes a $5 per-bay specific tax on parking operators, what happens to drivers' parking price and deadweight welfare loss?",
        options: [
          "Drivers' price rises by $5 and deadweight welfare loss expands sharply as spaces empty",
          "Drivers' price rises by $2.50 and deadweight welfare loss equals half of total tax revenue",
          "Drivers' price falls by $5 while operators expand parking supply above 1,000 bays",
          "Drivers' price remains unchanged, operators bear 100% of the $5 tax, and deadweight loss is zero",
        ],
        answerIndex: 3,
        explanation:
          "Because supply is completely fixed at 1,000 spaces (PES = 0, vertical line), quantity traded cannot contract (Q_t = Q_e = 1,000), so equilibrium price paid by drivers remains unchanged on the demand curve and operators absorb 100% of the $5 tax (P_p = P_e − $5). Since zero trades are lost (Q_e − Q_t = 0), DWL = $0. Students often assume operators can pass the $5 fee to drivers simply because operators collect it at the gate.",
        hints: [
          "Remember the Golden Rule: the completely inelastic side (here supply, PES = 0) bears 100% of the tax.",
          "Does equilibrium quantity drop below 1,000 bays? Check DWL = ½ × t × (Q_e − Q_t).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q13",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "A government alters a $2 per-litre fuel excise so that motorists pay the $2 directly at the petrol-pump register rather than oil distributors remitting $2 per litre to the tax office. Assuming unchanged elasticities, how does economic tax incidence change?",
        options: [
          "Motorists now absorb 100% of the $2 tax while distributors earn full pre-tax prices",
          "Distributors now absorb 100% of the $2 tax because demand shifts upwards by $2",
          "Economic incidence remains completely unchanged because relative elasticities (PED vs PES) dictate the split",
          "Total government revenue doubles because both motorists and distributors remit the excise",
        ],
        answerIndex: 2,
        explanation:
          "Legal incidence (who physically hands the tax to the Treasury) does NOT alter economic incidence. Whether collected from distributors (shifting supply up by $2) or motorists (shifting demand down by $2), the exact same wedge forms between P_c and P_p, determined purely by PED relative to PES. Believing buyers suddenly pay 100% confuses statutory collection with economic burden.",
        hints: [
          "Distinguish legal incidence (who sends the cheque to the government) from economic incidence (who loses surplus).",
          "What underlying market parameters actually determine the split of P_c − P_e vs P_e − P_p?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q14",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "A finance ministry wants to maximise tax revenue from a $1 per-unit indirect tax while minimising quantity distortion. Assuming identical initial equilibria and identical supply curves, should it tax Good X (PED = 0.25) or Good Y (PED = 2.4)?",
        options: [
          "Good X, because inelastic demand keeps post-tax quantity high, maximising t × Q_t and limiting DWL",
          "Good Y, because elastic demand reduces quantity sharply, generating higher fiscal revenue",
          "Good Y, because elastic demand forces consumers to absorb 100% of the tax with zero DWL",
          "Either good equally, because a $1 specific tax always yields identical revenue regardless of PED",
        ],
        answerIndex: 0,
        explanation:
          "Government tax revenue equals t × Q_t. Taxing price-inelastic Good X (PED = 0.25) causes only a small decline in quantity traded, keeping Q_t large (maximising revenue) and keeping lost trades (Q_e − Q_t) small (minimising DWL). Choosing elastic Good Y is a common misconception that shrinks the tax base sharply and enlarges deadweight loss.",
        hints: [
          "Compare post-tax quantity Q_t after a $1 tax on a steep (inelastic) versus flat (elastic) demand curve.",
          "Link larger Q_t to Revenue = t × Q_t and smaller (Q_e − Q_t) to DWL = ½ × t × (Q_e − Q_t).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q15",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "Before a subsidy, solar lanterns clear at P_e = $30 and Q_e = 400 units. A $10 per-unit producer subsidy lowers consumer price to P_c = $24, lifts producer total price to P_p = $34, and expands sales to Q_sub = 500 units. How is the $5,000 government subsidy outlay split between consumer unit-price savings and producer unit-price gains across the 500 units?",
        options: [
          "$2,400 lowers consumer prices and $1,600 lifts producer net receipts",
          "$2,500 lowers consumer prices and $2,500 lifts producer net receipts",
          "$2,000 lowers consumer prices and $3,000 lifts producer net receipts",
          "$3,000 lowers consumer prices and $2,000 lifts producer net receipts",
        ],
        answerIndex: 3,
        explanation:
          "Consumers save P_e − P_c = $30 − $24 = $6 per lantern across Q_sub = 500 units ($6 × 500 = $3,000), while producers gain P_p − P_e = $34 − $30 = $4 per lantern ($4 × 500 = $2,000), summing to the $5,000 outlay. Common traps include multiplying by pre-subsidy Q_e = 400 ($2,400 and $1,600), assuming a 50/50 split ($2,500 each), or swapping buyer and seller shares.",
        hints: [
          "Find consumer price drop (P_e − P_c) and producer price gain (P_p − P_e) per unit.",
          "Multiply each per-unit gain by the post-subsidy quantity Q_sub = 500.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q16",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        question:
          "A government grants a per-unit subsidy to producers of an artisan product whose demand is highly price elastic while supply is relatively price inelastic (PED > PES). Who captures the larger share of the per-unit subsidy benefit?",
        options: [
          "Consumers, because the retail price drops by nearly the entire per-unit subsidy amount",
          "Producers, because producer net price P_p rises sharply while consumer price P_c falls only slightly",
          "Consumers and producers equally, because subsidies always divide strictly 50/50 regardless of slope",
          "Taxpayers, because elastic demand eliminates fiscal spending on the subsidy programme",
        ],
        answerIndex: 1,
        explanation:
          "Under the elasticity incidence rule, the MORE INELASTIC side captures the larger share of a per-unit subsidy (just as it bears more of a tax). When PED > PES (flat demand, steep supply), shifting supply vertically downwards lowers P_c only slightly while boosting producer net price P_p sharply. Assuming consumers always capture most of any subsidy ignores relative elasticities.",
        hints: [
          "Sketch a flat demand curve (elastic) intersecting a steep supply curve (inelastic), then shift supply downwards by $s.",
          "Compare the small fall (P_e − P_c) against the large rise (P_p − P_e).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q17",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "In an undistorted competitive market, a per-unit producer subsidy costs taxpayers $1,800, raises Consumer Surplus by $950, and raises Producer Surplus by $700. What is the Deadweight Welfare Loss created by overproduction?",
        options: [
          "$150",
          "$1,650",
          "$250",
          "$0",
        ],
        answerIndex: 0,
        explanation:
          "Combined gains in Consumer Surplus and Producer Surplus equal $950 + $700 = $1,650, yet taxpayers paid $1,800 to fund the subsidy. The excess of government cost over combined surplus gains—$1,800 − $1,650 = $150—is the overproduction Deadweight Welfare Loss triangle. Answering $0 falls into the classic misconception that rising CS and PS mean zero welfare loss.",
        hints: [
          "Sum ΔCS ($950) and ΔPS ($700), then compare that combined benefit with the $1,800 taxpayer outlay.",
          "Recall: DWL = Government Subsidy Expenditure − (ΔCS + ΔPS).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q18",
        kind: "mcq",
        difficulty: "core",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "government-intervention-welfare",
        question:
          "Policymakers debate introducing a permanent $2 billion annual subsidy on motor fuel to lower commuting bills. Which core economic concept best captures the primary fiscal constraint facing the finance ministry?",
        options: [
          "Diminishing marginal utility, because motorists derive zero satisfaction from cheaper petrol",
          "Competitive supply, because fuel subsidies eliminate all non-price determinants of supply",
          "Opportunity cost, because funding the subsidy requires higher taxes, borrowing, or cuts to schools and healthcare",
          "Unitary elasticity, because every government subsidy automatically balances the state budget",
        ],
        answerIndex: 2,
        explanation:
          "Every dollar spent on subsidies (s × Q_sub) carries a direct fiscal opportunity cost: the government must raise taxes elsewhere, increase public borrowing, or sacrifice alternative public priorities such as healthcare, schools, or green infrastructure. Viewing domestic subsidies as costless simply because funds stay inside the country ignores scarce public budgets.",
        hints: [
          "Where does the $2 billion of public funding come from, and what alternative public services must be foregone?",
          "Connect scarce fiscal budgets directly to one of the foundational concepts of economics.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Compare",
        guideRef: "government-intervention-welfare",
        question:
          "How do a per-unit subsidy on electric buses and a specific indirect tax on diesel buses contrast in their supply-curve shifts, equilibrium outputs, and fiscal impacts?",
        options: [
          "The subsidy shifts demand rightwards and raises tax revenue; the tax shifts demand leftwards and drains budgets",
          "The subsidy shifts supply downwards, expanding output at fiscal cost; the tax shifts supply upwards, cutting output while raising revenue",
          "Both interventions shift supply vertically upwards, contracting output and lowering producer surplus",
          "Both interventions leave equilibrium output unchanged while improving allocative efficiency automatically",
        ],
        answerIndex: 1,
        explanation:
          "A per-unit producer subsidy lowers firms' marginal cost, shifting supply vertically downwards (S − s), expanding output to Q_sub, and costing taxpayers s × Q_sub. A specific indirect tax raises marginal cost, shifting supply vertically upwards (S + t), contracting output to Q_t, and raising revenue t × Q_t. Claiming subsidies or taxes on producers shift the demand curve is a classic diagram error.",
        hints: [
          "Check which curve (supply, not demand) shifts downwards under a producer subsidy versus upwards under a specific tax.",
          "Contrast output (Q_sub vs Q_t) and government budget (outlay vs revenue).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m5-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "government-intervention-welfare",
        question:
          "A health ministry taxes processed sugary snacks (short-run PED = 0.35) hoping to cut consumption by 30% within six months. Why is the levy likely to miss that short-run target yet achieve larger reductions after five years?",
        options: [
          "Short-run demand is highly elastic, whereas over five years consumers become addicted and PED approaches zero",
          "The tax initially shifts supply downwards, and only shifts supply upwards after five years of compliance",
          "Producers bear 100% of the levy in year one, keeping retail shelf prices completely frozen",
          "Short-run inelastic demand limits immediate volume cuts, while long-run PED rises as tastes adapt and healthier substitutes grow",
        ],
        answerIndex: 3,
        explanation:
          "Because short-run PED = 0.35 is strongly inelastic, even a steep price increase triggers a much smaller immediate percentage drop in snack purchases. Over five years, however, the time-period determinant makes demand significantly more elastic as habits evolve and healthier substitutes proliferate, enlarging volume reductions. Claiming PED gets smaller over time reverses the time-horizon rule.",
        hints: [
          "Recall how the time-period determinant changes PED from the short run to the long run.",
          "Connect low short-run PED (0.35) to small immediate quantity drops, then trace what happens over five years.",
        ],
      },
    ],
  },

  // ===========================================================================
  // MCQ PAPER 6: HL BEHAVIOURAL ECONOMICS, LINEAR MODELS & WELFARE MATHS
  // ===========================================================================
  {
    id: "2a-markets-elasticities-gov-m6",
    title: "MCQ Paper 6 · HL Behavioural Economics, Linear Models & Welfare Maths",
    level: "HL",
    questions: [
      {
        id: "2a-markets-elasticities-gov-m6-q01",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Distinguish",
        guideRef: "demand-supply-equilibrium",
        question:
          "[HL] When the price of fresh strawberries falls, a shopper's fixed weekly grocery budget stretches further in real terms, allowing them to buy extra strawberries on top of switching away from pricier grapes. Which mechanism specifically captures this real purchasing-power boost?",
        options: [
          "The income effect, because falling price raises real purchasing power from the same money income",
          "The substitution effect, because falling price lowers strawberries' price relative to rival fruits",
          "The law of diminishing marginal returns, because fixed store space lowers grocery marginal costs",
          "The framing effect, because lower shelf tags alter shoppers' cognitive reference points",
        ],
        answerIndex: 0,
        explanation:
          "The income effect describes how a lower price increases consumers' real purchasing power from an unchanged nominal budget, enabling greater purchases of a normal good. Switching away from relatively pricier grapes is the separate substitution effect—students frequently mix the two mechanisms up or confuse them with diminishing marginal returns (a supply-side law).",
        hints: [
          "Separate switching away from pricier rivals (substitution) from stretching a fixed budget further (income).",
          "Which of the three HL demand-curve explanations operates via real purchasing power?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q02",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "demand-supply-equilibrium",
        question:
          "[HL] In neoclassical microeconomic theory, why does a competitive market's demand curve double as the Marginal Benefit (MB) curve while its short-run supply curve doubles as the Marginal Cost (MC) curve?",
        options: [
          "Diminishing marginal returns lower consumer satisfaction while diminishing marginal utility raises factory wages",
          "Buyers always pay zero above fixed costs while sellers always ignore variable input costs",
          "Rational buyers buy extra units only when price matches declining marginal utility, while firms expand only when price covers rising marginal cost",
          "Government regulators enforce MB = MC by fixing both demand and supply intercepts at the origin",
        ],
        answerIndex: 2,
        explanation:
          "On the demand side, diminishing marginal utility means consumers only buy extra units if price drops to match their declining marginal benefit (D = MB). On the supply side, short-run diminishing marginal returns push marginal cost upwards, so profit-seeking firms only expand output when price covers higher marginal cost (S = MC). Swapping diminishing marginal returns (supply) and diminishing marginal utility (demand) is a classic HL slip.",
        hints: [
          "Link diminishing marginal utility to consumers' willingness to pay (MB).",
          "Link short-run diminishing marginal returns to firms' minimum acceptable price (MC).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q03",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "demand-supply-equilibrium",
        question:
          "[HL] A market initially has {{Q_d1 = 100 - 2P}} and {{Q_s = -20 + 4P}}. Rising consumer incomes shift demand rightwards by 30 units at every price, yielding {{Q_d2 = 130 - 2P}}. By how much do equilibrium price and equilibrium quantity increase?",
        options: [
          "Equilibrium price rises by $5 and equilibrium quantity rises by 30 units",
          "Equilibrium price rises by $15 and equilibrium quantity rises by 20 units",
          "Equilibrium price rises by $10 and equilibrium quantity rises by 30 units",
          "Equilibrium price rises by $5 and equilibrium quantity rises by 20 units",
        ],
        answerIndex: 3,
        explanation:
          "Initially: 100 − 2P = −20 + 4P → 6P = 120 → P₁ = $20 and Q₁ = 60. After the shift: 130 − 2P = −20 + 4P → 6P = 150 → P₂ = $25 and Q₂ = 80. Thus ΔP = +$5 and ΔQ = +20 units. The classic trap is assuming equilibrium quantity increases by the entire 30-unit horizontal shift, forgetting that the $5 price rise rations away 10 units along the new demand curve.",
        hints: [
          "Solve 100 − 2P = −20 + 4P for (P₁, Q₁), then solve 130 − 2P = −20 + 4P for (P₂, Q₂).",
          "Notice that equilibrium quantity expands by LESS than the 30-unit horizontal shift because price rises.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q04",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "demand-supply-equilibrium",
        question:
          "[HL] A competitive market is modelled by {{Q_d = 180 - 6P}} and {{Q_s = -60 + 6P}} (price in $, quantity in single units). What are the demand price-intercept {{P_max}}, supply price-intercept {{P_min}}, and equilibrium Consumer Surplus?",
        options: [
          "{{P_max = $180}}, {{P_min = $0}}, and Consumer Surplus = $4,800",
          "{{P_max = $30}}, {{P_min = $10}}, and Consumer Surplus = $300",
          "{{P_max = $30}}, {{P_min = $10}}, and Consumer Surplus = $600",
          "{{P_max = $60}}, {{P_min = $20}}, and Consumer Surplus = $1,200",
        ],
        answerIndex: 1,
        explanation:
          "Equilibrium: 180 − 6P = −60 + 6P → 12P = 240 → P_e = $20 and Q_e = 60 units. Setting Q_d = 0 gives P_max = 180 / 6 = $30; setting Q_s = 0 gives P_min = 60 / 6 = $10. Consumer Surplus = ½ × 60 × (30 − 20) = $300. Frequent HL Paper 3 errors include plugging the horizontal intercept 180 directly as P_max or forgetting the ½ triangle factor ($600).",
        hints: [
          "Find P_max by setting Q_d = 0 (not by reading the constant 180!) and P_min by setting Q_s = 0.",
          "Compute CS = ½ × Q_e × (P_max − P_e) after solving for P_e and Q_e.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q05",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "[HL] A linear demand function is {{Q_d = 100 - 4P}} (price in $). When price increases from $5 to $10, what is the Price Elasticity of Demand (PED) using the IB initial-value formula?",
        options: [
          "0.25 (price inelastic demand)",
          "4.00 (price elastic demand)",
          "0.50 (price inelastic demand)",
          "1.00 (unitary price elastic demand)",
        ],
        answerIndex: 0,
        explanation:
          "At P₁ = $5, Q₁ = 100 − 20 = 80; at P₂ = $10, Q₂ = 100 − 40 = 60. Thus %ΔP = ((10 − 5) / 5) × 100 = +100% and %ΔQ_d = ((60 − 80) / 80) × 100 = −25%, giving PED = |−25% / +100%| = 0.25 (price inelastic, on the lower segment since P_max = $25). Confusing the slope coefficient b = 4 directly with PED (or inverting %ΔP / %ΔQ_d) yields the tempting distractor 4.00.",
        hints: [
          "Substitute P = 5 and P = 10 into Q_d = 100 − 4P to find Q₁ and Q₂.",
          "Compute |%ΔQ_d / %ΔP| using initial values ($5 and 80)—do NOT mistake the coefficient 4 for PED!",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q06",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "[HL] A firm faces the linear demand function {{Q_d = 80 - 2P}} (price in $, quantity in single units). What is the maximum Total Revenue the firm can achieve?",
        options: [
          "$3,200",
          "$1,600",
          "$400",
          "$800",
        ],
        answerIndex: 3,
        explanation:
          "Total Revenue is maximised at the exact midpoint of a linear demand curve (where PED = 1). Here P_max = 80 / 2 = $40 (so midpoint P = $20) and Q_max = 80 (so midpoint Q = 40 units), giving maximum TR = $20 × 40 = $800. Multiplying full intercepts $40 × 80 gives the trap $3,200, while halving only one intercept gives $1,600.",
        hints: [
          "Find both intercepts (P_max where Q_d = 0, and Q_max where P = 0).",
          "Halve both intercepts to find the midpoint (P_mid, Q_mid) where PED = 1, then multiply P_mid × Q_mid.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q07",
        kind: "mcq",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] Although a graduate sincerely plans to save 15% of every monthly salary for retirement, they repeatedly spend surplus cash on impulse weekend purchases and postpone opening a savings account. Which behavioural concept best explains this pattern?",
        options: [
          "Bounded selfishness, because altruism prevents keeping personal savings",
          "Availability bias, because recent news stories exaggerate bank interest rates",
          "Bounded self-control, because present bias favours immediate gratification over long-run welfare",
          "Imperfect competition, because retail banks prohibit voluntary retirement accounts",
        ],
        answerIndex: 2,
        explanation:
          "Bounded self-control reflects limited human willpower and present bias—overweighting immediate pleasure today relative to future well-being—which causes chronic under-saving, smoking, or impulse spending even when people know their long-run best interest. Students often confuse bounded self-control with bounded selfishness (which concerns fairness and altruism toward others).",
        hints: [
          "Notice the conflict is between the person's OWN short-term impulse and OWN long-term goal.",
          "Which of the '3 B's' is driven by present bias and limited willpower?",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q08",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] Millions of households stay for years on an expensive default electricity tariff even though switching online to an identical cheaper plan takes five minutes and saves $300 annually. Which behavioural tendency most directly explains this passive inertia?",
        options: [
          "Bounded selfishness driving households to donate profits to utility shareholders",
          "Status quo bias reinforced by loss aversion and cognitive switching friction",
          "Availability bias triggered by vivid memories of online bill comparisons",
          "Anchoring bias caused exclusively by utility regulators mandating a single plan",
        ],
        answerIndex: 1,
        explanation:
          "Status quo bias describes the strong tendency to stick passively to existing arrangements and defaults rather than actively switching—reinforced by loss aversion (fear that a switch might go wrong) and bounded rationality. Confusing passive inertia with bounded selfishness misattributes cognitive friction to deliberate altruism.",
        hints: [
          "Why do consumers stay put on an inferior existing contract even when switching is fast and profitable?",
          "Connect Prospect Theory's loss aversion to passive inertia around existing defaults.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q09",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] A revenue authority lifts on-time tax payments by 14% simply by printing one line on reminder letters: '9 out of 10 taxpayers in your district have already paid on time.' Which behavioural intervention is this?",
        options: [
          "A binding price floor eliminating late-payment surpluses across the district",
          "A mandated choice forcing residents to choose between two distinct tax rates",
          "A restricted choice cutting the number of tax brackets down to five options",
          "A social-norm nudge leveraging peer comparison without changing financial penalties",
        ],
        answerIndex: 3,
        explanation:
          "Highlighting local peer compliance ('9 out of 10 taxpayers in your district paid on time') is a classic low-cost social-norm nudge that alters behaviour predictably without changing statutory tax rates, fines, or freedom of choice. Labelling it mandated or restricted choice confuses social-norm prompts with menu-structure tools.",
        hints: [
          "Did the tax office change the financial penalty or narrow a menu of options, or appeal to what neighbours are doing?",
          "Recall the guide's real-world examples of low-cost nudges.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q10",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] Critics warn that firms can turn choice architecture against consumers—for example, making subscription sign-ups one click while burying cancellation behind ten confusing screens. What term describes this manipulative friction, and what broader limitation of behavioural tools does it highlight?",
        options: [
          "'Sludge' (dark patterns), highlighting ethical concerns over covert manipulation and lack of transparency",
          "Libertarian paternalism, proving that hidden cancellations maximise long-run consumer welfare",
          "Restricted choice, demonstrating how eliminating cancellation menus resolves choice overload",
          "Allocative efficiency, showing that firms use psychological friction to achieve MB = MC",
        ],
        answerIndex: 0,
        explanation:
          "Deliberately adding psychological friction to steer consumers against their own interests is called 'sludge' (or dark patterns), illustrating a key ethical critique of behavioural choice architecture: nudging techniques can be deployed covertly and manipulatively by corporations or states. Confusing 'sludge' with libertarian paternalism reverses the welfare intent of Thaler and Sunstein's framework.",
        hints: [
          "What is the negative counterpart to helpful 'nudges' mentioned in the IB guide?",
          "Connect hidden cancellation hoops to ethical concerns over covert manipulation.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q11",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] Why do economists caution against relying exclusively on behavioural nudges—such as eye-level placement or colour-coded labels—to curb deeply addictive behaviours like heavy smoking?",
        options: [
          "Nudges impose higher direct fiscal costs on government budgets than full-scale prohibition",
          "Nudges have weaker impact on deeply addictive habits than taxes or regulation, and cues suffer habituation",
          "Nudges completely abolish consumer sovereignty and always trigger violent parallel markets",
          "Nudges automatically raise short-run PED to infinity, causing cigarette firms to shut down overnight",
        ],
        answerIndex: 1,
        explanation:
          "Key limitations of nudges include weaker effectiveness on deeply addictive or high-stakes behaviour compared with indirect taxes and regulation, plus diminishing effectiveness over time as individuals habituate to repeated labels or visual cues. Claiming nudges are fiscally costlier than bans or abolish consumer sovereignty reverses their core strengths.",
        hints: [
          "Recall the specific limitations of nudges weighed in IB HL evaluation essays.",
          "Think about how strong a gentle label is against chemical nicotine addiction over several years.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q12",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Identify",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] A fast-expanding food-delivery company intentionally keeps commission fees below short-run profit-maximising levels to double its user base, deter rival entrants, and capture long-run economies of scale. Which alternative business objective is this?",
        options: [
          "Managerial satisficing aimed strictly at minimising executive effort and operational stress",
          "Corporate Social Responsibility aimed primarily at reducing packaging carbon footprints",
          "Market share (growth) maximization prioritising long-run dominance and scale over short-run profit",
          "Strict neoclassical profit maximization setting marginal cost equal to marginal revenue immediately",
        ],
        answerIndex: 2,
        explanation:
          "Sacrificing short-run profit to expand customer share, deter rivals, capture long-run economies of scale, and enhance executive prestige exemplifies market share (growth) maximization. Students sometimes confuse aggressive growth strategies with profit satisficing (which focuses on earning 'good enough' quiet profits with lower risk and stress).",
        hints: [
          "Is the firm passively settling for quiet 'good enough' profit, or aggressively expanding volume to dominate rivals?",
          "Match the scenario to the three IB alternative business goals: satisficing, market share maximization, or CSR.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q13",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Describe",
        guideRef: "behavioural-economics-hl",
        question:
          "[HL] In Kahneman and Tversky's Prospect Theory value function, how does the psychological intensity of losing $100 compare with the pleasure of gaining $100 relative to a decision-maker's reference point?",
        options: [
          "The curve is much steeper in the loss quadrant, so losing $100 hurts roughly twice as intensely as gaining $100 pleases",
          "The curve is completely symmetric, so losing $100 hurts by the exact same magnitude as gaining $100 pleases",
          "The curve is much steeper in the gain quadrant, so gaining $100 pleases roughly twice as intensely as losing $100 hurts",
          "The curve is flat in the loss quadrant because rational consumers ignore losses below their reference point",
        ],
        answerIndex: 0,
        explanation:
          "Loss aversion in Prospect Theory produces an asymmetric S-shaped value function (concave in gains, steeper and convex in losses): psychologically, the pain of losing $100 is roughly twice as intense as the pleasure of gaining $100. Assuming a symmetric value curve reverts to standard neoclassical utility theory and misses loss aversion entirely.",
        hints: [
          "Visualise the Prospect Theory value curve crossing the reference point (0, 0).",
          "Compare the vertical magnitude at +$100 (+V) versus −$100 (≈ −2V).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q14",
        kind: "mcq",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "[HL] An agricultural market has {{Q_d = 140 - 4P}} and {{Q_s = -20 + 4P}} (price in $, quantity in tonnes), clearing initially at {{P_e = $20}} and {{Q_e = 60}} tonnes. If the government sets a binding price floor at $25/tonne and purchases the entire unsold surplus at $25, what is total government expenditure?",
        options: [
          "$2,000",
          "$1,000",
          "$800",
          "$500",
        ],
        answerIndex: 1,
        explanation:
          "At P_min = $25: Q_d = 140 − 4(25) = 40 tonnes and Q_s = −20 + 4(25) = 80 tonnes, leaving an unsold surplus of 80 − 40 = 40 tonnes. Purchasing the surplus at the guaranteed $25 floor costs $25 × 40 = $1,000. Classic traps include buying all 80 tonnes ($2,000), valuing the 40-tonne surplus at the old $20 price ($800), or multiplying by ½ ($500).",
        hints: [
          "Substitute P = 25 into both Q_d and Q_s to find the surplus (Q_s − Q_d).",
          "Multiply only the surplus quantity by the guaranteed floor price $25.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q15",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "[HL] A competitive market has {{Q_d = 100 - 2P}} and {{Q_s = -20 + 2P}} (price in $, quantity in single units), clearing initially at {{P_e = $30}} and {{Q_e = 40}}. The government imposes a binding price ceiling at {{P_max = $20}}. What is the new Producer Surplus under the ceiling?",
        options: [
          "$400",
          "$200",
          "$300",
          "$100",
        ],
        answerIndex: 3,
        explanation:
          "Setting Q_s = 0 gives the supply price-intercept P_min = 20 / 2 = $10. At the ceiling P_max = $20, firms supply Q_s = −20 + 2(20) = 20 units (constraining sales despite Q_d = 60). New Producer Surplus = ½ × Q_s × (P_max − P_min) = ½ × 20 × ($20 − $10) = $100. Common errors include giving pre-ceiling PS ($400), the reduction in PS ($300), or assuming P_min = $0 ($200).",
        hints: [
          "First find the supply vertical intercept P_min (set Q_s = 0) and quantity supplied at P = $20.",
          "Compute the smaller triangle area PS = ½ × Q_s × (20 − P_min).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q16",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "[HL] A market is modelled by {{Q_d = 160 - 4P}} and {{Q_s = -40 + 6P}} (price in $, quantity in single units). The government levies a $10 specific indirect tax on producers. What are the post-tax producer net price {{P_p}} and total Producer Tax Burden?",
        options: [
          "{{P_p = $16}} and total Producer Tax Burden = $336",
          "{{P_p = $15}} and total Producer Tax Burden = $280",
          "{{P_p = $16}} and total Producer Tax Burden = $224",
          "{{P_p = $16}} and total Producer Tax Burden = $320",
        ],
        answerIndex: 2,
        explanation:
          "Pre-tax: 160 − 4P = −40 + 6P → 10P = 200 → P_e = $20, Q_e = 80. Post-tax supply: Q_s' = −40 + 6(P − 10) = −100 + 6P. Equating 160 − 4P = −100 + 6P → 10P = 260 → P_c = $26, P_p = $26 − $10 = $16, and Q_t = 160 − 104 = 56. Producer burden = ($20 − $16) × 56 = $224. Tempting distractors are the consumer tax burden ($6 × 56 = $336), using pre-tax Q_e = 80 ($320), or assuming a 50/50 split ($280).",
        hints: [
          "Find pre-tax P_e, then substitute (P − 10) into Q_s to obtain P_c, P_p = P_c − 10, and Q_t.",
          "Multiply producer per-unit burden (P_e − P_p) by post-tax Q_t (not pre-tax Q_e).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q17",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "[HL] The domestic market for bicycle helmets follows {{Q_d = 140 - 3P}} and {{Q_s = 4P}} (price in $, quantity in single helmets). The government pays producers a $7 per-unit subsidy. Assuming no positive externalities, what is the resulting Deadweight Welfare Loss (DWL)?",
        options: [
          "$84",
          "$42",
          "$644",
          "$560",
        ],
        answerIndex: 1,
        explanation:
          "Pre-subsidy: 140 − 3P = 4P → 7P = 140 → P_e = $20, Q_e = 80. Post-subsidy supply: Q_s' = 4(P + 7) = 28 + 4P. Setting 140 − 3P = 28 + 4P → 7P = 112 → P_c = $16 and Q_sub = 92 helmets. Overproduction DWL = ½ × s × (Q_sub − Q_e) = ½ × $7 × (92 − 80) = $42. Common traps are omitting the ½ factor ($84), reporting total government expenditure ($7 × 92 = $644), or multiplying $7 by pre-subsidy Q_e ($560).",
        hints: [
          "Find pre-subsidy Q_e, then replace P with (P + 7) in Q_s = 4P to solve for post-subsidy Q_sub.",
          "Compute the overproduction triangle area DWL = ½ × 7 × (Q_sub − Q_e).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q18",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "[HL] The market for portable air filters is modelled by {{Q_d = 120 - 2P}} and {{Q_s = 2P}} (price in $, quantity in single filters). If the government levies a $10 specific indirect tax on producers, what is the post-tax Consumer Surplus?",
        options: [
          "$625",
          "$900",
          "$1,250",
          "$275",
        ],
        answerIndex: 0,
        explanation:
          "Demand price-intercept is P_max = 120 / 2 = $60. Post-tax supply is Q_s' = 2(P − 10) = −20 + 2P. Setting 120 − 2P = −20 + 2P gives 4P = 140 → P_c = $35 and Q_t = 120 − 70 = 50 filters. Post-tax Consumer Surplus = ½ × Q_t × (P_max − P_c) = ½ × 50 × ($60 − $35) = $625. Distractors trap students who compute pre-tax CS ($900), forget the ½ factor ($1,250), or report the loss in CS ($275).",
        hints: [
          "Find P_max from Q_d = 0, then solve 120 − 2P = 2(P − 10) for post-tax P_c and Q_t.",
          "Apply CS_post = ½ × Q_t × (P_max − P_c).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q19",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        question:
          "[HL] A competitive market is modelled by {{Q_d = 150 - 3P}} and {{Q_s = 3P}} (price in $, quantity in single units). The government introduces an $8 per-unit subsidy paid to producers. By how much does Consumer Surplus increase (ΔCS)?",
        options: [
          "$300",
          "$348",
          "$648",
          "$324",
        ],
        answerIndex: 3,
        explanation:
          "Pre-subsidy: 150 − 3P = 3P → P_e = $25, Q_e = 75 (CS₁ = ½ × 75 × 25 = $937.50). Post-subsidy: Q_s' = 3(P + 8) = 24 + 3P → 150 − 3P = 24 + 3P → P_c = $21, Q_sub = 87 (CS₂ = ½ × 87 × 29 = $1,261.50). Thus ΔCS = $1,261.50 − $937.50 = $324 (equivalently trapezoid ½ × (75 + 87) × $4 = $324). Computing only the rectangle 75 × $4 ($300) misses the extra triangle on new buyers, while 87 × $4 ($348) overcounts it.",
        hints: [
          "Solve for pre-subsidy (P_e, Q_e) and post-subsidy (P_c, Q_sub) using Q_s' = 3(P + 8).",
          "Compute ΔCS either as CS₂ − CS₁ or as the trapezoid area ½ × (Q_e + Q_sub) × (P_e − P_c).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-m6-q20",
        kind: "mcq",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Analyse",
        guideRef: "elasticities-ped-yed-pes",
        question:
          "[HL] A developing economy relies heavily on exporting raw cocoa beans, which face strongly price inelastic global demand (PED = 0.25). If favourable rainfall creates a bumper harvest that expands global cocoa supply, what happens to world cocoa prices and total export revenue?",
        options: [
          "World cocoa prices fall modestly and total export revenue rises sharply due to larger volume",
          "World cocoa prices rise steeply and total export revenue surges as buyers compete for extra beans",
          "World cocoa prices plunge steeply and total export revenue falls because demand is price inelastic",
          "World cocoa prices and total export revenue remain completely unchanged regardless of harvest size",
        ],
        answerIndex: 2,
        explanation:
          "A bumper harvest shifts global supply rightwards along a very steep (inelastic) demand curve (PED = 0.25). To clear the extra crop, world prices must fall by a far larger percentage than quantity sold increases, causing total export revenue (P × Q) to drop—destabilising incomes in commodity-dependent developing economies. Assuming a bigger harvest automatically raises farm revenue ignores the PED < 1 total revenue rule.",
        hints: [
          "Shift supply rightwards along a steep demand curve (PED = 0.25 < 1).",
          "Recall how Total Revenue (P × Q) responds when price falls along an inelastic demand curve.",
        ],
      },
    ],
  },
];
