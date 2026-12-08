/* Scene 2: 3.5 Money creation & central bank tools [HL].
   Fractional reserve banking -> $1,000 deposit chain (Bank A -> B -> C, 1/r=10 -> $10,000) ->
   Worked Example ($20m OMO x 10 = $200m + caveats) -> HL Money Market Diagram (vertical Ms!) ->
   Showpiece Paired Money Market (Ms1->Ms2, i1->i2) + AD/AS (AD1->AD2) -> 3 Standard Tools ->
   Tool 4 Quantitative Easing (QE) + inverse bond price/yield ($50/$1000=5% vs $50/$1250=4%). */
scene('monhl', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('elast'); d.who('curve'); d.who('macro');

  // 1. Fractional Reserve Banking ('frac')
  const frG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, frG);
  T(frG, 0, -166, '3.5 [HL] FRACTIONAL RESERVE BANKING & MONEY CREATION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -316, y: -124, width: 632, height: 118, rx: 16, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 3 }, frG);
  T(frG, 0, -82, 'CORE HL MECHANISM', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(frG, 0, -40, 'Commercial banks **CREATE MONEY** whenever they grant a loan!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -316, y: 18, width: 300, height: 152, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, frG);
  T(frG, -166, 56, 'MINIMUM RESERVE (r)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(frG, -166, 94, 'Fraction kept liquid in vault', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(frG, -166, 124, 'or at the central bank', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 16, y: 18, width: 300, height: 152, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 2.5 }, frG);
  T(frG, 166, 56, 'EXCESS RESERVES (1 − r)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(frG, 166, 94, 'Lent to firms & households →', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(frG, 166, 124, 're-deposited as new money!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 2. Deposit Creation Waterfall ('chain')
  const chG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, chG);
  T(chG, 0, -174, '[HL] CREDIT / MONEY MULTIPLIER CASCADE (r = 10%)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const banks = [
    [-228, 'BANK A', 'Deposit: $1,000', 'Reserve (10%): $100', 'Loan out: $900', '#38BDF8'],
    [0, 'BANK B', 'Deposit: $900', 'Reserve (10%): $90', 'Loan out: $810', '#34D399'],
    [228, 'BANK C …', 'Deposit: $810', 'Reserve (10%): $81', 'Loan out: $729 …', '#A78BFA'],
  ].map(([bx, nm, dep, res, ln, col]) => {
    const b = G(chG); tr(b, bx, -42);
    E('rect', { x: -96, y: -88, width: 192, height: 176, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, b);
    T(b, 0, -56, nm, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, -20, dep, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(b, 0, 16, res, { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
    T(b, 0, 52, ln, { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    return b;
  });
  const ca1 = arrow(chG, -126, -42, -102, -42, { color: '#FFE45C', width: 3.5, head: 10 });
  const ca2 = arrow(chG, 102, -42, 126, -42, { color: '#FFE45C', width: 3.5, head: 10 });

  E('rect', { x: -322, y: 74, width: 644, height: 114, rx: 14, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 3 }, chG);
  T(chG, 0, 114, 'Money Multiplier  =  1 ÷ r  =  1 ÷ 0.10  =  10', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(chG, 0, 154, '$1,000 × 10  =  **$10,000 total deposits**  (**$9,000** new broad money!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 3. Worked Example: $20m OMO ('omomath')
  const omG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.emerald, 'stroke-width': 4 }, omG);
  T(omG, 0, -168, '[HL] WORKED EXAMPLE: $20m OPEN-MARKET PURCHASE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -324, y: -132, width: 312, height: 286, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.8 }, omG);
  T(omG, -168, -96, 'CALCULATION', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(omG, -168, -56, 'Bond purchase = **$20m**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(omG, -168, -24, 'Reserve ratio r = **10% (0.10)**', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(omG, -168, 16, 'Multiplier = 1 ÷ 0.10 = **10**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  E('rect', { x: -302, y: 50, width: 268, height: 78, rx: 12, fill: 'rgba(52,211,153,0.18)', stroke: '#34D399', 'stroke-width': 2.5 }, omG);
  T(omG, -168, 84, 'Max Expansion:', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(omG, -168, 114, '$20m × 10 = $200m', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: 12, y: -132, width: 312, height: 286, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F5B731', 'stroke-width': 2.8 }, omG);
  T(omG, 168, -96, 'HL EVALUATION CAVEATS', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(omG, 168, -56, 'Actual expansion < $200m due to:', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(omG, 168, -14, '1. **Cash drain** (households hold cash)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(omG, 168, 30, '2. Voluntary **excess reserves** held', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(omG, 168, 52, 'by cautious banks in downturns', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(omG, 168, 96, '3. Creditworthy borrowers may', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(omG, 168, 118, '**refuse to borrow** if pessimistic', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  // 4. HL Money Market Anatomy ('mmgraph')
  const mmG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, mmG);
  T(mmG, 0, -178, '[HL] MONEY MARKET EQUILIBRIUM DIAGRAM', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: origin (-255, 134), x to 45, y to -126
  E('line', { x1: -255, y1: 134, x2: 45, y2: 134, stroke: '#F8FAFC', 'stroke-width': 3.5 }, mmG);
  E('line', { x1: -255, y1: 134, x2: -255, y2: -126, stroke: '#F8FAFC', 'stroke-width': 3.5 }, mmG);
  T(mmG, -105, 178, 'Quantity of Money (Q_m)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const ylMm = G(mmG); tr(ylMm, -310, 4, 1, -90);
  T(ylMm, 0, 0, 'Interest Rate (i)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Downward Md
  E('path', { d: 'M -215 -98 Q -130 22 28 96', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, mmG);
  T(mmG, 32, 102, 'M_d', { size: 16, weight: 800, fill: '#38BDF8' });
  // Vertical Ms
  E('line', { x1: -125, y1: -112, x2: -125, y2: 134, stroke: '#34D399', 'stroke-width': 4.5 }, mmG);
  T(mmG, -125, -118, 'M_s', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -255, y1: 4, x2: -125, y2: 4, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, mmG);
  E('circle', { cx: -125, cy: 4, r: 6.5, fill: '#FFE45C' }, mmG);
  T(mmG, -264, 9, 'i₁', { size: 15.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(mmG, -125, 154, 'Q₁', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right callout box
  E('rect', { x: 68, y: -124, width: 266, height: 274, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.6 }, mmG);
  T(mmG, 201, -90, 'EXAMINER RULES [HL]', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mmG, 201, -52, '**M_s is VERTICAL**', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });
  T(mmG, 201, -26, 'Fixed by central bank —', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mmG, 201, -4, 'perfectly inelastic to i!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mmG, 201, 34, 'Upward-sloping M_s', { size: 16, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const upStrike = strike(mmG, 110, 28, 292, '#EF4444');
  T(mmG, 201, 78, '**M_d slopes DOWN:**', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#7DD3FC' });
  T(mmG, 201, 104, 'Lower i cuts opportunity cost', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mmG, 201, 126, 'of holding liquid cash vs bonds', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. SHOWPIECE: Paired Money Market (Ms1->Ms2) + AD/AS (AD1->AD2) ('mmshift')
  const pairG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, pairG);
  T(pairG, 0, -180, 'TOP PAPER 1 PAIRING: HL MONEY MARKET  →  AD/AS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // LEFT GRAPH: Money Market
  E('rect', { x: -338, y: -150, width: 314, height: 318, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pairG);
  T(pairG, -181, -124, '1. MONEY MARKET [HL]', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -280, y1: 112, x2: -46, y2: 112, stroke: '#F8FAFC', 'stroke-width': 2.8 }, pairG);
  E('line', { x1: -280, y1: 112, x2: -280, y2: -94, stroke: '#F8FAFC', 'stroke-width': 2.8 }, pairG);
  T(pairG, -287, -82, 'i', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(pairG, -44, 134, 'Q_m', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('path', { d: 'M -248 -72 Q -176 28 -58 88', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5 }, pairG);
  T(pairG, -52, 92, 'M_d', { size: 13.5, weight: 800, fill: '#38BDF8' });
  E('line', { x1: -198, y1: -86, x2: -198, y2: 112, stroke: '#94A3B8', 'stroke-width': 3.2 }, pairG);
  T(pairG, -198, -92, 'M_s1', { size: 13, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('line', { x1: -280, y1: -6, x2: -198, y2: -6, stroke: '#94A3B8', 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, pairG);
  E('circle', { cx: -198, cy: -6, r: 5, fill: '#CBD5E1' }, pairG);
  T(pairG, -287, -2, 'i₁', { size: 13.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });

  const ms2G = G(pairG);
  E('line', { x1: -120, y1: -86, x2: -120, y2: 112, stroke: '#34D399', 'stroke-width': 3.8 }, ms2G);
  T(ms2G, -120, -92, 'M_s2', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -280, y1: 52, x2: -120, y2: 52, stroke: '#56D69B', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, ms2G);
  E('circle', { cx: -120, cy: 52, r: 6, fill: '#56D69B' }, ms2G);
  T(ms2G, -287, 56, 'i₂', { size: 14, weight: 800, anchor: 'end', fill: '#56D69B' });
  const msArr = arrow(ms2G, -190, -56, -128, -56, { color: '#56D69B', width: 3.4, head: 10 });
  const iDrop = arrow(ms2G, -318, 0, -318, 46, { color: '#FFE45C', width: 3, head: 9 });
  T(pairG, -181, 154, 'M_s1 → M_s2 cuts i₁ → i₂', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Center bridge arrow
  const brArr = arrow(pairG, -20, 8, 20, 8, { color: '#FFE45C', width: 4.5, head: 12 });

  // RIGHT GRAPH: AD/AS
  E('rect', { x: 24, y: -150, width: 314, height: 318, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#34D399', 'stroke-width': 2.5 }, pairG);
  T(pairG, 181, -124, '2. MACRO AD/AS IMPACT', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 68, y1: 112, x2: 314, y2: 112, stroke: '#F8FAFC', 'stroke-width': 2.8 }, pairG);
  E('line', { x1: 68, y1: 112, x2: 68, y2: -94, stroke: '#F8FAFC', 'stroke-width': 2.8 }, pairG);
  T(pairG, 62, -82, 'PL', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(pairG, 316, 134, 'Real GDP', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('path', { d: 'M 78 68 L 166 68 Q 248 68 266 -12 L 266 -84', fill: 'none', stroke: '#F8FAFC', 'stroke-width': 3.5 }, pairG);
  T(pairG, 274, -76, 'AS', { size: 13.5, weight: 800, fill: '#E2E8F0' });
  E('line', { x1: 92, y1: -28, x2: 194, y2: 96, stroke: '#FF6B6B', 'stroke-width': 3.2 }, pairG);
  T(pairG, 200, 102, 'AD₁', { size: 13, weight: 800, fill: '#FCA5A5' });

  const adR = G(pairG);
  E('line', { x1: 162, y1: -62, x2: 274, y2: 74, stroke: '#34D399', 'stroke-width': 3.8 }, adR);
  T(adR, 280, 78, 'AD₂', { size: 13.5, weight: 800, fill: '#56D69B' });
  const adRArr = arrow(adR, 140, -10, 198, -10, { color: '#56D69B', width: 3.4, head: 10 });
  T(pairG, 181, 154, 'Lower i → C↑, I↑, (X−M)↑ → AD₂', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(pairG, 0, 198, 'Linking **Money Market** directly to **AD/AS** earns top AO2/AO4 diagram marks!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 6. Three Standard HL Tools ('tools')
  const toolSteps = ibeconSteps(d.fg, '3 STANDARD [HL] MONETARY POLICY TOOLS', [
    ['1. OMOs', '**Buy** → M_s right (i↓) · **Sell** → M_s left (i↑)'],
    ['2. RESERVE r', 'Lower **reserve ratio** frees loans (rare)'],
    ['3. BASE RATE', 'Cut **discount rate** → lower retail rates'],
  ], { w: 710, stroke: IBECON.violet });

  // 7. Tool 4: Quantitative Easing (QE) + Inverse Bond Price/Yield ('qe')
  const qeG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, qeG);
  T(qeG, 0, -174, 'TOOL 4 [HL]: QUANTITATIVE EASING (QE) AT THE ZLB', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -140, width: 648, height: 96, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, qeG);
  T(qeG, 0, -102, 'Creates **electronic reserves** to buy **long-term** government & corporate bonds', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(qeG, 0, -68, 'NEVER write "prints banknotes and mails cash to households"!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Inverse price-yield visual
  E('rect', { x: -324, y: -24, width: 312, height: 156, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#94A3B8', 'stroke-width': 2.4 }, qeG);
  T(qeG, -168, 12, 'BEFORE QE BUYING', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(qeG, -168, 48, 'Fixed Coupon: $50 / yr', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(qeG, -168, 76, 'Bond Price: **$1,000**', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#7DD3FC', font: FB });
  T(qeG, -168, 112, 'Yield = $50 ÷ $1,000 = **5.0%**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C' });

  const qeRight = G(qeG);
  E('rect', { x: 12, y: -24, width: 312, height: 156, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.8 }, qeRight);
  T(qeRight, 168, 12, 'AFTER QE BIDS PRICE UP', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(qeRight, 168, 48, 'Same Coupon: $50 / yr', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(qeRight, 168, 76, 'Bond Price: **$1,250 ↑**', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(qeRight, 168, 112, 'Yield = $50 ÷ $1,250 = **4.0% ↓**', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });

  T(qeG, 0, 166, 'Lower long-term yields + higher asset prices lift spending —', { size: 15.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(qeG, 0, 194, 'yet inflating house & equity prices can widen **wealth inequality**!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('chain') - 0.05, { set: 'stage', cast: { elast: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('omomath') - 0.05, { set: 'stage', cast: { elast: { x: 225, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('mmgraph') - 0.05, { set: 'stage', cast: { curve: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('mmshift') - 0.05, { set: 'stage', cast: { curve: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('tools') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('qe') - 0.05, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'deadpan' } } });

  d.pop(frG, at('frac') + 0.06, end('frac') + 0.2, 785, 375);
  d.pop(chG, at('chain') + 0.06, end('chain') + 0.2, 785, 375);
  d.pop(omG, at('omomath') + 0.06, end('omomath') + 0.2, 785, 375);
  d.pop(mmG, at('mmgraph') + 0.06, end('mmgraph') + 0.2, 785, 375);
  d.pop(pairG, at('mmshift') + 0.06, end('mmshift') + 0.2, 785, 375);
  d.pop(toolSteps, at('tools') + 0.06, end('tools') + 0.2, 785, 375);
  d.pop(qeG, at('qe') + 0.06, end('qe') + 0.2, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('chain') && t < at('omomath')) {
      banks.forEach((b, i) => op(b, P(t, at('chain') + 0.25 + i * 1.1, 0.5, easeOut)));
      ca1.set(P(t, at('chain') + 1.1, 0.4, easeOut));
      ca2.set(P(t, at('chain') + 2.2, 0.4, easeOut));
    }
    if (t >= at('mmgraph') && t < at('mmshift')) {
      upStrike.set(P(t, mid('mmgraph', 0.4), 0.5, easeOut));
    }
    if (t >= at('mmshift') && t < at('tools')) {
      const p1 = P(t, at('mmshift') + 0.3, 0.9, easeOut);
      op(ms2G, p1); msArr.set(p1); iDrop.set(p1);
      const p2 = P(t, mid('mmshift', 0.42), 0.9, easeOut);
      brArr.set(p2); op(adR, p2); adRArr.set(p2);
    }
    if (t >= at('tools') && t < at('qe')) {
      toolSteps.step(1 + clamp((t - at('tools')) / 2.2, 0, 2.5));
    }
    if (t >= at('qe')) {
      op(qeRight, P(t, mid('qe', 0.28), 0.7, easeOut));
    }
  };
});
