/* Scene 6: 3.5–3.7 Policy evaluation & Paper 1 synthesis.
   4-Clash Market-Based vs Interventionist Grid -> Side-by-side Trade-offs -> Stagflation Dilemma
   mini-diagram -> Showpiece: Business-Cycle Policy Selector Matrix -> Real-world hybrids (Denmark
   Flexicurity + Singapore MAS S$NEER & SkillsFuture) -> Paper 1 Part (b) 15-Mark Examiner Blueprint. */
scene('eval', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('macro'); d.who('curve'); d.who('devon');

  // 1. Four Supply-Side Evaluation Clashes ('clash')
  const clG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, clG);
  T(clG, 0, -168, 'PAPER 1 PART (b): 4 SUPPLY-SIDE EVALUATION CLASHES', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const clashes = [
    [-168, -68, '1. FISCAL BUDGET COST', 'Market-based saves cash (except tax cuts)\nInterventionist raises debt & opp. cost', '#38BDF8'],
    [168, -68, '2. TIME LAGS (5–15 YRS)', 'Education & rail take years to lift LRAS\n— yet boost short-run AD right away!', '#34D399'],
    [-168, 92, '3. EQUITY & GINI', 'Cutting min. wages/welfare widens Gini\nPublic education & training aid equity', '#F5B731'],
    [168, 92, '4. MARKET vs GOVT FAILURE', 'Deregulation risks pollution / monopoly\nSubsidies risk "picking losers" & lobbying', '#A78BFA'],
  ];
  clashes.forEach(([x, y, hd, bd, col]) => {
    E('rect', { x: x - 158, y: y - 66, width: 316, height: 132, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, clG);
    T(clG, x, y - 30, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(clG, x, y + 8 + k * 28, ln, { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
  });

  // 2. Market-Based vs Interventionist Trade-offs ('tradeoffs')
  const trCmp = ibeconCompare(d.fg,
    { title: 'MARKET-BASED', col: IBECON.bad, body: '• Low upfront outlay (privatisation raises cash)\n• **Wider Gini inequality** & working poverty\n• **Pollution / safety / natural monopoly** risks\n• **Zero boost in deep Keynesian slump**!' },
    { title: 'INTERVENTIONIST', col: IBECON.good, body: '• **Pro-equity**: lifts human capital & skills\n• Boosts **AD immediately** during a slump\n• **High fiscal cost** & debt-servicing burden\n• Risk of **government failure** ("picking losers")' },
    { w: 720 });

  // 3. Cost-Push Stagflation Dilemma ('stag')
  const stG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, stG);
  T(stG, 0, -174, 'THE STAGFLATION DILEMMA: DEMAND-SIDE CANNOT FIX BOTH!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left diagram: SRAS1 -> SRAS2 left (origin -265, 124)
  E('line', { x1: -265, y1: 124, x2: 32, y2: 124, stroke: '#F8FAFC', 'stroke-width': 3.2 }, stG);
  E('line', { x1: -265, y1: 124, x2: -265, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3.2 }, stG);
  T(stG, -116, 166, 'Real GDP (Y)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const ylSt = G(stG); tr(ylSt, -318, 2, 1, -90);
  T(ylSt, 0, 0, 'Average Price Level (PL)', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // AD & SRAS1 crossing at (-120, 4)
  E('line', { x1: -236, y1: -88, x2: 4, y2: 100, stroke: '#38BDF8', 'stroke-width': 3.6 }, stG);
  T(stG, 10, 104, 'AD', { size: 14.5, weight: 800, fill: '#38BDF8' });
  E('line', { x1: -236, y1: 94, x2: -4, y2: -86, stroke: '#94A3B8', 'stroke-width': 3 }, stG);
  T(stG, 2, -84, 'SRAS₁', { size: 13.5, weight: 800, fill: '#CBD5E1' });
  // SRAS2 shifted left crossing AD at (-166, -32)
  E('line', { x1: -252, y1: 36, x2: -54, y2: -116, stroke: '#FF6B6B', 'stroke-width': 4 }, stG);
  T(stG, -48, -112, 'SRAS₂', { size: 14.5, weight: 800, fill: '#FF6B6B' });
  const stArr = arrow(stG, -108, -18, -148, -48, { color: '#FF6B6B', width: 3.5, head: 10 });
  E('circle', { cx: -166, cy: -32, r: 6.5, fill: '#FFE45C' }, stG);

  // Right callout
  E('rect', { x: 56, y: -122, width: 278, height: 266, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, stG);
  T(stG, 195, -88, 'WHY DEMAND FAILS', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(stG, 195, -50, 'Cost shock → **PL ↑** AND **Y ↓**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(stG, 195, -18, '• Tight AD cuts PL only by', { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(stG, 195, 4, 'deepening unemployment!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(stG, 195, 36, '• Loose AD cuts joblessness', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(stG, 195, 58, 'only by fuelling inflation!', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('line', { x1: 76, y1: 80, x2: 314, y2: 80, stroke: '#334155', 'stroke-width': 2 }, stG);
  T(stG, 195, 110, '**FIX: Supply-side reforms**', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(stG, 195, 132, 'lower production costs structurally!', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. SHOWPIECE: Business-Cycle Policy Selector Matrix ('matrix')
  const mxG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, mxG);
  T(mxG, 0, -168, 'THE MACRO POLICY SELECTOR: MATCH THE SHOCK!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const mxRows = [
    ['DEEP SLUMP / ZLB', 'Pair **Discretionary Fiscal (G↑)** + **Automatic Stabilizers** + **QE**\n(Pure market-based supply-side fails on flat Keynesian AS!)', '#38BDF8'],
    ['DEMAND-PULL BOOM', 'Fast, independent **Contractionary Monetary Hikes (i↑)**\n(Supported by fiscal restraint & progressive-tax fiscal drag)', '#F5B731'],
    ['STAGFLATION / LR', '**Supply-Side Reforms** (Interventionist + Market-Based)\nShift **LRAS right** for sustainable non-inflationary growth!', '#34D399'],
  ].map(([tag, body, col], i) => {
    const r = G(mxG); tr(r, 0, -76 + i * 108);
    E('rect', { x: -328, y: -44, width: 656, height: 92, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, r);
    E('rect', { x: -312, y: -28, width: 182, height: 58, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -221, 7, tag, { size: 14.5, weight: 800, anchor: 'middle', fill: col });
    body.split('\n').forEach((ln, k) => T(r, -110, -8 + k * 28, ln, { size: 15, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return r;
  });

  // 5. Real-World Hybrid Toolkits ('hybrid')
  const hyG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, hyG);
  T(hyG, 0, -166, 'REAL-WORLD POLICY MIXES: COMBINING BOTH TOOLKITS', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -124, width: 312, height: 288, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.8 }, hyG);
  T(hyG, -170, -86, 'DENMARK "FLEXICURITY"', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hyG, -170, -44, '**Market-Based Side:**', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#7DD3FC', font: FB });
  T(hyG, -170, -18, 'Easy hiring & firing flexibility', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('line', { x1: -296, y1: 8, x2: -44, y2: 8, stroke: '#334155', 'stroke-width': 2 }, hyG);
  T(hyG, -170, 42, '**Interventionist Side:**', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(hyG, -170, 68, 'Generous jobless insurance +', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hyG, -170, 94, 'active state retraining', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hyG, -170, 134, '→ Efficiency + Equity!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 14, y: -124, width: 312, height: 288, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F5B731', 'stroke-width': 2.8 }, hyG);
  T(hyG, 170, -86, 'SINGAPORE MACRO MIX', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(hyG, 170, -44, '**Monetary (MAS):**', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC', boldFill: '#7DD3FC', font: FB });
  T(hyG, 170, -18, 'Manages S$NEER FX band', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hyG, 170, 6, '(imports > 100% of GDP!)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: 44, y1: 28, x2: 296, y2: 28, stroke: '#334155', 'stroke-width': 2 }, hyG);
  T(hyG, 170, 60, '**Supply-Side:**', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(hyG, 170, 86, 'SkillsFuture + Tuas Mega Port', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hyG, 170, 134, '→ Low CPI + High LRAS!', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Paper 1 Part (b) 15-Mark Examiner Blueprint ('rubric')
  const rubSteps = ibeconSteps(d.fg, 'IB PAPER 1 PART (b) 15-MARK BLUEPRINT', [
    ['1. DEFINE', '**Central bank vs govt** · **Flow vs stock**'],
    ['2. DIAGRAMS', 'Pair **Money Market + AD/AS** or **AD + LRAS**'],
    ['3. EVALUATE', '**SR vs LR** · **Lags** · **ZLB** · **Equity (Gini)**'],
    ['4. EXAMPLES', '**Fed/BoE**, **BoJ**, **UK 2022**, **Hartz**, **SG**'],
  ], { w: 720, stroke: IBECON.gold });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tradeoffs') - 0.05, { set: 'stage', cast: { macro: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('stag') - 0.05, { set: 'stage', cast: { curve: { x: 225, y: 455, s: 0.96, mood: 'annoyed' } } })
    .shot(at('matrix') - 0.05, { set: 'stage', cast: { macro: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('hybrid') - 0.05, { conf: 'devon', cast: { devon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } })
    .shot(at('rubric') - 0.05, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(clG, at('clash') + 0.06, end('clash') + 0.2, 785, 375);
  d.pop(trCmp, at('tradeoffs') + 0.06, end('tradeoffs') + 0.2, 785, 375);
  d.pop(stG, at('stag') + 0.06, end('stag') + 0.2, 785, 375);
  d.pop(mxG, at('matrix') + 0.06, end('matrix') + 0.2, 785, 375);
  d.pop(hyG, at('hybrid') + 0.06, end('hybrid') + 0.2, 785, 375);
  d.pop(rubSteps, at('rubric') + 0.06, end('rubric') + 0.2, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('stag') && t < at('matrix')) {
      stArr.set(P(t, at('stag') + 0.35, 0.7, easeOut));
    }
    if (t >= at('matrix') && t < at('hybrid')) {
      mxRows.forEach((r, i) => op(r, P(t, at('matrix') + 0.25 + i * 1.4, 0.5, easeOut)));
    }
    if (t >= at('rubric')) {
      rubSteps.step(1 + clamp((t - at('rubric')) / 1.6, 0, 3.5));
    }
  };
});
