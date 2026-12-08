/* Scene 1: 2.1-2.3 Demand, supply & equilibrium.
   Showpiece: Singapore Cat A COE vertical fixed quota (PES=0) auction surge (S$35k -> >S$100k),
   Law of Demand/Supply + Non-Price Shifters, [HL] Downward Demand (D=MB) & Upward Supply (S=MC),
   Equilibrium & Disequilibrium Adjustment, 3 Price Mechanism functions, and [SL] Simultaneous Shift (Cocoa). */
scene('markets', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro'); d.who('devon');

  // 1. Showpiece: Singapore COE Quota & Price Surge ('coe')
  const coeG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, coeG);
  T(coeG, 0, -180, 'SINGAPORE CAT A COE AUCTION (2019 → 2023)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes left side: origin (-265, 118)
  E('line', { x1: -265, y1: 118, x2: 75, y2: 118, stroke: '#F8FAFC', 'stroke-width': 3.5 }, coeG);
  E('line', { x1: -265, y1: 118, x2: -265, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, coeG);
  T(coeG, -276, -118, 'P (S$)', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(coeG, 75, 144, 'Quantity of COEs', { size: 16, weight: 800, anchor: 'end', fill: '#CBD5E1', font: FB });

  // Vertical fixed quota S1 (2019) at x=-85 -> S2 (2023 smaller quota) at x=-155
  E('line', { x1: -85, y1: 118, x2: -85, y2: -116, stroke: '#94A3B8', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, coeG);
  T(coeG, -64, -124, 'S₁ (2019)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const coeS2 = E('line', { x1: -155, y1: 118, x2: -155, y2: -116, stroke: '#F59E0B', 'stroke-width': 4.5 }, coeG);
  const coeS2L = T(coeG, -172, -124, 'S₂ (PES=0)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#F59E0B' });

  // D1 (2019) passing through (-85, 58) -> D2 (2023) passing through (-155, -72)
  E('line', { x1: -245, y1: -26, x2: 10, y2: 108, stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, coeG);
  T(coeG, 18, 108, 'D₁', { size: 16, weight: 800, fill: '#7DD3FC' });
  const coeD2 = E('line', { x1: -235, y1: -118, x2: 55, y2: 52, stroke: '#34D399', 'stroke-width': 4.5 }, coeG);
  const coeD2L = T(coeG, 58, 48, 'D₂', { size: 17, weight: 800, fill: '#34D399' });

  // Dashed prices S$35k (y=58) -> >S$100k (y=-72)
  E('line', { x1: -265, y1: 58, x2: -85, y2: 58, stroke: '#94A3B8', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, coeG);
  T(coeG, -274, 63, 'S$35k', { size: 15, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  E('circle', { cx: -85, cy: 58, r: 5.5, fill: '#94A3B8' }, coeG);

  const coeP2 = G(coeG);
  E('line', { x1: -265, y1: -72, x2: -155, y2: -72, stroke: '#FF6B6B', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, coeP2);
  T(coeP2, -272, -67, '>S$100k', { size: 14.5, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  E('circle', { cx: -155, cy: -72, r: 7, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, coeP2);
  const coeArr = arrow(coeP2, -252, 46, -252, -60, { color: '#FF6B6B', width: 4, head: 12 });

  // Right callout box
  E('rect', { x: 96, y: -124, width: 236, height: 266, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#F5B731', 'stroke-width': 2.5 }, coeG);
  T(coeG, 214, -92, 'WHY PRICE TRIPLED', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coeG, 214, -56, '1. LTA cut fixed quota', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(coeG, 214, -34, '   (S₁ → S₂, PES = 0)', { size: 15, weight: 800, anchor: 'middle', fill: '#F59E0B', font: FB });
  T(coeG, 214, 4, '2. Incomes & EVs jumped', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(coeG, 214, 26, '   (D₁ → D₂ right)', { size: 15, weight: 800, anchor: 'middle', fill: '#34D399', font: FB });
  T(coeG, 214, 66, '3. Shortage at S$35k', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(coeG, 214, 88, '   bid auction > S$100k', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(coeG, 214, 122, 'Signalled scarcity → MRT', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(coeG, 0, 186, 'Real-world IB anchor: Pure **price rationing & signalling** under fixed supply', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 2. Law of Demand + Non-Price Determinants ('demand')
  const demG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, demG);
  T(demG, 0, -178, '2.1 DEMAND: MOVEMENT ALONG vs NON-PRICE SHIFTERS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -328, y: -146, width: 656, height: 76, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, demG);
  T(demG, 0, -114, '**Law of Demand:** ↑P → ↓Q_d (inverse, ceteris paribus)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#7DD3FC', font: FB });
  T(demG, 0, -84, 'Change in own price = **movement along D** (contraction / extension)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  const shiftersD = [
    ['Income', '**Normal** ↑ shifts right · **Inferior** (noodles) ↑ shifts left'],
    ['Related Goods', '**Substitutes** ↑P → D right · **Complements** ↑P → D left'],
    ['Tastes', 'Advertising, health trends & viral news shift preference'],
    ['Expectations', 'Expecting higher prices next month raises demand today'],
    ['Population', 'More consumers & demographic changes move demand'],
  ];
  const dRows = shiftersD.map(([tag, desc], i) => {
    const r = G(demG); tr(r, 0, -34 + i * 44);
    E('rect', { x: -326, y: -16, width: 148, height: 34, rx: 8, fill: 'rgba(52,211,153,0.18)', stroke: '#34D399', 'stroke-width': 2 }, r);
    T(r, -252, 6, tag, { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
    T(r, -162, 6, desc, { size: 15, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // 3. [HL] Why Demand Slopes Downwards ('hlwhyd')
  const hlDG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, hlDG);
  const hlTag1 = chip(hlDG, 'HL EXTENSION · 2.1', { size: 17, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(hlTag1, -224, -210, 1, -1.5);
  T(hlDG, 0, -162, 'WHY DOES DEMAND SLOPE DOWNWARDS?', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const pillarsD = [
    ['1. INCOME EFFECT', 'Lower price raises real purchasing power → buy more of a normal good.', '#38BDF8'],
    ['2. SUBSTITUTION EFFECT', 'Lower relative price prompts switching away from pricier rivals.', '#34D399'],
    ['3. DIMINISHING MARGINAL UTILITY', 'Each extra unit yields less marginal benefit (MB) → P falls → **D = MB**!', '#F5B731'],
  ];
  const pDRows = pillarsD.map(([hd, bd, col], i) => {
    const r = G(hlDG); tr(r, 0, -86 + i * 100);
    E('rect', { x: -324, y: -40, width: 648, height: 84, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, -300, -10, hd, { size: 18.5, weight: 800, fill: col });
    T(r, -300, 22, bd, { size: 15.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // 4. Law of Supply + Non-Price Shifters ('supply')
  const supG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, supG);
  T(supG, 0, -178, '2.2 SUPPLY: MOVEMENT ALONG vs NON-PRICE SHIFTERS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -328, y: -146, width: 656, height: 74, rx: 12, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.5 }, supG);
  T(supG, 0, -114, '**Law of Supply:** ↑P → ↑Q_s (positive, ceteris paribus)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(supG, 0, -84, 'Own price moves **along S** · Non-price determinants **shift entire S**', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  const shiftersS = [
    ['Factor Costs', 'Higher wages, raw materials, energy shift supply **left**'],
    ['Technology', 'Innovations lower unit costs → shift supply **right**'],
    ['Related Goods', '**Competitive** (wheat/maize) vs **Joint supply** (beef & leather)'],
    ['Tax / Subsidy', 'Indirect tax shifts **up/left** · Subsidy shifts **down/right**'],
    ['Firms & Shocks', 'Producer expectations, firm entry/exit, droughts & supply shocks'],
  ];
  const sRows = shiftersS.map(([tag, desc], i) => {
    const r = G(supG); tr(r, 0, -34 + i * 44);
    E('rect', { x: -326, y: -16, width: 152, height: 34, rx: 8, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 2 }, r);
    T(r, -250, 6, tag, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, -158, 6, desc, { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#56D69B', font: FB });
    return r;
  });

  // 5. [HL] Why Short-Run Supply Slopes Upwards ('hlwhys')
  const hlSG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, hlSG);
  const hlTag2 = chip(hlSG, 'HL EXTENSION · 2.2', { size: 17, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(hlTag2, -224, -210, 1, -1.5);
  T(hlSG, 0, -162, 'WHY SHORT-RUN SUPPLY SLOPES UPWARDS', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const chain = [
    ['1. FIXED CAPITAL', 'Short run: factory or land is fixed; add extra variable labour', '#38BDF8'],
    ['2. DIMINISHING MARGINAL RETURNS', 'Extra output per extra worker (**Marginal Product, MP**) falls', '#F59E0B'],
    ['3. RISING MARGINAL COST (MC)', 'Each extra unit needs more labour time → **MC climbs**', '#FF6B6B'],
    ['4. COMPETITIVE SUPPLY = MC', 'Firms expand output ONLY if price rises to cover MC → **S = MC**!', '#56D69B'],
  ];
  const chBoxes = chain.map(([hd, bd, col], i) => {
    const r = G(hlSG); tr(r, 0, -104 + i * 82);
    E('rect', { x: -324, y: -30, width: 648, height: 64, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -300, -4, hd, { size: 17.5, weight: 800, fill: col });
    T(r, -300, 20, bd, { size: 16.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // 6. Competitive Equilibrium & Disequilibrium Adjustment ('equil')
  const eqG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, eqG);
  T(eqG, 0, -180, '2.3 MARKET EQUILIBRIUM & DISEQUILIBRIUM ADJUSTMENT', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('line', { x1: -275, y1: 126, x2: 75, y2: 126, stroke: '#F8FAFC', 'stroke-width': 3.5 }, eqG);
  E('line', { x1: -275, y1: 126, x2: -275, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, eqG);
  T(eqG, -286, -118, 'P', { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(eqG, 75, 152, 'Q', { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // D: (-255,-100) to (45,100)  S: (-255,100) to (45,-100)  E: (-105, 0)
  E('line', { x1: -255, y1: -100, x2: 45, y2: 100, stroke: '#34D399', 'stroke-width': 4.5 }, eqG);
  T(eqG, 52, 102, 'D', { size: 18, weight: 800, fill: '#34D399' });
  E('line', { x1: -255, y1: 100, x2: 45, y2: -100, stroke: '#F5B731', 'stroke-width': 4.5 }, eqG);
  T(eqG, 52, -96, 'S', { size: 18, weight: 800, fill: '#F5B731' });
  E('line', { x1: -275, y1: 0, x2: -105, y2: 0, stroke: '#CBD5E1', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, eqG);
  E('line', { x1: -105, y1: 0, x2: -105, y2: 126, stroke: '#CBD5E1', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, eqG);
  E('circle', { cx: -105, cy: 0, r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, eqG);
  T(eqG, -284, 5, 'P_e', { size: 17, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(eqG, -105, 150, 'Q_e', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(eqG, -88, -6, 'E', { size: 18, weight: 800, fill: '#FFE45C' });

  // Surplus band above (y=-60) & Shortage band below (y=60)
  const surpBand = G(eqG);
  E('line', { x1: -195, y1: -60, x2: -15, y2: -60, stroke: '#38BDF8', 'stroke-width': 4.5 }, surpBand);
  T(surpBand, -105, -72, 'SURPLUS (Q_s > Q_d)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  const dnArr = arrow(surpBand, -105, -52, -105, -14, { color: '#38BDF8', width: 4, head: 11 });

  const shrtBand = G(eqG);
  E('line', { x1: -195, y1: 60, x2: -15, y2: 60, stroke: '#FF6B6B', 'stroke-width': 4.5 }, shrtBand);
  T(shrtBand, -105, 82, 'SHORTAGE (Q_d > Q_s)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const upArr = arrow(shrtBand, -105, 52, -105, 14, { color: '#FF6B6B', width: 4, head: 11 });

  // Right explanation card
  E('rect', { x: 96, y: -124, width: 236, height: 266, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#34D399', 'stroke-width': 2.5 }, eqG);
  T(eqG, 214, -92, 'MARKET CLEARING', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(eqG, 214, -56, 'If P > P_e (Surplus):', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(eqG, 214, -32, 'Firms cut P → Q_d extends,', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(eqG, 214, -12, 'Q_s contracts back to E', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('line', { x1: 116, y1: 10, x2: 312, y2: 10, stroke: '#334155', 'stroke-width': 2 }, eqG);
  T(eqG, 214, 40, 'If P < P_e (Shortage):', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(eqG, 214, 64, 'Buyers bid P up → Q_d', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(eqG, 214, 84, 'contracts, Q_s extends to E', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(eqG, 0, 186, 'IB Exam Tip: ALWAYS narrate this disequilibrium adjustment step!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Three Price Mechanism Functions ('mech')
  const mechG = G(d.fg);
  E('rect', { x: -355, y: -206, width: 710, height: 412, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, mechG);
  T(mechG, 0, -158, 'THREE FUNCTIONS OF THE PRICE MECHANISM', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mCards = [
    ['1. SIGNALLING', 'Price rises communicate scarcity; falling prices signal abundance.', '#38BDF8'],
    ['2. INCENTIVE', 'Higher prices lift potential profit → firms expand output & buyers economise.', '#34D399'],
    ['3. RATIONING', 'During shortages, rising prices ration output to highest willingness to pay.', '#F5B731'],
  ].map(([hd, bd, col], i) => {
    const r = G(mechG); tr(r, 0, -84 + i * 102);
    E('rect', { x: -324, y: -40, width: 648, height: 84, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 3 }, r);
    T(r, -298, -10, hd, { size: 19, weight: 800, fill: col });
    T(r, -298, 22, bd, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 8. Worked Example [SL]: Simultaneous Cocoa Drought + Asian Income Shift ('simul')
  const simG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, simG);
  T(simG, 0, -178, '[SL] SIMULTANEOUS SHIFT: DARK CHOCOLATE MARKET', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('line', { x1: -278, y1: 118, x2: 52, y2: 118, stroke: '#F8FAFC', 'stroke-width': 3 }, simG);
  E('line', { x1: -278, y1: 118, x2: -278, y2: -124, stroke: '#F8FAFC', 'stroke-width': 3 }, simG);
  T(simG, -286, -112, 'P', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(simG, 52, 142, 'Q', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // D1, S1 intersecting at (-128, 18)
  E('line', { x1: -252, y1: -66, x2: -8, y2: 100, stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, simG);
  T(simG, -4, 102, 'D₁', { size: 15, weight: 800, fill: '#CBD5E1' });
  E('line', { x1: -248, y1: 100, x2: -4, y2: -66, stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, simG);
  T(simG, -2, -62, 'S₁', { size: 15, weight: 800, fill: '#CBD5E1' });
  E('circle', { cx: -128, cy: 18, r: 5.5, fill: '#94A3B8' }, simG);
  T(simG, -286, 23, 'P₁', { size: 15, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  E('line', { x1: -278, y1: 18, x2: -128, y2: 18, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, simG);

  // S2 left (shifted up-left) & D2 right (shifted up-right), intersecting at (-126, -54)
  const simS2 = E('line', { x1: -268, y1: 42, x2: -62, y2: -98, stroke: '#FF6B6B', 'stroke-width': 4.5 }, simG);
  const simD2 = E('line', { x1: -206, y1: -108, x2: 36, y2: 58, stroke: '#34D399', 'stroke-width': 4.5 }, simG);
  const simE2 = G(simG);
  E('line', { x1: -278, y1: -54, x2: -126, y2: -54, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, simE2);
  E('circle', { cx: -126, cy: -54, r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, simE2);
  T(simE2, -286, -49, 'P₂', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(simE2, -56, -98, 'S₂', { size: 16, weight: 800, fill: '#FF6B6B' });
  T(simE2, 40, 62, 'D₂', { size: 16, weight: 800, fill: '#34D399' });
  arrow(simE2, -264, 12, -264, -44, { color: '#FFE45C', width: 3.5, head: 10 });

  E('rect', { x: 76, y: -124, width: 256, height: 264, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#34D399', 'stroke-width': 2.5 }, simG);
  T(simG, 204, -92, 'COMBINING TWO SHIFTS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(simG, 204, -56, '1. Cocoa drought → S left', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(simG, 204, -34, '   (P ↑  and  Q ↓)', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(simG, 204, 4, '2. Asian incomes → D right', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(simG, 204, 26, '   (P ↑  and  Q ↑)', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC', font: FB });
  E('line', { x1: 96, y1: 48, x2: 312, y2: 48, stroke: '#334155', 'stroke-width': 2 }, simG);
  T(simG, 204, 80, 'P_e: UNAMBIGUOUSLY ↑', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(simG, 204, 112, 'Q_e: INDETERMINATE (?)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(simG, 0, 184, 'Unless shift sizes are given, opposing quantity effects stay **ambiguous**!', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('demand') - 0.05, { set: 'room', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('hlwhyd') - 0.05, { conf: 'elast', cast: { elast: { x: 240, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('supply') - 0.05, { set: 'room', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('hlwhys') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('equil') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('mech') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('simul') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(coeG, at('coe') + 0.06, end('coe') + 0.2, 780, 385);
  d.pop(demG, at('demand') + 0.06, end('demand') + 0.2, 780, 385);
  d.pop(hlDG, at('hlwhyd') + 0.06, end('hlwhyd') + 0.2, 785, 380);
  d.pop(supG, at('supply') + 0.06, end('supply') + 0.2, 780, 385);
  d.pop(hlSG, at('hlwhys') + 0.06, end('hlwhys') + 0.2, 785, 380);
  d.pop(eqG, at('equil') + 0.06, end('equil') + 0.2, 780, 385);
  d.pop(mechG, at('mech') + 0.06, end('mech') + 0.2, 785, 380);
  d.pop(simG, at('simul') + 0.06, end('simul') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('coe') && t <= end('coe') + 0.3) {
      const p1 = P(t, mid('coe', 0.25), 0.7, easeOut);
      op(coeS2, p1); op(coeS2L, p1); op(coeD2, p1); op(coeD2L, p1);
      const p2 = P(t, mid('coe', 0.55), 0.7, easeOut);
      op(coeP2, p2); coeArr.set(p2);
    }
    if (t >= at('demand') && t <= end('demand') + 0.3) {
      dRows.forEach((r, i) => op(r, P(t, at('demand') + 0.3 + i * 0.45, 0.35, easeOut)));
    }
    if (t >= at('hlwhyd') && t <= end('hlwhyd') + 0.3) {
      pDRows.forEach((r, i) => op(r, P(t, at('hlwhyd') + 0.2 + i * 0.85, 0.4, easeOut)));
    }
    if (t >= at('supply') && t <= end('supply') + 0.3) {
      sRows.forEach((r, i) => op(r, P(t, at('supply') + 0.3 + i * 0.45, 0.35, easeOut)));
    }
    if (t >= at('hlwhys') && t <= end('hlwhys') + 0.3) {
      chBoxes.forEach((r, i) => op(r, P(t, at('hlwhys') + 0.2 + i * 0.65, 0.35, easeOut)));
    }
    if (t >= at('equil') && t <= end('equil') + 0.3) {
      const pS = P(t, mid('equil', 0.28), 0.5, easeOut);
      op(surpBand, pS); dnArr.set(pS);
      const pD = P(t, mid('equil', 0.58), 0.5, easeOut);
      op(shrtBand, pD); upArr.set(pD);
    }
    if (t >= at('mech') && t <= end('mech') + 0.3) {
      mCards.forEach((r, i) => op(r, P(t, at('mech') + 0.2 + i * 0.75, 0.4, easeOut)));
    }
    if (t >= at('simul') && t <= end('simul') + 0.4) {
      const pS = P(t, mid('simul', 0.22), 0.6, easeOut);
      op(simS2, pS); op(simD2, pS);
      op(simE2, P(t, mid('simul', 0.5), 0.5, pop));
    }
  };
});
