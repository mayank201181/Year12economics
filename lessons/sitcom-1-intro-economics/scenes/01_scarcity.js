/* Scene 1: 1.1 Scarcity, opportunity cost, factors of production & 9 IB Key Concepts.
   Covers finite resources vs infinite wants (what/how/for whom), Singapore ~735 km² opportunity cost,
   free goods vs economic goods (zero-priced NHS/public schools), CELL -> R-W-I-P factors & rewards,
   physical capital vs cash myth-buster, and the 9 IB Key Concepts grid + SL/HL weightings. */
scene('scarcity', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('devon'); d.who('macro');

  // 1. Basic Economic Problem ('problem')
  const probG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, probG);
  T(probG, 0, -176, 'THE BASIC ECONOMIC PROBLEM: SCARCITY', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Balance pills: Finite Resources vs Infinite Wants
  E('rect', { x: -322, y: -140, width: 292, height: 92, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#F87171', 'stroke-width': 3 }, probG);
  T(probG, -176, -104, 'FINITE RESOURCES', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(probG, -176, -72, 'Land · Labour · Capital · Enterprise', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(probG, 0, -86, 'vs', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 30, y: -140, width: 292, height: 92, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, probG);
  T(probG, 176, -104, 'INFINITE WANTS', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(probG, 176, -72, 'Unlimited human needs & desires', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  T(probG, 0, -12, 'FORCES THREE FUNDAMENTAL QUESTIONS:', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', ls: 0.6 });
  const qBoxes = [
    ['1. WHAT', 'to produce?', '(and in what quantities)', -222],
    ['2. HOW', 'to produce?', '(labour, tech & materials)', 0],
    ['3. FOR WHOM', 'to produce?', '(income distribution)', 222],
  ].map(([h, sub, note, cx]) => {
    const qg = G(probG); tr(qg, cx, 98);
    E('rect', { x: -102, y: -82, width: 204, height: 164, rx: 16, fill: 'rgba(52,211,153,0.10)', stroke: IBECON.accent, 'stroke-width': 3 }, qg);
    T(qg, 0, -40, h, { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(qg, 0, -8, sub, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(qg, 0, 32, note, { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return qg;
  });

  // 2. Showpiece: Singapore ~735 km² Opportunity Cost Selector ('opcost')
  const ocG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, ocG);
  T(ocG, 0, -178, 'OPPORTUNITY COST — SINGAPORE (~735 km²)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ocG, 0, -146, 'Reclaimed coastal plot (already state-owned — zero cash purchase price!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3 ranked options
  const opt1 = G(ocG); tr(opt1, -220, -24);
  E('rect', { x: -104, y: -86, width: 208, height: 172, rx: 16, fill: 'rgba(34,197,94,0.18)', stroke: '#22C55E', 'stroke-width': 3.5 }, opt1);
  T(opt1, 0, -50, 'CHOSEN (#1)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(opt1, 0, -12, 'Port / Changi T5', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(opt1, 0, 22, 'Deep-water terminal', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(opt1, 0, 56, 'SELECTED USE', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const opt2 = G(ocG); tr(opt2, 0, -24);
  const opt2Box = E('rect', { x: -104, y: -86, width: 208, height: 172, rx: 16, fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 4.5 }, opt2);
  T(opt2, 0, -50, 'NEXT BEST (#2)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(opt2, 0, -12, 'BTO Housing', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(opt2, 0, 22, 'Public flats for families', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(opt2, 0, 56, '= OPPORTUNITY COST', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const opt3 = G(ocG); tr(opt3, 220, -24);
  E('rect', { x: -104, y: -86, width: 208, height: 172, rx: 16, fill: 'rgba(148,163,184,0.10)', stroke: '#64748B', 'stroke-width': 2.5 }, opt3);
  T(opt3, 0, -50, 'RANKED #3', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(opt3, 0, -12, 'Coastal Eco-Park', { size: 20, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(opt3, 0, 22, 'Green nature corridor', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(opt3, 0, 56, 'NOT added to OC', { size: 15.5, weight: 800, anchor: 'middle', fill: '#94A3B8' });

  E('rect', { x: -322, y: 92, width: 644, height: 102, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: IBECON.gold, 'stroke-width': 2.5 }, ocG);
  T(ocG, 0, 132, 'Definition: **The single next best alternative foregone**', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(ocG, 0, 168, 'Never #2 + #3 combined · Real economic cost exists even with $0 cash outlay!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Free Goods vs Economic Goods Sorter ('freegood')
  const fgG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, fgG);
  T(fgG, 0, -178, 'FREE GOODS vs ECONOMIC GOODS', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left column: Free goods
  E('rect', { x: -325, y: -144, width: 298, height: 266, rx: 16, fill: 'rgba(56,189,248,0.10)', stroke: '#38BDF8', 'stroke-width': 3 }, fgG);
  T(fgG, -176, -108, 'FREE GOODS', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(fgG, -176, -80, 'Abundant · ZERO opportunity cost', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(fgG, -176, -34, '• Sunlight', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fgG, -176, 6, '• Open ocean seawater', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fgG, -176, 46, '• Ambient unpolluted air', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fgG, -176, 92, '(Clean air in polluted cities now\nuses scarce abatement resources!)', { size: 15, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Right column: Economic goods
  E('rect', { x: 27, y: -144, width: 298, height: 266, rx: 16, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 3 }, fgG);
  T(fgG, 176, -108, 'ECONOMIC GOODS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fgG, 176, -80, 'Scarce · HAS opportunity cost', { size: 16, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });
  T(fgG, 176, -36, '• Smartphones & hospital beds', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fgG, 176, 2, '• Clean piped water', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  // Animated trap highlight pill inside Economic Goods
  const nhsPill = G(fgG); tr(nhsPill, 176, 66);
  E('rect', { x: -134, y: -38, width: 268, height: 76, rx: 12, fill: '#7F1D1D', stroke: '#FCA5A5', 'stroke-width': 3 }, nhsPill);
  T(nhsPill, 0, -6, 'Public schools & NHS/polyclinics', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(nhsPill, 0, 20, '"Free at point of use" = ECONOMIC!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(fgG, 0, 174, 'Test: Does producing it consume scarce resources? **YES → Economic good!**', { size: 19, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  // 4. Showpiece: Four Factors of Production (CELL -> R-W-I-P) ('factors')
  const fopG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, fopG);
  T(fopG, 0, -178, 'FOUR FACTORS OF PRODUCTION  (CELL → R-W-I-P)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const fRows = [
    ['LAND', 'Natural resources (soil, minerals, solar)', 'RENT', '#34D399', -112],
    ['LABOUR', 'Human effort + education (human capital)', 'WAGES', '#38BDF8', -36],
    ['CAPITAL', 'Human-made physical assets (machines, ports)', 'INTEREST', '#F5B731', 40],
    ['ENTERPRISE', 'Organising factors, innovating & bearing risk', 'PROFIT', '#A78BFA', 116],
  ].map(([fac, def, rew, col, yy]) => {
    const rg = G(fopG); tr(rg, 0, yy);
    E('rect', { x: -328, y: -30, width: 656, height: 60, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -312, 7, fac, { size: 17, weight: 800, fill: col });
    T(rg, -168, 6, def, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    E('rect', { x: 214, y: -20, width: 102, height: 40, rx: 10, fill: col }, rg);
    T(rg, 265, 7, rew, { size: 16.5, weight: 800, anchor: 'middle', fill: '#0F172A' });
    return rg;
  });
  T(fopG, 0, 188, 'Factor Income Identity:  **Y = Rent + Wages + Interest + Profit**', { size: 20, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C' });

  // 5. Physical Capital vs Cash Myth-Buster ('capital' & 'capfix')
  const capG = ibeconCompare(d.fg,
    { title: '✗ FINANCIAL MONEY', col: '#FF6B6B',
      body: '• Banknotes, bank deposits & stock-market shares\n• Just a **medium of exchange**\n• Does NOT directly manufacture goods or services' },
    { title: '✓ PHYSICAL CAPITAL', col: '#56D69B',
      body: '• Human-made assets producing other goods\n• Machinery, factories, ports, software, roads\n• Factor reward = **Interest**' },
    { w: 720 });

  // 6. Showpiece: 9 IB Economics Key Concepts 3x3 Grid + SL/HL Weights ('concepts')
  const kcG = G(d.fg);
  E('rect', { x: -355, y: -232, width: 710, height: 464, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, kcG);
  T(kcG, 0, -188, 'THE 9 IB ECONOMICS KEY CONCEPTS (2S · 2C · 3E · 2I)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const kcs = [
    ['Scarcity', 'Finite resources → trade-offs', '#34D399'],
    ['Sustainability', 'Future ecological limits', '#34D399'],
    ['Choice', 'Marginal benefit vs cost', '#38BDF8'],
    ['Change', 'Shocks, tech & evolution', '#38BDF8'],
    ['Efficiency', 'Allocative & productive', '#F5B731'],
    ['Equity', 'Fairness (normative)', '#F5B731'],
    ['Economic well-being', 'Living standards beyond GDP', '#F5B731'],
    ['Interdependence', 'Mutual links across actors', '#A78BFA'],
    ['Intervention', 'State policy & failures', '#A78BFA'],
  ];
  const kcTiles = kcs.map(([title, sub, col], i) => {
    const colI = i % 3, rowI = Math.floor(i / 3);
    const x = -222 + colI * 222, y = -114 + rowI * 88;
    const tg = G(kcG); tr(tg, x, y);
    E('rect', { x: -102, y: -36, width: 204, height: 72, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, tg);
    T(tg, 0, -6, title, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(tg, 0, 18, sub, { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return tg;
  });
  // SL vs HL weight bar at bottom
  E('rect', { x: -324, y: 126, width: 648, height: 82, rx: 14, fill: 'rgba(15,23,42,0.90)', stroke: IBECON.gold, 'stroke-width': 2.5 }, kcG);
  T(kcG, 0, 158, '**SL Core:** Paper 1 (30%) · Paper 2 (40%) · IA (30%)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(kcG, 0, 188, '**HL:** Paper 1 (20%) · Paper 2 (30%) · Paper 3 Quant (30%) · IA (20%)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('opcost') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('freegood') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('factors') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('capital') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('capfix') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('concepts') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(probG, at('problem') + 0.06, end('problem') + 0.2, 780, 385);
  d.pop(ocG, at('opcost') + 0.06, end('opcost') + 0.2, 780, 385);
  d.pop(fgG, at('freegood') + 0.06, end('freegood') + 0.2, 780, 385);
  d.pop(fopG, at('factors') + 0.06, end('factors') + 0.2, 780, 385);
  d.pop(capG, at('capital') + 0.06, end('capfix') + 0.2, 780, 385);
  d.pop(kcG, at('concepts') + 0.06, end('concepts') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('problem') && t <= end('problem') + 0.3) {
      qBoxes.forEach((qg, i) => op(qg, P(t, at('problem') + 0.4 + i * 0.45, 0.4, pop)));
    }
    if (t >= at('opcost') && t <= end('opcost') + 0.3) {
      const pulse = 3.5 + 2.5 * wave(t, 1.1);
      attr(opt2Box, 'stroke-width', pulse);
    }
    if (t >= at('freegood') && t <= end('freegood') + 0.3) {
      const p = P(t, mid('freegood', 0.22), 0.45, pop);
      op(nhsPill, clamp(p * 2));
      tr(nhsPill, 176, 66, Math.max(0.01, 0.72 + 0.28 * p));
    }
    if (t >= at('factors') && t <= end('factors') + 0.3) {
      fRows.forEach((rg, i) => op(rg, P(t, at('factors') + 0.25 + i * 0.65, 0.4, pop)));
    }
    if (t >= at('concepts') && t <= end('concepts') + 0.4) {
      kcTiles.forEach((tg, i) => op(tg, P(t, at('concepts') + 0.15 + i * 0.22, 0.35, pop)));
    }
  };
});
