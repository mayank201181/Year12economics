/* Scene 2: 1.1 The PPC & opportunity cost math.
   Showpiece animated SVG PPC workspace: specific axes (Capital vs Consumer Goods),
   points A/B/C vs interior U (actual growth north-east, zero OC) vs unattainable X,
   outward shift PPC1 -> PPC2 (potential growth) vs inward shift, Worked Example 1
   A(0,100)->B(20,90) [0.5] and C(40,70)->D(60,40) [1.5] increasing OC, linear PPC
   80 laptops vs 200 smartphones [2.5 constant OC], and Alpha vs Beta 10-year growth + pivotal shift. */
scene('ppc', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('curve'); d.who('ms_menon'); d.who('elast'); d.who('devon'); d.who('macro');

  // 1. PPC Definition + Axes Panel ('define')
  const defG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, defG);
  T(defG, 0, -178, 'THE PRODUCTION POSSIBILITIES CURVE (PPC / PPF)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -322, y: -146, width: 644, height: 102, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, defG);
  T(defG, 0, -108, 'Maximum combinations of **two goods or services** producible when', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(defG, 0, -76, 'all resources are **fully & efficiently employed** at **fixed technology**.', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Clean mini axes + bad axes crossed out
  E('line', { x1: -255, y1: 120, x2: -25, y2: 120, stroke: '#56D69B', 'stroke-width': 3.5 }, defG);
  E('line', { x1: -255, y1: 120, x2: -255, y2: -15, stroke: '#56D69B', 'stroke-width': 3.5 }, defG);
  E('path', { d: 'M-255,5 Q-115,10 -65,120', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.5 }, defG);
  T(defG, -140, 148, 'Consumer Goods ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const ylDef = G(defG); tr(ylDef, -284, 54, 1, -90);
  T(ylDef, 0, 0, 'Capital Goods ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right side: FORBIDDEN axes box
  E('rect', { x: 25, y: -16, width: 296, height: 158, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 3 }, defG);
  T(defG, 173, 24, 'NEVER LABEL PPC AXES:', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(defG, 173, 66, 'Price  &  Quantity', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const badStrike = strike(defG, 58, 58, 288, '#EF4444');
  T(defG, 173, 114, 'Instant loss of IB diagram marks!', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(defG, 0, 192, 'Always name two specific outputs (e.g. Capital vs Consumer Goods)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 2. Showpiece: Interactive PPC Points & Shifts ('points' and 'shifts')
  const mapG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, mapG);
  const mapTitle = T(mapG, 0, -182, 'ON, INSIDE & OUTSIDE THE PPC', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes inside mapG: origin (-255, 130), X up to +135, Y up to -130
  E('line', { x1: -255, y1: 130, x2: 145, y2: 130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, mapG);
  E('line', { x1: -255, y1: 130, x2: -255, y2: -136, stroke: '#F8FAFC', 'stroke-width': 3.5 }, mapG);
  T(mapG, -55, 162, 'Consumer Goods (units/year)', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  const ylMap = G(mapG); tr(ylMap, -296, -2, 1, -90);
  T(ylMap, 0, 0, 'Capital Goods (units/year)', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(mapG, -270, 146, '0', { size: 16, weight: 700, fill: '#94A3B8' });

  // PPC1 curve
  E('path', { d: 'M-255,-75 Q-55,-68 25,130', fill: 'none', stroke: '#F5B731', 'stroke-width': 5 }, mapG);
  T(mapG, 10, 88, 'PPC₁', { size: 20, weight: 800, fill: '#F5B731' });

  // Points A, B, C on PPC1
  [[-168, -50, 'A'], [-90, -10, 'B'], [-24, 52, 'C']].forEach(([px, py, lb]) => {
    E('circle', { cx: px, cy: py, r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, mapG);
    T(mapG, px + 12, py - 8, lb, { size: 19, weight: 800, fill: '#FFE45C' });
  });

  // Interior U & animated north-east arrow to boundary
  E('circle', { cx: -175, cy: 62, r: 7, fill: '#FF6B6B' }, mapG);
  T(mapG, -196, 86, 'U', { size: 20, weight: 800, fill: '#FCA5A5' });
  const uArr = arrow(mapG, -168, 55, -104, -2, { color: '#56D69B', width: 4, head: 13 });
  const uDot = E('circle', { cx: -175, cy: 62, r: 9, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2.5 }, mapG);

  // Exterior X
  const xPt = G(mapG);
  E('circle', { cx: 80, cy: -66, r: 8, fill: '#94A3B8', stroke: '#FFFFFF', 'stroke-width': 2 }, xPt);
  T(xPt, 94, -60, 'X', { size: 20, weight: 800, fill: '#E2E8F0' });
  T(xPt, 66, -34, '(unattainable)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Shift curves (shown during 'shifts'): PPC2 outward & PPC0 inward
  const shiftG = G(mapG);
  E('path', { d: 'M-255,-118 Q18,-108 118,130', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5, 'stroke-dasharray': '10 6' }, shiftG);
  T(shiftG, 102, 82, 'PPC₂', { size: 20, weight: 800, fill: '#34D399' });
  const outArr = arrow(shiftG, -52, 8, 8, -32, { color: '#34D399', width: 4.5, head: 14 });
  E('path', { d: 'M-255,-26 Q-122,-22 -64,130', fill: 'none', stroke: '#F87171', 'stroke-width': 3.5, 'stroke-dasharray': '6 6' }, shiftG);
  T(shiftG, -110, 118, 'Inward', { size: 15, weight: 800, fill: '#FCA5A5' });

  // Right-side summary cards for 'points' vs 'shifts'
  const ptsInfo = G(mapG);
  E('rect', { x: 148, y: -124, width: 184, height: 264, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#F5B731', 'stroke-width': 2.5 }, ptsInfo);
  T(ptsInfo, 240, -94, 'A, B, C (On)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ptsInfo, 240, -70, 'Productively efficient', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(ptsInfo, 240, -28, 'U → Curve (NE)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ptsInfo, 240, -4, 'Actual growth', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ptsInfo, 240, 18, 'ZERO opp. cost!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(ptsInfo, 240, 66, 'X (Outside)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ptsInfo, 240, 90, 'Currently unattainable', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(ptsInfo, 240, 114, 'with fixed tech', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const shfInfo = G(mapG);
  E('rect', { x: 148, y: -124, width: 184, height: 264, rx: 14, fill: 'rgba(15,23,42,0.88)', stroke: '#34D399', 'stroke-width': 2.5 }, shfInfo);
  T(shfInfo, 240, -92, 'OUTWARD (PPC₂)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(shfInfo, 240, -64, '• More factor quantity', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(shfInfo, 240, -42, '• Higher quality/training', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(shfInfo, 240, -20, '• Better technology', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  E('line', { x1: 164, y1: 6, x2: 316, y2: 6, stroke: '#334155', 'stroke-width': 2 }, shfInfo);
  T(shfInfo, 240, 36, 'INWARD SHIFT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(shfInfo, 240, 64, '• War / disaster', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(shfInfo, 240, 86, '• Emigration', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(shfInfo, 240, 108, '• Capital depreciation', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Showpiece: Worked Example 1 — Increasing Opportunity Cost ('concave' & 'whyinc')
  const ex1G = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, ex1G);
  T(ex1G, 0, -182, 'CONCAVE PPC: INCREASING OPPORTUNITY COST', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Coordinate plot of exact points A(0,100) B(20,90) C(40,70) D(60,40) E(80,0)
  // x: -272 + C * 2.95 (0->-272, 80->-36), y: 112 - K * 2.1 (0->112, 100->-98)
  const px = c => -272 + c * 2.95, py = k => 112 - k * 2.1;
  E('line', { x1: -272, y1: 112, x2: -18, y2: 112, stroke: '#F8FAFC', 'stroke-width': 3 }, ex1G);
  E('line', { x1: -272, y1: 112, x2: -272, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3 }, ex1G);
  T(ex1G, -145, 144, 'Consumer Goods (C)', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const ylEx = G(ex1G); tr(ylEx, -334, -4, 1, -90);
  T(ylEx, 0, 0, 'Capital Goods (K)', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const ptsData = [[0, 100, 'A'], [20, 90, 'B'], [40, 70, 'C'], [60, 40, 'D'], [80, 0, 'E']];
  E('path', { d: openPath(ptsData.map(([c, k]) => [px(c), py(k)])), fill: 'none', stroke: '#F5B731', 'stroke-width': 4.5 }, ex1G);
  ptsData.forEach(([c, k, lb]) => {
    E('circle', { cx: px(c), cy: py(k), r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, ex1G);
    T(ex1G, px(c) + 10, py(k) - 8, lb, { size: 16, weight: 800, fill: '#FFE45C' });
  });

  // Animated step brackets: A->B (cyan) and C->D (coral)
  const brAB = G(ex1G);
  E('path', { d: `M${px(0)},${py(100)} L${px(0)},${py(90)} L${px(20)},${py(90)}`, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, brAB);
  T(brAB, px(10), py(90) + 18, '+20 C', { size: 13.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(brAB, px(0) - 8, (py(100) + py(90)) / 2 + 5, '−10 K', { size: 13, weight: 800, anchor: 'end', fill: '#38BDF8' });

  const brCD = G(ex1G);
  E('path', { d: `M${px(40)},${py(70)} L${px(40)},${py(40)} L${px(60)},${py(40)}`, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4 }, brCD);
  T(brCD, px(50), py(40) + 18, '+20 C', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(brCD, px(40) - 8, (py(70) + py(40)) / 2 + 5, '−30 K', { size: 13, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  // Right: Calculation cards
  E('rect', { x: 8, y: -140, width: 324, height: 64, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#FFE45C', 'stroke-width': 2 }, ex1G);
  T(ex1G, 170, -100, 'OC = Units sacrificed ÷ Units gained', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const stepAB = G(ex1G);
  E('rect', { x: 8, y: -62, width: 324, height: 82, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, stepAB);
  T(stepAB, 170, -32, 'A (0, 100) → B (20, 90)', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(stepAB, 170, 0, '10 ÷ 20 = **0.5** K per C', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B' });

  const stepCD = G(ex1G);
  E('rect', { x: 8, y: 34, width: 324, height: 82, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, stepCD);
  T(stepCD, 170, 64, 'C (40, 70) → D (60, 40)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(stepCD, 170, 96, '30 ÷ 20 = **1.5** K per C  (3× steeper!)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });

  const whyNote = T(ex1G, 0, 186, 'Why 0.5 → 1.5? **Specialised factors** (civil vs biomedical engineers) aren\'t equally suited!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 4. Linear PPC (Constant OC: 80 laptops / 200 smartphones) ('linear')
  const linG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, linG);
  T(linG, 0, -178, 'LINEAR (STRAIGHT-LINE) PPC: CONSTANT OPP. COST', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Linear graph left
  E('line', { x1: -285, y1: 112, x2: -25, y2: 112, stroke: '#F8FAFC', 'stroke-width': 3 }, linG);
  E('line', { x1: -285, y1: 112, x2: -285, y2: -115, stroke: '#F8FAFC', 'stroke-width': 3 }, linG);
  const linLine = E('line', { x1: -285, y1: -88, x2: -65, y2: 112, stroke: '#38BDF8', 'stroke-width': 5 }, linG);
  E('circle', { cx: -285, cy: -88, r: 7, fill: '#FFE45C' }, linG);
  T(linG, -270, -96, '200 Smartphones', { size: 16, weight: 800, fill: '#FFE45C' });
  E('circle', { cx: -65, cy: 112, r: 7, fill: '#56D69B' }, linG);
  T(linG, -65, 142, '80 Laptops', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right calc box
  E('rect', { x: 18, y: -115, width: 308, height: 240, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, linG);
  T(linG, 172, -74, 'PERFECTLY ADAPTABLE', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(linG, 172, -44, 'FACTORS OF PRODUCTION', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(linG, 172, 6, 'OC of 1 Laptop =', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(linG, 172, 48, '200 ÷ 80 = **2.5**', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(linG, 172, 86, 'smartphones per laptop', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(linG, 0, 184, 'Constant slope everywhere along a linear PPC (rare in real economies!)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 5. Capital Goods Today (Alpha vs Beta) + Pivotal Shift ('growth')
  const grG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, grG);
  T(grG, 0, -182, 'INTERTEMPORAL TRADE-OFF & PIVOTAL SHIFTS', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Alpha vs Beta 10-year outward race
  E('rect', { x: -328, y: -146, width: 322, height: 296, rx: 16, fill: 'rgba(52,211,153,0.08)', stroke: '#34D399', 'stroke-width': 2.5 }, grG);
  T(grG, -167, -114, 'ALPHA vs BETA (10 YEARS)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -292, y1: 92, x2: -40, y2: 92, stroke: '#CBD5E1', 'stroke-width': 2.5 }, grG);
  E('line', { x1: -292, y1: 92, x2: -292, y2: -86, stroke: '#CBD5E1', 'stroke-width': 2.5 }, grG);
  E('path', { d: 'M-292,-38 Q-188,-32 -142,92', fill: 'none', stroke: '#94A3B8', 'stroke-width': 3 }, grG);
  const betaCurve = E('path', { d: 'M-292,-52 Q-162,-44 -112,92', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, grG);
  const alphaCurve = E('path', { d: 'M-292,-80 Q-112,-70 -55,92', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5 }, grG);
  T(grG, -108, 70, 'Beta', { size: 15, weight: 800, fill: '#FFE45C' });
  T(grG, -64, 34, 'Alpha!', { size: 16, weight: 800, fill: '#56D69B' });
  T(grG, -167, 128, 'More capital goods today → faster shift', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Right: Pivotal shift on solar panels axis
  E('rect', { x: 10, y: -146, width: 318, height: 296, rx: 16, fill: 'rgba(167,139,250,0.09)', stroke: '#A78BFA', 'stroke-width': 2.5 }, grG);
  T(grG, 169, -114, 'PIVOTAL SHIFT (ONE AXIS)', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('line', { x1: 48, y1: 92, x2: 296, y2: 92, stroke: '#CBD5E1', 'stroke-width': 2.5 }, grG);
  E('line', { x1: 48, y1: 92, x2: 48, y2: -86, stroke: '#CBD5E1', 'stroke-width': 2.5 }, grG);
  E('path', { d: 'M48,-58 Q144,-50 184,92', fill: 'none', stroke: '#94A3B8', 'stroke-width': 3.5 }, grG);
  const pivCurve = E('path', { d: 'M48,-58 Q210,-48 272,92', fill: 'none', stroke: '#A78BFA', 'stroke-width': 4.5, 'stroke-dasharray': '8 5' }, grG);
  T(grG, 172, 114, 'Solar Panels →', { size: 14.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(grG, 169, 136, 'Frees workers → more of BOTH goods!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  T(grG, 0, 186, 'Potential growth rate: **%ΔYp = ((Y₂ − Y₁) ÷ Y₁) × 100**', { size: 18.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('points') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('shifts') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('concave') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('whyinc') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('linear') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('growth') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(defG, at('define') + 0.06, end('define') + 0.2, 780, 385);
  d.pop(mapG, at('points') + 0.06, end('shifts') + 0.2, 780, 385);
  d.pop(ex1G, at('concave') + 0.06, end('whyinc') + 0.2, 780, 385);
  d.pop(linG, at('linear') + 0.06, end('linear') + 0.2, 780, 385);
  d.pop(grG, at('growth') + 0.06, end('growth') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('define') && t <= end('define') + 0.3) {
      badStrike.set(P(t, mid('define', 0.45), 0.5, easeOut));
    }
    if (t >= at('points') && t <= end('shifts') + 0.3) {
      const inShift = t >= at('shifts') - 0.05;
      setText(mapTitle, inShift ? 'POTENTIAL GROWTH (OUTWARD) vs INWARD SHIFT' : 'ON, INSIDE & OUTSIDE THE PPC');
      op(ptsInfo, inShift ? 0 : 1);
      op(shfInfo, inShift ? 1 : 0);
      op(shiftG, inShift ? P(t, at('shifts') + 0.1, 0.8, easeOut) : 0);
      if (!inShift) {
        const pU = P(t, mid('points', 0.3), 1.4, easeOut);
        uArr.set(pU);
        attr(uDot, 'cx', lerp(-175, -100, pU));
        attr(uDot, 'cy', lerp(62, -6, pU));
      } else {
        outArr.set(P(t, at('shifts') + 0.25, 0.9, easeOut));
      }
    }
    if (t >= at('concave') && t <= end('whyinc') + 0.3) {
      const pAB = P(t, mid('concave', 0.2), 0.5, pop);
      op(brAB, pAB); op(stepAB, pAB);
      const pCD = P(t, mid('concave', 0.58), 0.5, pop);
      op(brCD, pCD); op(stepCD, pCD);
      op(whyNote, t >= at('whyinc') - 0.1 ? P(t, at('whyinc'), 0.4, linear) : 0.25);
    }
    if (t >= at('growth') && t <= end('growth') + 0.4) {
      op(betaCurve, P(t, at('growth') + 0.3, 0.7, easeOut));
      op(alphaCurve, P(t, at('growth') + 0.6, 0.9, easeOut));
      op(pivCurve, P(t, mid('growth', 0.52), 0.8, easeOut));
    }
  };
});
