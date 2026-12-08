/* Scene 1: 4.1 Gains from Trade, Absolute & Comparative Advantage [HL].
   Showpiece: Animated Two-Country Linear PPCs (Vietnam vs Japan: Coffee vs Robotics) with
   opportunity-cost slopes and dashed green Trading Possibilities lines pushing both nations
   strictly OUTSIDE their domestic PPCs at ToT 1R = 1.5C! */
scene('trade', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('devon'); d.who('macro');

  // 1. Core Benefits of Free International Trade ('benefits')
  const benG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, benG);
  T(benG, 0, -178, '4.1 CORE BENEFITS OF FREE INTERNATIONAL TRADE (SL & HL)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const benRows = [
    ['Lower Prices & Choice', 'Global competition breaks local monopoly power; wider variety', '#38BDF8'],
    ['Economies of Scale', 'Slide down LRAC in global markets (Singapore, Switzerland, NZ)', '#34D399'],
    ['Resource Allocation', 'Channel land, labour & capital into relatively productive sectors', '#F5B731'],
    ['Inputs & Tech Transfer', 'Access raw materials, capital goods & embedded R&D', '#A78BFA'],
    ['Export-Led Growth', 'Higher (X − M) boosts AD; capital & innovation shift LRAS right', '#56D69B'],
  ].map(([hd, bd, col], i) => {
    const r = G(benG); tr(r, 0, -118 + i * 70);
    E('rect', { x: -326, y: -26, width: 652, height: 56, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, r);
    E('rect', { x: -314, y: -14, width: 178, height: 32, rx: 8, fill: 'rgba(255,255,255,0.06)' }, r);
    T(r, -225, 7, hd, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(r, -122, 6, bd, { size: 13.5, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 2. Absolute vs Comparative Advantage [HL] ('absvscomp')
  const acG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, acG);
  T(acG, 0, -178, '[HL] ABSOLUTE vs COMPARATIVE ADVANTAGE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Absolute
  E('rect', { x: -334, y: -144, width: 322, height: 220, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, acG);
  T(acG, -173, -110, 'ABSOLUTE ADVANTAGE', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(acG, -173, -82, 'Adam Smith (1776)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(acG, -173, -44, 'Produces MORE output', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(acG, -173, -18, 'using identical resources', { size: 15, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: -310, y: 8, width: 274, height: 48, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2 }, acG);
  T(acG, -173, 38, 'Linear PPC → Bigger Intercept', { size: 14.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // Right: Comparative
  E('rect', { x: 12, y: -144, width: 322, height: 220, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, acG);
  T(acG, 173, -110, 'COMPARATIVE ADVANTAGE [HL]', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(acG, 173, -82, 'David Ricardo (1817)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(acG, 173, -44, 'Produces at LOWER', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(acG, 173, -18, 'OPPORTUNITY COST', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: 36, y: 8, width: 274, height: 48, rx: 10, fill: 'rgba(52,211,153,0.18)', stroke: '#34D399', 'stroke-width': 2 }, acG);
  T(acG, 173, 38, 'Linear PPC → Flatter/Steeper Slope', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom O-O-T Rule strip
  const ootBox = G(acG);
  E('rect', { x: -334, y: 94, width: 668, height: 104, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.5 }, ootBox);
  T(ootBox, 0, 126, 'MNEMONIC  O-O-T:  Output Table → OC of X = Other ÷ This (Max Y ÷ Max X)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(ootBox, 0, 156, 'Input Table (labour hours per unit) → Flip to This ÷ Other!', { size: 14.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(ootBox, 0, 182, 'Parallel linear PPCs (equal slopes / equal OCs) → **ZERO** gains from trade!', { size: 14.8, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });

  // 3 & 4. SHOWPIECE: Two-Country Linear PPCs (Vietnam vs Japan) + Dashed Green ToT Lines ('vietjapan' .. 'totrange')
  const ppcG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, ppcG);
  const ppcTitle = T(ppcG, 0, -184, '[HL] LINEAR PPCs: VIETNAM vs JAPAN (COFFEE & ROBOTICS)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Plot: Vietnam (120 Coffee, 60 Robotics; ToT max 80 Robotics)
  E('rect', { x: -336, y: -156, width: 326, height: 256, rx: 14, fill: 'rgba(15,23,42,0.90)', stroke: '#F59E0B', 'stroke-width': 2.2 }, ppcG);
  T(ppcG, -173, -130, 'VIETNAM  (OC: 1R = 2C · 1C = 0.5R)', { size: 14, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  // Axes origin (-286, 62), y-top -106 (120C -> -90), x-right -32 (60R -> -136, 80R -> -86)
  E('line', { x1: -286, y1: 62, x2: -32, y2: 62, stroke: '#F8FAFC', 'stroke-width': 2.6 }, ppcG);
  E('line', { x1: -286, y1: 62, x2: -286, y2: -108, stroke: '#F8FAFC', 'stroke-width': 2.6 }, ppcG);
  T(ppcG, -294, -84, '120', { size: 13.5, weight: 800, anchor: 'end', fill: '#FDE68A' });
  T(ppcG, -294, -102, 'Coffee', { size: 12, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(ppcG, -136, 82, '60', { size: 13.5, weight: 800, anchor: 'middle', fill: '#F59E0B' });
  T(ppcG, -26, 82, 'Rob.', { size: 12, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  // Vietnam PPC line: (-286,-88) to (-136,62)
  E('line', { x1: -286, y1: -88, x2: -136, y2: 62, stroke: '#F59E0B', 'stroke-width': 4 }, ppcG);
  T(ppcG, -242, 34, 'PPC_VN', { size: 12.5, weight: 800, fill: '#F59E0B' });
  // Vietnam Trading Possibilities line (1R = 1.5C -> max 80R at x=-86)
  const vnTot = G(ppcG);
  E('line', { x1: -286, y1: -88, x2: -86, y2: 62, stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '7 4' }, vnTot);
  T(vnTot, -86, 82, '80', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('circle', { cx: -186, cy: -13, r: 6.5, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, vnTot);
  T(vnTot, -172, -20, 'Trade point', { size: 12.5, weight: 800, fill: '#56D69B', font: FB });
  T(vnTot, -172, -5, '(outside PPC!)', { size: 11.5, weight: 700, fill: '#A7F3D0', font: FB });

  // Right Plot: Japan (100 Coffee, 100 Robotics; ToT max 150 Coffee)
  E('rect', { x: 10, y: -156, width: 326, height: 256, rx: 14, fill: 'rgba(15,23,42,0.90)', stroke: '#38BDF8', 'stroke-width': 2.2 }, ppcG);
  T(ppcG, 173, -130, 'JAPAN  (OC: 1R = 1C · 1C = 1R)', { size: 14, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  // Axes origin (64, 62), y-top -108 (100C -> -38, 150C -> -88), x-right 312 (100R -> 264)
  E('line', { x1: 64, y1: 62, x2: 312, y2: 62, stroke: '#F8FAFC', 'stroke-width': 2.6 }, ppcG);
  E('line', { x1: 64, y1: 62, x2: 64, y2: -108, stroke: '#F8FAFC', 'stroke-width': 2.6 }, ppcG);
  T(ppcG, 56, -34, '100', { size: 13.5, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  T(ppcG, 56, -102, 'Coffee', { size: 12, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  T(ppcG, 264, 82, '100', { size: 13.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(ppcG, 314, 82, 'Rob.', { size: 12, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  // Japan PPC line: (64,-38) to (264,62)
  E('line', { x1: 64, y1: -38, x2: 264, y2: 62, stroke: '#38BDF8', 'stroke-width': 4 }, ppcG);
  T(ppcG, 108, 34, 'PPC_JP', { size: 13, weight: 800, fill: '#38BDF8' });
  // Japan Trading Possibilities line (1R = 1.5C -> max 150C at y=-88)
  const jpTot = G(ppcG);
  E('line', { x1: 64, y1: -88, x2: 264, y2: 62, stroke: '#56D69B', 'stroke-width': 3.5, 'stroke-dasharray': '7 4' }, jpTot);
  T(jpTot, 56, -84, '150', { size: 13.5, weight: 800, anchor: 'end', fill: '#56D69B' });
  E('circle', { cx: 164, cy: -13, r: 6.5, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, jpTot);
  T(jpTot, 174, -22, 'Trade point', { size: 12.5, weight: 800, fill: '#56D69B', font: FB });
  T(jpTot, 174, -7, '(outside PPC!)', { size: 11.5, weight: 700, fill: '#A7F3D0', font: FB });

  // Bottom bar inside ppcG switching from OC table ('vietjapan') to ToT Bounds ('totrange')
  const ocBar = G(ppcG);
  E('rect', { x: -336, y: 114, width: 672, height: 94, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F5B731', 'stroke-width': 2.2 }, ocBar);
  T(ocBar, 0, 146, '1 Robotics OC: Vietnam 120 ÷ 60 = **2C**  vs  Japan 100 ÷ 100 = **1C** → **Japan exports Robotics!**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#7DD3FC', font: FB });
  T(ocBar, 0, 180, '1 Coffee OC: Vietnam 60 ÷ 120 = **0.5R**  vs  Japan 100 ÷ 100 = **1R** → **Vietnam exports Coffee!**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FDE68A', font: FB });

  const totBar = G(ppcG);
  E('rect', { x: -336, y: 114, width: 672, height: 94, rx: 14, fill: 'rgba(20,83,45,0.45)', stroke: '#56D69B', 'stroke-width': 2.5 }, totBar);
  T(totBar, 0, 146, 'MUTUALLY BENEFICIAL TERMS OF TRADE:  **1 < P < 2**  tonnes coffee per robotics', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(totBar, 0, 180, 'At **1R = 1.5C** (dashed green), Vietnam reaches **80R** & Japan **150C** — **BOTH outside PPC!**', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  // 5. Worked Example 2: Absolute Advantage in BOTH goods ('bothabs')
  const bothG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, bothG);
  T(bothG, 0, -176, '[HL] ABSOLUTE LEADER IN BOTH GOODS STILL GAINS!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Table header + 2 rows
  E('rect', { x: -328, y: -140, width: 656, height: 46, rx: 10, fill: 'rgba(56,189,248,0.22)' }, bothG);
  [['Country', -240], ['Max Laptops', -95], ['Max Drones', 48], ['OC of 1 Drone', 216]].forEach(([tx, xx]) => {
    T(bothG, xx, -110, tx, { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  });
  E('rect', { x: -328, y: -84, width: 656, height: 54, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2 }, bothG);
  T(bothG, -240, -51, 'Country X (Abs. BOTH)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bothG, -95, -51, '160', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bothG, 48, -51, '80', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bothG, 216, -51, '160 ÷ 80 = 2 Laptops', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -328, y: -20, width: 656, height: 54, rx: 10, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2 }, bothG);
  T(bothG, -240, 13, 'Country Y', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(bothG, -95, 13, '60', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(bothG, 48, 13, '60', { size: 18, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(bothG, 216, 13, '60 ÷ 60 = 1 Laptop ★', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const bothRes = G(bothG);
  E('rect', { x: -328, y: 54, width: 656, height: 136, rx: 14, fill: 'rgba(20,83,45,0.40)', stroke: '#56D69B', 'stroke-width': 2.5 }, bothRes);
  T(bothRes, 0, 88, 'Country Y has lower drone OC (**1 < 2**) → **Y exports Drones** · **X exports Laptops** (0.5 < 1)!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(bothRes, 0, 124, 'At **ToT: 1 Drone = 1.5 Laptops** (strictly inside **1 < P < 2**):', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#56D69B', font: FB });
  T(bothRes, 0, 158, 'X buys drones for **1.5L** instead of **2L** · Y sells drones for **1.5L** instead of **1L** — BOTH WIN!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 6. Real-World Limitations of Comparative Advantage [HL] ('limits')
  const limG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, limG);
  T(limG, 0, -178, '[HL] REAL-WORLD LIMITATIONS OF COMPARATIVE ADVANTAGE', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const limRows = [
    ['Transport Costs', 'Freight, insurance & cold-chain logistics erase small OC gaps', '#38BDF8'],
    ['Increasing OC', 'Real bowed-out (concave) PPCs lead to partial specialisation', '#F59E0B'],
    ['Commodity Traps', 'Over-reliance on Zambia copper / Ghana cocoa (volatile, YED < 1)', '#FF6B6B'],
    ['Dynamic Advantage', 'Not static — South Korea shifted from textiles to semiconductors!', '#34D399'],
    ['Carbon Externalities', 'Long-distance shipping & extraction create unpriced pollution', '#A78BFA'],
  ].map(([hd, bd, col], i) => {
    const r = G(limG); tr(r, 0, -118 + i * 70);
    E('rect', { x: -326, y: -26, width: 652, height: 56, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, r);
    E('rect', { x: -314, y: -14, width: 178, height: 32, rx: 8, fill: 'rgba(255,255,255,0.06)' }, r);
    T(r, -225, 7, hd, { size: 14, weight: 800, anchor: 'middle', fill: col });
    T(r, -122, 6, bd, { size: 13.3, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 7. Singapore Real-World Case ('sgcase')
  const sgCard = ibeconCard(d.fg,
    '**SINGAPORE · SMALL OPEN ECONOMY STRATEGY**\n• Nearly **0% tariffs** across almost all imports\n• **27+ Free Trade Agreements** including **ASEAN (AFTA)** & **RCEP** (world\'s largest FTA by GDP)\n• Turns global **economies of scale** into a premier **entrepot logistics hub**!',
    { w: 710, size: 22.5, tab: 'REAL-WORLD CASE', tabCol: '#047857', stroke: IBECON.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('absvscomp') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('vietjapan') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('totrange') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('bothabs') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('limits') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('sgcase') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(benG, at('benefits') + 0.06, end('benefits') + 0.2, 780, 385);
  d.pop(acG, at('absvscomp') + 0.06, end('absvscomp') + 0.2, 780, 385);
  d.pop(ppcG, at('vietjapan') + 0.06, end('totrange') + 0.2, 785, 385);
  d.pop(bothG, at('bothabs') + 0.06, end('bothabs') + 0.2, 780, 385);
  d.pop(limG, at('limits') + 0.06, end('limits') + 0.2, 785, 385);
  d.pop(sgCard, at('sgcase') + 0.06, end('sgcase') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('benefits') && t <= end('benefits') + 0.3) {
      benRows.forEach((r, i) => op(r, P(t, at('benefits') + 0.15 + i * 0.5, 0.35, easeOut)));
    }
    if (t >= at('absvscomp') && t <= end('absvscomp') + 0.3) {
      op(ootBox, P(t, mid('absvscomp', 0.48), 0.45, pop));
    }
    if (t >= at('vietjapan') && t <= end('totrange') + 0.3) {
      const inTot = t >= at('totrange') - 0.05;
      const pTot = inTot ? P(t, at('totrange') + 0.25, 0.75, easeOut) : 0;
      op(vnTot, pTot);
      op(jpTot, pTot);
      op(ocBar, inTot ? 0 : P(t, mid('vietjapan', 0.35), 0.4, easeOut));
      op(totBar, inTot ? P(t, at('totrange') + 0.15, 0.4, easeOut) : 0);
      setText(ppcTitle, inTot ? '[HL] TRADING OUTSIDE BOTH PPCs AT ToT 1R = 1.5C' : '[HL] LINEAR PPCs: VIETNAM vs JAPAN (COFFEE & ROBOTICS)');
    }
    if (t >= at('bothabs') && t <= end('bothabs') + 0.3) {
      op(bothRes, P(t, mid('bothabs', 0.38), 0.45, pop));
    }
    if (t >= at('limits') && t <= end('limits') + 0.3) {
      limRows.forEach((r, i) => op(r, P(t, at('limits') + 0.15 + i * 0.5, 0.35, easeOut)));
    }
  };
});
