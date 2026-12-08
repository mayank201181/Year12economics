/* Scene 3: 3.6 Fiscal policy, budgets & automatic stabilizers (SL).
   Government revenues -> C-C-T expenditure breakdown -> Showpiece 1: Flow (Deficit) vs Stock (Debt)
   reservoir visual -> Country X Worked Example ($32bn / 4.0% / $552bn / 69.0%) -> Automatic Stabilizers ->
   Showpiece 2: Discretionary Fiscal Policy closing Deflationary Gap on Keynesian AS ->
   Spending composition ($10bn transfers vs rail) + 2020 CARES/Furlough -> Evaluation compare. */
scene('fiscal', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('macro'); d.who('elast'); d.who('curve'); d.who('devon');

  // 1. Fiscal Policy & Government Revenues ('rev')
  const revG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, revG);
  T(revG, 0, -168, '3.6 FISCAL POLICY & GOVERNMENT REVENUES (SL)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(revG, 0, -132, 'Government use of **Taxation (T)** and **Spending (G)** to steer AD, growth & equity', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  const revs = [
    [-218, '1. DIRECT TAXES', 'Levied on income,\nprofits & wealth:\nPersonal income tax,\ncorporate & cap. gains', '#38BDF8'],
    [0, '2. INDIRECT TAXES', 'Levied on spending &\ngoods / services:\nVAT / GST, fuel &\ntobacco excise, tariffs', '#34D399'],
    [218, '3. SOEs & SALES', 'Revenue from state-\nowned enterprises\n(utilities, transport) &\none-off privatisation', '#F5B731'],
  ];
  revs.forEach(([rx, hd, bd, col]) => {
    E('rect', { x: rx - 102, y: -102, width: 204, height: 248, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, revG);
    T(revG, rx, -66, hd, { size: 15, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(revG, rx, -22 + k * 34, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
  });
  T(revG, 0, 182, 'Run by the **ELECTED GOVERNMENT / TREASURY** — never the central bank!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 2. C-C-T Government Expenditure Breakdown ('cct')
  const cctG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, cctG);
  T(cctG, 0, -168, 'GOVERNMENT EXPENDITURE: REMEMBER C–C–T!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ccts = [
    [-218, 'C · CURRENT', 'Day-to-day running:\nteacher & nurse pay,\nhospital supplies', 'Enters **G** in AD', '#38BDF8'],
    [0, 'C · CAPITAL', 'Long-lived assets:\nhigh-speed rail, grids,\nschools, ports', 'Boosts **G now** +\n**LRAS later!**', '#34D399'],
    [218, 'T · TRANSFERS', 'No output exchange:\npensions, jobless aid,\nchild allowances', 'NOT in G! Boosts\nhousehold **C**!', '#F5B731'],
  ].map(([cx, hd, bd, foot, col]) => {
    const g = G(cctG); tr(g, cx, 8);
    E('rect', { x: -102, y: -136, width: 204, height: 296, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, 0, -100, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(g, 0, -56 + k * 30, ln, { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    E('rect', { x: -88, y: 54, width: 176, height: 82, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 1.8 }, g);
    foot.split('\n').forEach((ln, k) => T(g, 0, 88 + k * 28, ln, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB }));
    return g;
  });

  // 3. SHOWPIECE 1: Flow (Budget Deficit) vs Stock (National Debt) Reservoir ('flowstock')
  const fsG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, fsG);
  T(fsG, 0, -174, 'BUDGET DEFICIT (FLOW)  vs  NATIONAL DEBT (STOCK)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Pipe pouring annual deficit flow into cumulative stock tank
  E('rect', { x: -316, y: -124, width: 150, height: 34, rx: 8, fill: '#B91C1C', stroke: '#FCA5A5', 'stroke-width': 2.5 }, fsG);
  T(fsG, -241, -101, 'ANNUAL FLOW', { size: 14, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const flowStream = E('rect', { x: -206, y: -90, width: 26, height: 112, rx: 6, fill: '#FF6B6B' }, fsG);
  T(fsG, -242, -52, 'Deficit\n(G > T)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Tank outline
  E('rect', { x: -310, y: 20, width: 240, height: 156, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: '#F5B731', 'stroke-width': 3.5 }, fsG);
  const tankLvl = E('rect', { x: -304, y: 80, width: 228, height: 90, rx: 10, fill: 'rgba(245,158,11,0.45)' }, fsG);
  T(fsG, -190, 120, 'NATIONAL DEBT', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fsG, -190, 148, '(Cumulative Stock)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  // Right definitions panel
  E('rect', { x: -44, y: -130, width: 378, height: 306, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.6 }, fsG);
  T(fsG, 145, -94, 'EXACT FORMULAS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fsG, 145, -56, '**Budget Balance = T − G** (yearly flow)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(fsG, 145, -26, '• Surplus (T > G) · Deficit (G > T) · Balanced', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: -22, y1: -4, x2: 312, y2: -4, stroke: '#334155', 'stroke-width': 2 }, fsG);
  T(fsG, 145, 28, '**Debt-to-GDP (%)** = (Debt ÷ GDP) × 100', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(fsG, 145, 62, 'Judge sustainability by **Debt-to-GDP %**,', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(fsG, 145, 86, 'NOT the raw dollar headline!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: -24, y: 100, width: 338, height: 62, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2 }, fsG);
  T(fsG, 145, 125, 'Trimming a deficit only slows debt growth', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fsG, 145, 149, '— only a **SURPLUS** shrinks total debt!', { size: 13.8, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 4. Worked Example: Country X ('countryx')
  const cxSteps = ibeconSteps(d.fg, 'WORKED EXAMPLE: COUNTRY X BUDGET & DEBT', [
    ['GIVEN', 'GDP **$800b** · Debt **$520b** · T **$260b** · G **$292b**'],
    ['BALANCE', 'T − G = $260 − $292 = **−$32bn deficit**'],
    ['DEFICIT %', '($32bn ÷ $800bn) × 100% = **4.0% of GDP**'],
    ['NEW DEBT', '$520 + $32 = **$552bn** → **69.0% Debt-to-GDP**'],
  ], { w: 720, stroke: IBECON.gold });

  // 5. Automatic Stabilizers ('autostab')
  const autoG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, autoG);
  T(autoG, 0, -168, 'AUTOMATIC STABILIZERS (ZERO LEGISLATIVE DELAY!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(autoG, 0, -132, 'Built-in tax & welfare shock absorbers dampen business cycles automatically:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -326, y: -104, width: 312, height: 256, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.8 }, autoG);
  T(autoG, -170, -68, '1. PROGRESSIVE INCOME TAX', { size: 15.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(autoG, -170, -26, '**In a boom:** higher brackets', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(autoG, -170, -2, '("fiscal drag") slow C & inflation', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: -296, y1: 24, x2: -44, y2: 24, stroke: '#334155', 'stroke-width': 2 }, autoG);
  T(autoG, -170, 58, '**In a slump:** tax receipts drop', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(autoG, -170, 82, 'faster than income, cushioning C!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  E('rect', { x: 14, y: -104, width: 312, height: 256, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.8 }, autoG);
  T(autoG, 170, -68, '2. UNEMPLOYMENT BENEFITS', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(autoG, 170, -26, '**In a boom:** joblessness falls →', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(autoG, 170, -2, 'payouts drop, restraining AD', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: 44, y1: 24, x2: 296, y2: 24, stroke: '#334155', 'stroke-width': 2 }, autoG);
  T(autoG, 170, 58, '**In a slump:** payouts surge', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(autoG, 170, 82, 'immediately — no new law needed!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(autoG, 0, 184, 'Always distinguish **automatic stabilizers** from **discretionary fiscal policy** on Paper 1!', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#56D69B', font: FB });

  // 6. SHOWPIECE 2: Discretionary Expansionary Fiscal Policy on Keynesian AS ('discret')
  const fDiag = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.emerald, 'stroke-width': 4 }, fDiag);
  T(fDiag, 0, -180, 'DISCRETIONARY EXPANSIONARY FISCAL POLICY (KEYNESIAN AS)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes: origin (-265, 118), x to 95, y to -130
  E('line', { x1: -265, y1: 118, x2: 95, y2: 118, stroke: '#F8FAFC', 'stroke-width': 3.5 }, fDiag);
  E('line', { x1: -265, y1: 118, x2: -265, y2: -130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, fDiag);
  T(fDiag, -85, 198, 'Real GDP (Y)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  const ylF = G(fDiag); tr(ylF, -326, -4, 1, -90);
  T(ylF, 0, 0, 'Average Price Level (PL)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Keynesian AS (vertical at x=12, plenty of space before right box x=112)
  E('path', { d: 'M -252 66 L -118 66 Q -12 66 12 -22 L 12 -114', fill: 'none', stroke: '#F8FAFC', 'stroke-width': 4 }, fDiag);
  T(fDiag, 12, -122, 'Keynesian AS', { size: 13.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  E('line', { x1: 12, y1: -22, x2: 12, y2: 118, stroke: '#94A3B8', 'stroke-width': 1.6, 'stroke-dasharray': '4 4' }, fDiag);
  T(fDiag, 12, 138, 'Y_fe', { size: 14, weight: 800, anchor: 'middle', fill: '#CBD5E1' });

  // AD1 at (-144, 66)
  E('line', { x1: -240, y1: -40, x2: -110, y2: 104, stroke: '#FF6B6B', 'stroke-width': 3.8 }, fDiag);
  T(fDiag, -104, 108, 'AD₁', { size: 14.5, weight: 800, fill: '#FCA5A5' });
  E('line', { x1: -144, y1: 66, x2: -144, y2: 118, stroke: '#FF6B6B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, fDiag);
  E('circle', { cx: -144, cy: 66, r: 6, fill: '#FF6B6B' }, fDiag);
  T(fDiag, -144, 138, 'Y₁', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(fDiag, -274, 70, 'PL₁', { size: 14, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  // Deflationary gap bar (cleanly between Y_fe/Y1 at y=138 and Real GDP at y=198!)
  E('line', { x1: -142, y1: 154, x2: 10, y2: 154, stroke: '#FFE45C', 'stroke-width': 2.4 }, fDiag);
  T(fDiag, -66, 173, 'Deflationary Gap', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // AD2 animated
  const fAd2 = G(fDiag);
  E('line', { x1: -136, y1: -82, x2: 10, y2: 82, stroke: '#34D399', 'stroke-width': 4.2 }, fAd2);
  T(fAd2, 18, 86, 'AD₂', { size: 15, weight: 800, fill: '#56D69B' });
  E('line', { x1: -265, y1: 42, x2: -26, y2: 42, stroke: '#56D69B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, fAd2);
  E('line', { x1: -26, y1: 42, x2: -26, y2: 118, stroke: '#56D69B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, fAd2);
  E('circle', { cx: -26, cy: 42, r: 7, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, fAd2);
  T(fAd2, -26, 138, 'Y₂', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fAd2, -274, 46, 'PL₂', { size: 14, weight: 800, anchor: 'end', fill: '#56D69B' });
  const fArr = arrow(fAd2, -182, -18, -108, -18, { color: '#56D69B', width: 4, head: 12 });
  T(fAd2, -145, -30, 'G↑ or T↓', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right box
  E('rect', { x: 112, y: -124, width: 224, height: 274, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, fDiag);
  T(fDiag, 224, -90, 'TWO STANCES', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fDiag, 224, -52, '**Expansionary:**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', boldFill: '#56D69B' });
  T(fDiag, 224, -26, 'G↑ and/or T↓ → AD right', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fDiag, 224, -2, 'Big Y₁→Y₂, mild PL₁→PL₂!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  E('line', { x1: 132, y1: 20, x2: 316, y2: 20, stroke: '#334155', 'stroke-width': 2 }, fDiag);
  T(fDiag, 224, 54, '**Contractionary:**', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FCA5A5' });
  T(fDiag, 224, 80, 'G↓ and/or T↑ → AD left', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fDiag, 224, 104, 'Cools inflationary gap!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 7. Spending Composition + 2020 COVID-19 Case ('compose')
  const cmpG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -168, 'SPENDING MIX ($10bn) & 2020 COVID-19 STIMULUS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -134, width: 312, height: 184, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.6 }, cmpG);
  T(cmpG, -170, -100, '$10bn CASH TRANSFERS', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(cmpG, -170, -64, '• Very short lag (weeks)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cmpG, -170, -34, '• High-MPC families spend fast', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(cmpG, -170, -4, '• Protects equity immediately', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cmpG, -170, 26, '• Does NOT directly shift LRAS', { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: 14, y: -134, width: 312, height: 184, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.6 }, cmpG);
  T(cmpG, 170, -100, '$10bn ELECTRIC RAIL', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cmpG, 170, -64, '• Long build lag (2–5 years)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(cmpG, 170, -34, '• May arrive after acute slump', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(cmpG, 170, -4, '• Cuts freight & carbon costs', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(cmpG, 170, 26, '• Dual payoff: **AD + LRAS right!**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  E('rect', { x: -326, y: 72, width: 652, height: 112, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: '#F5B731', 'stroke-width': 2.6 }, cmpG);
  T(cmpG, 0, 108, 'REAL-WORLD CASE: 2020 COVID-19 FISCAL RESCUE AT ZLB', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cmpG, 0, 140, '**US CARES Act ($2.2 trillion)** + **UK Furlough** + automatic stabilizers', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(cmpG, 0, 168, 'Prevented an economic depression — at the cost of sharply higher Debt-to-GDP ratios.', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 8. Fiscal Evaluation Compare ('fisceval')
  const fEval = ibeconCompare(d.fg,
    { title: 'FISCAL LIMITS', col: IBECON.bad, body: '• **Long legislative & build lags**\n• **Political bias** against austerity\n• **Debt-servicing** opportunity cost\n• Fearful families **save tax cuts**\n• Crowding-out & **stagflation** risk' },
    { title: 'FISCAL STRENGTHS', col: IBECON.good, body: '• **Powerful at ZLB / liquidity trap**\n• **Precisely targetable** for equity\n• **Capital spending** lifts AD + LRAS\n• **Automatic stabilizers** act with zero legislative delay' },
    { w: 720 });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cct') - 0.05, { set: 'stage', cast: { macro: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('flowstock') - 0.05, { set: 'stage', cast: { elast: { x: 225, y: 455, s: 0.96, mood: 'smug' } } })
    .shot(at('countryx') - 0.05, { set: 'stage', cast: { elast: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('autostab') - 0.05, { set: 'room', cast: { ms_menon: { x: 210, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('discret') - 0.05, { set: 'stage', cast: { curve: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('compose') - 0.05, { set: 'stage', cast: { macro: { x: 225, y: 455, s: 0.96, mood: 'happy' } } })
    .shot(at('fisceval') - 0.05, { conf: 'devon', cast: { devon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(revG, at('rev') + 0.06, end('rev') + 0.2, 785, 375);
  d.pop(cctG, at('cct') + 0.06, end('cct') + 0.2, 785, 375);
  d.pop(fsG, at('flowstock') + 0.06, end('flowstock') + 0.2, 785, 375);
  d.pop(cxSteps, at('countryx') + 0.06, end('countryx') + 0.2, 785, 375);
  d.pop(autoG, at('autostab') + 0.06, end('autostab') + 0.2, 785, 375);
  d.pop(fDiag, at('discret') + 0.06, end('discret') + 0.2, 785, 375);
  d.pop(cmpG, at('compose') + 0.06, end('compose') + 0.2, 785, 375);
  d.pop(fEval, at('fisceval') + 0.06, end('fisceval') + 0.2, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('cct') && t < at('flowstock')) {
      ccts.forEach((g, i) => op(g, P(t, at('cct') + 0.2 + i * 1.4, 0.5, easeOut)));
    }
    if (t >= at('flowstock') && t < at('countryx')) {
      const p = P(t, at('flowstock') + 0.35, 2.2, ease);
      attr(tankLvl, 'y', lerp(128, 62, p));
      attr(tankLvl, 'height', lerp(42, 108, p));
      op(flowStream, 0.65 + 0.35 * wave(t, 0.7));
    }
    if (t >= at('countryx') && t < at('autostab')) {
      cxSteps.step(1 + clamp((t - at('countryx')) / 1.8, 0, 3.5));
    }
    if (t >= at('discret') && t < at('compose')) {
      const p = P(t, at('discret') + 0.45, 1.1, easeOut);
      op(fAd2, p); fArr.set(p);
    }
  };
});
