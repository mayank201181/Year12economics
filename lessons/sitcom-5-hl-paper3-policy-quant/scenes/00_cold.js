/* Scene 0: Cold open (no card). IB Econ Room E1: Devon's 4-error HL Paper 3 mock ->
   Ms Menon 0/4 CETERIS PANIC stamp -> Curve Paper 3 Exam Architecture (30% HL, 60 marks, 20m Recommend) ->
   Elastic Paper 3 precision rules -> Policy D-A-T-E-C & SLAP preview -> Devon calculator panic ->
   Episode 8: Model Behaviour title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibeconDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(13,29,26,0.95)', stroke: o.stroke || IBECON.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibeconRoom(d.bg));
  d.add('title', ibeconTitle(d.bg, 'Episode 8: Model Behaviour'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const cLoc = pill('IB Econ Room E1 · Unit 5 [HL]: Paper 3 Quant & Policy', { stroke: IBECON.accent });

  const cDevon = ibeconCard(d.fg,
    '1. "$4 specific tax on Q_s = −10 + 5P → **Q_s\' = −14 + 5P**"\n2. "$75k in a 25% top bracket → **25% × $75k = $18,750 tax**"\n3. "CPI 120 → 126 means **6% inflation**!"\n4. "10-mark Recommend: **list 5 policies**, zero numbers!"',
    { w: 710, size: 22.5, tab: "DEVON'S PAPER 3 MOCK", tabCol: '#0284C7', stroke: IBECON.accent, boldFill: '#FFE45C' });

  const stmp = ibeconStamp(d.fg, '0 / 4  CETERIS PANIC!', '#EF4444');

  // Showpiece: HL Paper 3 Exam Architecture Dashboard ('curve1')
  const archG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, archG);
  const hlBdg = chip(archG, '100% HIGHER LEVEL · PAPER 3', { size: 16.5, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(hlBdg, -200, -222, 1, -1.5);
  T(archG, 0, -172, 'IB ECONOMICS HL PAPER 3 ARCHITECTURE', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top 3 KPI boxes
  const kpis = [
    [-228, '30% OF HL', 'Final Grade Weight', '#38BDF8'],
    [0, '1h 45m', 'Two 30-Mark Cases', '#34D399'],
    [228, '60 MARKS', '20 Marks = Policy!', '#F5B731'],
  ];
  kpis.forEach(([x, big, sub, col]) => {
    E('rect', { x: x - 102, y: -142, width: 204, height: 96, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, archG);
    T(archG, x, -96, big, { size: 24, weight: 800, anchor: 'middle', fill: col });
    T(archG, x, -64, sub, { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  });

  // Animated 60-mark split bar
  T(archG, -318, -16, 'HOW THE 60 MARKS SPLIT ACROSS Q1 + Q2:', { size: 15.5, weight: 800, fill: '#CBD5E1' });
  E('rect', { x: -318, y: -4, width: 636, height: 50, rx: 12, fill: '#0F172A', stroke: '#334155', 'stroke-width': 2 }, archG);
  const barQuant = E('rect', { x: -316, y: -2, width: 0, height: 46, rx: 10, fill: '#0284C7' }, archG);
  const barPol = E('rect', { x: 106, y: -2, width: 0, height: 46, rx: 10, fill: '#D97706' }, archG);
  const lblQuant = T(archG, -105, 28, '40 MARKS (67%) · QUANT & DIAGRAMS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const lblPol = T(archG, 212, 28, '20m (33%) POLICY', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FEF3C7' });

  // Command terms row
  T(archG, 0, 82, 'CORE PAPER 3 COMMAND TERMS:', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cmds = [
    [-256, 'Calculate', '#38BDF8'],
    [-128, 'Sketch', '#34D399'],
    [0, 'Plot', '#34D399'],
    [128, 'Draw', '#34D399'],
    [256, 'Recommend', '#F5B731'],
  ];
  cmds.forEach(([x, txt, col]) => {
    const ch = chip(archG, txt, { size: 16.5, w: 118, h: 38, fill: 'rgba(15,23,42,0.95)', stroke: col, sw: 2.5, color: col });
    tr(ch, x, 118);
  });
  T(archG, 0, 184, 'Synthesise your **exact part (a) calculations** straight into each **10-mark Recommend**!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  const cElast = ibeconCard(d.fg,
    '**FOUR INSTANT QUANTITATIVE FIXES:**\n• Specific tax: substitute **(P − t)** for P (NEVER cut c by t!)\n• Progressive tax: slice **band by band** so **ATR < MTR**\n• Non-base CPI: divide by **CPI₁** · Keep **4 s.f. → 2 d.p.** + **units**!',
    { w: 710, size: 22.5, tab: "ELASTIC'S QUANT CHECK", tabCol: '#B45309', stroke: IBECON.gold, boldFill: '#FFE45C' });

  const cMacro = ibeconCard(d.fg,
    '**BAND 9–10 POLICY BLUEPRINT (D-A-T-E-C + SLAP):**\n• **Decide** ONE primary policy · **Anchor** in stimulus & YOUR math\n• **Transmission** (+ curves) · **Evaluate** (**SLAP**) · **Complement**\n• Budget **18 mins** per 10-marker — **zero** outside Paper 1 stories!',
    { w: 710, size: 22, tab: 'POLICY ROADMAP', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#56D69B' });

  const cCalc = pill('DON\'T TOUCH MY CALCULATOR · PAPER 3 MODE!', { size: 22, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('devon1') - 0.05, { set: 'room', cast: { devon: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('menon1') - 0.05, { set: 'room', cast: { ms_menon: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, devon: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('curve1') - 0.05, { conf: 'curve', cast: { curve: { x: 240, y: 435, s: 0.98, mood: 'happy' } } })
    .shot(at('elast1') - 0.05, { conf: 'elast', cast: { elast: { x: 240, y: 435, s: 0.98, mood: 'smug' } } })
    .shot(at('macro1') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 435, s: 0.98, mood: 'happy' } } })
    .shot(at('devon2') - 0.05, { set: 'room', cast: { devon: { x: 240, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      devon: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      ms_menon: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      curve: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      elast: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      macro: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('devon', at('devon1') + 0.1, 2.7);
  d.lower('ms_menon', at('menon1') + 0.1, 2.7);
  d.lower('curve', at('curve1') + 0.1, 2.7);
  d.lower('elast', at('elast1') + 0.1, 2.7);
  d.lower('macro', at('macro1') + 0.1, 2.7);
  d.shake(at('menon1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cDevon, at('devon1') + 0.08, end('devon1') + 0.2, 775, 355);
  d.pop(stmp, at('menon1') + 0.12, end('menon1') + 0.25, 615, 290);
  d.pop(archG, at('curve1') + 0.06, end('curve1') + 0.2, 780, 375);
  d.pop(cElast, at('elast1') + 0.08, end('elast1') + 0.2, 780, 360);
  d.pop(cMacro, at('macro1') + 0.08, end('macro1') + 0.2, 780, 360);
  d.pop(cCalc, at('devon2') + 0.08, end('devon2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('menon1') && t < at('curve1')) stmp.set(P(t, at('menon1') + 0.12, 0.35, linear));
    if (t >= at('curve1') && t < at('elast1')) {
      const p1 = P(t, at('curve1') + 0.3, 0.9, easeOut);
      const p2 = P(t, at('curve1') + 1.0, 0.8, easeOut);
      attr(barQuant, 'width', 420 * p1);
      op(lblQuant, p1);
      attr(barPol, 'width', 210 * p2);
      op(lblPol, p2);
    }
  };
});
