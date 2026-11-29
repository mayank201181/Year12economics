import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  // ===========================================================================
  // WRITTEN PAPER 3: DEMAND, SUPPLY, ELASTICITIES & MARKET INTERVENTION (SL)
  // ===========================================================================
  {
    id: "2a-markets-elasticities-gov-p3",
    title: "Written Paper 3 · Demand, Supply, Elasticities & Market Intervention",
    level: "SL",
    questions: [
      {
        id: "2a-markets-elasticities-gov-p3-q01",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Define",
        guideRef: "demand-supply-equilibrium",
        marks: 2,
        question:
          "Define the term producer surplus and explain how it is identified on a competitive market diagram.",
        modelAnswer:
          "Producer surplus is the extra welfare earned by sellers, measured as the difference between the actual market price received and the minimum price producers are willing and able to accept (reflecting marginal cost), summed across all units sold. Graphically, it appears as the shaded triangular region lying below the horizontal equilibrium price line and above the upward-sloping supply curve up to the equilibrium quantity.",
        markScheme: [
          {
            point: "State the difference between the actual market price received and the minimum price producers are willing to accept.",
            keywords: ["actual market price received", "minimum price", "willing and able to accept"],
          },
          {
            point: "Identify the graphical region below the equilibrium price line and above the supply curve across all units sold.",
            keywords: ["below the horizontal equilibrium price", "above the upward-sloping supply curve", "triangular region"],
          },
        ],
        commonError:
          "Confusing producer surplus with consumer surplus (describing the area below the demand curve) or equating producer surplus directly with accounting net profit by forgetting fixed costs.",
        hints: [
          "Compare the market price sellers actually receive against the lowest price on the supply curve they would accept.",
          "Describe which two lines bound the Producer Surplus triangle on a supply-and-demand diagram.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p3-q02",
        kind: "written",
        difficulty: "warmup",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "demand-supply-equilibrium",
        marks: 4,
        question:
          "Distinguish between a movement along a supply curve and a shift of a supply curve, giving one concrete example of each.",
        modelAnswer:
          "A movement along a supply curve represents a change in quantity supplied triggered strictly by a change in the good's own market price, ceteris paribus—an upward extension when price rises or a downward contraction when price falls. For instance, if rising consumer preference lifts roasted coffee prices from $12 to $16 per bag, roasters extend quantity supplied along their existing curve. By contrast, a shift of the entire supply curve represents a change in supply at every price caused by a non-price determinant altering firms' costs or production capacity. For example, a new automated roasting machine lowers unit production costs, shifting the entire coffee supply curve rightwards so firms offer more bags at every price.",
        markScheme: [
          {
            point: "Define movement along as a change in quantity supplied caused solely by a change in the good's own price, ceteris paribus.",
            keywords: ["change in quantity supplied", "own market price", "extension", "contraction"],
          },
          {
            point: "Provide a valid concrete example illustrating a price-induced extension or contraction along supply.",
            keywords: ["roasted coffee", "$12 to $16", "existing curve"],
          },
          {
            point: "Define a shift as a change in supply at every price caused by a non-price determinant.",
            keywords: ["change in supply at every price", "non-price determinant"],
          },
          {
            point: "Provide a valid concrete example of a non-price determinant shifting supply (e.g. cost-reducing technology, input costs, weather, tax/subsidy).",
            keywords: ["automated", "unit production costs", "rightwards"],
          },
        ],
        commonError:
          "Writing 'supply increases' when a rise in the product's own price actually causes an extension in quantity supplied along the existing curve.",
        hints: [
          "Separate own-price causes (quantity supplied) from non-price determinants (supply).",
          "Include one crisp real-world example for a movement along S and a distinct example for a shift of S.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p3-q03",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Distinguish",
        guideRef: "demand-supply-equilibrium",
        marks: 4,
        question:
          "Distinguish between competitive supply and joint supply, explaining how a higher price for one product affects the related product's market in each case.",
        modelAnswer:
          "Competitive supply occurs when two products compete for the same scarce factors of production, such as wheat and maize sharing limited farmland. If the market price of maize rises, farmers reallocate land away from wheat toward more profitable maize, shifting the supply curve of wheat leftwards—raising wheat's equilibrium price and reducing equilibrium quantity. Joint supply occurs when two products are generated together from a single production process as by-products, such as beef and leather hides. When higher beef prices stimulate expanded cattle output, additional hides are produced automatically, shifting the supply curve of leather hides rightwards—lowering leather's equilibrium price and increasing equilibrium quantity.",
        markScheme: [
          {
            point: "Define competitive supply as goods competing for the same scarce factors of production (with an accurate example such as wheat and maize).",
            keywords: ["scarce factors of production", "wheat and maize", "limited farmland"],
          },
          {
            point: "Trace competitive supply effect: rising price of one draws resources away, shifting the rival's supply leftwards (higher price, lower quantity).",
            keywords: ["reallocate land", "supply curve of wheat leftwards", "reducing equilibrium quantity"],
          },
          {
            point: "Define joint supply as goods produced together from a single production process as by-products (e.g. beef and leather hides).",
            keywords: ["single production process", "by-products", "beef and leather"],
          },
          {
            point: "Trace joint supply effect: higher price/output of one automatically expands by-product supply rightwards (lower price, higher quantity).",
            keywords: ["produced automatically", "leather hides rightwards", "increasing equilibrium quantity"],
          },
        ],
        commonError:
          "Shifting the related good's demand curve instead of its supply curve, or reversing the leftward (competitive) and rightward (joint) supply-shift directions.",
        hints: [
          "Recall the classic IB farm examples: wheat vs maize (competitive) and beef + leather hides (joint).",
          "Trace BOTH the supply-curve shift direction and the resulting change in equilibrium P and Q for each case.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p3-q04",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "demand-supply-equilibrium",
        marks: 4,
        question:
          "Explain why a simultaneous fall in consumer incomes for a normal good and a surge in raw-material costs leaves the new equilibrium price indeterminate.",
        modelAnswer:
          "First, because the item is a normal good, falling consumer incomes reduce purchasing power and shift the demand curve leftwards, putting downward pressure on equilibrium price while reducing equilibrium quantity. Second, higher raw-material costs raise firms' marginal production costs and shift the supply curve leftwards, putting upward pressure on equilibrium price while also reducing equilibrium quantity. Combining both shifts, equilibrium quantity unambiguously falls since both forces contract output. However, because the leftward demand shift pulls price downwards while the leftward supply shift pushes price upwards, the net change in equilibrium price is indeterminate and depends strictly on which curve shifts by the larger magnitude.",
        markScheme: [
          {
            point: "Falling income shifts demand for a normal good leftwards, putting downward pressure on price and reducing quantity.",
            keywords: ["demand curve leftwards", "downward pressure on equilibrium price"],
          },
          {
            point: "Higher raw-material costs shift supply leftwards, putting upward pressure on price and reducing quantity.",
            keywords: ["supply curve leftwards", "upward pressure on equilibrium price"],
          },
          {
            point: "State that equilibrium quantity unambiguously falls because both shifts contract output.",
            keywords: ["unambiguously falls", "both forces contract output"],
          },
          {
            point: "Explain that equilibrium price is indeterminate because the two shifts push price in opposite directions, depending on relative shift magnitudes.",
            keywords: ["opposite directions", "larger magnitude", "relative"],
          },
        ],
        commonError:
          "Claiming equilibrium price must rise (or must fall) simply because of how large one shift happened to be drawn on the sketch, instead of stating price is indeterminate without knowing shift sizes.",
        hints: [
          "Isolate the individual effect on P and Q of D shifting left, and separately of S shifting left.",
          "Identify which variable both shifts pull in the same direction (certain) versus opposite directions (indeterminate).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p3-q05",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "elasticities-ped-yed-pes",
        marks: 4,
        question:
          "Explain why Price Elasticity of Demand (PED) falls continuously as you move downwards along a straight-line demand curve even though its slope remains constant.",
        modelAnswer:
          "A straight-line downward-sloping demand curve has a constant absolute slope (fixed change in price per unit change in quantity), whereas PED compares relative percentage changes: {{PED = |(%ΔQ_d) / (%ΔP)|}}. Along the upper half of the curve where price is high and quantity is small, a $1 price cut is a tiny percentage of price while the resulting extra units represent a large percentage jump in quantity, making demand price elastic ({{PED > 1}}). At the exact midpoint, percentage changes match so {{PED = 1}} (unitary elastic, where Total Revenue peaks). Along the lower half where price is low and quantity is already large, that same $1 price cut is a large percentage of price while extra units are a tiny percentage of quantity, making demand price inelastic ({{PED < 1}}) and approaching zero at the horizontal axis.",
        markScheme: [
          {
            point: "Distinguish constant absolute slope from PED measuring the ratio of percentage changes.",
            keywords: ["constant absolute slope", "percentage changes"],
          },
          {
            point: "Explain the upper segment (high P, low Q): small %ΔP and large %ΔQ_d yield price elastic demand (PED > 1).",
            keywords: ["upper half", "tiny percentage of price", "ped > 1"],
          },
          {
            point: "Identify the exact midpoint as unitary elastic (PED = 1) where Total Revenue is maximised.",
            keywords: ["midpoint", "ped = 1", "total revenue peaks"],
          },
          {
            point: "Explain the lower segment (low P, high Q): large %ΔP and small %ΔQ_d yield price inelastic demand (PED < 1), approaching zero.",
            keywords: ["lower half", "ped < 1", "approaching zero"],
          },
        ],
        commonError:
          "Equating slope with elasticity and assuming a steeper straight-line demand curve has one fixed PED value at every point.",
        hints: [
          "Compare a $1 change starting from $50 (2%) versus starting from $2 (50%).",
          "Explicitly walk through all three regions: upper elastic half, unitary midpoint (max TR), and lower inelastic half.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p3-q06",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "elasticities-ped-yed-pes",
        marks: 4,
        question:
          "Explain two reasons why short-run demand for petrol is much more price inelastic than demand for a single brand of running trainers.",
        modelAnswer:
          "First, the number and closeness of substitutes differs starkly: petrol is a broadly defined category with virtually no immediate substitutes for owners of petrol cars, whereas a narrowly defined single brand of running trainers faces abundant close rival brands, allowing shoppers to switch effortlessly if prices rise. Second, degree of necessity and time-period constraints reinforce this gap: commuting fuel is a daily essential and in the short run motorists cannot instantly replace vehicles with electric cars or move closer to work, so a percentage price hike causes a proportionately much smaller drop in fuel volume ({{0 < PED < 1}}) than for discretionary branded trainers ({{PED > 1}}).",
        markScheme: [
          {
            point: "Identify number/closeness of substitutes: broad petrol category has few immediate substitutes versus abundant rival trainer brands.",
            keywords: ["closeness of substitutes", "broadly defined", "rival brands"],
          },
          {
            point: "Identify necessity and/or short-run time-period lock-in for commuting motorists.",
            keywords: ["necessity", "daily essential", "electric cars", "cannot instantly"],
          },
          {
            point: "Contrast consumers' effortless brand switching for discretionary trainers.",
            keywords: ["switch effortlessly", "discretionary"],
          },
          {
            point: "Link clearly to percentage responsiveness: proportionately smaller quantity drop (0 < PED < 1) for petrol versus elastic demand (PED > 1) for trainers.",
            keywords: ["proportionately much smaller", "0 < ped < 1", "ped > 1"],
          },
        ],
        commonError:
          "Listing supply-side PES determinants (such as spare capacity or warehouse inventories) instead of demand-side PED determinants, or failing to contrast both goods explicitly.",
        hints: [
          "Draw on the four PED determinants: substitutes (broad vs narrow definition), necessity/addiction, income proportion, and time period.",
          "Make sure every point explicitly compares petrol against a single brand of trainers.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p3-q07",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "elasticities-ped-yed-pes",
        marks: 4,
        question:
          "Explain how Engel's Law and differing Income Elasticities of Demand (YED) drive long-run structural change across primary, secondary, and tertiary sectors during economic growth.",
        modelAnswer:
          "Income Elasticity of Demand measures the responsiveness of quantity demanded to a change in household income ({{YED = (%ΔQ_d) / (%ΔY)}}), keeping its sign to classify normal necessities ({{0 < YED < 1}}) versus normal luxuries ({{YED > 1}}). Under Engel's Law, primary agricultural staples such as basic grain and vegetables are income-inelastic necessities, so as real GDP per capita rises over decades, household food spending grows far more slowly than income. Conversely, manufactured goods and especially tertiary services—including international tourism, dining, finance, and private healthcare—exhibit high income elasticity ({{YED > 1}}), causing demand to expand more than proportionately. Consequently, capital, labour, and GDP share gradually shift out of the shrinking primary agricultural sector into expanding secondary and predominantly tertiary industries.",
        markScheme: [
          {
            point: "State the YED formula/definition and retain sign thresholds (0 < YED < 1 necessities; YED > 1 luxuries).",
            keywords: ["0 < yed < 1", "yed > 1", "keeping its sign"],
          },
          {
            point: "Explain that primary agricultural staples are income-inelastic necessities whose demand grows slowly as real income rises.",
            keywords: ["agricultural staples", "income-inelastic", "grows far more slowly"],
          },
          {
            point: "Explain that manufactured goods and especially tertiary services have high YED (> 1), expanding demand more than proportionately.",
            keywords: ["tourism", "more than proportionately", "high income elasticity"],
          },
          {
            point: "Conclude that resources, employment, and GDP share shift from the shrinking primary sector toward expanding secondary and tertiary sectors.",
            keywords: ["gdp share", "shrinking primary", "predominantly tertiary"],
          },
        ],
        commonError:
          "Claiming that primary agricultural food staples are inferior goods (YED < 0) rather than normal necessities with low positive YED (0 < YED < 1).",
        hints: [
          "Keep the sign on YED and distinguish 0 < YED < 1 (primary staples) from YED > 1 (services).",
          "Trace how faster demand growth in services pulls labour and GDP share out of agriculture over decades.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p3-q08",
        kind: "written",
        difficulty: "core",
        level: "SL",
        commandTerm: "Explain",
        guideRef: "government-intervention-welfare",
        marks: 4,
        question:
          "Explain how relative price elasticities of demand and supply determine whether consumers or producers capture the larger benefit of a per-unit government subsidy.",
        modelAnswer:
          "A per-unit producer subsidy of {{$s}} lowers firms' marginal costs, shifting the supply curve vertically downwards from {{S_1}} to {{S_2 = S_1 - s}}, which lowers consumer price from {{P_e}} to {{P_c}}, raises total producer price to {{P_p = P_c + s}}, and expands output to {{Q_sub}}. Just like indirect taxes, the more price-inelastic side captures the larger share of the subsidy benefit. When demand is relatively price inelastic compared to supply ({{PED < PES}}), shifting supply downwards forces a steep drop in retail price ({{P_e - P_c > P_p - P_e}}), so consumers capture most of the subsidy. Conversely, when supply is more inelastic than demand ({{PES < PED}}), retail price barely falls while total producer receipts jump sharply ({{P_p - P_e > P_e - P_c}}), so producers capture the larger share.",
        markScheme: [
          {
            point: "Explain supply shifting vertically downwards (S_1 - s), lowering P_c, raising P_p = P_c + s, and expanding quantity to Q_sub.",
            keywords: ["vertically downwards", "p_c + s", "q_sub"],
          },
          {
            point: "State the incidence principle: the more price-inelastic side captures the larger share of the subsidy.",
            keywords: ["more price-inelastic side", "larger share"],
          },
          {
            point: "Analyse PED < PES: steep drop in P_c means consumers capture most of the per-unit subsidy benefit.",
            keywords: ["ped < pes", "steep drop in retail price", "consumers capture most"],
          },
          {
            point: "Analyse PES < PED: smaller fall in P_c and larger jump in P_p mean producers capture the larger share.",
            keywords: ["pes < ped", "producer receipts jump", "producers capture"],
          },
        ],
        commonError:
          "Assuming producers always keep 100% of a subsidy simply because the government pays the cheque to firms, or reversing the rule to claim the more elastic side captures more.",
        hints: [
          "Start by showing how the subsidy shifts S downwards and splits into consumer price savings (P_e − P_c) and producer price gains (P_p − P_e).",
          "Contrast both elasticity cases explicitly: PED < PES vs PES < PED.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p3-q09",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Analyse",
        guideRef: "government-intervention-welfare",
        marks: 6,
        question:
          "Analyse the stakeholder and welfare effects of a binding agricultural price floor on wheat when the government purchases the resulting surplus.",
        modelAnswer:
          "A binding price floor set above free-market equilibrium ({{P_min > P_e}}) induces farmers to extend quantity supplied to {{Q_s}} while consumers contract quantity demanded to {{Q_d}}, creating a persistent wheat surplus of {{Q_s - Q_d}}. First, domestic farmers benefit significantly: because the government buys all unsold excess wheat at {{P_min}}, farm total revenue rises to {{P_min * Q_s}} and Producer Surplus expands, protecting rural incomes. Second, domestic consumers lose welfare as they pay a higher price for a smaller quantity {{Q_d}}, shrinking Consumer Surplus. Third, government taxpayers bear heavy fiscal outlays equal to {{P_min * (Q_s - Q_d)}} plus storage and administrative costs, imposing a substantial opportunity cost in foregone schools, healthcare, or higher taxes. Fourth, society suffers allocative inefficiency and deadweight welfare loss because units produced beyond {{Q_e}} have marginal cost exceeding marginal benefit ({{MC > MB}}). Finally, if surplus grain is exported abroad at subsidised below-cost prices, dumping depresses world prices and harms unsubsidised farmers in lower-income nations.",
        markScheme: [
          {
            point: "Explain binding floor above equilibrium (P_min > P_e) generating persistent excess supply / surplus (Q_s − Q_d).",
            keywords: ["p_min > p_e", "persistent wheat surplus", "q_s - q_d"],
          },
          {
            point: "Analyse farmer gains: higher guaranteed price, larger output sold, rising total revenue, and expanded Producer Surplus.",
            keywords: ["producer surplus expands", "rural incomes", "p_min * q_s"],
          },
          {
            point: "Analyse consumer losses: higher retail price, smaller quantity bought, and shrinking Consumer Surplus.",
            keywords: ["shrinking consumer surplus", "smaller quantity"],
          },
          {
            point: "Analyse taxpayer/government burden: purchase outlay P_min × (Q_s − Q_d), storage costs, and fiscal opportunity cost.",
            keywords: ["storage", "opportunity cost", "foregone schools"],
          },
          {
            point: "Identify allocative inefficiency and deadweight welfare loss from overproduction where MC > MB.",
            keywords: ["allocative inefficiency", "deadweight welfare loss", "mc > mb"],
          },
          {
            point: "Identify international spillover: subsidised dumping of surpluses depresses world prices and undercuts foreign developing-country farmers.",
            keywords: ["dumping", "depresses world prices", "lower-income nations"],
          },
        ],
        commonError:
          "Calculating government purchase cost across all wheat produced (P_min × Q_s) instead of only the unsold excess (P_min × (Q_s − Q_d)), or overlooking fiscal opportunity cost and global dumping.",
        hints: [
          "Cover all four domestic stakeholders (farmers, consumers, government/taxpayers, society's allocative efficiency) plus foreign farmers.",
          "Include exact expressions for the surplus (Q_s − Q_d) and government purchase expenditure (P_min × surplus).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p3-q10",
        kind: "written",
        difficulty: "challenge",
        level: "SL",
        commandTerm: "Evaluate",
        guideRef: "government-intervention-welfare",
        marks: 6,
        question:
          "Evaluate the use of a specific indirect tax on petrol to raise government revenue while reducing fuel consumption.",
        modelAnswer:
          "A specific per-unit excise of {{$t}} raises fuel suppliers' marginal costs, shifting supply vertically upwards from {{S_1}} to {{S_2 = S_1 + t}}, pushing pump price up to {{P_c}}, cutting producer net price to {{P_p = P_c - t}}, and reducing quantity to {{Q_t}}. As a revenue generator, the tax is highly effective: because petrol is an essential good with low short-run Price Elasticity of Demand ({{0 < PED < 1}}), quantity demanded contracts only modestly, keeping the tax base {{Q_t}} large and generating substantial, predictable fiscal revenue ({{t * Q_t}}). However, that exact same inelastic demand creates a sharp policy tension by limiting immediate reductions in fuel consumption. Furthermore, because {{PED < PES}}, motorists bear the majority of the economic tax burden, making petrol duties regressive and worsening equity for lower-income commuters who allocate a larger share of household income to transport. Higher fuel costs also raise business distribution expenses, squeeze fuel-sector employment, and create deadweight welfare loss (if ignoring carbon externalities). Over the long run, demand becomes more price elastic as drivers adopt electric vehicles or public transit; therefore, a petrol tax works best when revenue is earmarked to subsidise affordable green public transport and targeted transfers to offset regressivity.",
        markScheme: [
          {
            point: "Explain specific tax mechanism: supply shifts vertically upwards (S_1 + t), raising P_c, lowering P_p, and contracting quantity to Q_t.",
            keywords: ["vertically upwards", "p_c - t", "reducing quantity"],
          },
          {
            point: "Evaluate revenue strength: low short-run PED (< 1) keeps Q_t high, yielding large predictable fiscal revenue (t × Q_t).",
            keywords: ["predictable fiscal revenue", "0 < ped < 1", "tax base"],
          },
          {
            point: "Identify the consumption trade-off: low short-run PED limits immediate reductions in fuel consumption.",
            keywords: ["policy tension", "limiting immediate reductions"],
          },
          {
            point: "Evaluate incidence and equity: PED < PES places most incidence on motorists, creating a regressive burden on lower-income commuters.",
            keywords: ["regressive", "lower-income commuters", "ped < pes"],
          },
          {
            point: "Identify broader economic/stakeholder costs (distribution expenses, fuel-sector jobs, or deadweight loss).",
            keywords: ["distribution expenses", "employment", "deadweight welfare loss"],
          },
          {
            point: "Synthesise long-run elasticity and complementary policies (higher long-run PED via EVs/transit; earmarking revenue for green transport or targeted transfers).",
            keywords: ["long run", "electric vehicles", "earmarked", "targeted transfers"],
          },
        ],
        commonError:
          "Claiming a petrol tax achieves both massive immediate fuel savings and massive tax revenue simultaneously, missing the core inelastic-demand trade-off and equity regressivity.",
        hints: [
          "Highlight the tension: low short-run PED is GREAT for raising revenue, yet WEAK for slashing immediate consumption.",
          "Evaluate equity (regressivity and incidence), short-run vs long-run PED, and complementary spending of tax revenue.",
        ],
      },
    ],
  },

  // ===========================================================================
  // WRITTEN PAPER 4: HL BEHAVIOURAL ECONOMICS, LINEAR MODELS & WELFARE (HL)
  // ===========================================================================
  {
    id: "2a-markets-elasticities-gov-p4",
    title: "Written Paper 4 · HL Behavioural Economics, Linear Models & Welfare",
    level: "HL",
    questions: [
      {
        id: "2a-markets-elasticities-gov-p4-q01",
        kind: "written",
        difficulty: "warmup",
        level: "HL",
        commandTerm: "Define",
        guideRef: "behavioural-economics-hl",
        marks: 2,
        question:
          "[HL] Define the term heuristics and explain their role in Herbert Simon's concept of bounded rationality.",
        modelAnswer:
          "Heuristics are simple mental shortcuts or rules of thumb that people use to make decisions quickly without exhaustive calculation. Under Herbert Simon's bounded rationality, real consumers face limited time, incomplete knowledge, and finite cognitive bandwidth, so they rely on heuristics to satisfice—picking the first satisfactory, 'good enough' option rather than mathematically maximising utility.",
        markScheme: [
          {
            point: "Define heuristics accurately as mental shortcuts or rules of thumb simplifying complex decisions.",
            keywords: ["mental shortcuts", "rules of thumb"],
          },
          {
            point: "Link to bounded rationality (limited time, incomplete knowledge, finite cognitive bandwidth) leading consumers to satisfice rather than strictly maximise.",
            keywords: ["cognitive bandwidth", "satisfice", "good enough"],
          },
        ],
        commonError:
          "Describing heuristics as random irrational guesses or confusing them with government-designed nudges.",
        hints: [
          "Give the exact phrase used to describe heuristics (mental shortcuts / rules of thumb).",
          "Connect finite cognitive bandwidth and limited time to 'satisficing'.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p4-q02",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "demand-supply-equilibrium",
        marks: 4,
        question:
          "[HL] Explain how a short-run fixed factor of production causes marginal cost to rise as output expands, making a competitive firm's supply curve slope upwards.",
        modelAnswer:
          "In the short run, firms operate with at least one fixed factor of production such as factory floor space or farmland. Under the Law of Diminishing Marginal Returns, adding successive extra units of a variable input like labour to this fixed capital eventually causes overcrowding and falling extra output per worker—declining marginal product (MP). Because wages remain constant while each additional unit of output now requires more labour time, marginal cost (MC) increases steadily with output. Profit-motivated competitive firms will only expand production if market price rises to cover that higher marginal cost, explaining why the supply curve slopes upwards and equals the Marginal Cost curve (S = MC).",
        markScheme: [
          {
            point: "Identify that at least one factor of production (e.g. capital, floor space, farmland) is fixed in the short run.",
            keywords: ["factory floor space", "farmland", "fixed capital"],
          },
          {
            point: "Apply the Law of Diminishing Marginal Returns: adding variable labour causes marginal product (MP) to decline eventually.",
            keywords: ["diminishing marginal returns", "marginal product", "variable input"],
          },
          {
            point: "Link falling MP to rising marginal cost (MC) because each extra unit requires more labour input.",
            keywords: ["more labour time", "marginal cost (mc) increases", "wages remain constant"],
          },
          {
            point: "Conclude that profit-motivated firms only expand output at higher prices covering higher MC, so S = MC slopes upwards.",
            keywords: ["cover that higher marginal cost", "s = mc", "profit-motivated"],
          },
        ],
        commonError:
          "Confusing the Law of Diminishing Marginal Returns (a short-run supply/production law) with the Law of Diminishing Marginal Utility (a demand/consumption law).",
        hints: [
          "Trace the exact four-link causal chain: fixed factor → variable labour added → MP falls → MC rises → higher P needed.",
          "Finish by stating explicitly why the competitive supply curve equals the MC curve.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p4-q03",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "behavioural-economics-hl",
        marks: 4,
        question:
          "[HL] Using the Ultimatum Game, explain how bounded selfishness challenges the neoclassical assumption of Homo economicus.",
        modelAnswer:
          "Neoclassical economics models consumers as Homo economicus—strictly self-interested individuals focused exclusively on maximising personal material gain. In the Ultimatum Game experiment, Player 1 proposes how to divide $100 with Player 2; if Player 2 accepts, both keep their shares, whereas if Player 2 rejects, both receive $0. Strict rational self-interest predicts Player 2 accepts even a $99/$1 split because $1 exceeds $0. In real empirical experiments, however, Player 2 routinely rejects unfair offers below $25–$30 to punish perceived greed, demonstrating bounded selfishness: human decision-making incorporates fairness, reciprocity, and social norms alongside monetary payoffs.",
        markScheme: [
          {
            point: "State the neoclassical Homo economicus assumption of pure self-interest maximising personal material gain.",
            keywords: ["pure", "self-interested", "personal material gain"],
          },
          {
            point: "Describe the Ultimatum Game rules accurately (Player 1 splits $100; Player 2's rejection leaves both with $0).",
            keywords: ["player 1", "player 2", "both receive $0"],
          },
          {
            point: "Contrast neoclassical prediction (accepting even $1 > $0) with empirical behaviour (rejecting unfair splits below $25–$30).",
            keywords: ["$99/$1", "rejects unfair offers", "$25-$30"],
          },
          {
            point: "Link rejection to bounded selfishness: people value fairness, reciprocity, and punishing greed over pure monetary gain.",
            keywords: ["fairness", "reciprocity", "punish perceived greed"],
          },
        ],
        commonError:
          "Attributing Player 2's rejection to poor arithmetic or cognitive overload (bounded rationality) rather than deliberate sacrifice to enforce fairness norms (bounded selfishness).",
        hints: [
          "State both the rules of the Ultimatum Game and the exact prediction of strict rational self-interest ($1 > $0).",
          "Contrast that prediction with real players rejecting unfair offers to punish greed.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p4-q04",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "behavioural-economics-hl",
        marks: 4,
        question:
          "[HL] Explain how loss aversion in Kahneman and Tversky's Prospect Theory explains both the endowment effect and status quo bias.",
        modelAnswer:
          "In Kahneman and Tversky's Prospect Theory, individuals evaluate outcomes relative to a reference point with asymmetric sensitivity: psychologically, the pain of losing $100 is roughly twice as intense as the pleasure of gaining $100, producing a steeper slope in the loss quadrant. This loss aversion drives the endowment effect: once a consumer owns an object such as a coffee mug, parting with it feels like a painful loss rather than a foregone gain, so owners demand a much higher price to sell it than they would pay to acquire it. Loss aversion similarly creates status quo bias: switching away from an existing phone contract or pension default exposes people to potential losses that loom twice as large as equivalent gains, prompting passive inertia and sticking with existing defaults.",
        markScheme: [
          {
            point: "Explain Prospect Theory loss aversion: losses hurt roughly twice as intensely as equal gains relative to a reference point.",
            keywords: ["reference point", "twice as intense", "steeper slope"],
          },
          {
            point: "Define and link the endowment effect: selling an owned item feels like a painful loss, pushing minimum selling price above buying price.",
            keywords: ["coffee mug", "parting with it", "higher price to sell"],
          },
          {
            point: "Define and link status quo bias: switching from existing arrangements risks losses that loom larger than potential gains.",
            keywords: ["switching away", "loom twice as large", "existing phone contract"],
          },
          {
            point: "Identify the behavioural outcome: consumers display passive inertia and stick with existing plans or defaults.",
            keywords: ["passive inertia", "sticking with existing defaults"],
          },
        ],
        commonError:
          "Describing the endowment effect merely as sellers trying to earn a trading profit, without connecting it to the asymmetric psychological pain of losses versus gains.",
        hints: [
          "Open with the exact quantitative insight of Prospect Theory (losing $100 hurts ~2× as much as gaining $100).",
          "Dedicate clear causal sentences to BOTH the endowment effect (owned mug) and status quo bias (staying on defaults).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p4-q05",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "behavioural-economics-hl",
        marks: 4,
        question:
          "[HL] Explain why a large corporation might pursue market share maximization or Corporate Social Responsibility (CSR) instead of strict short-run profit maximization.",
        modelAnswer:
          "In modern publicly listed corporations, divorce of ownership from control creates a principal–agent problem where salaried managers often pursue strategic or personal objectives beyond strictly equating {{MC = MR}} every quarter. First, managers may target market share (growth) maximization—accepting lower short-run margins to expand sales volume—because larger share builds brand dominance, deters rivals, unlocks long-run economies of scale, and frequently boosts executive prestige and bonuses. Second, firms may invest voluntarily in Corporate Social Responsibility (CSR) such as carbon neutrality, fair-trade supply chains, or ethical wages. Beyond genuine ethical priorities, CSR serves as strategic long-run profit protection by strengthening customer brand loyalty, attracting socially conscious Gen-Z talent, and pre-empting stricter government regulation.",
        markScheme: [
          {
            point: "Identify divorce of ownership from control / principal–agent problem allowing salaried managers to diverge from strict MC = MR.",
            keywords: ["divorce of ownership", "principal-agent", "mc = mr"],
          },
          {
            point: "Explain market share / growth maximization benefits: brand dominance, deterring rivals, long-run economies of scale, and executive prestige/bonuses.",
            keywords: ["brand dominance", "economies of scale", "executive prestige"],
          },
          {
            point: "Explain Corporate Social Responsibility examples (carbon neutrality, fair-trade sourcing, ethical wages) and genuine ethical motivation.",
            keywords: ["carbon neutrality", "fair-trade", "ethical priorities"],
          },
          {
            point: "Link CSR to strategic long-run profit protection (brand loyalty, talent attraction, pre-empting stricter regulation).",
            keywords: ["brand loyalty", "talent", "pre-empting stricter government regulation"],
          },
        ],
        commonError:
          "Treating CSR purely as charity that destroys shareholder value without recognising its strategic role in brand loyalty, talent attraction, and pre-empting regulation.",
        hints: [
          "Mention divorce of ownership from control first, then develop market share maximization and CSR distinctly.",
          "Show how both strategies trade off short-run margins for long-run strategic advantages.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p4-q06",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Explain",
        guideRef: "elasticities-ped-yed-pes",
        marks: 4,
        question:
          "[HL] Explain why primary-commodity-exporting developing economies experience far greater price and export revenue volatility than exporters of manufactured goods.",
        modelAnswer:
          "Primary commodities such as crude oil, coffee beans, wheat, and copper exhibit both low Price Elasticity of Demand (PED) and low Price Elasticity of Supply (PES). Demand is strongly inelastic because these commodities are essential foods or industrial raw materials with few close substitutes, while supply is strongly inelastic because agricultural harvest cycles, finite arable land, and lengthy mining investment lags prevent rapid output adjustments. Because both demand and supply curves are very steep, even modest weather shocks or global demand shifts cause violent vertical swings in world prices, destabilising export revenues and fiscal planning for commodity-dependent developing economies. By contrast, manufactured goods like smartphones and furniture have higher PED (abundant branded substitutes) and higher PES (factories can add shifts, switch production lines, and release warehouse inventories), yielding much stabler prices and revenues.",
        markScheme: [
          {
            point: "Explain low PED for primary commodities: essential foods or industrial inputs with few close substitutes.",
            keywords: ["low price elasticity of demand", "essential foods", "few close substitutes"],
          },
          {
            point: "Explain low PES for primary commodities: long harvest cycles, finite arable land, and mining investment lags.",
            keywords: ["harvest cycles", "arable land", "mining investment lags"],
          },
          {
            point: "Link combined steep D and S curves to violent price swings and destabilised export revenues following modest shocks.",
            keywords: ["violent vertical swings", "destabilising export revenues", "weather shocks"],
          },
          {
            point: "Contrast with manufactured goods: higher PED (branded substitutes) and higher PES (scalable factory shifts, warehouse inventories) stabilise prices.",
            keywords: ["branded substitutes", "warehouse inventories", "stabler prices"],
          },
        ],
        commonError:
          "Explaining commodity volatility using only supply lags (low PES) while forgetting low PED, or failing to contrast primary commodities directly with manufactured goods.",
        hints: [
          "Remember volatility comes from the DOUBLE combination: BOTH low PED AND low PES.",
          "Explicitly contrast primary commodities (e.g. coffee, copper, crude oil) with manufactured goods (e.g. smartphones, furniture).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p4-q07",
        kind: "written",
        difficulty: "core",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "demand-supply-equilibrium",
        marks: 5,
        question:
          "[HL] A competitive market is modelled by {{Q_d = 150 - 3P}} and {{Q_s = -30 + 6P}} (price in $, quantity in single units). Calculate equilibrium price {{P_e}}, equilibrium quantity {{Q_e}}, Consumer Surplus, Producer Surplus, and Total Social Surplus.",
        modelAnswer:
          "1. Set {{Q_d = Q_s}}: {{150 - 3P = -30 + 6P}}, giving {{180 = 9P}}, so equilibrium price {{P_e = $20}}.\n2. Substitute {{P_e = 20}} into demand: {{Q_e = 150 - 3(20) = 90}} units (verifying with supply: {{-30 + 6(20) = 90}}).\n3. Find the vertical demand price-intercept by setting {{Q_d = 0}}: {{150 - 3P = 0}} gives {{P_max = $50}}. Therefore Consumer Surplus {{CS = 1/2 * 90 * (50 - 20) = 45 * 30 = $1,350}}.\n4. Find the vertical supply price-intercept by setting {{Q_s = 0}}: {{-30 + 6P = 0}} gives {{P_min = $5}}. Therefore Producer Surplus {{PS = 1/2 * 90 * (20 - 5) = 45 * 15 = $675}}.\n5. Total Social (Community) Surplus equals {{CS + PS = $1,350 + $675 = $2,025}}.",
        markScheme: [
          {
            point: "Equate Q_d = Q_s to solve for equilibrium price P_e = $20.",
            keywords: ["180 = 9p", "$20"],
          },
          {
            point: "Substitute P_e to obtain equilibrium quantity Q_e = 90 units.",
            keywords: ["90 units", "= 90"],
          },
          {
            point: "Find demand vertical price-intercept P_max = $50 and calculate Consumer Surplus = $1,350.",
            keywords: ["$50", "$1,350", "1350"],
          },
          {
            point: "Find supply vertical price-intercept P_min = $5 and calculate Producer Surplus = $675.",
            keywords: ["$5", "$675", "675"],
          },
          {
            point: "Sum CS + PS to find Total Social Surplus = $2,025.",
            keywords: ["$2,025", "2025"],
          },
        ],
        commonError:
          "Using the horizontal intercept 150 instead of solving Q_d = 0 for P_max = $50, or assuming P_min = $0 instead of solving Q_s = 0 for P_min = $5.",
        hints: [
          "Solve 150 − 3P = −30 + 6P first, then find BOTH vertical price intercepts (Q_d = 0 and Q_s = 0).",
          "Apply the triangle formulas CS = ½ × Q_e × (P_max − P_e) and PS = ½ × Q_e × (P_e − P_min), then add them.",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p4-q08",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        marks: 6,
        question:
          "[HL] A competitive market has {{Q_d = 120 - 2P}} and {{Q_s = -30 + 3P}} (price in $, quantity in single units). The government levies a $5 specific indirect tax on producers. Derive the post-tax supply equation and calculate post-tax consumer price {{P_c}}, producer net price {{P_p}}, post-tax quantity {{Q_t}}, government tax revenue, and Deadweight Welfare Loss.",
        modelAnswer:
          "1. Pre-tax equilibrium: setting {{120 - 2P = -30 + 3P}} gives {{150 = 5P}}, so {{P_e = $30}} and {{Q_e = 120 - 60 = 60}} units.\n2. Post-tax supply equation: producers keep net price {{(P - 5)}}, so substitute {{(P - 5)}} into supply: {{Q_s' = -30 + 3(P - 5) = -30 + 3P - 15 = -45 + 3P}}.\n3. Post-tax consumer price: set {{120 - 2P = -45 + 3P}}, giving {{165 = 5P}}, so {{P_c = $33}}.\n4. Producer net price received: {{P_p = P_c - t = $33 - $5 = $28}}.\n5. Post-tax quantity and tax revenue: {{Q_t = 120 - 2(33) = 54}} units, so government tax revenue {{= t * Q_t = $5 * 54 = $270}}.\n6. Deadweight Welfare Loss: {{DWL = 1/2 * t * (Q_e - Q_t) = 1/2 * 5 * (60 - 54) = $15}}.",
        markScheme: [
          {
            point: "Find pre-tax equilibrium P_e = $30 and Q_e = 60 units.",
            keywords: ["$30", "60 units", "= 60"],
          },
          {
            point: "Substitute (P − 5) into Q_s to derive the post-tax supply equation Q_s' = −45 + 3P.",
            keywords: ["-45 + 3p", "3(p - 5)"],
          },
          {
            point: "Equate Q_d = Q_s' to calculate post-tax consumer price P_c = $33.",
            keywords: ["165 = 5p", "$33"],
          },
          {
            point: "Calculate producer net price P_p = P_c − t = $28.",
            keywords: ["$28", "= $28", "$33 - $5"],
          },
          {
            point: "Find post-tax quantity Q_t = 54 units and total government tax revenue = $270.",
            keywords: ["54 units", "$270", "270"],
          },
          {
            point: "Calculate Deadweight Welfare Loss = ½ × $5 × (60 − 54) = $15.",
            keywords: ["$15", "60 - 54"],
          },
        ],
        commonError:
          "Subtracting $5 directly from the constant −30 to write Q_s' = −35 + 3P (shifting supply horizontally by 5 units rather than vertically by $5), or multiplying $5 by pre-tax Q_e = 60 for tax revenue.",
        hints: [
          "Always replace P with (P − 5) inside Q_s = −30 + 3P and expand the bracket before equating to Q_d.",
          "Remember tax revenue uses post-tax Q_t (54), while DWL = ½ × t × (Q_e − Q_t).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p4-q09",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Calculate",
        guideRef: "government-intervention-welfare",
        marks: 6,
        question:
          "[HL] A competitive market has {{Q_d = 200 - 4P}} and {{Q_s = -40 + 4P}} (price in $, quantity in single units). The government grants producers a $6 per-unit subsidy. Derive the post-subsidy supply equation and calculate consumer price {{P_c}}, producer total price {{P_p}}, post-subsidy quantity {{Q_sub}}, total government expenditure, and Deadweight Welfare Loss (assuming no externalities).",
        modelAnswer:
          "1. Pre-subsidy equilibrium: setting {{200 - 4P = -40 + 4P}} gives {{240 = 8P}}, so {{P_e = $30}} and {{Q_e = 200 - 120 = 80}} units.\n2. Post-subsidy supply equation: producers receive total price {{(P + 6)}}, so substitute {{(P + 6)}} into supply: {{Q_s' = -40 + 4(P + 6) = -40 + 4P + 24 = -16 + 4P}}.\n3. Post-subsidy consumer price: set {{200 - 4P = -16 + 4P}}, giving {{216 = 8P}}, so {{P_c = $27}}.\n4. Total price received by producers: {{P_p = P_c + s = $27 + $6 = $33}}.\n5. Post-subsidy quantity and fiscal outlay: {{Q_sub = 200 - 4(27) = 92}} units, so total government expenditure {{= s * Q_sub = $6 * 92 = $552}}.\n6. Overproduction Deadweight Welfare Loss: {{DWL = 1/2 * s * (Q_sub - Q_e) = 1/2 * 6 * (92 - 80) = $36}}.",
        markScheme: [
          {
            point: "Find pre-subsidy equilibrium P_e = $30 and Q_e = 80 units.",
            keywords: ["$30", "80 units", "= 80"],
          },
          {
            point: "Substitute (P + 6) into Q_s to derive the post-subsidy supply equation Q_s' = −16 + 4P.",
            keywords: ["-16 + 4p", "4(p + 6)"],
          },
          {
            point: "Equate Q_d = Q_s' to calculate post-subsidy consumer price P_c = $27.",
            keywords: ["216 = 8p", "$27"],
          },
          {
            point: "Calculate producer total price P_p = P_c + s = $33.",
            keywords: ["$33", "= $33", "$27 + $6"],
          },
          {
            point: "Find post-subsidy quantity Q_sub = 92 units and total government expenditure = $552.",
            keywords: ["92 units", "$552", "552"],
          },
          {
            point: "Calculate Deadweight Welfare Loss = ½ × $6 × (92 − 80) = $36.",
            keywords: ["$36", "92 - 80"],
          },
        ],
        commonError:
          "Substituting (P − 6) instead of (P + 6) into supply (treating a subsidy like a tax), or paying the $6 subsidy only on the 12 extra units ($72) instead of all 92 units ($552).",
        hints: [
          "Because producers receive P + 6, substitute (P + 6) for P inside Q_s = −40 + 4P.",
          "Compute government cost across EVERY unit traded (6 × Q_sub) and overproduction DWL as ½ × 6 × (Q_sub − Q_e).",
        ],
      },
      {
        id: "2a-markets-elasticities-gov-p4-q10",
        kind: "written",
        difficulty: "challenge",
        level: "HL",
        commandTerm: "Evaluate",
        guideRef: "behavioural-economics-hl",
        marks: 6,
        question:
          "[HL] Using real-world examples, evaluate the effectiveness of default choices—such as automatic pension enrolment or opt-out organ donation—as a public policy tool.",
        modelAnswer:
          "A default choice pre-selects a socially desirable outcome whenever an individual takes no active step, exemplifying Thaler and Sunstein's philosophy of libertarian paternalism. Because real citizens suffer from present bias (bounded self-control) and status quo inertia, switching from opt-in to opt-out defaults dramatically lifts participation without imposing bans or heavy taxes. Real-world evidence confirms major gains: the United Kingdom's National Employment Savings Trust (NEST, 2012) lifted workplace pension participation sharply via automatic enrolment, while Singapore's Human Organ Transplant Act (HOTA) employs opt-out presumed consent to expand donor availability—both achieving high impact at very low fiscal cost while formally preserving freedom to opt out. Nevertheless, important limitations qualify effectiveness. First, critics raise ethical concerns that passive defaults exploit inattention and risk covert state paternalism. Second, a single uniform default can suit income groups unevenly: low-income workers with urgent living costs may suffer cash-flow strain if auto-enrolled without affordable contribution tiers, while higher earners may anchor passively to a low default saving rate instead of saving enough. Overall, default choices are exceptionally cost-effective for inertia-driven decisions, provided governments ensure effortless opt-out transparency and pair defaults with targeted financial education or complementary income support.",
        markScheme: [
          {
            point: "Define default choice as a pre-selected passive outcome under Thaler & Sunstein's libertarian paternalism.",
            keywords: ["pre-selects", "libertarian paternalism", "thaler"],
          },
          {
            point: "Explain behavioural mechanism: overcomes present bias (bounded self-control) and harnesses status quo inertia constructively.",
            keywords: ["present bias", "status quo inertia", "opt-in to opt-out"],
          },
          {
            point: "Cite concrete named real-world examples (e.g. UK NEST 2012 automatic pension enrolment and/or Singapore's HOTA).",
            keywords: ["nest", "2012", "singapore", "hota"],
          },
          {
            point: "Identify core strengths: very low fiscal cost, rapid scale, and formal preservation of freedom to opt out.",
            keywords: ["very low fiscal cost", "preserving freedom to opt out"],
          },
          {
            point: "Evaluate ethical and equity limitations: covert paternalism/exploiting inattention, low-income cash-flow strain, or passive anchoring to low default saving rates.",
            keywords: ["inattention", "cash-flow strain", "anchor passively"],
          },
          {
            point: "Deliver a balanced concluding judgement recommending transparent opt-out design paired with complementary education or targeted support.",
            keywords: ["overall", "opt-out transparency", "financial education"],
          },
        ],
        commonError:
          "Mischaracterising opt-out default choices as compulsory laws that abolish individual freedom, or failing to weigh real-world examples against ethical and low-income equity limitations.",
        hints: [
          "Anchor your strengths in named real-world examples such as UK NEST (2012) workplace pensions and Singapore's HOTA organ donation.",
          "Balance low fiscal cost and preserved choice against ethical concerns (inattention/paternalism) and uneven impacts across income groups.",
        ],
      },
    ],
  },
];
