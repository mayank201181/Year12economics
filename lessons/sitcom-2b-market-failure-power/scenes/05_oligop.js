/* Scene 5: 2.11 Monopolistic Competition, Oligopoly & Game Theory [HL].
   Monopolistic Comp. assumptions -> Exact Analytic LR Tangency Diagram (D=AR tangent to downward
   flank of AC at q=20 directly above MC=MR, showing Excess Capacity Qmc < QminAC) ->
   Oligopoly pillars & CRn -> Supermarket CR4 Merger Animation (80% -> 87%) ->
   Collusive vs Non-Collusive -> Showpiece 2x2 SkyJet vs PacificAir Prisoner's Dilemma Matrix
   with flashing best-response underlines locking unique Nash Equilibrium ($55m, $55m) -> Regulators. */
scene('oligop', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  // Exact analytic Monopolistic Comp LR curves:
  // AC(q)=0.04q^2 - 1.6q + 40 + 250/q (min at q=25, AC=35); MC(q)=0.12q^2 - 3.2q + 40
  // Tangent D=AR at q=20 (downward flank!): P(q) = 49 - 0.625q; MR(q) = 49 - 1.25q -> MR(20)=MC(20)=24!
  const acF = q => 0.04 * q * q - 1.6 * q + 40 + 250 / q;
  const mcF = q => 0.12 * q * q - 3.2 * q + 40;
  const pathFn = (fn, q0, q1, step, sx, sy) => {
    const pts = [];
    for (let q = q0; q <= q1 + 0.01; q += step) pts.push([sx(q), sy(fn(q))]);
    return openPath(pts);
  };

  // 1. Monopolistic Competition Assumptions ('moncomp')
  const mcIntro = ibeconCard(d.fg,
    '**MONOPOLISTIC COMPETITION (Cafés · Salons · Restaurants):**\n• **Many firms** + **low barriers to entry/exit**\n• **Product differentiation** (branding, flavour, location, décor)\n• Downward-sloping, **relatively price-elastic D = AR** + heavy **non-price competition**!',
    { w: 700, size: 23.5, tab: '2.11 MONOPOLISTIC COMP. [HL]', tabCol: '#047857', stroke: IBECON.accent, boldFill: '#FFE45C' });

  // 2. Exact Analytic Monopolistic Competition Long-Run Tangency ('mclr')
  const mcG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, mcG);
  T(mcG, 0, -182, 'MONOPOLISTIC COMP. LR: TANGENCY & EXCESS CAPACITY', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const sx = q => -284 + q * 8.4, sy = p => 118 - p * 3.8;
  E('line', { x1: -284, y1: 118, x2: 32, y2: 118, stroke: '#F8FAFC', 'stroke-width': 3 }, mcG);
  E('line', { x1: -284, y1: 118, x2: -284, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3 }, mcG);
  const ylMc = G(mcG); tr(ylMc, -328, 0, 1, -90);
  T(ylMc, 0, 0, 'Price, Costs, Rev ($)', { size: 15, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Curves: AC, MC, tangent D=49-0.625q (q=0..36), MR=49-1.25q (q=0..35)
  E('path', { d: pathFn(acF, 9, 34, 1, sx, sy), fill: 'none', stroke: '#34D399', 'stroke-width': 3.6 }, mcG);
  T(mcG, sx(34) + 5, sy(acF(34)), 'AC', { size: 14, weight: 800, fill: '#56D69B' });
  E('path', { d: pathFn(mcF, 7, 32, 1, sx, sy), fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.6 }, mcG);
  T(mcG, sx(32) - 4, sy(mcF(32)) - 10, 'MC', { size: 14, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  E('line', { x1: sx(0), y1: sy(49), x2: sx(36), y2: sy(26.5), stroke: '#38BDF8', 'stroke-width': 3.8 }, mcG);
  T(mcG, sx(36), sy(26.5) - 10, 'D=AR', { size: 13, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  E('line', { x1: sx(0), y1: sy(49), x2: sx(35), y2: sy(5.25), stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, mcG);
  T(mcG, sx(33), sy(8), 'MR', { size: 13, weight: 800, anchor: 'end', fill: '#C4B5FD' });

  // Exact tangency at (20, 36.5), MC=MR at (20, 24), min AC at (25, 35)
  E('line', { x1: sx(20), y1: sy(36.5), x2: sx(20), y2: 118, stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, mcG);
  E('line', { x1: -284, y1: sy(36.5), x2: sx(20), y2: sy(36.5), stroke: '#FFE45C', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, mcG);
  E('line', { x1: sx(25), y1: sy(35), x2: sx(25), y2: 118, stroke: '#56D69B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, mcG);
  E('circle', { cx: sx(20), cy: sy(36.5), r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, mcG);
  E('circle', { cx: sx(20), cy: sy(24), r: 5.5, fill: '#FF6B6B' }, mcG);
  E('circle', { cx: sx(25), cy: sy(35), r: 5.5, fill: '#56D69B' }, mcG);
  T(mcG, sx(20) - 5, 138, 'Qₘc', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(mcG, sx(25) + 5, 138, 'Qₒₚₜ', { size: 13.5, weight: 800, anchor: 'start', fill: '#56D69B' });
  T(mcG, -290, sy(36.5) + 5, 'P=AC', { size: 12.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // Excess capacity bracket
  const exBr = G(mcG);
  E('line', { x1: sx(20), y1: 154, x2: sx(25), y2: 154, stroke: '#F59E0B', 'stroke-width': 4 }, exBr);
  T(exBr, (sx(20) + sx(25)) / 2, 174, 'Excess Capacity', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  // Right summary card
  E('rect', { x: 54, y: -136, width: 280, height: 294, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#34D399', 'stroke-width': 2.5 }, mcG);
  T(mcG, 194, -102, 'LONG-RUN VERDICT', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mcG, 194, -64, '• Normal profit only (P = AC)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(mcG, 194, -30, '• Tangency on DOWNWARD', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(mcG, 194, -8, '  flank of AC (above MC = MR)!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(mcG, 194, 30, '✗ Allocative (P > MC)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(mcG, 194, 58, '✗ Productive (Excess Capacity)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(mcG, 194, 102, '✓ Trade-off: Consumer Variety!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Oligopoly Pillars & CRn ('oligdef')
  const olDef = ibeconCard(d.fg,
    '**OLIGOPOLY (Boeing/Airbus · Telecoms · Supermarkets):**\n• **Few dominant firms** + **high barriers** + **mutual interdependence**\n• **n-Firm Concentration Ratio:** CRₙ = (Top n firms’ sales ÷ Industry sales) × 100%\n• **CR₃** or **CR₄ > 60%** signals strong oligopoly power!',
    { w: 700, size: 23, tab: '2.11 OLIGOPOLY & CRₙ [HL]', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#FFE45C' });

  // 4. Supermarket CR4 Merger Worked Example ('crmath')
  const crG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, crG);
  T(crG, 0, -174, 'WORKED EXAMPLE: SUPERMARKET CR₄ MERGER CHECK [HL]', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(crG, 0, -140, 'Total Industry Sales = $20 bn  ·  Top 5: $6.0, $4.4, $3.2, $2.4, $1.4 bn', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Pre-merger bar (total width 600 = 100%, 6px per 1%)
  T(crG, -300, -96, 'PRE-MERGER SHARES  →  CR₄ = 30 + 22 + 16 + 12 = 80%', { size: 17, weight: 800, fill: '#7DD3FC' });
  const drawStack = (y, segs) => {
    let x = -300;
    const g = G(crG);
    segs.forEach(([pct, col, lbl]) => {
      const w = pct * 6;
      E('rect', { x, y, width: w - 2, height: 52, rx: 6, fill: col }, g);
      if (w >= 40) T(g, x + w / 2 - 1, y + 32, lbl, { size: 14, weight: 800, anchor: 'middle', fill: '#0F172A' });
      x += w;
    });
    return g;
  };
  drawStack(-80, [[30, '#38BDF8', 'F1 30%'], [22, '#34D399', 'F2 22%'], [16, '#F5B731', 'F3 16%'], [12, '#A78BFA', 'F4 12%'], [7, '#FB923C', '7%'], [13, '#475569', 'Rest']]);

  const postStack = G(crG);
  T(postStack, -300, 14, 'POST-MERGER (F4 + F5 = 19%)  →  CR₄ = 30 + 22 + 19 + 16 = 87%!', { size: 17, weight: 800, fill: '#FCA5A5' });
  const psBars = drawStack(30, [[30, '#38BDF8', 'F1 30%'], [22, '#34D399', 'F2 22%'], [19, '#EF4444', 'F4+5 19%'], [16, '#F5B731', 'F3 16%'], [13, '#475569', 'Rest']]);
  postStack.appendChild(psBars);
  E('rect', { x: -300, y: 112, width: 600, height: 68, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, postStack);
  T(postStack, 0, 152, 'CR₄ jumps **80% → 87%** → Regulators block merger or require divestments!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 5. Collusive vs Non-Collusive Oligopoly ('collude')
  const colG = ibeconCompare(d.fg,
    { title: 'COLLUSIVE OLIGOPOLY', col: '#F59E0B', body: 'Act like a shared monopoly!\n• **Formal Cartels** (OPEC+ quotas)\n• **Tacit Collusion** (price leadership)' },
    { title: 'NON-COLLUSIVE OLIGOPOLY', col: '#38BDF8', body: 'Compete without fixing prices:\n• Fear destructive **price wars**\n• **Price rigidity** + **non-price** ads/R&D' },
    { w: 710 });

  // 6. Showpiece: 2x2 SkyJet vs PacificAir Prisoner's Dilemma Matrix ('game' & 'nash')
  const gameG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, gameG);
  const gameTitle = T(gameG, 0, -182, 'GAME THEORY: PRISONER’S DILEMMA ($ MILLION) [HL]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Headers
  T(gameG, 65, -142, 'PACIFICAIR  (2nd payoff, gold)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gameG, -42, -112, 'High Fare', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(gameG, 172, -112, 'Discount Fare', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  const skyLbl = G(gameG); tr(skyLbl, -286, 10, 1, -90);
  T(skyLbl, 0, 0, 'SKYJET (1st payoff, cyan)', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(gameG, -206, -34, 'High\nFare', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(gameG, -206, 86, 'Discount\nFare', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  // 4 Payoff cells: col1 x=-148..64 (cx=-42), col2 x=66..278 (cx=172); row1 y=-96..16 (cy=-40), row2 y=24..136 (cy=80)
  const mkCell = (x, y, a, b, note, fill, stroke) => {
    const cg = G(gameG);
    E('rect', { x, y, width: 204, height: 112, rx: 12, fill, stroke, 'stroke-width': 2.8 }, cg);
    T(cg, x + 70, y + 54, a, { size: 28, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
    T(cg, x + 102, y + 54, ',', { size: 26, weight: 800, anchor: 'middle', fill: '#94A3B8' });
    T(cg, x + 138, y + 54, b, { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(cg, x + 102, y + 90, note, { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return cg;
  };
  const cHH = mkCell(-144, -96, '90', '90', 'Collusive Opt. ($180m)', 'rgba(52,211,153,0.14)', '#34D399');
  const cHD = mkCell(70, -96, '40', '115', 'PacificAir cheats', 'rgba(255,255,255,0.05)', '#64748B');
  const cDH = mkCell(-144, 24, '115', '40', 'SkyJet cheats', 'rgba(255,255,255,0.05)', '#64748B');
  const cDD = mkCell(70, 24, '55', '55', 'NASH EQ. ★ ($110m)', 'rgba(245,158,11,0.22)', '#F5B731');

  // Best-response underlines (flashing during 'nash')
  const ulSky = G(gameG);
  E('line', { x1: -102, y1: 86, x2: -46, y2: 86, stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, ulSky); // 115 in Col 1
  E('line', { x1: 114, y1: 86, x2: 166, y2: 86, stroke: '#38BDF8', 'stroke-width': 5, 'stroke-linecap': 'round' }, ulSky);  // 55 in Col 2

  const ulPac = G(gameG);
  E('line', { x1: 178, y1: -34, x2: 238, y2: -34, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, ulPac); // 115 in Row 1
  E('line', { x1: 184, y1: 86, x2: 232, y2: 86, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, ulPac);   // 55 in Row 2

  const nashNote = T(gameG, 0, 178, 'Dominant = **Discount** → **($55m, $55m)** (−$70m vs collusion; **tit-for-tat** curbs cheating!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 7. Competition Regulators ('reg')
  const regG = ibeconSteps(d.fg, 'REGULATING MARKET POWER (CCCS · CMA · EU · FTC/DOJ)', [
    ['CARTEL FINES', 'Heavy fines on **price-fixing** & abuse'],
    ['LENIENCY', '**Whistleblowers** break cartel trust'],
    ['MERGERS', 'Block mergers pushing **CR₄** too high'],
    ['PRICE CAPS', '**RPI − X** caps + deregulation'],
  ], { w: 710, stroke: IBECON.accent });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('mclr') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('oligdef') - 0.05, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('crmath') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('collude') - 0.05, { conf: 'macro', cast: { macro: { x: 235, y: 445, s: 1.0, mood: 'neutral' } } })
    .shot(at('game') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('nash') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('reg') - 0.05, { conf: 'macro', cast: { macro: { x: 235, y: 445, s: 1.0, mood: 'happy' } } });

  d.pop(mcIntro, at('moncomp') + 0.06, end('moncomp') + 0.2, 780, 380);
  d.pop(mcG, at('mclr') + 0.06, end('mclr') + 0.2, 780, 385);
  d.pop(olDef, at('oligdef') + 0.06, end('oligdef') + 0.2, 780, 380);
  d.pop(crG, at('crmath') + 0.06, end('crmath') + 0.2, 780, 385);
  d.pop(colG, at('collude') + 0.06, end('collude') + 0.2, 785, 385);
  d.pop(gameG, at('game') + 0.06, end('nash') + 0.2, 780, 385);
  d.pop(regG, at('reg') + 0.06, end('reg') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('mclr') && t <= end('mclr') + 0.3) {
      op(exBr, P(t, mid('mclr', 0.55), 0.5, pop));
    }
    if (t >= at('crmath') && t <= end('crmath') + 0.3) {
      op(postStack, P(t, mid('crmath', 0.48), 0.6, easeOut));
    }
    if (t >= at('game') && t <= end('nash') + 0.3) {
      const inNash = t >= at('nash') - 0.05;
      setText(gameTitle, inNash ? 'UNIQUE NASH EQUILIBRIUM: BOTH CUT PRICE! [HL]' : 'GAME THEORY: PRISONER’S DILEMMA ($ MILLION) [HL]');
      op(cHH, P(t, mid('game', 0.25), 0.35, pop));
      op(cHD, P(t, mid('game', 0.45), 0.35, pop));
      op(cDH, P(t, mid('game', 0.62), 0.35, pop));
      op(cDD, P(t, mid('game', 0.78), 0.35, pop));
      op(ulSky, inNash ? P(t, at('nash') + 0.15, 0.45, easeOut) : 0);
      op(ulPac, inNash ? P(t, mid('nash', 0.32), 0.45, easeOut) : 0);
      op(nashNote, inNash ? P(t, mid('nash', 0.5), 0.4, linear) : 0);
    }
    if (t >= at('reg') && t <= end('reg') + 0.4) {
      regG.step(1 + 3.5 * P(t, at('reg') + 0.1, end('reg') - at('reg') - 0.6, linear));
    }
  };
});
