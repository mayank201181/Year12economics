/* Scene 1: 4.5 Floating, Fixed & Managed Exchange Rates.
   Showpieces: Animated SGD Forex Appreciation diagram (D1 -> D2, e1 -> e2, Q1 -> Q2),
   Fixed Peg Defence (Country Z Zeta peg at 2.00 vs 1.80 excess supply + central-bank buying),
   and Singapore MAS S$NEER upward-sloping policy band! */
scene('forex', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('devon'); d.who('elast'); d.who('macro');

  // 1. Discovery Hook: Yen 110 -> 150+ & Stronger SGD winners vs losers ('intro')
  const inG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, inG);
  T(inG, 0, -176, '4.5 EXCHANGE RATES: WINNERS & LOSERS OF STRONGER SGD', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -144, width: 652, height: 52, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.2 }, inG);
  T(inG, 0, -112, '1 SGD = 0.75 USD  (1 USD = 1.33 SGD)  ·  2021–2023 Yen: 110 → 150+ JPY/USD', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  const wL = G(inG); tr(wL, -166, 20);
  E('rect', { x: -160, y: -96, width: 320, height: 196, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, wL);
  T(wL, 0, -64, 'CELEBRATES STRONGER SGD', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(wL, 0, -24, '• Singapore family skiing in Hokkaido', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(wL, 0, 6, '• Cheaper imported food & energy', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(wL, 0, 36, '• Slashes imported cost-push inflation!', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(wL, 0, 74, 'SRAS shifts right → Lower CPI', { size: 13.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  const wR = G(inG); tr(wR, 166, 20);
  E('rect', { x: -160, y: -96, width: 320, height: 196, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#EF4444', 'stroke-width': 2.5 }, wR);
  T(wR, 0, -64, 'SQUEEZED BY STRONGER SGD', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wR, 0, -24, '• SG microchip firm selling to Tokyo', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(wR, 0, 6, '• Exports priced in SGD cost more abroad', { size: 14, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(wR, 0, 36, '• Net exports (X − M) & profits fall!', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(wR, 0, 74, 'AD weakens → Export job pressure', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  T(inG, 0, 186, 'Every currency swing creates **opposite winners and losers** across an economy!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. SHOWPIECE: Animated Floating Forex Market (SGD Appreciation) ('floating')
  const flG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, flG);
  T(flG, 0, -180, 'FLOATING REGIME: MARKET FOR SINGAPORE DOLLARS (SGD)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -265, y1: 126, x2: 52, y2: 126, stroke: '#F8FAFC', 'stroke-width': 3.5 }, flG);
  E('line', { x1: -265, y1: 126, x2: -265, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, flG);
  T(flG, -274, -118, 'USD per', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(flG, -274, -100, 'SGD', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(flG, 52, 152, 'Quantity of SGD', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // S(SGD) line: (-230, 96) to (18, -94)
  E('line', { x1: -230, y1: 96, x2: 18, y2: -94, stroke: '#38BDF8', 'stroke-width': 4 }, flG);
  T(flG, 20, -90, 'S (SGD)', { size: 14.5, weight: 800, fill: '#38BDF8' });

  // D1: (-230, -84) to (-20, 96) -> intersect S at (-118, 10)
  E('line', { x1: -230, y1: -84, x2: -20, y2: 96, stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, flG);
  T(flG, -18, 102, 'D₁', { size: 14.5, weight: 800, fill: '#CBD5E1' });
  E('line', { x1: -265, y1: 10, x2: -118, y2: 10, stroke: '#94A3B8', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, flG);
  E('line', { x1: -118, y1: 10, x2: -118, y2: 126, stroke: '#94A3B8', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, flG);
  E('circle', { cx: -118, cy: 10, r: 5, fill: '#94A3B8' }, flG);
  T(flG, -274, 15, 'e₁', { size: 14.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(flG, -118, 146, 'Q₁', { size: 14, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // D2 shifted right by +68px: (-162, -84) to (48, 96) -> intersect S at (-82, -18)
  const flD2 = E('line', { x1: -162, y1: -84, x2: 48, y2: 96, stroke: '#F5B731', 'stroke-width': 4.5 }, flG);
  const flD2L = T(flG, 50, 102, 'D₂', { size: 15, weight: 800, fill: '#F5B731' });
  const flArr = arrow(flG, -78, 44, -22, 44, { color: '#F5B731', width: 3.8, head: 11 });
  const flE2 = G(flG);
  E('line', { x1: -265, y1: -18, x2: -82, y2: -18, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, flE2);
  E('line', { x1: -82, y1: -18, x2: -82, y2: 126, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, flE2);
  E('circle', { cx: -82, cy: -18, r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, flE2);
  T(flE2, -274, -14, 'e₂', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(flE2, -82, 146, 'Q₂', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const flUp = arrow(flE2, -296, 12, -296, -16, { color: '#56D69B', width: 3.5, head: 9 });

  // Right callout box
  E('rect', { x: 84, y: -124, width: 248, height: 266, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, flG);
  T(flG, 208, -92, 'FREELY FLOATING', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(flG, 208, -60, 'Zero central bank intervention', { size: 13.8, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: 102, y1: -40, x2: 314, y2: -40, stroke: '#334155', 'stroke-width': 2 }, flG);
  T(flG, 208, -10, 'APPRECIATION (↑)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(flG, 208, 14, 'Market-driven rise:', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(flG, 208, 36, '1 SGD: 0.72 → 0.76 USD', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('line', { x1: 102, y1: 56, x2: 314, y2: 56, stroke: '#334155', 'stroke-width': 2 }, flG);
  T(flG, 208, 86, 'DEPRECIATION (↓)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(flG, 208, 110, 'Market-driven fall:', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(flG, 208, 130, '1 SGD: 0.72 → 0.68 USD', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  T(flG, 0, 192, 'Golden Rule: Vertical axis = **Foreign per 1 Domestic** · Horizontal = **Qty of Domestic**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 3. T-I-I-F-S Shifters Grid ('tiifs')
  const tfG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, tfG);
  T(tfG, 0, -178, 'FIVE FLOATING EXCHANGE-RATE SHIFTERS: T-I-I-F-S', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tfRows = [
    ['T · TRADE (X & M)', 'Exports ↑ → D right (↑) · Imports ↑ → Supply S right (↓)!', '#38BDF8'],
    ['I · RELATIVE INFLATION', 'Higher domestic inflation → D left & S right → Depreciation', '#FF6B6B'],
    ['I · INTEREST RATES', 'Higher rates → Hot money inflows → D right, S left (↑)', '#34D399'],
    ['F · FDI & REMITTANCES', 'Inward FDI, portfolio & tourism → D right (↑); outflows → S→', '#F5B731'],
    ['S · SPECULATION', 'Expecting a rise triggers buying today → Self-fulfilling!', '#A78BFA'],
  ].map(([hd, bd, col], i) => {
    const r = G(tfG); tr(r, 0, -112 + i * 62);
    E('rect', { x: -328, y: -24, width: 656, height: 50, rx: 11, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, r);
    T(r, -310, 6, hd, { size: 15, weight: 800, fill: col });
    T(r, -98, 6, bd, { size: 13.2, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });
  E('rect', { x: -328, y: 168, width: 656, height: 38, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2 }, tfG);
  T(tfG, 0, 193, 'EXAM TRAP: Rising domestic imports shift **Supply of SGD right** — NEVER D left!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 4. Worked Example [SL]: Currency Conversion & Asymmetry ('conv')
  const cvG = ibeconSteps(d.fg, '[SL] CURRENCY CONVERSION: 1 USD = 1.40 → 1.33 SGD', [
    ['PART (a)', 'SGD 2,660 ÷ 1.33 = **2,000 USD**'],
    ['PART (b)', '((1.33−1.40) ÷ 1.40) × 100 = **−5%**'],
    ['VERDICT', '**USD depreciated 5%** against SGD'],
    ['INVERSE', '1 SGD: 0.7143 → 0.7519 (**+5.26%**)'],
  ], { w: 710, stroke: IBECON.gold });

  // 5. SHOWPIECE: Fixed Peg Defence — Country Z Zeta ('fixed')
  const fxG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#F59E0B', 'stroke-width': 4 }, fxG);
  T(fxG, 0, -180, 'FIXED PEG DEFENCE: COUNTRY Z ZETA (PEG = 2.00 USD)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('line', { x1: -265, y1: 122, x2: 52, y2: 122, stroke: '#F8FAFC', 'stroke-width': 3.2 }, fxG);
  E('line', { x1: -265, y1: 122, x2: -265, y2: -124, stroke: '#F8FAFC', 'stroke-width': 3.2 }, fxG);
  T(fxG, -274, -108, 'USD/', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(fxG, -274, -90, 'Zeta', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(fxG, 52, 146, 'Quantity of Zetas', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Supply S: (-230, 96) to (18, -96)
  E('line', { x1: -230, y1: 96, x2: 18, y2: -96, stroke: '#38BDF8', 'stroke-width': 4 }, fxG);
  T(fxG, 20, -90, 'S', { size: 15, weight: 800, fill: '#38BDF8' });
  // D1 (weak market -> intersects S at y=28, x=-142 -> $1.80)
  E('line', { x1: -242, y1: -50, x2: -46, y2: 102, stroke: '#94A3B8', 'stroke-width': 3.2 }, fxG);
  T(fxG, -44, 108, 'D₁', { size: 14, weight: 800, fill: '#CBD5E1' });
  // Peg line at y = -28 ($2.00) -> S is at x=-70, D1 is at x=-214 -> excess supply!
  E('line', { x1: -265, y1: -28, x2: 40, y2: -28, stroke: '#FFE45C', 'stroke-width': 2.6, 'stroke-dasharray': '7 4' }, fxG);
  T(fxG, -274, -24, '2.00', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(fxG, -274, 32, '1.80', { size: 14, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  E('circle', { cx: -142, cy: 28, r: 5, fill: '#FF6B6B' }, fxG);

  // Excess supply bracket between x=-214 and x=-70 at y=-28
  const exBar = G(fxG);
  E('line', { x1: -214, y1: -28, x2: -70, y2: -28, stroke: '#FF6B6B', 'stroke-width': 5 }, exBar);
  T(exBar, -142, -38, 'Excess Supply (Qs > Qd)', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Central bank intervention D2 shifted right so it meets S at (-70, -28)!
  const cbD2 = E('line', { x1: -170, y1: -106, x2: 26, y2: 46, stroke: '#34D399', 'stroke-width': 4.5 }, fxG);
  const cbD2L = T(fxG, 28, 54, 'D₂ (CB)', { size: 13.5, weight: 800, fill: '#56D69B' });
  const cbArr = arrow(fxG, -158, 12, -104, 12, { color: '#56D69B', width: 4, head: 11 });
  const cbDot = E('circle', { cx: -70, cy: -28, r: 7, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, fxG);

  // Right callout box
  E('rect', { x: 84, y: -124, width: 248, height: 266, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F59E0B', 'stroke-width': 2.5 }, fxG);
  T(fxG, 208, -94, 'DEFENDING THE PEG', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fxG, 208, -64, 'Official reset: Revalue / Devalue', { size: 13, weight: 800, anchor: 'middle', fill: '#F59E0B', font: FB });
  E('line', { x1: 102, y1: -46, x2: 314, y2: -46, stroke: '#334155', 'stroke-width': 2 }, fxG);
  T(fxG, 208, -20, '1. Buy Zetas w/ USD Reserves', { size: 13.8, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(fxG, 208, 2, 'Risk: Reserves are finite →', { size: 13, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(fxG, 208, 20, 'speculative attack & collapse!', { size: 13, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  E('line', { x1: 102, y1: 42, x2: 314, y2: 42, stroke: '#334155', 'stroke-width': 2 }, fxG);
  T(fxG, 208, 68, '2. Raise Domestic Interest Rates', { size: 13.8, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(fxG, 208, 90, 'Hot money shifts D→ & S←', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(fxG, 208, 110, 'Risk: Cuts C, I, AD & jobs!', { size: 13, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  T(fxG, 0, 190, 'Example: **7.80 HKD = 1 USD** peg · Upward pressure = sell domestic currency (inflation risk)!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 6. SHOWPIECE: Singapore MAS S$NEER Managed Float Band ('managed')
  const mgG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.teal, 'stroke-width': 4 }, mgG);
  T(mgG, 0, -176, 'MANAGED FLOAT: SINGAPORE MAS S$NEER POLICY BAND', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('line', { x1: -268, y1: 112, x2: 64, y2: 112, stroke: '#F8FAFC', 'stroke-width': 3 }, mgG);
  E('line', { x1: -268, y1: 112, x2: -268, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3 }, mgG);
  T(mgG, -276, -104, 'S$NEER', { size: 13, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(mgG, 64, 134, 'Time (2021–2024)', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Upward sloping policy corridor
  E('polygon', { points: '-254,74 44,-34 44,-98 -254,10', fill: 'rgba(20,184,166,0.22)' }, mgG);
  E('line', { x1: -254, y1: 10, x2: 44, y2: -98, stroke: '#14B8A6', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, mgG);
  E('line', { x1: -254, y1: 74, x2: 44, y2: -34, stroke: '#14B8A6', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, mgG);
  E('line', { x1: -254, y1: 42, x2: 44, y2: -66, stroke: '#5EEAD4', 'stroke-width': 2, 'stroke-dasharray': '3 4' }, mgG);
  const sgdPath = E('path', { d: 'M -250 56 Q -202 28, -162 34 T -76 -14 T 38 -72', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.2, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, mgG);
  T(mgG, -106, -94, 'Upper band (sell SGD)', { size: 12.5, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });
  T(mgG, -102, 72, 'Lower band (buy SGD)', { size: 12.5, weight: 800, anchor: 'middle', fill: '#5EEAD4', font: FB });

  E('rect', { x: 86, y: -116, width: 246, height: 244, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#14B8A6', 'stroke-width': 2.5 }, mgG);
  T(mgG, 209, -84, '3 POLICY LEVERS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mgG, 209, -46, '1. Slope: gradual appreciation', { size: 14, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(mgG, 209, -14, '2. Width: market volatility room', { size: 14, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(mgG, 209, 18, '3. Centre: level re-centring', { size: 14, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });
  E('line', { x1: 104, y1: 44, x2: 314, y2: 44, stroke: '#334155', 'stroke-width': 2 }, mgG);
  T(mgG, 209, 74, 'Oct 2021 – Oct 2022:', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(mgG, 209, 98, 'MAS tightened 5× to curb', { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(mgG, 209, 118, 'imported global inflation!', { size: 13.8, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  T(mgG, 0, 184, 'Extreme openness (**trade > 3× GDP**) makes S$NEER stronger than domestic interest rates!', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 7. Macro Consequences & Floating vs Fixed Evaluation ('macrofx')
  const mcG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, mcG);
  T(mcG, 0, -180, 'MACRO IMPACTS OF CURRENCY SWINGS & REGIME CHOICE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Table headers
  E('rect', { x: -328, y: -152, width: 656, height: 38, rx: 8, fill: 'rgba(30,41,59,0.95)' }, mcG);
  T(mcG, -242, -127, 'VARIABLE', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mcG, -10, -127, 'APPRECIATION (↑)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mcG, 212, -127, 'DEPRECIATION (↓)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const mRows = [
    ['Inflation', 'Lower (cheaper imports, SRAS→)', 'Higher (cost-push + AD→)'],
    ['Growth / AD', 'Slower ((X − M) falls → AD←)', 'Faster ((X − M) rises if M-L)'],
    ['Unemployment', 'Higher cyclical in export firms', 'Lower cyclical in export firms'],
    ['USD Debt', 'Easier to repay (fewer local units)', 'Harder to repay (debt surges!)'],
  ].map(([v, a, b], i) => {
    const r = G(mcG); tr(r, 0, -88 + i * 52);
    E('rect', { x: -328, y: -20, width: 656, height: 44, rx: 8, fill: i % 2 ? 'rgba(15,23,42,0.85)' : 'rgba(15,23,42,0.62)', stroke: '#334155', 'stroke-width': 1.5 }, r);
    T(r, -242, 6, v, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    T(r, -10, 6, a, { size: 13.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
    T(r, 212, 6, b, { size: 13.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });
    return r;
  });

  E('rect', { x: -328, y: 118, width: 320, height: 82, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2 }, mcG);
  T(mcG, -168, 144, 'FLOATING REGIME', { size: 15, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(mcG, -168, 168, '+ Monetary independence & auto BoP', { size: 13, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(mcG, -168, 188, '− Volatility deters trade & FDI', { size: 13, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: 8, y: 118, width: 320, height: 82, rx: 12, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2 }, mcG);
  T(mcG, 168, 144, 'FIXED PEG REGIME', { size: 15, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(mcG, 168, 168, '+ Stable trade/FDI & inflation anchor', { size: 13, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(mcG, 168, 188, '− Loses rate autonomy; reserve drain', { size: 13, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('floating') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('tiifs') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('conv') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('fixed') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('managed') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('macrofx') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(inG, at('intro') + 0.06, end('intro') + 0.2, 780, 385);
  d.pop(flG, at('floating') + 0.06, end('floating') + 0.2, 780, 385);
  d.pop(tfG, at('tiifs') + 0.06, end('tiifs') + 0.2, 780, 385);
  d.pop(cvG, at('conv') + 0.06, end('conv') + 0.2, 780, 385);
  d.pop(fxG, at('fixed') + 0.06, end('fixed') + 0.2, 780, 385);
  d.pop(mgG, at('managed') + 0.06, end('managed') + 0.2, 785, 385);
  d.pop(mcG, at('macrofx') + 0.06, end('macrofx') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('intro') && t <= end('intro') + 0.3) {
      op(wL, P(t, at('intro') + 0.3, 0.45, pop));
      op(wR, P(t, mid('intro', 0.48), 0.45, pop));
    }
    if (t >= at('floating') && t <= end('floating') + 0.3) {
      const pD = P(t, mid('floating', 0.28), 0.65, easeOut);
      op(flD2, pD); op(flD2L, pD); flArr.set(pD);
      const pE = P(t, mid('floating', 0.50), 0.5, pop);
      op(flE2, pE); flUp.set(pE);
    }
    if (t >= at('tiifs') && t <= end('tiifs') + 0.3) {
      tfRows.forEach((r, i) => op(r, P(t, at('tiifs') + 0.2 + i * 0.48, 0.38, easeOut)));
    }
    if (t >= at('conv') && t <= end('conv') + 0.3) {
      cvG.step(1 + 3.4 * P(t, at('conv') + 0.2, Math.max(2, end('conv') - at('conv') - 0.8), linear));
    }
    if (t >= at('fixed') && t <= end('fixed') + 0.3) {
      op(exBar, P(t, mid('fixed', 0.22), 0.45, pop));
      const pCB = P(t, mid('fixed', 0.50), 0.7, easeOut);
      op(cbD2, pCB); op(cbD2L, pCB); cbArr.set(pCB); op(cbDot, pCB);
    }
    if (t >= at('managed') && t <= end('managed') + 0.3) {
      const pM = P(t, at('managed') + 0.35, 1.4, easeOut);
      attr(sgdPath, 'stroke-dashoffset', (1 - pM).toFixed(4));
    }
    if (t >= at('macrofx') && t <= end('macrofx') + 0.4) {
      mRows.forEach((r, i) => op(r, P(t, at('macrofx') + 0.2 + i * 0.42, 0.35, easeOut)));
    }
  };
});
