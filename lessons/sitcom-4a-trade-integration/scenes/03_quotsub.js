/* Scene 3: 4.2 Import Quotas, Domestic Production Subsidies & Administrative Barriers.
   Showpiece: Side-by-side animated Import Quota (price rises to P_q, Quota Rent box, TWO DWL triangles)
   versus Domestic Production Subsidy (consumer price stays pinned at P_w, ZERO consumption DWL,
   ONLY ONE production DWL triangle + Taxpayer Rectangle Q3 x s)! */
scene('quotsub', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('curve'); d.who('ms_menon'); d.who('elast'); d.who('macro'); d.who('devon');

  // 1 & 2. Import Quota Diagram + Quota Rent Leak ('quota' .. 'quotarent')
  const qG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#F59E0B', 'stroke-width': 4 }, qG);
  const qTitle = T(qG, 0, -184, '4.2 IMPORT QUOTA: PHYSICAL QUANTITY LIMIT', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Diagram frame: Origin (-285, 130), S_dom (-275,130) to (10,-112) slope -0.85
  // P_w at y=74 -> Q1 = -209; P_q at y=14 -> Q3 = -139
  // D_dom (-135,-112) to (150,130) slope +0.85 -> at y=74, Q2 = 84; at y=14, Q4 = 13
  // Quota size Q4 - Q3 = 152 px -> S_dom + quota shifted right by 152 px:
  // kink at (-209,74) -> (-57,74) -> rises parallel to S_dom through (13,14) to (162,-112)
  const qPS = E('polygon', { points: '-285,14 -139,14 -209,74 -285,74', fill: '#22C55E', opacity: 0.34 }, qG);
  const qD1 = E('polygon', { points: '-209,74 -139,14 -139,74', fill: '#F59E0B', opacity: 0.52 }, qG);
  const qRent = E('rect', { x: -139, y: 14, width: 152, height: 60, fill: '#A78BFA', opacity: 0.45, stroke: '#C4B5FD', 'stroke-width': 2 }, qG);
  const qD2 = E('polygon', { points: '13,14 13,74 84,74', fill: '#EF4444', opacity: 0.50 }, qG);

  E('line', { x1: -285, y1: 130, x2: 195, y2: 130, stroke: '#F8FAFC', 'stroke-width': 3 }, qG);
  E('line', { x1: -285, y1: 130, x2: -285, y2: -132, stroke: '#F8FAFC', 'stroke-width': 3 }, qG);
  T(qG, -293, -118, 'Price', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(qG, 198, 154, 'Quantity', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });

  E('line', { x1: -275, y1: 130, x2: 10, y2: -112, stroke: '#34D399', 'stroke-width': 3.8 }, qG);
  T(qG, 15, -110, 'S_dom', { size: 14, weight: 800, fill: '#34D399' });
  E('line', { x1: -135, y1: -112, x2: 150, y2: 130, stroke: '#F59E0B', 'stroke-width': 3.8 }, qG);
  T(qG, 154, 124, 'D_dom', { size: 14, weight: 800, fill: '#F59E0B' });
  E('line', { x1: -285, y1: 74, x2: 175, y2: 74, stroke: '#38BDF8', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, qG);
  T(qG, -293, 79, 'P_w', { size: 14.5, weight: 800, anchor: 'end', fill: '#38BDF8' });

  // S_dom + quota curve
  const qCurve = G(qG);
  E('path', { d: 'M -209 74 L -57 74 L 94 -54', fill: 'none', stroke: '#C4B5FD', 'stroke-width': 4.2 }, qCurve);
  T(qCurve, 74, -68, 'S_dom + quota', { size: 13.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  E('line', { x1: -285, y1: 14, x2: 13, y2: 14, stroke: '#FF6B6B', 'stroke-width': 2.4, 'stroke-dasharray': '5 3' }, qCurve);
  T(qCurve, -293, 19, 'P_q', { size: 15, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  [[-209, 74, 'Q₁'], [-139, 14, 'Q₃'], [13, 14, 'Q₄'], [84, 74, 'Q₂']].forEach(([qx, qy, lb]) => {
    E('line', { x1: qx, y1: qy, x2: qx, y2: 130, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, qG);
    T(qG, qx, 150, lb, { size: 14, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  });
  T(qG, -63, 49, 'QUOTA RENT', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(qG, -162, 66, 'DWL₁', { size: 11, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(qG, 36, 66, 'DWL₂', { size: 11, weight: 800, anchor: 'middle', fill: '#FECACA' });

  // Right explanation card switching between 'quota' and 'quotarent'
  const qNote1 = G(qG);
  E('rect', { x: 185, y: -124, width: 152, height: 244, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#C4B5FD', 'stroke-width': 2.2 }, qNote1);
  T(qNote1, 261, -90, 'QUOTA LIMIT', { size: 15, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(qNote1, 261, -54, 'Imports capped\nat Q₄ − Q₃', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(qNote1, 261, 4, 'Shortage at P_w\nraises price → P_q', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(qNote1, 261, 66, 'Creates BOTH\nDWL₁ & DWL₂!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const qNote2 = G(qG);
  E('rect', { x: 185, y: -124, width: 152, height: 244, rx: 14, fill: 'rgba(127,29,29,0.45)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, qNote2);
  T(qNote2, 261, -90, 'NO TAX REV!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(qNote2, 261, -54, '(Q₄−Q₃)(P_q−P_w)\n= Quota Rent', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(qNote2, 261, 4, 'Free foreign\nlicences leak\nrent ABROAD!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(qNote2, 261, 78, 'Auction licences\nto keep revenue', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const leakArr = arrow(qNote2, 18, 22, 178, 22, { color: '#FF6B6B', width: 3.5, head: 10 });

  const qFoot = T(qG, 0, 198, 'Quota shifts S_dom right by Q_quota → shortage pushes domestic price to P_q!', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Domestic Production Subsidy Single Diagram ('subsidy')
  const subG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#34D399', 'stroke-width': 4 }, subG);
  T(subG, 0, -184, '4.2 DOMESTIC PRODUCTION SUBSIDY: SHIFT S_dom RIGHT!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes (-278, 128) -> (110, 128) and (-278, -124)
  // S_dom (-268, 128) to (-18, -102), slope -0.92. At P_w (y=68): Q1 = -203. At P_w+s (y=8): Q3 = -138
  // S_dom + s shifted down 60 px: (-203, 128) to (47, -102) -> passes through (-138, 68)!
  // D_dom (-135, -102) to (115, 128), slope +0.92. At P_w (y=68): Q2 = 50.
  const sCostRect = E('rect', { x: -278, y: 8, width: 140, height: 60, fill: '#38BDF8', opacity: 0.28, stroke: '#38BDF8', 'stroke-width': 1.8 }, subG);
  const sDWL1 = E('polygon', { points: '-203,68 -138,8 -138,68', fill: '#F59E0B', opacity: 0.60 }, subG);

  E('line', { x1: -278, y1: 128, x2: 118, y2: 128, stroke: '#F8FAFC', 'stroke-width': 3 }, subG);
  E('line', { x1: -278, y1: 128, x2: -278, y2: -128, stroke: '#F8FAFC', 'stroke-width': 3 }, subG);
  T(subG, -286, -114, 'Price', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(subG, 120, 152, 'Quantity', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });

  E('line', { x1: -268, y1: 128, x2: -18, y2: -102, stroke: '#94A3B8', 'stroke-width': 3.2, 'stroke-dasharray': '5 3' }, subG);
  T(subG, -14, -100, 'S_dom', { size: 13.5, weight: 800, fill: '#CBD5E1' });
  const sSubLine = E('line', { x1: -203, y1: 128, x2: 47, y2: -102, stroke: '#34D399', 'stroke-width': 4.2 }, subG);
  const sSubLbl = T(subG, 52, -108, 'S_dom + s', { size: 14, weight: 800, fill: '#56D69B' });
  const sArr = arrow(subG, -162, 22, -108, 22, { color: '#56D69B', width: 3.5, head: 10 });

  E('line', { x1: -135, y1: -102, x2: 115, y2: 128, stroke: '#F59E0B', 'stroke-width': 3.8 }, subG);
  T(subG, 114, 120, 'D_dom', { size: 13, weight: 800, anchor: 'end', fill: '#F59E0B' });

  E('line', { x1: -278, y1: 68, x2: 118, y2: 68, stroke: '#38BDF8', 'stroke-width': 3.5 }, subG);
  T(subG, -286, 73, 'P_w', { size: 15, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(subG, 118, 58, 'S_world', { size: 13.5, weight: 800, anchor: 'end', fill: '#38BDF8' });
  E('line', { x1: -278, y1: 8, x2: -138, y2: 8, stroke: '#FFE45C', 'stroke-width': 2.2, 'stroke-dasharray': '4 3' }, subG);
  T(subG, -286, 13, 'P_w+s', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  [[-203, 68, 'Q₁'], [-138, 8, 'Q₃'], [50, 68, 'Q₂']].forEach(([qx, qy, lb]) => {
    E('line', { x1: qx, y1: qy, x2: qx, y2: 128, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, subG);
    T(subG, qx, 148, lb, { size: 14, weight: 800, anchor: 'middle', fill: '#F8FAFC' });
  });
  T(subG, -214, 34, 'Govt Cost', { size: 12.5, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  T(subG, -214, 50, 'Q₃ × s', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(subG, -158, 60, 'DWL₁', { size: 11.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Right callout box
  E('rect', { x: 148, y: -124, width: 186, height: 256, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, subG);
  T(subG, 241, -90, 'SUBSIDY RULES', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(subG, 241, -52, '1. Shift S_dom right\nNEVER shift S_world!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(subG, 241, 6, '2. Consumer price\nstays pinned at P_w!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(subG, 241, 62, '3. Firms get P_w + s\nOutput: Q₁ → Q₃', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(subG, 241, 112, '4. Consumption DWL = $0', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(subG, 0, 198, 'Consumers keep buying **Q₂** at **P_w** — **ZERO** loss of consumer surplus!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 4. SHOWPIECE: Side-by-Side Quota vs Production Subsidy Comparator ('subcompare')
  const cmpG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -184, 'SHOWDOWN: IMPORT QUOTA  vs  PRODUCTION SUBSIDY', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // LEFT MINI DIAGRAM: Quota (2 DWL triangles + Quota Rent)
  E('rect', { x: -336, y: -154, width: 326, height: 326, rx: 14, fill: 'rgba(15,23,42,0.90)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, cmpG);
  T(cmpG, -173, -126, 'IMPORT QUOTA', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // Mini plot origin (-304, 66) to (-34, 66) and (-304, -100)
  E('polygon', { points: '-244,24 -198,-18 -198,24', fill: '#F59E0B', opacity: 0.65 }, cmpG);
  E('rect', { x: -198, y: -18, width: 96, height: 42, fill: '#A78BFA', opacity: 0.48 }, cmpG);
  E('polygon', { points: '-102,-18 -102,24 -56,24', fill: '#EF4444', opacity: 0.65 }, cmpG);
  E('line', { x1: -304, y1: 66, x2: -32, y2: 66, stroke: '#F8FAFC', 'stroke-width': 2.4 }, cmpG);
  E('line', { x1: -304, y1: 66, x2: -304, y2: -100, stroke: '#F8FAFC', 'stroke-width': 2.4 }, cmpG);
  E('line', { x1: -292, y1: 66, x2: -116, y2: -90, stroke: '#34D399', 'stroke-width': 3 }, cmpG);
  E('line', { x1: -184, y1: -90, x2: -8, y2: 66, stroke: '#F59E0B', 'stroke-width': 3 }, cmpG);
  E('line', { x1: -304, y1: 24, x2: -38, y2: 24, stroke: '#38BDF8', 'stroke-width': 2.2 }, cmpG);
  E('line', { x1: -304, y1: -18, x2: -38, y2: -18, stroke: '#FF6B6B', 'stroke-width': 2.4 }, cmpG);
  T(cmpG, -310, 28, 'P_w', { size: 12, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(cmpG, -310, -14, 'P_q', { size: 12, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  T(cmpG, -150, 7, 'Quota Rent', { size: 12.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(cmpG, -214, 19, 'D1', { size: 11, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cmpG, -86, 19, 'D2', { size: 11, weight: 800, anchor: 'middle', fill: '#FECACA' });
  T(cmpG, -173, 102, 'Price rises P_w → P_q (CS falls!)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(cmpG, -173, 128, 'TWO DWL triangles (Prod + Cons)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cmpG, -173, 154, 'Quota rent may leak abroad!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#C4B5FD', font: FB });

  // RIGHT MINI DIAGRAM: Production Subsidy (ONLY 1 DWL triangle + Consumer price pinned at P_w)
  E('rect', { x: 10, y: -154, width: 326, height: 326, rx: 14, fill: 'rgba(15,23,42,0.90)', stroke: '#34D399', 'stroke-width': 2.5 }, cmpG);
  T(cmpG, 173, -126, 'PRODUCTION SUBSIDY', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Mini plot origin (46, 66) to (316, 66) and (46, -100)
  const cmpSubRect = E('rect', { x: 46, y: -18, width: 106, height: 42, fill: '#38BDF8', opacity: 0.34, stroke: '#38BDF8', 'stroke-width': 1.5 }, cmpG);
  const cmpSubD1 = E('polygon', { points: '106,24 152,-18 152,24', fill: '#F59E0B', opacity: 0.70 }, cmpG);
  E('line', { x1: 46, y1: 66, x2: 318, y2: 66, stroke: '#F8FAFC', 'stroke-width': 2.4 }, cmpG);
  E('line', { x1: 46, y1: 66, x2: 46, y2: -100, stroke: '#F8FAFC', 'stroke-width': 2.4 }, cmpG);
  E('line', { x1: 58, y1: 66, x2: 234, y2: -90, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '4 3' }, cmpG);
  E('line', { x1: 104, y1: 66, x2: 280, y2: -90, stroke: '#34D399', 'stroke-width': 3.5 }, cmpG);
  E('line', { x1: 166, y1: -90, x2: 318, y2: 44, stroke: '#F59E0B', 'stroke-width': 3 }, cmpG);
  E('line', { x1: 46, y1: 24, x2: 312, y2: 24, stroke: '#38BDF8', 'stroke-width': 2.8 }, cmpG);
  T(cmpG, 40, 28, 'P_w', { size: 12, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(cmpG, 40, -14, 'P+s', { size: 11.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(cmpG, 88, 6, 'Tax Cost', { size: 11.5, weight: 800, anchor: 'middle', fill: '#E0F2FE' });
  T(cmpG, 138, 19, 'D1', { size: 11, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cmpG, 250, 12, 'No DWL₂!', { size: 12.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cmpG, 173, 102, 'Price STAYS at P_w (CS unchanged!)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(cmpG, 173, 128, 'ONLY ONE DWL triangle (Production)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(cmpG, 173, 154, 'Taxpayer cost = Q₃ × s (budget hit)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  T(cmpG, 0, 200, 'Subsidy cuts DWL in **HALF** (zero consumption loss) — at a direct taxpayer budget cost!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // 5. Worked Example [HL]: Steel Market $100/t Subsidy ('subcalc')
  const scG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, scG);
  T(scG, 0, -176, '[HL] STEEL PRODUCTION SUBSIDY ($100/t · P_w = $400/t)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const scRows = [
    ['Consumer Price', 'Stays **$400/t** (Q₂ = 100k t) → **Consumption DWL = $0**!', '#56D69B'],
    ['Domestic Output', 'Firms earn **$500/t**, expanding output **20k → 40k tonnes**', '#7DD3FC'],
    ['Govt Spending', 'Paid on ALL **40,000** units: **40,000 × $100 = $4 million**', '#38BDF8'],
    ['Production DWL₁', '½ × (40k − 20k) × $100 = **$1 million** (half tariff\'s $2m!)', '#FFE45C'],
    ['Budget Check', 'Govt Spend **$4m** = PS Gain **$3m** + Production DWL **$1m** ✓', '#A78BFA'],
  ].map(([hd, bd, col], i) => {
    const r = G(scG); tr(r, 0, -112 + i * 68);
    E('rect', { x: -328, y: -25, width: 656, height: 54, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, r);
    T(r, -312, 7, hd, { size: 14.5, weight: 800, fill: col });
    T(r, -138, 7, bd, { size: 13.8, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return r;
  });

  // 6. Developing-Country Fiscal Reality + EU CAP ('devbudget')
  const devCard = ibeconCard(d.fg,
    '**WHY DEVELOPING NATIONS PREFER TARIFFS OVER SUBSIDIES:**\n• Narrow tax bases & deficits → tariffs **RAISE** border revenue; subsidies **DRAIN** public funds!\n\n**REAL-WORLD CASE · EU COMMON AGRICULTURAL POLICY (CAP):**\n• Keeps EU consumer food prices lower than tariffs, BUT strains the EU budget, creates **production DWL**, and depresses world farm prices for **Sub-Saharan African & Latin American** farmers!',
    { w: 710, size: 20.5, tab: 'FISCAL TRADE-OFF & EU CAP', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#FFE45C' });

  // 7. Administrative Barriers (Non-Tariff Barriers) ('admin')
  const admG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#38BDF8', 'stroke-width': 4 }, admG);
  T(admG, 0, -176, '4. ADMINISTRATIVE BARRIERS (NON-TARIFF BARRIERS)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const admTiles = [
    [-168, -62, 'Red Tape & Customs', 'Complex forms, slow port inspections\n& deliberate customs bottlenecks', '#38BDF8'],
    [168, -62, 'Health & Safety Rules', 'Strict packaging, labelling & sanitary\nstandards raising compliance costs', '#34D399'],
    [-168, 92, 'Green Certifications', 'Environmental & emissions rules\noften hard for poorer exporters to meet', '#F59E0B'],
    [168, 92, 'Local-Content Laws', 'Requiring a minimum % of domestic\nparts inside imported products', '#A78BFA'],
  ].map(([cx, cy, hd, bd, col]) => {
    const r = G(admG); tr(r, cx, cy);
    E('rect', { x: -158, y: -64, width: 316, height: 128, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, 0, -30, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(r, 0, 8 + k * 28, ln, { size: 14.3, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return r;
  });
  T(admG, 0, 192, 'Restricts imports quietly with **ZERO tariff revenue** — often disguising protectionism!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'neutral' } } })
    .shot(at('quotarent') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('subsidy') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('subcompare') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('subcalc') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('devbudget') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('admin') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(qG, at('quota') + 0.06, end('quotarent') + 0.2, 785, 385);
  d.pop(subG, at('subsidy') + 0.06, end('subsidy') + 0.2, 785, 385);
  d.pop(cmpG, at('subcompare') + 0.06, end('subcompare') + 0.2, 785, 385);
  d.pop(scG, at('subcalc') + 0.06, end('subcalc') + 0.2, 780, 385);
  d.pop(devCard, at('devbudget') + 0.06, end('devbudget') + 0.2, 785, 375);
  d.pop(admG, at('admin') + 0.06, end('admin') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('quota') && t <= end('quotarent') + 0.3) {
      const inRent = t >= at('quotarent') - 0.05;
      const pQ = P(t, at('quota') + 0.2, 0.7, easeOut);
      op(qCurve, pQ); op(qPS, pQ); op(qD1, pQ); op(qRent, pQ); op(qD2, pQ);
      op(qNote1, inRent ? 0 : P(t, at('quota') + 0.3, 0.4, easeOut));
      op(qNote2, inRent ? P(t, at('quotarent') + 0.12, 0.4, pop) : 0);
      if (inRent) leakArr.set(P(t, mid('quotarent', 0.45), 0.65, easeOut));
      setText(qTitle, inRent ? 'QUOTA RENT vs TARIFF REVENUE: WATCH THE LEAK!' : '4.2 IMPORT QUOTA: PHYSICAL QUANTITY LIMIT');
      setText(qFoot, inRent ? 'Free licences to foreign exporters leak Quota Rent abroad — auction licences to keep revenue!' : 'Quota shifts S_dom right by Q_quota → shortage pushes domestic price to P_q!');
    }
    if (t >= at('subsidy') && t <= end('subsidy') + 0.3) {
      const pS = P(t, at('subsidy') + 0.25, 0.7, easeOut);
      op(sSubLine, pS); op(sSubLbl, pS); sArr.set(pS);
      op(sCostRect, P(t, mid('subsidy', 0.45), 0.45, easeOut));
      op(sDWL1, P(t, mid('subsidy', 0.6), 0.45, easeOut));
    }
    if (t >= at('subcompare') && t <= end('subcompare') + 0.3) {
      const pC = P(t, mid('subcompare', 0.32), 0.55, easeOut);
      op(cmpSubRect, pC); op(cmpSubD1, pC);
    }
    if (t >= at('subcalc') && t <= end('subcalc') + 0.3) {
      scRows.forEach((r, i) => op(r, P(t, at('subcalc') + 0.12 + i * 0.48, 0.35, easeOut)));
    }
    if (t >= at('admin') && t <= end('admin') + 0.35) {
      admTiles.forEach((r, i) => op(r, P(t, at('admin') + 0.15 + i * 0.45, 0.35, pop)));
    }
  };
});
