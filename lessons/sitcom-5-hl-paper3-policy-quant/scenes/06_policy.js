/* Scene 6: 10-Mark HL Paper 3 Policy Recommendation (D-A-T-E-C Blueprint).
   Showpiece: Interactive 5-Pillar D-A-T-E-C Architecture & IB Band Ladder wired live to
   the Republic of Meridia case study ($15bn gap, k=2.5, 38% debt, 0.5% rate, 16.5% youth U),
   culminating in Tinbergen Principle + Singapore S$25/t Carbon Tax & U-Save Rebates -> Band 9-10! */
scene('policy', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('stage', ibeconStageBg(d.bg));
  d.add('room', ibeconRoom(d.bg));
  d.who('ms_menon'); d.who('macro'); d.who('curve'); d.who('elast');

  // 1. Stakes & Golden Rule Card ('weight')
  const wtCard = ibeconCard(d.fg,
    '**TWO 10-MARK RECOMMEND QUESTIONS = 20 / 60 MARKS (33%)!**\n• Budget **18 minutes** per 10-marker (36 of 105 mins — never rush Q2!)\n• **NO Paper 1 outside anecdotes:** every piece of evidence comes from the **unseen stimulus text, data tables & YOUR own part (a) calculations**!\n• Box **4 stimulus figures** in 90 secs: problem, your math, constraint, stakeholder.',
    { w: 710, size: 20.5, tab: 'PAPER 3 COMMAND: RECOMMEND', tabCol: '#B91C1C', stroke: IBECON.gold, boldFill: '#FFE45C' });

  // 2. Valoria Markband Contrast: Candidate A vs Candidate B ('bands')
  const valCmp = ibeconCompare(d.fg,
    { title: 'CANDIDATE A · BAND 3–4', col: '#FF6B6B', body: '• Lists **5 generic policies** (subsidies, rate cuts, tariffs, education, min wage)\n• **Zero stimulus numbers** or own math\n• Shopping-list answers are explicitly capped in **Band 3–4**!' },
    { title: 'CANDIDATE B · BAND 9–10 ★', col: '#56D69B', body: '• Commits to **ONE primary policy** (vocational retraining & apprenticeships)\n• Anchored in **6.4% structural U**, **Gini 0.49**, **42% debt**, **k = 2.0**\n• Traces **LRAS/AD**, evaluates lags, adds buffer!' },
    { w: 720 });

  // 3. SHOWPIECE: Animated 5-Pillar D-A-T-E-C Architecture & Band Ladder ('meridiad'..'meridiac')
  const datG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, datG);
  const mBdg = chip(datG, 'REPUBLIC OF MERIDIA · BAND 9–10 BLUEPRINT', { size: 15, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(mBdg, -155, -228, 1, -1.0);

  // Stimulus strip at top
  E('rect', { x: -332, y: -194, width: 664, height: 34, rx: 8, fill: 'rgba(15,23,42,0.92)', stroke: '#334155', 'stroke-width': 1.5 }, datG);
  T(datG, 0, -172, 'Gap **$15bn** · k = **2.5** · Debt **38%** · CPI **2.1%** · Rate **0.5%** · Youth U **16.5%** · Growth **0.4%**', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });

  // 5 D-A-T-E-C Pillars
  const pillars = [
    ['D', 'Decide', '1 Policy', '#38BDF8', -266],
    ['A', 'Anchor', 'Data + k', '#F5B731', -133],
    ['T', 'Transmit', 'AD + LRAS', '#34D399', 0],
    ['E', 'Evaluate', 'SLAP', '#F97316', 133],
    ['C', 'Complement', 'Mitigator', '#A78BFA', 266],
  ];
  const pilEls = pillars.map(([ltr, nm, sub, col, x]) => {
    const g = G(datG);
    const box = E('rect', { x: x - 58, y: -146, width: 116, height: 102, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 3 }, g);
    T(g, x, -106, ltr, { size: 30, weight: 800, anchor: 'middle', fill: col });
    T(g, x, -80, nm, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, x, -58, sub, { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return { g, box };
  });

  // Dynamic detail panel area (y = -32 to +132, height 164, width 664) using ibeconWrap so ZERO text overflows!
  const makeDetail = (title, col, bullets) => {
    const g = G(datG);
    E('rect', { x: -332, y: -32, width: 664, height: 164, rx: 14, fill: 'rgba(15,23,42,0.95)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -4, title, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    const wrapped = ibeconWrap(bullets.join('\n'), 14.5, 616, FB, 700);
    const lh = wrapped.length > 4 ? 23 : 27;
    const y0 = wrapped.length > 4 ? 22 : 28;
    wrapped.forEach((ln, i) => {
      T(g, -310, y0 + i * lh, ln, { size: 14.5, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    });
    op(g, 0);
    return g;
  };

  const detD = makeDetail('D — DECIDE DECISIVELY (2 SENTENCES + RULE OUT ALTERNATIVE)', '#38BDF8', [
    '• Commit to **ONE primary policy**: **$6 bn** targeted capital spending on clean grids & youth training.',
    '• Rule out **monetary easing** in 2 crisp sentences: **0.5% base rate** + low confidence = **zero lower bound** liquidity trap (mirroring **2015–2021 Eurozone & Japan**)!',
  ]);

  const detAT = makeDetail('A — ANCHOR IN DATA & MATH  +  T — TRACE TRANSMISSION', '#34D399', [
    '• **Anchor:** **k = 2.5** → **$6 bn × 2.5 = $15 bn**, closing the gap inside **38% debt** & **2.1% CPI**.',
    '• **Short-Run AD:** Higher **G** shifts **AD right** along flat **Keynesian AS (Y₁ → Y_f)**.',
    '• **Long-Run LRAS:** Apprenticeships cut **16.5% youth U**, shifting **LRAS right**!',
  ]);

  const detE = makeDetail('E — EVALUATE CONTEXT-SPECIFIC TRADE-OFFS (SLAP)', '#F97316', [
    '• **S**takeholders (youth/firms vs taxpayers) · **L**ags (**12–24 mo** infrastructure build lag).',
    '• **A**ssumptions: imported gear lifts **MPM 0.10 → 0.20** → **k = 2.0** → **$12 bn** (**$3 bn** short!).',
    '• **P**riorities & Constraints: partial **crowding out** & healthcare **opportunity cost**.',
  ]);

  const detC = makeDetail('C — COMPLEMENTARY POLICY (TINBERGEN PRINCIPLE) + VERDICT', '#A78BFA', [
    '• Add ONE targeted mitigator: **youth hiring tax credits** bridge the 12-month build lag.',
    '• **Real-world proof:** **Singapore S$25/t carbon tax** + **U-Save HDB rebates** offset regressivity!',
    '• **Verdict:** Targeted fiscal capital + short-run hiring credits delivers the strongest net gain!',
  ]);

  // Bottom IB Markband Ladder (y = 148 to 206, zero overlap!)
  T(datG, 0, 152, 'IB 10-MARK BAND LADDER', { size: 13.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const bands = [
    [-250, 148, 'Band 1–2', '#64748B'],
    [-84, 148, 'Band 3–4', '#F59E0B'],
    [84, 148, 'Band 5–8', '#38BDF8'],
    [250, 148, 'Band 9–10 ★', '#34D399'],
  ];
  const bandRects = bands.map(([cx, w, txt, col]) => {
    const g = G(datG);
    E('rect', { x: cx - w / 2, y: 162, width: w, height: 42, rx: 9, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, cx, 189, txt, { size: 15, weight: 800, anchor: 'middle', fill: col });
    return g;
  });

  d.shot(0, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('bands') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('meridiad') - 0.05, { set: 'stage', cast: { macro: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('meridiaat') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('meridiae') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('meridiac') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 490, s: 0.95, mood: 'happy' } } });

  d.pop(wtCard, at('weight') + 0.06, end('weight') + 0.2, 780, 375);
  d.pop(valCmp, at('bands') + 0.06, end('bands') + 0.2, 780, 375);
  d.pop(datG, at('meridiad') + 0.06, end('meridiac') + 0.3, 780, 382);

  return t => {
    d.upd(t);
    if (t >= at('meridiad') && t <= end('meridiac') + 0.3) {
      const stageIdx = t >= at('meridiac') - 0.05 ? 3 : t >= at('meridiae') - 0.05 ? 2 : t >= at('meridiaat') - 0.05 ? 1 : 0;
      const activeUpTo = stageIdx === 0 ? 0 : stageIdx === 1 ? 2 : stageIdx === 2 ? 3 : 4;
      pilEls.forEach(({ g }, i) => op(g, i <= activeUpTo ? 1 : 0.28));
      op(detD, stageIdx === 0 ? 1 : 0);
      op(detAT, stageIdx === 1 ? 1 : 0);
      op(detE, stageIdx === 2 ? 1 : 0);
      op(detC, stageIdx === 3 ? 1 : 0);
      bandRects.forEach((bg, i) => op(bg, i <= stageIdx ? 1 : 0.25));
    }
  };
});
