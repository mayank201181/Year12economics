/* Scene 4: 3.3 Weighted CPI, Disinflation vs Deflation, [HL] National Debt & Phillips Curve.
   Showpiece: Weighted CPI table (107.4 -> 7.4%), Disinflation vs Deflationary Spiral,
   [HL] Deficit Flow vs Debt Stock tank, and animated [HL] SRPC + vertical LRPC (A -> B -> C)! */
scene('inflpc', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('elast'); d.who('ms_menon'); d.who('macro'); d.who('curve'); d.who('devon');

  // 1. Worked Example [SL]: Weighted CPI & Inflation Rate ('cpi')
  const cpiG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, cpiG);
  T(cpiG, 0, -178, '[SL] WEIGHTED CPI BASKET & INFLATION RATE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Table header
  E('rect', { x: -326, y: -146, width: 652, height: 42, rx: 10, fill: 'rgba(245,183,49,0.2)' }, cpiG);
  T(cpiG, -306, -118, 'Category', { size: 15.5, weight: 800, fill: '#FFE45C' });
  T(cpiG, -106, -118, 'Weight', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cpiG, 44, -118, '2025 Index', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cpiG, 298, -118, 'Weighted Contribution', { size: 15.5, weight: 800, anchor: 'end', fill: '#FFE45C' });

  const cpiRows = [
    ['Food', '30% (0.30)', '108', '108 × 0.30 = 32.4', '#38BDF8'],
    ['Housing', '50% (0.50)', '104', '104 × 0.50 = 52.0', '#34D399'],
    ['Transport', '20% (0.20)', '115', '115 × 0.20 = 23.0', '#F59E0B'],
  ].map(([cat, wt, idx, res, col], i) => {
    const r = G(cpiG); tr(r, 0, -72 + i * 56);
    E('rect', { x: -326, y: -22, width: 652, height: 46, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -306, 7, cat, { size: 16.5, weight: 800, fill: col });
    T(r, -106, 7, wt, { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
    T(r, 44, 7, idx, { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
    T(r, 298, 7, res, { size: 16.5, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });
    return r;
  });

  const cpiSum = G(cpiG);
  E('rect', { x: -326, y: 92, width: 652, height: 96, rx: 14, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2.8 }, cpiSum);
  T(cpiSum, 0, 126, 'Weighted CPI (2025) = 32.4 + 52.0 + 23.0 = **107.4**', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(cpiSum, 0, 162, 'Base (2024) = 100.0  →  Inflation = ((107.4 − 100) ÷ 100) × 100 = **7.4%**', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 2. Non-Base-Year CPI Trap & Limitations ('cpitrap')
  const ctG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, ctG);
  T(ctG, 0, -178, 'NON-BASE-YEAR CPI TRAP & CPI LIMITATIONS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -330, y: -146, width: 316, height: 158, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.5 }, ctG);
  T(ctG, -172, -114, '✗ COMMON EXAM ERROR', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ctG, -172, -74, 'CPI₁ = 120  →  CPI₂ = 126', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ctG, -172, -38, '126 − 120 = 6%  (WRONG!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(ctG, -172, -6, 'Only works when CPI₁ = 100!', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 14, y: -146, width: 316, height: 158, rx: 14, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2.5 }, ctG);
  T(ctG, 172, -114, '✓ EXACT IB FORMULA', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ctG, 172, -74, '((CPI₂ − CPI₁) ÷ CPI₁) × 100', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ctG, 172, -38, '((126 − 120) ÷ 120) × 100', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ctG, 172, -4, '= (6 ÷ 120) × 100 = 5.0%!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: -330, y: 34, width: 660, height: 164, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F5B731', 'stroke-width': 2.5 }, ctG);
  T(ctG, 0, 68, 'FIVE KEY LIMITATIONS OF CPI', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cpiLims = [
    '• Average basket misstates inflation for pensioners or students',
    '• Substitution bias (buyers switch to cheaper goods before weights update)',
    '• Quality improvements, delayed new products & excluded property purchase prices',
  ];
  cpiLims.forEach((ln, k) => T(ctG, -308, 102 + k * 32, ln, { size: 14.8, weight: 700, fill: '#F8FAFC', font: FB }));

  // 3. Disinflation vs Deflation & Deflationary Spiral ('disdef')
  const ddG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, ddG);
  T(ddG, 0, -180, 'DISINFLATION  vs  DEFLATION & DEFLATIONARY SPIRAL', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Disinflation vs Deflation price-level visual
  E('rect', { x: -332, y: -148, width: 318, height: 244, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, ddG);
  T(ddG, -173, -118, 'DISINFLATION (8% → 3.5%)', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -292, y1: 42, x2: -46, y2: 42, stroke: '#CBD5E1', 'stroke-width': 2.2 }, ddG);
  E('line', { x1: -292, y1: 42, x2: -292, y2: -94, stroke: '#CBD5E1', 'stroke-width': 2.2 }, ddG);
  T(ddG, -298, -82, 'PL', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const disPath = E('path', { d: 'M -280 28 L -176 -42 L -60 -78', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, ddG);
  T(ddG, -222, -22, '+8%', { size: 14, weight: 800, fill: '#F59E0B' });
  T(ddG, -112, -74, '+3.5%', { size: 14, weight: 800, fill: '#7DD3FC' });
  T(ddG, -173, 72, 'Prices STILL RISE — just slower!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Deflation
  E('rect', { x: 14, y: -148, width: 318, height: 244, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, ddG);
  T(ddG, 173, -118, 'DEFLATION (< 0% INFLATION)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: 54, y1: 42, x2: 300, y2: 42, stroke: '#CBD5E1', 'stroke-width': 2.2 }, ddG);
  E('line', { x1: 54, y1: 42, x2: 54, y2: -94, stroke: '#CBD5E1', 'stroke-width': 2.2 }, ddG);
  T(ddG, 48, -82, 'PL', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const defPath = E('path', { d: 'M 66 -66 L 176 -26 L 288 26', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, ddG);
  T(ddG, 173, 72, 'Average price level FALLS!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom spiral banner
  E('rect', { x: -332, y: 114, width: 664, height: 86, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#EF4444', 'stroke-width': 2.4 }, ddG);
  T(ddG, 0, 144, 'DEMAND-SIDE DEFLATIONARY SPIRAL (JAPAN LOST DECADES):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ddG, 0, 176, 'Buyers delay spending → AD ↓ → Layoffs & price cuts → **Real debt value rises!**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });

  // 4. [HL] Sustainable National Debt: Flow vs Stock ('hldebt')
  const dtG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, dtG);
  const hlDTag = chip(dtG, 'HL OBJECTIVE · 3.3', { size: 16, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(hlDTag, -220, -222, 1, -1.5);
  T(dtG, 0, -172, 'BUDGET DEFICIT (FLOW)  vs  NATIONAL DEBT (STOCK)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Flow -> Stock tank visual
  E('rect', { x: -326, y: -136, width: 292, height: 274, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#A78BFA', 'stroke-width': 2.5 }, dtG);
  E('rect', { x: -292, y: -112, width: 224, height: 50, rx: 10, fill: 'rgba(245,158,11,0.22)', stroke: '#F59E0B', 'stroke-width': 2 }, dtG);
  T(dtG, -180, -82, 'Annual Deficit (G > T)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const flowArr = arrow(dtG, -180, -56, -180, -6, { color: '#F59E0B', width: 5, head: 14 });
  E('rect', { x: -286, y: 2, width: 212, height: 112, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: '#C4B5FD', 'stroke-width': 2.5 }, dtG);
  const tankFill = E('rect', { x: -282, y: 110, width: 204, height: 0, rx: 8, fill: 'rgba(139,92,246,0.55)' }, dtG);
  T(dtG, -180, 52, 'NATIONAL DEBT', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(dtG, -180, 76, '(Accumulated Stock)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(dtG, -180, 100, 'Debt-to-GDP Ratio', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Trap & Costs
  E('rect', { x: -16, y: -136, width: 344, height: 274, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, dtG);
  T(dtG, 156, -104, 'EXAM TRAP & DEBT COSTS', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(dtG, 156, -68, 'Cutting deficit $80bn → $50bn', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(dtG, 156, -46, 'STILL ADDS +$50bn to debt!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('line', { x1: 6, y1: -26, x2: 306, y2: -26, stroke: '#334155', 'stroke-width': 2 }, dtG);
  const dCosts = [
    '• Interest payments crowd out health/education',
    '• Credit downgrades lift borrowing yields',
    '• Less fiscal room for future recessions',
    '• Heavy external debt drains foreign currency',
  ];
  dCosts.forEach((ln, k) => T(dtG, 2, 4 + k * 32, ln, { size: 13.2, weight: 700, fill: '#F8FAFC', font: FB }));
  T(dtG, 0, 184, 'National debt ONLY falls when the government runs a **budget surplus (T > G)**!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 5. [HL] Showpiece: Short-Run Phillips Curve (SRPC Movement vs Shift) ('srpc')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, spG);
  const hlPTag1 = chip(spG, 'HL PHILLIPS CURVE · 3.3', { size: 15.5, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(hlPTag1, -210, -228, 1, -1.5);
  T(spG, 24, -182, 'SHORT-RUN PHILLIPS CURVE (SRPC): SLIDE vs SHIFT', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes left side: origin (-268, 126)
  E('line', { x1: -268, y1: 126, x2: 66, y2: 126, stroke: '#F8FAFC', 'stroke-width': 3.2 }, spG);
  E('line', { x1: -268, y1: 126, x2: -268, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3.2 }, spG);
  T(spG, -276, -114, 'Infl. (%)', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(spG, 66, 152, 'Unemployment (%)', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('line', { x1: -268, y1: 92, x2: 52, y2: 92, stroke: '#64748B', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, spG);
  T(spG, -276, 97, '0%', { size: 13.5, weight: 700, anchor: 'end', fill: '#94A3B8' });

  // SRPC1 curve
  E('path', { d: 'M -226 -96 Q -180 42 18 106', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5 }, spG);
  T(spG, 22, 108, 'SRPC₁', { size: 15, weight: 800, fill: '#38BDF8' });

  // Point A (-126, 46) -> AD up moves along to B (-186, -16)
  E('circle', { cx: -126, cy: 46, r: 6, fill: '#FFFFFF' }, spG);
  T(spG, -114, 54, 'A', { size: 15, weight: 800, fill: '#FFFFFF' });
  const spSlide = G(spG);
  E('circle', { cx: -186, cy: -16, r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, spSlide);
  T(spSlide, -206, -18, 'B', { size: 15, weight: 800, fill: '#FFE45C' });
  const spArr1 = arrow(spSlide, -134, 38, -176, -4, { color: '#FFE45C', width: 3.5, head: 11 });

  // SRPC2 shifted outward/right (adverse supply shock)
  const sp2G = G(spG);
  E('path', { d: 'M -166 -112 Q -114 14 54 74', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4.5, 'stroke-dasharray': '8 5' }, sp2G);
  T(sp2G, 56, 72, 'SRPC₂', { size: 15, weight: 800, fill: '#FF6B6B' });
  const spArr2 = arrow(sp2G, -124, -4, -76, -34, { color: '#FF6B6B', width: 4, head: 12 });

  // Right explanation card
  E('rect', { x: 96, y: -126, width: 238, height: 266, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#A78BFA', 'stroke-width': 2.5 }, spG);
  T(spG, 215, -94, 'READING SRPC', { size: 17, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(spG, 215, -56, '1. AD ↑ (Demand-pull):', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(spG, 215, -34, 'Slide UP-LEFT along SRPC₁', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(spG, 215, -14, '(Lower U, higher inflation)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  E('line', { x1: 116, y1: 8, x2: 314, y2: 8, stroke: '#334155', 'stroke-width': 2 }, spG);
  T(spG, 215, 38, '2. Oil Shock (SRAS ←):', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(spG, 215, 60, 'Shifts SRPC₁ → SRPC₂ right!', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(spG, 215, 84, 'Higher Infl. + Higher U', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(spG, 215, 110, '= STAGFLATION!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(spG, 0, 192, 'Positive supply shocks shift SRPC **inward/left** (lower inflation & lower U)!', { size: 16, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 6. [HL] Showpiece: Vertical LRPC & Expectations Path A -> B -> C ('lrpc')
  const lpG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, lpG);
  const hlPTag2 = chip(lpG, 'HL FRIEDMAN & PHELPS · 3.3', { size: 15, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(hlPTag2, -200, -228, 1, -1.5);
  T(lpG, 36, -182, 'LONG-RUN PHILLIPS CURVE (LRPC): A → B → C', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -268, y1: 126, x2: 72, y2: 126, stroke: '#F8FAFC', 'stroke-width': 3.2 }, lpG);
  E('line', { x1: -268, y1: 126, x2: -268, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3.2 }, lpG);
  T(lpG, -276, -114, 'Infl. (%)', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(lpG, 72, 152, 'Unemployment (%)', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Vertical LRPC at x = -112 (NRU)
  E('line', { x1: -112, y1: 126, x2: -112, y2: -118, stroke: '#14B8A6', 'stroke-width': 4.2 }, lpG);
  T(lpG, -112, -124, 'LRPC', { size: 15, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(lpG, -112, 148, 'NRU', { size: 15, weight: 800, anchor: 'middle', fill: '#5EEAD4' });

  // SRPC1 through A (-112, 54) and B (-192, -14)
  E('path', { d: 'M -230 -96 Q -184 36 22 104', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.8 }, lpG);
  T(lpG, 24, 108, 'SRPC₁', { size: 14.5, weight: 800, fill: '#38BDF8' });

  // Guide lines 2% (y=54) and 5% (y=-14)
  E('line', { x1: -268, y1: 54, x2: -112, y2: 54, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, lpG);
  T(lpG, -276, 59, '2%', { size: 14.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  E('circle', { cx: -112, cy: 54, r: 6.5, fill: '#FFFFFF' }, lpG);
  T(lpG, -100, 62, 'A', { size: 15.5, weight: 800, fill: '#FFFFFF' });

  // Step 1: A -> B (-192, -14) at U1, 5%
  const lrStepB = G(lpG);
  E('line', { x1: -268, y1: -14, x2: -112, y2: -14, stroke: '#F59E0B', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, lrStepB);
  T(lrStepB, -276, -9, '5%', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  E('line', { x1: -192, y1: -14, x2: -192, y2: 126, stroke: '#38BDF8', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, lrStepB);
  T(lrStepB, -192, 148, 'U₁', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('circle', { cx: -192, cy: -14, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, lrStepB);
  T(lrStepB, -210, -18, 'B', { size: 15.5, weight: 800, fill: '#7DD3FC' });
  const lrArrAB = arrow(lrStepB, -122, 46, -182, -4, { color: '#38BDF8', width: 3.5, head: 11 });

  // Step 2: SRPC2 through C (-112, -14)
  const lrStepC = G(lpG);
  E('path', { d: 'M -160 -110 Q -114 2 56 64', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '7 4' }, lrStepC);
  T(lrStepC, 54, 56, 'SRPC₂', { size: 14.5, weight: 800, fill: '#FF6B6B' });
  E('circle', { cx: -112, cy: -14, r: 7.5, fill: '#FF6B6B', stroke: '#FFE45C', 'stroke-width': 2 }, lrStepC);
  T(lrStepC, -98, -20, 'C', { size: 16, weight: 800, fill: '#FF6B6B' });
  const lrArrBC = arrow(lrStepC, -180, -14, -124, -14, { color: '#FF6B6B', width: 3.5, head: 11 });

  // Right box
  E('rect', { x: 96, y: -126, width: 238, height: 266, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#14B8A6', 'stroke-width': 2.5 }, lpG);
  T(lpG, 215, -94, 'NO LONG-RUN TRADE-OFF', { size: 15.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(lpG, 215, -56, 'A → B (Short Run):', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(lpG, 215, -34, 'AD↑ drops U to U₁ at 5%', { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(lpG, 215, 2, 'B → C (Long Run):', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(lpG, 215, 24, 'Higher inflation expectations', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(lpG, 215, 44, '→ Higher nominal wage claims', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(lpG, 215, 64, '→ SRAS← & SRPC₁ → SRPC₂', { size: 13.8, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(lpG, 215, 102, 'Back at NRU, stuck at 5%!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(lpG, 0, 192, 'Only **supply-side reforms** shift vertical **LRPC** leftward (lowering NRU)!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#5EEAD4', font: FB });

  // 7. [HL] AD/AS <-> Phillips Curve Mirror Bridge ('pcmirror')
  const mrG = G(d.fg);
  E('rect', { x: -355, y: -196, width: 710, height: 392, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, mrG);
  const hlMrTag = chip(mrG, 'HL EXAM BRIDGE · 3.3', { size: 15.5, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(hlMrTag, -214, -196, 1, -1.5);
  T(mrG, 24, -148, 'AD SLIDES ALONG · AS & EXPECTATIONS SHIFT', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mrRows = [
    ['AD ↑ (Right)', 'Slide **UP-LEFT along SRPC₁** (lower U, higher inflation)', '#38BDF8'],
    ['SRAS ← (Left)', '**Shift SRPC₁ → SRPC₂ right** (cost-push stagflation!)', '#FF6B6B'],
    ['LRAS → (Right)', '**Shift vertical LRPC left** (lower NRU long run!)', '#34D399'],
  ].map(([tag, desc, col], i) => {
    const r = G(mrG); tr(r, 0, -76 + i * 86);
    E('rect', { x: -326, y: -32, width: 652, height: 68, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    E('rect', { x: -310, y: -20, width: 158, height: 42, rx: 9, fill: 'rgba(245,183,49,0.16)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -231, 7, tag, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(r, -134, 7, desc, { size: 16.5, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return r;
  });
  T(mrG, 0, 166, 'Pair EVERY Phillips Curve essay with its mirror **AD/AS** diagram!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('cpitrap') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('disdef') - 0.05, { set: 'stage', cast: { macro: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('hldebt') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('srpc') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('lrpc') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('pcmirror') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cpiG, at('cpi') + 0.06, end('cpi') + 0.2, 780, 385);
  d.pop(ctG, at('cpitrap') + 0.06, end('cpitrap') + 0.2, 785, 385);
  d.pop(ddG, at('disdef') + 0.06, end('disdef') + 0.2, 780, 385);
  d.pop(dtG, at('hldebt') + 0.06, end('hldebt') + 0.2, 785, 385);
  d.pop(spG, at('srpc') + 0.06, end('srpc') + 0.2, 780, 385);
  d.pop(lpG, at('lrpc') + 0.06, end('lrpc') + 0.2, 780, 385);
  d.pop(mrG, at('pcmirror') + 0.06, end('pcmirror') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('cpi') && t <= end('cpi') + 0.3) {
      cpiRows.forEach((r, i) => op(r, P(t, at('cpi') + 0.4 + i * 1.1, 0.4, easeOut)));
      op(cpiSum, P(t, mid('cpi', 0.68), 0.45, pop));
    }
    if (t >= at('disdef') && t <= end('disdef') + 0.3) {
      attr(disPath, 'stroke-dashoffset', (1 - P(t, at('disdef') + 0.25, 1.1, easeOut)).toFixed(4));
      attr(defPath, 'stroke-dashoffset', (1 - P(t, mid('disdef', 0.35), 1.1, easeOut)).toFixed(4));
    }
    if (t >= at('hldebt') && t <= end('hldebt') + 0.3) {
      flowArr.set(P(t, at('hldebt') + 0.25, 0.7, easeOut));
      const f = P(t, mid('hldebt', 0.30), 1.3, easeOut);
      const hh = 92 * (0.45 + 0.55 * f);
      attr(tankFill, 'y', 110 - hh); attr(tankFill, 'height', hh);
    }
    if (t >= at('srpc') && t <= end('srpc') + 0.3) {
      const p1 = P(t, mid('srpc', 0.26), 0.65, easeOut);
      op(spSlide, p1); spArr1.set(p1);
      const p2 = P(t, mid('srpc', 0.58), 0.7, easeOut);
      op(sp2G, p2); spArr2.set(p2);
    }
    if (t >= at('lrpc') && t <= end('lrpc') + 0.3) {
      const pB = P(t, mid('lrpc', 0.22), 0.65, easeOut);
      op(lrStepB, pB); lrArrAB.set(pB);
      const pC = P(t, mid('lrpc', 0.54), 0.7, easeOut);
      op(lrStepC, pC); lrArrBC.set(pC);
    }
    if (t >= at('pcmirror') && t <= end('pcmirror') + 0.4) {
      mrRows.forEach((r, i) => op(r, P(t, at('pcmirror') + 0.2 + i * 0.75, 0.4, easeOut)));
    }
  };
});
