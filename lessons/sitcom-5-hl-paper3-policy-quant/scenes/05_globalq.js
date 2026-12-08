/* Scene 5: Global Quantitative — Comparative Advantage, Solar Panel Tariff (a,b,c,d),
   Quota Rent & US Washers, Asymmetric Forex Swings, and Country Z Balance of Payments.
   Showpiece: Animated Solar Panel Tariff Welfare Diagram lighting up a ($1,100k), c ($1,800k),
   b ($300k), d ($400k), proving CS Loss = $3,600k = a + b + c + d. */
scene('globalq', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('stage', ibeconStageBg(d.bg));
  d.add('room', ibeconRoom(d.bg));
  d.who('curve'); d.who('elast'); d.who('macro'); d.who('devon');

  // 1. Comparative Advantage Output vs Input Comparator ('compadv')
  const caCmp = ibeconCompare(d.fg,
    { title: 'OUTPUT vs INPUT TABLES', col: '#38BDF8', body: '**Output table:** OC(1 X) = **Max Y / Max X**\n**Input (hours):** OC(1 X) = **Hrs X / Hrs Y**\nExport the good with **lower OC**!' },
    { title: 'COUNTRY X vs COUNTRY Y', col: '#34D399', body: '**X:** 60W or 60S (**1W = 1S**)\n**Y:** 30W or 15S (**1W = 0.5S**, 1S = 2W)\n**Y** exports wheat, **X** steel · ToT **0.5–1** (0.75)!' },
    { w: 720 });

  // 2. SHOWPIECE: Animated Solar Panel Tariff Welfare Diagram ('tariff1' & 'tariff2')
  // Left plot: origin (-268, 124). Q1=20->-216, Q3=35->-177, Q4=80->-60, Q2=100->-8.
  // Pw=$200 -> y=42; Pw+t=$240 -> y=-16 (tariff height = 58px).
  const tarG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, tarG);
  const tarBdg = chip(tarG, 'SOLAR PANEL TARIFF · a + b + c + d = CS LOSS', { size: 15, fill: '#B45309', stroke: '#FDE68A', sw: 2.5, color: '#FFFFFF' });
  tr(tarBdg, -142, -228, 1, -1.0);
  T(tarG, 0, -176, 'WORLD PRICE $200 + $40 TARIFF → $240 (Q IN THOUSANDS)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Four shaded welfare areas
  const areaA = E('polygon', { points: '-268,-16 -177,-16 -216,42 -268,42', fill: '#34D399', 'fill-opacity': 0.48 }, tarG);
  const areaB = E('polygon', { points: '-216,42 -177,-16 -177,42', fill: '#EF4444', 'fill-opacity': 0.58 }, tarG);
  const areaC = E('rect', { x: -177, y: -16, width: 117, height: 58, fill: '#F59E0B', 'fill-opacity': 0.48 }, tarG);
  const areaD = E('polygon', { points: '-60,-16 -60,42 -8,42', fill: '#EF4444', 'fill-opacity': 0.58 }, tarG);

  const lblA = T(tarG, -234, 20, 'a', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lblB = T(tarG, -190, 32, 'b', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lblC = T(tarG, -118, 20, 'c', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lblD = T(tarG, -42, 32, 'd', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -268, y1: 124, x2: 52, y2: 124, stroke: '#F8FAFC', 'stroke-width': 3.5 }, tarG);
  E('line', { x1: -268, y1: 124, x2: -268, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, tarG);
  T(tarG, -276, -118, 'P', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(tarG, 54, 146, 'Q(k)', { size: 14, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // World supply lines Pw and Pw+t
  E('line', { x1: -268, y1: 42, x2: 40, y2: 42, stroke: '#14B8A6', 'stroke-width': 3 }, tarG);
  T(tarG, 44, 46, 'Sw', { size: 13.5, weight: 800, fill: '#14B8A6' });
  E('line', { x1: -268, y1: -16, x2: 40, y2: -16, stroke: '#F59E0B', 'stroke-width': 3, 'stroke-dasharray': '7 4' }, tarG);
  T(tarG, 44, -12, 'Sw+t', { size: 13, weight: 800, fill: '#F59E0B' });

  // Domestic S: through (-216,42) and (-177,-16) -> slope -58/39 = -1.487. From (-250, 92.6) to (-120, -100.7)
  E('line', { x1: -250, y1: 93, x2: -120, y2: -101, stroke: '#34D399', 'stroke-width': 4 }, tarG);
  T(tarG, -115, -98, 'S dom', { size: 13.5, weight: 800, fill: '#34D399' });
  // Domestic D: through (-60,-16) and (-8,42) -> slope +58/52 = 1.115. From (-142, -107) to (32, 87)
  E('line', { x1: -142, y1: -107, x2: 32, y2: 87, stroke: '#38BDF8', 'stroke-width': 4 }, tarG);
  T(tarG, 30, 102, 'D dom', { size: 13.5, weight: 800, fill: '#38BDF8' });

  // Vertical dotted guides for Q1, Q3, Q4, Q2
  [[-216, 42, '20'], [-177, -16, '35'], [-60, -16, '80'], [-8, 42, '100']].forEach(([x, y0, lbl]) => {
    E('line', { x1: x, y1: y0, x2: x, y2: 124, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, tarG);
    T(tarG, x, 144, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  });
  T(tarG, -276, 47, '$200', { size: 13.5, weight: 800, anchor: 'end', fill: '#14B8A6' });
  T(tarG, -276, -11, '$240', { size: 13.5, weight: 800, anchor: 'end', fill: '#F59E0B' });

  // Right accounting panels inside tarG
  const tBox1 = G(tarG);
  E('rect', { x: 96, y: -136, width: 242, height: 118, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, tBox1);
  T(tBox1, 217, -110, '1. GAIN (a) & REVENUE (c)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tBox1, 217, -84, 'a: ½(20+35)×$40 = **$1,100k**', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(tBox1, 217, -62, '(Trapezoid, NOT rectangle!)', { size: 12, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(tBox1, 217, -34, 'c: (80−35)×$40 = **$1,800k**', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const tBox2 = G(tarG);
  E('rect', { x: 96, y: -4, width: 242, height: 158, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#EF4444', 'stroke-width': 2.5 }, tBox2);
  T(tBox2, 217, 22, '2. BOTH DWL TRIANGLES', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tBox2, 217, 46, 'b (Prod): ½(15)×$40 = **$300k**', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(tBox2, 217, 68, 'd (Cons): ½(20)×$40 = **$400k**', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(tBox2, 217, 94, 'Total DWL = b + d = **$700k**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  E('line', { x1: 112, y1: 108, x2: 322, y2: 108, stroke: '#334155', 'stroke-width': 1.5 }, tBox2);
  T(tBox2, 217, 134, 'CS Loss = ½(180)×40 = **$3,600k** ✓', { size: 13, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#FFE45C', font: FB });

  T(tarG, 0, 192, 'Identity Check: **a ($1,100k) + b ($300k) + c ($1,800k) + d ($400k) = $3,600k** ✓', { size: 14.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 3. Tariff vs Unauctioned Quota + 2018 US Washers ('quota')
  const qtaCmp = ibeconCompare(d.fg,
    { title: 'IMPORT TARIFF vs QUOTA', col: '#F5B731', body: '**Tariff:** area **c** goes to **domestic govt**.\n**Unauctioned Quota:** **c** becomes **quota rent** (often foreign exporters) → domestic loss **b + c + d**!' },
    { title: '2018 US WASHER TARIFFS', col: '#FF6B6B', body: '• Consumer surplus loss: **~$1.5 bn/yr**\n• Tariff revenue raised: **~$82 million**\n• Cost per job created: **~$817,000**!\nProof that **a+b+c+d** swamps **c**!' },
    { w: 720 });

  // 4. Asymmetric Forex Swings Card ('forex')
  const fxCard = ibeconCard(d.fg,
    '**ASYMMETRIC EXCHANGE-RATE SWINGS (NEVER FLIP SIGN!):**\n• Rate shifts from **1 USD = 1.35 SGD** → **1 USD = 1.26 SGD**\n• **Base USD:** ((1.26 − 1.35) / 1.35) × 100 = **−6.67%** (depreciation)\n• **Quote SGD:** ((1.35 / 1.26) − 1) × 100 = **+7.14%** (appreciation!)\n• Always write currency units beside every figure (**$200 × 1.26 = S$252**)!',
    { w: 710, size: 20.5, tab: 'FOREX ASYMMETRY', tabCol: '#0284C7', stroke: IBECON.sky, boldFill: '#FFE45C' });

  // 5. Country Z Balance of Payments Ledger ('bop')
  const bopG = G(d.fg);
  E('rect', { x: -355, y: -214, width: 710, height: 428, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, bopG);
  T(bopG, 0, -166, 'BALANCE OF PAYMENTS: CA + KA + FA + NEO = 0', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bLines = [
    ['Trade in Goods', '−$18.0 bn', '#FCA5A5'],
    ['Trade in Services', '+$12.0 bn', '#56D69B'],
    ['Net Primary Income', '−$4.0 bn', '#FCA5A5'],
    ['Net Secondary Income', '+$2.0 bn', '#56D69B'],
  ];
  bLines.forEach(([nm, val, col], i) => {
    const y = -124 + i * 38;
    T(bopG, -310, y, nm, { size: 16.5, weight: 700, fill: '#E2E8F0', font: FB });
    T(bopG, -20, y, val, { size: 17.5, weight: 800, anchor: 'end', fill: col, font: FB });
  });
  E('line', { x1: -312, y1: 12, x2: -18, y2: 12, stroke: '#475569', 'stroke-width': 2 }, bopG);
  T(bopG, -310, 44, 'Current Account (CA)', { size: 17.5, weight: 800, fill: '#FFE45C' });
  T(bopG, -20, 44, '−$8.0 bn', { size: 19, weight: 800, anchor: 'end', fill: '#FF6B6B' });

  // Right solving box
  E('rect', { x: 18, y: -136, width: 312, height: 224, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, bopG);
  T(bopG, 174, -104, 'SOLVE FINANCIAL ACCOUNT', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bopG, 174, -68, 'CA = −8.0 · KA = +1.0 · NEO = −0.5', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(bopG, 174, -34, '−8.0 + 1.0 + FA − 0.5 = 0', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const faChip = chip(bopG, 'FA = +$7.5 bn SURPLUS', { size: 18, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#FFFFFF' });
  tr(faChip, 174, 18);
  T(bopG, 174, 66, 'Reserve ADDITIONS = minus (−)\nReserve DRAWDOWNS = plus (+)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  T(bopG, 0, 168, 'A CA deficit does **NOT** unbalance the BoP — it is financed by a matching **KA + FA** surplus!', { size: 15, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  d.shot(0, { conf: 'curve', cast: { curve: { x: 240, y: 440, s: 0.98, mood: 'happy' } } })
    .shot(at('tariff1') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('tariff2') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('quota') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('forex') - 0.05, { conf: 'elast', cast: { elast: { x: 240, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('bop') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(caCmp, at('compadv') + 0.06, end('compadv') + 0.2, 780, 375);
  d.pop(tarG, at('tariff1') + 0.06, end('tariff2') + 0.2, 780, 382);
  d.pop(qtaCmp, at('quota') + 0.06, end('quota') + 0.2, 780, 375);
  d.pop(fxCard, at('forex') + 0.06, end('forex') + 0.2, 780, 375);
  d.pop(bopG, at('bop') + 0.06, end('bop') + 0.3, 780, 378);

  return t => {
    d.upd(t);
    if (t >= at('tariff1') && t <= end('tariff2') + 0.3) {
      const p1 = P(t, mid('tariff1', 0.35), 0.6, easeOut);
      op(areaA, p1); op(lblA, p1); op(areaC, p1); op(lblC, p1);
      const in2 = t >= at('tariff2') - 0.05;
      const p2 = in2 ? P(t, at('tariff2') + 0.12, 0.6, easeOut) : 0;
      op(areaB, p2); op(lblB, p2); op(areaD, p2); op(lblD, p2);
      op(tBox2, in2 ? p2 : 0.14);
    }
    if (t >= at('bop') && t <= end('bop') + 0.3) {
      op(faChip, P(t, mid('bop', 0.45), 0.45, pop));
    }
  };
});
