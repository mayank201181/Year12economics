/* Scene 3: 4.6 [HL] Marshall–Lerner Condition & The J-Curve Effect.
   Showpiece: Animated HL J-Curve Diagram (Current Account Balance vs Time, green +Surplus /
   amber -Deficit, depreciation at t0 dipping deeper into deficit then climbing into surplus)
   + Country M animated elasticity threshold bars (0.75 < 1 vs 1.45 > 1)! */
scene('jcurve', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('devon'); d.who('elast'); d.who('curve'); d.who('ms_menon'); d.who('macro');

  // 1. The HL Depreciation Puzzle ('puzzle')
  const pzG = ibeconCompare(d.fg,
    { title: 'PRICE EFFECT (INSTANT)', col: '#FF6B6B',
      body: '• Depreciation raises domestic price of every **imported unit**\n• Import spending **M** jumps immediately on locked orders\n• Pushes **(X − M) DOWN** right away!' },
    { title: 'VOLUME EFFECT (SLOWER)', col: '#34D399',
      body: '• Cheaper exports lift **Q_X ↑**\n• Pricier imports cut **Q_M ↓**\n• Pushes **(X − M) UP** — ONLY once buyers actually switch!' },
    { w: 710 });

  // 2. [HL] Marshall–Lerner Condition Vault ('mlcond')
  const mlG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, mlG);
  T(mlG, 0, -176, '[HL] THE MARSHALL–LERNER CONDITION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -250, y: -140, width: 500, height: 68, rx: 16, fill: 'rgba(52,211,153,0.16)', stroke: '#34D399', 'stroke-width': 3 }, mlG);
  T(mlG, 0, -98, '|PED_X|  +  |PED_M|  >  1', { size: 32, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const mlCases = [
    ['|PED_X| + |PED_M| > 1', 'Elastic → Volume dominates → Balance IMPROVES!', '#34D399'],
    ['|PED_X| + |PED_M| = 1', 'Unit elasticity → Trade balance stays UNCHANGED', '#38BDF8'],
    ['|PED_X| + |PED_M| < 1', 'Inelastic → Price dominates → Deficit WORSENS!', '#FF6B6B'],
  ].map(([eq, desc, col], i) => {
    const r = G(mlG); tr(r, 0, -18 + i * 68);
    E('rect', { x: -326, y: -26, width: 652, height: 54, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.4 }, r);
    T(r, -308, 6, eq, { size: 15.5, weight: 800, fill: col });
    T(r, -112, 6, desc, { size: 13.8, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });
  E('rect', { x: -326, y: 162, width: 652, height: 42, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#EF4444', 'stroke-width': 2 }, mlG);
  T(mlG, 0, 189, 'HL TRAP: ALWAYS take **absolute values** (|−0.6| + |−0.7| = 1.3 > 1, NOT −1.3)!', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 3. SHOWPIECE: Animated [HL] J-Curve Diagram ('jdraw')
  const jcG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.teal, 'stroke-width': 4 }, jcG);
  T(jcG, 0, -182, '[HL] THE J-CURVE EFFECT FOLLOWING DEPRECIATION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Surplus / Deficit shaded regions
  E('rect', { x: -248, y: -146, width: 556, height: 150, fill: 'rgba(34,197,94,0.10)' }, jcG);
  E('rect', { x: -248, y: 4, width: 556, height: 144, fill: 'rgba(249,115,22,0.10)' }, jcG);

  // Axes
  E('line', { x1: -248, y1: 152, x2: -248, y2: -150, stroke: '#F8FAFC', 'stroke-width': 3.2 }, jcG);
  E('line', { x1: -248, y1: 4, x2: 314, y2: 4, stroke: '#F8FAFC', 'stroke-width': 3.2 }, jcG);
  T(jcG, -258, -118, '+ Surplus', { size: 13.5, weight: 800, anchor: 'end', fill: '#56D69B' });
  T(jcG, -258, 9, '0', { size: 15, weight: 800, anchor: 'end', fill: '#FFFFFF' });
  T(jcG, -258, 128, '− Deficit', { size: 13.5, weight: 800, anchor: 'end', fill: '#FB923C' });
  T(jcG, 310, 26, 'Time', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Initial balance dashed line at y=58 & t0 marker at x=-190
  E('line', { x1: -248, y1: 58, x2: 296, y2: 58, stroke: '#64748B', 'stroke-width': 1.6, 'stroke-dasharray': '5 5' }, jcG);
  E('line', { x1: -190, y1: 58, x2: -190, y2: 148, stroke: '#F5B731', 'stroke-width': 2.2, 'stroke-dasharray': '4 3' }, jcG);
  T(jcG, -190, 168, 't₀ (Depreciation)', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Animated J-curve path!
  const jPath = E('path', {
    d: 'M -248 58 L -190 58 C -156 90, -138 128, -104 128 C -60 128, -12 72, 66 4 C 132 -52, 200 -98, 286 -122',
    fill: 'none', stroke: '#14B8A6', 'stroke-width': 5.5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1
  }, jcG);
  const jDot0 = E('circle', { cx: -190, cy: 58, r: 6, fill: '#F5B731' }, jcG);
  const jDotMin = E('circle', { cx: -104, cy: 128, r: 6.5, fill: '#FF6B6B' }, jcG);
  const jDotZero = E('circle', { cx: 66, cy: 4, r: 6.5, fill: '#56D69B' }, jcG);

  // Annotations
  const jAnn1 = G(jcG);
  E('rect', { x: -72, y: 84, width: 254, height: 54, rx: 10, fill: 'rgba(154,52,18,0.88)', stroke: '#FB923C', 'stroke-width': 2 }, jAnn1);
  T(jAnn1, 55, 106, 'Short Run: |PED_X| + |PED_M| < 1', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(jAnn1, 55, 126, 'Price effect dominates → CA worsens', { size: 12.8, weight: 700, anchor: 'middle', fill: '#FFEDD5', font: FB });

  const jAnn2 = G(jcG);
  E('rect', { x: 48, y: -136, width: 254, height: 54, rx: 10, fill: 'rgba(20,83,45,0.90)', stroke: '#34D399', 'stroke-width': 2 }, jAnn2);
  T(jAnn2, 175, -114, 'Long Run: |PED_X| + |PED_M| > 1', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(jAnn2, 175, -94, 'Volume effect dominates → CA improves', { size: 12.8, weight: 700, anchor: 'middle', fill: '#DCFCE7', font: FB });

  T(jcG, 0, 198, 'Vertical axis: **Current Account Balance (X − M)**   ·   Horizontal axis: **Time**', { size: 15, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 4. Short Run vs Long Run Mechanism ('srlr')
  const srG = ibeconCompare(d.fg,
    { title: 'SHORT RUN (DIP DOWN)', col: '#FB923C',
      body: '• Existing trade **contracts locked in**\n• Consumers slow to change habits\n• Firms cannot instantly switch suppliers or boost export capacity\n• **|PED_X| + |PED_M| < 1** → CA worsens' },
    { title: 'LONG RUN (CLIMB UP)', col: '#34D399',
      body: '• Old import/export contracts expire\n• Foreign buyers switch to cheaper exports\n• Local buyers substitute away from costly imports\n• **|PED_X| + |PED_M| > 1** → CA improves!' },
    { w: 710 });

  // 5. Worked Example [HL]: Country M Threshold Gauge ('workedm')
  const wmG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, wmG);
  T(wmG, 0, -176, '[HL] WORKED EXAMPLE: COUNTRY M (12% DEPRECIATION)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Threshold reference line at x = +40 (representing 1.0 on scale -240..+280 -> 0..1.85)
  const x0 = -240, scale = 280; // 1.0 -> x = 40; 0.75 -> -30; 1.45 -> +166
  E('line', { x1: x0 + scale, y1: -112, x2: x0 + scale, y2: 108, stroke: '#FFE45C', 'stroke-width': 2.6, 'stroke-dasharray': '7 5' }, wmG);
  T(wmG, x0 + scale, -122, 'M–L THRESHOLD = 1.00', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Short-run bar (6 months: 0.35 + 0.40 = 0.75)
  E('rect', { x: -246, y: -96, width: 420, height: 26, rx: 6, fill: 'rgba(13,29,26,0.96)' }, wmG);
  T(wmG, -240, -77, '6 MONTHS (SHORT RUN): |−0.35| + |−0.40| = 0.75 < 1', { size: 15, weight: 800, fill: '#FCA5A5' });
  E('rect', { x: x0, y: -62, width: 520, height: 42, rx: 10, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, wmG);
  const barSR = E('rect', { x: x0, y: -62, width: 0, height: 42, rx: 10, fill: '#EF4444' }, wmG);
  const lblSR = T(wmG, x0 + 220, -35, '0.75 → DEFICIT WORSENS!', { size: 14.5, weight: 800, fill: '#FFFFFF' });

  // Long-run bar (18 months: 0.80 + 0.65 = 1.45)
  E('rect', { x: -246, y: 12, width: 420, height: 26, rx: 6, fill: 'rgba(13,29,26,0.96)' }, wmG);
  T(wmG, -240, 31, '18 MONTHS (LONG RUN): |−0.80| + |−0.65| = 1.45 > 1', { size: 15, weight: 800, fill: '#56D69B' });
  E('rect', { x: x0, y: 46, width: 520, height: 42, rx: 10, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, wmG);
  const barLR = E('rect', { x: x0, y: 46, width: 0, height: 42, rx: 10, fill: '#22C55E' }, wmG);
  const lblLR = T(wmG, x0 + 392, 73, '1.45 → CA IMPROVES!', { size: 14.5, weight: 800, anchor: 'end', fill: '#052E16' });

  E('rect', { x: -326, y: 136, width: 652, height: 58, rx: 12, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2 }, wmG);
  T(wmG, 0, 171, 'Combining 6m (**0.75 < 1**) and 18m (**1.45 > 1**) traces the classic **J-curve**!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  // 6. Primary-Commodity Trap & Japan Yen Real-World Evaluation ('trap')
  const trG = ibeconCard(d.fg,
    '**[HL] EVALUATION: WHEN THE J-CURVE NEVER RECOVERS**\n• Primary-commodity exporters (oil, cocoa) often face inelastic exports AND essential food/fuel imports even long run (**|PED_X| + |PED_M| < 1**)\n• Devaluation permanently **worsens the deficit** + fuels domestic inflation!\n• **Real world:** Japan’s 2022–2024 Yen plunge (>155 JPY/USD) hit households with immediate food & energy import bills despite stronger export profits.',
    { w: 700, size: 21, tab: 'HL PAPER 1 / 2 EVAL', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('mlcond') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('jdraw') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('srlr') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('workedm') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('trap') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'deadpan' } } });

  d.pop(pzG, at('puzzle') + 0.06, end('puzzle') + 0.2, 780, 380);
  d.pop(mlG, at('mlcond') + 0.06, end('mlcond') + 0.2, 780, 385);
  d.pop(jcG, at('jdraw') + 0.06, end('jdraw') + 0.2, 780, 385);
  d.pop(srG, at('srlr') + 0.06, end('srlr') + 0.2, 785, 385);
  d.pop(wmG, at('workedm') + 0.06, end('workedm') + 0.2, 780, 385);
  d.pop(trG, at('trap') + 0.06, end('trap') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('mlcond') && t <= end('mlcond') + 0.3) {
      mlCases.forEach((r, i) => op(r, P(t, at('mlcond') + 0.3 + i * 0.65, 0.4, easeOut)));
    }
    if (t >= at('jdraw') && t <= end('jdraw') + 0.3) {
      const pJ = P(t, at('jdraw') + 0.3, 2.2, easeOut);
      attr(jPath, 'stroke-dashoffset', (1 - pJ).toFixed(4));
      op(jDot0, P(t, at('jdraw') + 0.35, 0.3, pop));
      op(jDotMin, P(t, mid('jdraw', 0.32), 0.35, pop));
      op(jAnn1, P(t, mid('jdraw', 0.38), 0.45, easeOut));
      op(jDotZero, P(t, mid('jdraw', 0.62), 0.35, pop));
      op(jAnn2, P(t, mid('jdraw', 0.68), 0.45, easeOut));
    }
    if (t >= at('workedm') && t <= end('workedm') + 0.3) {
      const p1 = P(t, at('workedm') + 0.35, 0.8, easeOut);
      attr(barSR, 'width', (0.75 * scale * p1).toFixed(1));
      op(lblSR, P(t, at('workedm') + 0.9, 0.35, linear));
      const p2 = P(t, mid('workedm', 0.45), 0.9, easeOut);
      attr(barLR, 'width', (1.45 * scale * p2).toFixed(1));
      op(lblLR, P(t, mid('workedm', 0.62), 0.35, linear));
    }
  };
});
