/* Scene 2: 3.2 AD/AS Models — Monetarist / New Classical vs Keynesian.
   Showpiece: Animated Supply-Shock Stagflation (SRAS left) and Side-by-Side Monetarist vertical LRAS
   (flexible-wage self-correction A -> B -> C) vs Keynesian 3-Section L-shaped AS + -8.0% Output Gap! */
scene('adas', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('curve'); d.who('devon'); d.who('ms_menon'); d.who('macro'); d.who('elast');

  // 1. Aggregate Demand & W-I-N downward slope ('adslope')
  const adG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, adG);
  T(adG, 0, -178, '3.2 AGGREGATE DEMAND: WHY IT SLOPES DOWN (W-I-N)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left AD graph
  E('line', { x1: -278, y1: 118, x2: -36, y2: 118, stroke: '#F8FAFC', 'stroke-width': 3 }, adG);
  E('line', { x1: -278, y1: 118, x2: -278, y2: -126, stroke: '#F8FAFC', 'stroke-width': 3 }, adG);
  T(adG, -286, -110, 'PL', { size: 16.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(adG, -34, 142, 'Real GDP (Y)', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('line', { x1: -252, y1: -98, x2: -58, y2: 88, stroke: '#38BDF8', 'stroke-width': 4.5 }, adG);
  T(adG, -52, 92, 'AD', { size: 17, weight: 800, fill: '#38BDF8' });
  const adArr = arrow(adG, -214, -56, -108, 42, { color: '#FFE45C', width: 4, head: 12 });
  T(adG, -158, 174, 'AD = C + I + G + (X − M)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Right W-I-N cards
  const winCards = [
    ['W · WEALTH EFFECT', 'Lower PL lifts real value of cash savings → C ↑', '#38BDF8'],
    ['I · INTEREST-RATE EFFECT', 'Lower PL cuts money demand → i ↓ → C & I ↑', '#34D399'],
    ['N · NET-EXPORT EFFECT', 'Cheaper domestic goods → X ↑, M ↓ → (X−M) ↑', '#F5B731'],
  ].map(([hd, bd, col], i) => {
    const r = G(adG); tr(r, 152, -96 + i * 82);
    E('rect', { x: -174, y: -32, width: 348, height: 68, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -156, -6, hd, { size: 16, weight: 800, fill: col });
    T(r, -156, 20, bd, { size: 14, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });
  E('rect', { x: -22, y: 120, width: 348, height: 52, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2 }, adG);
  T(adG, 152, 152, 'NEVER cite micro substitution effect!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. Non-Price Shifters of AD ('adshift')
  const shG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, shG);
  T(shG, 0, -174, 'NON-PRICE SHIFTERS OF AGGREGATE DEMAND (AD)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const quads = [
    [-168, -64, 'C · CONSUMPTION', 'Consumer confidence · Interest rates\nHousehold wealth · Income taxes · Debt', '#38BDF8'],
    [168, -64, 'I · INVESTMENT', 'Business confidence · Interest rates\nCorporate taxes · Tech · Spare capacity', '#34D399'],
    [-168, 92, 'G · GOVT SPENDING', 'Political priorities · Infrastructure\nDiscretionary fiscal stimulus / cuts', '#F5B731'],
    [168, 92, 'X − M · NET EXPORTS', 'Foreign income (X) · Domestic income (M)\nExchange rates · Trade protectionism', '#A78BFA'],
  ].map(([qx, qy, hd, bd, col]) => {
    const r = G(shG); tr(r, qx, qy);
    E('rect', { x: -158, y: -68, width: 316, height: 136, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, 0, -34, hd, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(r, 0, 6 + k * 28, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return r;
  });
  T(shG, 0, 192, 'Higher C, I, G or (X − M) at any price level shifts **AD right (AD₁ → AD₂)**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 3. SRAS Slope & Supply Shocks ('sras')
  const srG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, srG);
  T(srG, 0, -178, 'SHORT-RUN AGGREGATE SUPPLY (SRAS) & COST SHOCKS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('line', { x1: -278, y1: 118, x2: -36, y2: 118, stroke: '#F8FAFC', 'stroke-width': 3 }, srG);
  E('line', { x1: -278, y1: 118, x2: -278, y2: -126, stroke: '#F8FAFC', 'stroke-width': 3 }, srG);
  T(srG, -286, -110, 'PL', { size: 16.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(srG, -34, 142, 'Real GDP (Y)', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('line', { x1: -252, y1: 92, x2: -58, y2: -88, stroke: '#F5B731', 'stroke-width': 4.5 }, srG);
  T(srG, -52, -84, 'SRAS', { size: 16, weight: 800, fill: '#F5B731' });
  T(srG, -158, 174, 'Fixed short-run wages → PL↑ = profit↑', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const srShifters = [
    ['Nominal Wages', 'Pay deals or minimum-wage hikes → left', '#FF6B6B'],
    ['Energy & Inputs', 'Oil/gas or raw-material spikes → left', '#F59E0B'],
    ['Indirect Tax / Sub', 'Business taxes left · Subsidies right', '#38BDF8'],
    ['Exchange Rates', 'Weak currency lifts import costs → left', '#A78BFA'],
  ].map(([hd, bd, col], i) => {
    const r = G(srG); tr(r, 152, -104 + i * 74);
    E('rect', { x: -174, y: -28, width: 348, height: 60, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -156, -4, hd, { size: 16, weight: 800, fill: col });
    T(r, -156, 20, bd, { size: 13.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 4. Worked Example [SL]: Energy Shock & Stagflation ('stagflation')
  const stgG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, stgG);
  T(stgG, 0, -180, '[SL] SUPPLY SHOCK: COST-PUSH STAGFLATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('line', { x1: -275, y1: 122, x2: 52, y2: 122, stroke: '#F8FAFC', 'stroke-width': 3.5 }, stgG);
  E('line', { x1: -275, y1: 122, x2: -275, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, stgG);
  T(stgG, -284, -114, 'PL', { size: 16.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(stgG, 52, 148, 'Real GDP (Y)', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Vertical LRAS at x=-115 (Y_fe)
  E('line', { x1: -115, y1: 122, x2: -115, y2: -120, stroke: '#14B8A6', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, stgG);
  T(stgG, -115, -126, 'LRAS', { size: 14.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(stgG, -115, 144, 'Y_fe', { size: 15, weight: 800, anchor: 'middle', fill: '#5EEAD4' });

  // AD: (-245, -96) to (25, 102) -> at x=-115, y=0
  E('line', { x1: -245, y1: -96, x2: 25, y2: 102, stroke: '#38BDF8', 'stroke-width': 4 }, stgG);
  T(stgG, 30, 106, 'AD', { size: 16, weight: 800, fill: '#38BDF8' });

  // SRAS1: (-245, 96) to (15, -96) -> intersects AD at (-115, 0)
  E('line', { x1: -245, y1: 96, x2: 15, y2: -96, stroke: '#94A3B8', 'stroke-width': 3.2, 'stroke-dasharray': '6 4' }, stgG);
  T(stgG, 18, -94, 'SRAS₁', { size: 15, weight: 800, fill: '#CBD5E1' });
  E('line', { x1: -275, y1: 0, x2: -115, y2: 0, stroke: '#94A3B8', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, stgG);
  T(stgG, -284, 5, 'PL₁', { size: 14.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  E('circle', { cx: -115, cy: 0, r: 5.5, fill: '#94A3B8' }, stgG);

  // SRAS2 shifted left: (-265, 36) to (-55, -118) -> intersects AD at (-165, -37)
  const stgS2 = E('line', { x1: -265, y1: 36, x2: -55, y2: -118, stroke: '#FF6B6B', 'stroke-width': 4.5 }, stgG);
  const stgS2L = T(stgG, -50, -116, 'SRAS₂', { size: 16, weight: 800, fill: '#FF6B6B' });
  const stgArr = arrow(stgG, -104, -18, -148, -50, { color: '#FF6B6B', width: 4, head: 12 });
  const stgE2 = G(stgG);
  E('line', { x1: -275, y1: -37, x2: -165, y2: -37, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, stgE2);
  E('line', { x1: -165, y1: -37, x2: -165, y2: 122, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, stgE2);
  E('circle', { cx: -165, cy: -37, r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, stgE2);
  T(stgE2, -284, -32, 'PL₂', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(stgE2, -165, 144, 'Y₂', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right callout box
  E('rect', { x: 80, y: -124, width: 252, height: 266, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, stgG);
  T(stgG, 206, -90, 'STAGFLATION', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(stgG, 206, -54, '1. Energy spike → SRAS left', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(stgG, 206, -24, '2. Real GDP falls (Y_fe → Y₂)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(stgG, 206, -2, '   → Cyclical unemployment ↑', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(stgG, 206, 32, '3. Price Level rises (PL₁ → PL₂)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(stgG, 206, 54, '   → Cost-push inflation!', { size: 14, weight: 700, anchor: 'middle', fill: '#F59E0B', font: FB });
  E('line', { x1: 100, y1: 76, x2: 312, y2: 76, stroke: '#334155', 'stroke-width': 2 }, stgG);
  T(stgG, 206, 104, '2021–2023 Europe', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(stgG, 206, 126, 'UK/Euro CPI > 10% + weak GDP', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(stgG, 0, 190, 'Painful double hit: **stagnant output + rising inflation** simultaneously!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 5. SHOWPIECE: Side-by-Side Monetarist vs Keynesian AS ('compare')
  const cmpG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -184, 'MONETARIST VERTICAL LRAS  vs  KEYNESIAN 3-SECTION AS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // LEFT PANEL: Monetarist / New Classical
  E('rect', { x: -336, y: -152, width: 326, height: 326, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#14B8A6', 'stroke-width': 2.5 }, cmpG);
  T(cmpG, -173, -124, 'MONETARIST / NEW CLASSICAL', { size: 15.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  E('line', { x1: -292, y1: 108, x2: -32, y2: 108, stroke: '#F8FAFC', 'stroke-width': 2.8 }, cmpG);
  E('line', { x1: -292, y1: 108, x2: -292, y2: -94, stroke: '#F8FAFC', 'stroke-width': 2.8 }, cmpG);
  T(cmpG, -300, -82, 'PL', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(cmpG, -30, 128, 'Real GDP', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // Vertical LRAS at -166
  E('line', { x1: -166, y1: 108, x2: -166, y2: -86, stroke: '#14B8A6', 'stroke-width': 3.8 }, cmpG);
  T(cmpG, -166, -92, 'LRAS', { size: 13.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(cmpG, -166, 126, 'Y_fe', { size: 13.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  // SRAS1, AD1 intersecting at A (-166, 18)
  E('line', { x1: -262, y1: 86, x2: -70, y2: -50, stroke: '#F5B731', 'stroke-width': 3 }, cmpG);
  T(cmpG, -64, -46, 'SRAS₁', { size: 12.5, weight: 800, fill: '#F5B731' });
  E('line', { x1: -258, y1: -50, x2: -74, y2: 86, stroke: '#38BDF8', 'stroke-width': 3 }, cmpG);
  T(cmpG, -86, 98, 'AD₁', { size: 12.5, weight: 800, fill: '#38BDF8' });
  E('circle', { cx: -166, cy: 18, r: 5, fill: '#FFFFFF' }, cmpG);
  T(cmpG, -180, 22, 'A', { size: 13.5, weight: 800, fill: '#FFFFFF' });
  // AD2 -> B (-128, -9) -> SRAS2 left -> C (-166, -38)
  const monB = G(cmpG);
  E('line', { x1: -220, y1: -78, x2: -36, y2: 58, stroke: '#60A5FA', 'stroke-width': 3, 'stroke-dasharray': '5 3' }, monB);
  T(monB, -56, 72, 'AD₂', { size: 12.5, weight: 800, fill: '#93C5FD' });
  E('circle', { cx: -128, cy: -9, r: 5.5, fill: '#F59E0B' }, monB);
  T(monB, -118, -8, 'B', { size: 13.5, weight: 800, fill: '#F59E0B' });
  const monC = G(cmpG);
  E('line', { x1: -268, y1: 36, x2: -84, y2: -94, stroke: '#FF6B6B', 'stroke-width': 3.2, 'stroke-dasharray': '5 3' }, monC);
  T(monC, -80, -86, 'SRAS₂', { size: 12.5, weight: 800, fill: '#FF6B6B' });
  E('circle', { cx: -166, cy: -38, r: 6, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 1.5 }, monC);
  T(monC, -182, -36, 'C', { size: 14, weight: 800, fill: '#56D69B' });
  T(cmpG, -173, 156, 'Flexible wages self-correct A → B → C!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });

  // RIGHT PANEL: Keynesian 3-Section AS
  E('rect', { x: 10, y: -152, width: 326, height: 326, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#A78BFA', 'stroke-width': 2.5 }, cmpG);
  T(cmpG, 173, -124, 'KEYNESIAN 3-SECTION AS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('line', { x1: 52, y1: 108, x2: 314, y2: 108, stroke: '#F8FAFC', 'stroke-width': 2.8 }, cmpG);
  E('line', { x1: 52, y1: 108, x2: 52, y2: -94, stroke: '#F8FAFC', 'stroke-width': 2.8 }, cmpG);
  T(cmpG, 44, -82, 'PL', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(cmpG, 316, 128, 'Real GDP', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const keyAS = E('path', { d: 'M 64 56 L 164 56 C 228 56, 260 22, 260 -86', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, cmpG);
  T(cmpG, 274, -76, 'AS', { size: 14.5, weight: 800, fill: '#34D399' });
  E('line', { x1: 260, y1: 14, x2: 260, y2: 108, stroke: '#34D399', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, cmpG);
  T(cmpG, 260, 126, 'Y_fe', { size: 13.5, weight: 800, anchor: 'middle', fill: '#34D399' });
  const keyZones = G(cmpG);
  T(keyZones, 114, 42, '1. Spare capacity', { size: 12.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(keyZones, 166, -2, '2. Bottlenecks', { size: 12.5, weight: 800, anchor: 'middle', fill: '#F5B731', font: FB });
  T(keyZones, 212, -56, '3. Full Y_fe', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(cmpG, 173, 156, 'Sticky downward wages → persistent gaps!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });

  T(cmpG, 0, 200, 'Policy clash: **supply-side market reforms** (Monetarist) vs **AD stimulus** (Keynesian)!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 6. Worked Example [SL]: Keynesian -8.0% Output Gap ('keynesgap')
  const kgG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, kgG);
  T(kgG, 0, -178, '[SL] KEYNESIAN OUTPUT GAP & DEMAND STIMULUS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Keynesian curve with AD1->AD2 and AD3->AD4
  E('line', { x1: -282, y1: 122, x2: 38, y2: 122, stroke: '#F8FAFC', 'stroke-width': 3 }, kgG);
  E('line', { x1: -282, y1: 122, x2: -282, y2: -126, stroke: '#F8FAFC', 'stroke-width': 3 }, kgG);
  T(kgG, -290, -110, 'PL', { size: 15.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(kgG, 56, 146, 'Real GDP', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('path', { d: 'M -270 64 L -150 64 C -74 64, -24 22, -24 -116', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5 }, kgG);
  T(kgG, -8, -108, 'AS', { size: 15, weight: 800, fill: '#34D399' });
  E('line', { x1: -24, y1: 18, x2: -24, y2: 122, stroke: '#34D399', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, kgG);
  T(kgG, -34, 144, '$500b', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // AD1 -> AD2 in horizontal spare capacity
  E('line', { x1: -268, y1: -8, x2: -186, y2: 102, stroke: '#38BDF8', 'stroke-width': 3 }, kgG);
  T(kgG, -196, 114, 'AD₁', { size: 13, weight: 800, fill: '#38BDF8' });
  const kgAD2 = E('line', { x1: -222, y1: -10, x2: -140, y2: 102, stroke: '#60A5FA', 'stroke-width': 3.5, 'stroke-dasharray': '5 3' }, kgG);
  const kgAD2L = T(kgG, -142, 114, 'AD₂', { size: 13, weight: 800, fill: '#93C5FD' });
  const kgArr1 = arrow(kgG, -220, 32, -182, 32, { color: '#56D69B', width: 3.5, head: 10 });

  // AD3 -> AD4 in vertical zone
  const kgVert = G(kgG);
  E('line', { x1: -116, y1: -98, x2: 16, y2: 24, stroke: '#C084FC', 'stroke-width': 3 }, kgVert);
  E('line', { x1: -96, y1: -124, x2: 28, y2: -10, stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-dasharray': '5 3' }, kgVert);
  T(kgVert, 22, 32, 'AD₃', { size: 12.5, weight: 800, fill: '#C084FC' });
  T(kgVert, 28, -14, 'AD₄', { size: 12.5, weight: 800, fill: '#FF6B6B' });

  // Right math box
  E('rect', { x: 66, y: -126, width: 266, height: 268, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#A78BFA', 'stroke-width': 2.5 }, kgG);
  T(kgG, 199, -94, 'COUNTRY Z MATH', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kgG, 199, -58, 'Potential Y_fe = $500 bn', { size: 15, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(kgG, 199, -34, 'Actual Real GDP = $460 bn', { size: 15, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(kgG, 199, 2, 'Gap = 460 − 500 = −$40 bn', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(kgG, 199, 28, '(−40 ÷ 500) × 100 = −8.0%', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  E('line', { x1: 86, y1: 52, x2: 312, y2: 52, stroke: '#334155', 'stroke-width': 2 }, kgG);
  T(kgG, 199, 80, 'AD₁ → AD₂ (horizontal):', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(kgG, 199, 100, 'Y ↑ with ~0 inflation!', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(kgG, 199, 126, 'AD₃ → AD₄: pure inflation!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(kgG, 0, 188, 'Large **−8.0% deflationary gap** gives fiscal stimulus room without inflation!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 7. Long-Run Potential Growth & Hysteresis ('lras')
  const lrG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.emerald, 'stroke-width': 4 }, lrG);
  T(lrG, 0, -176, 'SHIFTING LONG-RUN POTENTIAL OUTPUT (LRAS RIGHT)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mini rightward LRAS shift diagram on left
  E('line', { x1: -292, y1: 96, x2: -76, y2: 96, stroke: '#F8FAFC', 'stroke-width': 3 }, lrG);
  E('line', { x1: -292, y1: 96, x2: -292, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3 }, lrG);
  T(lrG, -298, -106, 'PL', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(lrG, -74, 118, 'Real GDP', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('line', { x1: -214, y1: 96, x2: -214, y2: -104, stroke: '#94A3B8', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, lrG);
  T(lrG, -214, -110, 'LRAS₁', { size: 14, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const lr2 = E('line', { x1: -126, y1: 96, x2: -126, y2: -104, stroke: '#34D399', 'stroke-width': 4.5 }, lrG);
  const lr2L = T(lrG, -126, -110, 'LRAS₂', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const lrArr = arrow(lrG, -204, -6, -138, -6, { color: '#56D69B', width: 4.5, head: 13 });

  const lrList = [
    ['Physical Capital', 'Net investment in machinery, plants & energy'],
    ['Human Capital', 'Education, vocational training & healthcare'],
    ['Innovation / R&D', 'New technology raising factor productivity'],
    ['Labour & Infra', 'Labour-force growth, transport, institutions'],
  ].map(([hd, bd], i) => {
    const r = G(lrG); tr(r, 138, -96 + i * 58);
    E('rect', { x: -186, y: -22, width: 372, height: 48, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2 }, r);
    T(r, -168, -2, hd, { size: 15.5, weight: 800, fill: '#56D69B' });
    T(r, -168, 17, bd, { size: 13.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  E('rect', { x: -326, y: 134, width: 652, height: 64, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.2 }, lrG);
  T(lrG, 0, 160, '**Hysteresis:** Deep recessions can erode skills & investment, shifting LRAS **left**!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(lrG, 0, 184, 'Paper 1 Tip: **Synthesise** Keynesian (deep slump) + Monetarist (near Y_fe)!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('adshift') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('sras') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('stagflation') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('compare') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('keynesgap') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('lras') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(adG, at('adslope') + 0.06, end('adslope') + 0.2, 780, 385);
  d.pop(shG, at('adshift') + 0.06, end('adshift') + 0.2, 780, 385);
  d.pop(srG, at('sras') + 0.06, end('sras') + 0.2, 780, 385);
  d.pop(stgG, at('stagflation') + 0.06, end('stagflation') + 0.2, 780, 385);
  d.pop(cmpG, at('compare') + 0.06, end('compare') + 0.2, 785, 385);
  d.pop(kgG, at('keynesgap') + 0.06, end('keynesgap') + 0.2, 780, 385);
  d.pop(lrG, at('lras') + 0.06, end('lras') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('adslope') && t <= end('adslope') + 0.3) {
      adArr.set(P(t, at('adslope') + 0.3, 0.9, easeOut));
      winCards.forEach((r, i) => op(r, P(t, at('adslope') + 0.4 + i * 0.75, 0.4, easeOut)));
    }
    if (t >= at('adshift') && t <= end('adshift') + 0.3) {
      quads.forEach((r, i) => op(r, P(t, at('adshift') + 0.2 + i * 0.55, 0.4, pop)));
    }
    if (t >= at('sras') && t <= end('sras') + 0.3) {
      srShifters.forEach((r, i) => op(r, P(t, at('sras') + 0.3 + i * 0.6, 0.4, easeOut)));
    }
    if (t >= at('stagflation') && t <= end('stagflation') + 0.3) {
      const pS = P(t, mid('stagflation', 0.22), 0.7, easeOut);
      op(stgS2, pS); op(stgS2L, pS); stgArr.set(pS);
      op(stgE2, P(t, mid('stagflation', 0.50), 0.5, pop));
    }
    if (t >= at('compare') && t <= end('compare') + 0.3) {
      op(monB, P(t, mid('compare', 0.22), 0.5, easeOut));
      op(monC, P(t, mid('compare', 0.40), 0.5, pop));
      const pK = P(t, mid('compare', 0.52), 1.1, easeOut);
      attr(keyAS, 'stroke-dashoffset', (1 - pK).toFixed(4));
      op(keyZones, P(t, mid('compare', 0.72), 0.5, easeOut));
    }
    if (t >= at('keynesgap') && t <= end('keynesgap') + 0.3) {
      const pA = P(t, mid('keynesgap', 0.36), 0.65, easeOut);
      op(kgAD2, pA); op(kgAD2L, pA); kgArr1.set(pA);
      op(kgVert, P(t, mid('keynesgap', 0.66), 0.55, easeOut));
    }
    if (t >= at('lras') && t <= end('lras') + 0.4) {
      const pL = P(t, at('lras') + 0.35, 0.75, easeOut);
      op(lr2, pL); op(lr2L, pL); lrArr.set(pL);
      lrList.forEach((r, i) => op(r, P(t, at('lras') + 0.25 + i * 0.55, 0.4, easeOut)));
    }
  };
});
