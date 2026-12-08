# Storyboard — Ceteris Panic · Episode 5: Pushing on a String (`3b-macro-policies`)

9 chapters · 75 lines · IB DP Economics Unit 3B (Demand-Side & Supply-Side Macroeconomic Policies, SL Core + HL Extensions).
Visual kit: `["sitcom", "ibecon"]` (sets: `ibeconRoom`, `ibeconStageBg`, `ibeconConf`, `ibeconTitle`; cast: `devon`, `ms_menon`, `curve`, `elast`, `macro`).

---

## 0. `cold`: Pushing on a String (`00_cold.js`, `card: False`)
Room E1 cold open exposing 4 classic Unit 3B exam traps, animated split preview, and Ep 5 title card.
- `open`: Room E1 establishing pan + location pill (`IB Econ Room E1 · Unit 3B SL & HL`).
- `devon1`: Devon smug beside his 4-error "Crisis Plan" card (central bank cuts tax, smaller deficit shrinks debt, k = 1/MPC, rail shifts only LRAS).
- `menon1`: Ms Menon deadpan slams red `0 / 4 EXAMINER ALERT` stamp with camera shake; Devon shocked.
- `macro1`: Policy confessional: split card separating **Central Bank (Monetary)** vs **Government (Fiscal)** + **Flow (Deficit)** vs **Stock (Debt)**.
- `elast1`: Elastic confessional: red strike across `k = 1 ÷ MPC`, glowing `k = 1 ÷ (1 − MPC) = 1 ÷ (MPS + MPT + MPM)`.
- `curve1`: **Showpiece** — Curve confessional: dual animated AD/LRAS preview (`AD₁ → AD₂` now, `LRAS₁ → LRAS₂` later) on strictly labelled **Average Price Level** & **Real GDP** axes.
- `devon2`: Devon sweating in Room E1 with `REBUILDING POLICY DESK!` pill.
- `title`: Full **CETERIS PANIC — Episode 5: Pushing on a String** title card with all 5 cast lined up along the stage floor.

---

## 1. `monpol`: 3.5 Monetary policy & transmission (SL) (`01_monpol.js`)
Classroom + spotlight stage; animated real-interest-rate gauge, C–I–X transmission cascade into Keynesian AD/AS, and ZLB evaluation.
- `cbrole`: Central Bank HQ panel listing Fed, BoE, ECB, MAS controlling interest rates & money supply.
- `indep`: Four central bank pillars (Govt Banker · Lender of Last Resort · Legal Tender · Independent **2% CPI Target**).
- `realrate`: Worked Example animated bar/gauge: `r_real ≈ r_nominal − inflation` (`3.5% − 2.0% = +1.5%` flips to `3.5% − 5.5% = −2.0%`).
- `cix`: **C–I–X** 3-channel expansionary transmission cards (`C↑` loans/wealth · `I↑` borrowing hurdle · `(X−M)↑` hot-money depreciation).
- `adshift`: **Showpiece** — Animated **Keynesian AD/AS diagram** (`Average Price Level` vs `Real GDP`): `AD₁ → AD₂` shifting right to close deflationary gap (`Y₁ → Y₂`, mild `PL₁ → PL₂`).
- `tight`: Contractionary rate hike (`AD` left closing inflationary gap) + 2022–2023 **Fed (5.25–5.50%)** & **BoE (5.25%)** card after 9%+ CPI.
- `zlb`: Zero Lower Bound floor at `0%` + "Pushing on a String" low-confidence gauge (**Eurozone 2015–19**, **Bank of Japan 2013–24**).
- `moneval`: `ibeconCompare` strengths (fast 4–6 wks, 25 bps, independent, zero debt) vs limits (12–18 mo lags, ZLB, weak confidence, stagflation).

---

## 2. `monhl`: 3.5 Money creation & tools [HL] (`02_monhl.js`)
Spotlight stage + confessionals; animated fractional-reserve cascade and paired **HL Money Market + AD/AS** showpiece.
- `frac`: Fractional Reserve Banking explainer card (`r` reserve kept, excess lent → loans create deposits).
- `chain`: Animated 3-bank deposit waterfall ($1,000 → Bank A $100 res / $900 loan → Bank B $90 res / $810 loan → `1/0.10 = 10` → $10,000 deposits, $9,000 new money).
- `omomath`: HL Worked Example panel: `$20m OMO × (1 ÷ 0.10) = $200m` max + 3 real-world leak caveats (cash drain, excess reserves, wary borrowers).
- `mmgraph`: **HL Money Market Diagram** build (`Interest Rate i` vs `Quantity of Money Q_m`): strict **VERTICAL `M_s`** (with struck-through upward-sloping warning!) + downward `M_d`.
- `mmshift`: **Showpiece** — Paired **HL Money Market (`M_s1 → M_s2`, `i₁ → i₂`)** linked by golden transmission arrow directly into **AD/AS (`AD₁ → AD₂`)**!
- `tools`: Three standard HL central bank levers card (OMOs buy/sell · Minimum Reserve Ratio · Discount/Base Rate).
- `qe`: Tool 4 **Quantitative Easing (QE)** panel: electronic reserves buying long-term bonds + inverse price–yield visual (`$50 / $1,000 = 5%` → `$50 / $1,250 = 4%`) + wealth-inequality caution.

---

## 3. `fiscal`: 3.6 Fiscal policy & stabilizers (SL) (`03_fiscal.js`)
Room E1 + spotlight stage; C–C–T budget breakdown, Flow-vs-Stock water-tank visual, and animated Keynesian fiscal gap closure.
- `rev`: Fiscal policy revenue pillars (Direct taxes · Indirect VAT/GST/excises · SOE sales & privatisation).
- `cct`: **C–C–T** 3-column expenditure breakdown (Current → `G`; Capital → `G` + `LRAS`; Transfers → `C`, NOT `G`!).
- `flowstock`: **Showpiece 1** — Animated Bathtub/Tank visual: **Budget Balance (`T − G`) = annual flow** pouring into **National Debt = cumulative stock** (Debt-to-GDP %).
- `countryx`: Country X Worked Example step panel: GDP `$800bn`, debt `$520bn`, `T = $260bn`, `G = $292bn` → deficit `−$32bn (4.0%)` → debt `$552bn (69.0%)`.
- `autostab`: Automatic Stabilizers dual counter-cyclical panel (Progressive income tax "fiscal drag" + Unemployment benefits, **0 legislative delay**).
- `discret`: **Showpiece 2** — Animated **Keynesian AD/AS** showing discretionary `G↑ / T↓` shifting `AD₁ → AD₂` across the deflationary gap (`Y₁ → Y₂`, `PL₁ → PL₂`) vs contractionary pullback.
- `compose`: Spending composition duel (`$10bn` fast high-MPC cash transfers vs `$10bn` 2–5 yr electric rail lifting `LRAS`) + 2020 **US CARES ($2.2tn) & UK Furlough**.
- `fisceval`: `ibeconCompare` Fiscal strengths (liquidity trap, equity, dual `AD+LRAS`) vs limits (lags, political bias, debt servicing, saved tax cuts, stagflation).

---

## 4. `mult`: 3.6 Multiplier & crowding out [HL] (`04_mult.js`)
Spotlight stage + confessionals; animated multi-round spending cascade and dynamic crowding-out AD pullback loop.
- `stm`: Dollar split bar (`MPC + MPS + MPT + MPM = 1`) + **S–T–M ("Stop The Multiplier!")** leakage badge (`MPW = 1 − MPC`).
- `cascade`: **Showpiece 1** — Animated 4-round **Keynesian Multiplier Bar Cascade** (`$10.0bn` → `$6.0bn` → `$3.6bn` → `$2.16bn`…) with red downward 40% leakage arrows!
- `formula`: Formula box `k = 1 ÷ (1 − MPC) = 1 ÷ 0.40 = 2.5 → ΔY = $25.0bn` + total leakages check (`0.40 × $25bn = $10bn`) + red strike across `1 ÷ MPC`.
- `countryz`: Country Z HL Worked Example (`0.15 + 0.25 + 0.10 = 0.50 → k = 2`, `ΔI = $18bn → ΔY = $36bn`) + open-economy `MPM` badge (**Singapore, Ireland**).
- `countryw`: Country W Gap Closure (`$560bn − $480bn = $80bn`, `MPC = 0.75 → k = 4 → ΔG = $20bn`; spending `$80bn` overshoots by `$240bn`!).
- `aslimit`: Keynesian AS 3-zone multiplier strength visual (Horizontal = full `k` · Intermediate = eroded by inflation · Vertical `Y_fe` = real `k ≈ 0`).
- `crowdout`: **Showpiece 2** — Animated **Crowding-Out Feedback Loop** (`Deficit → Loanable Funds D↑ → i₁→i₂ → I↓, C↓`) paired with 2-step AD diagram (`AD₁ → AD₂` then dashed red pullback `→ AD₃`)!
- `regimes`: Monetarist (near `Y_fe` → severe crowding out + **Sept 2022 UK Mini-Budget £45bn**) vs Keynesian (deep slump → low crowding out / **"crowding in"**).

---

## 5. `supply`: 3.7 Supply-side policies (SL) (`05_supply.js`)
Room E1 + spotlight stage; animated LRAS rightward shift, market-based vs interventionist breakdowns, and dual AD–LRAS sequence.
- `lras`: **Showpiece 1** — Animated **Monetarist AD–LRAS diagram** (`Average Price Level` vs `Real GDP`): `LRAS₁ → LRAS₂` lifting `Y_p1 → Y_p2` while lowering `PL₁ → PL₂` (non-inflationary growth + lower NRU).
- `mktcomp`: Market-Based Pillar 1 (Competition: Deregulation · Privatisation + natural monopoly caution · Trade Liberalisation · Anti-Monopoly).
- `mktlab`: Market-Based Pillars 2 & 3 (Labour reforms + Incentive tax cuts) + **Germany's Hartz Reforms (2003–05)** (`~11% → <4%` unemployment, low-wage inequality trade-off).
- `htii`: Interventionist **H–T–I–I** 4-pillar grid (Human capital · Tech R&D · Infrastructure · Industrial SME support).
- `sgcase`: Real-world spotlight card: **Singapore SkillsFuture**, STEM polytechnics, and **Tuas Mega Port** lowering structural unemployment.
- `classify`: 4-item classification drill card (AI/STEM & clean-energy R&D = Interventionist; airline privatisation & 25%→18% corporate tax cut = Market-Based).
- `dual`: **Showpiece 2** — Animated 2-phase **Dual Effect AD + LRAS Diagram**: Phase 1 (`G↑` / `T↓` shifts `AD₁ → AD₂` immediately) → Phase 2 (`LRAS₁ → LRAS₂` expands capacity long-term)!
- `portmath`: Worked Example: `$500bn → $540bn = +8%` potential output growth; construction inflation in SR vs lower PL in LR.

---

## 6. `eval`: Policy evaluation & Paper 1 synthesis (`06_eval.js`)
Spotlight stage + Room E1; high-impact exam evaluation matrices and Paper 1 Part (b) 15-mark rubric.
- `clash`: 4-Clash Market-Based vs Interventionist Header Grid (Fiscal Cost · 5–15 yr Lags · Equity/Gini · Market vs Govt Failure).
- `tradeoffs`: `ibeconCompare` Market-Based vs Interventionist trade-offs side by side.
- `stag`: Stagflation Dilemma mini-diagram (`SRAS` left → tight `AD` deepens slump vs supply-side lowering costs structurally).
- `matrix`: **Showpiece** — Business-Cycle Policy Selector Matrix (Deep Slump/ZLB → Fiscal + Stabilizers + QE · Demand-Pull Boom → Contractionary Monetary · Cost-Push Stagflation → Supply-Side).
- `hybrid`: Real-world hybrid synthesis cards (**Denmark Flexicurity** + **Singapore MAS S$NEER & SkillsFuture**).
- `rubric`: 15-Mark IB Paper 1 Part (b) Examiner Checklist (`ibeconSteps`).

---

## 7. `recap`: Save yourself some marks (`07_recap.js`)
Classroom banner + 4 stacked mnemonic cards + 6 rapid confessional examiner trap cards.
- `intro`: Banner (`SAVE YOURSELF SOME MARKS — 4 Unit 3B hooks + 6 examiner traps`).
- `hooks`: 4 staggered tick cards (`C–I–X`, `C–C–T`, `S–T–M`, `H–T–I–I`).
- `t1`–`t6`: Six character confessionals smashing Traps 1–6 (AD/AS axes & CB vs Govt; Vertical `M_s` & QE; Flow vs Stock & Transfers; `k = 1/(1-MPC)` & `Y_fe`; Dual AD–LRAS & Natural Monopolies; Stagflation & Real-World Cases).

---

## 8. `quiz`: Quick-fire quiz (`08_quiz.js`)
`ibeconQuizScene` with 5 SL/HL questions (`pause: 4.0` countdown rings), `outro` hidden cleanly before `sting1`, and callback Policy Desk Certification card for `sting1`–`sting2`.
