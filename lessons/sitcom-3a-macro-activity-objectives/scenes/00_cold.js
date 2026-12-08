/* Scene 0: Cold open (no card). IB Econ Room E1: Devon's 3-blunder Unit 3A macro sheet ->
   Ms Menon CETERIS PANIC stamp -> Curve animated Micro vs Macro Axis Audit (PL & Real GDP) ->
   Elastic disinflation vs deflation + regressive GST fix -> Policy Unit 3A roadmap ->
   Devon axis eraser panic -> CETERIS PANIC Episode 4 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibeconDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(13,29,26,0.95)', stroke: o.stroke || IBECON.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibeconRoom(d.bg));
  d.add('title', ibeconTitle(d.bg, 'Episode 4: Mind the Output Gap'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const cLoc = pill('IB Econ Room E1 · Unit 3A: Macroeconomics (SL & HL)', { stroke: IBECON.accent });

  const cDevon = ibeconCard(d.fg,
    '1. "I added **$40 bn of state pensions** into **G** to boost GDP"\n2. "I labelled my **AD/AS axes P and Q** — classic!"\n3. "Inflation fell **8% → 3.5%**, so prices are **getting cheaper!**"',
    { w: 700, size: 23.5, tab: "DEVON'S UNIT 3A SHEET", tabCol: '#0284C7', stroke: IBECON.accent, boldFill: '#FFE45C' });

  const stmp = ibeconStamp(d.fg, '0 / 3  CETERIS PANIC!', '#EF4444');

  // Showpiece: Animated Micro vs Macro AD/AS Axis Audit
  const axG = G(d.fg);
  E('rect', { x: -355, y: -214, width: 710, height: 428, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, axG);
  T(axG, 0, -168, 'IB MACRO DIAGRAM AUDIT: NEVER LABEL P AND Q!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Wrong micro labels
  E('rect', { x: -332, y: -134, width: 316, height: 282, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: '#EF4444', 'stroke-width': 2.5 }, axG);
  T(axG, -174, -102, 'WRONG FOR AD/AS!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: -282, y1: 98, x2: -54, y2: 98, stroke: '#94A3B8', 'stroke-width': 3 }, axG);
  E('line', { x1: -282, y1: 98, x2: -282, y2: -68, stroke: '#94A3B8', 'stroke-width': 3 }, axG);
  T(axG, -292, -52, 'P', { size: 20, weight: 800, anchor: 'end', fill: '#EF4444' });
  T(axG, -48, 120, 'Q', { size: 20, weight: 800, anchor: 'end', fill: '#EF4444' });
  E('line', { x1: -255, y1: -48, x2: -82, y2: 80, stroke: '#94A3B8', 'stroke-width': 3.5 }, axG);
  E('line', { x1: -255, y1: 80, x2: -82, y2: -48, stroke: '#94A3B8', 'stroke-width': 3.5 }, axG);
  const badX = cross(axG, 52, '#EF4444'); tr(badX, -174, 16);
  T(axG, -174, 134, 'Micro labels lose IB diagram marks!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right panel: Correct macro axes
  E('rect', { x: 16, y: -134, width: 316, height: 282, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, axG);
  T(axG, 174, -102, 'CORRECT MACRO AXES', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 72, y1: 98, x2: 304, y2: 98, stroke: '#F8FAFC', 'stroke-width': 3.5 }, axG);
  E('line', { x1: 72, y1: 98, x2: 72, y2: -68, stroke: '#F8FAFC', 'stroke-width': 3.5 }, axG);
  const lblPL = T(axG, 62, -52, 'PL', { size: 19, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const lblY = T(axG, 306, 120, 'Real GDP (Y)', { size: 15, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const mLRAS = E('line', { x1: 188, y1: 98, x2: 188, y2: -58, stroke: '#14B8A6', 'stroke-width': 4 }, axG);
  const mLRASL = T(axG, 188, -64, 'LRAS', { size: 14.5, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  const mSRAS = E('line', { x1: 98, y1: 82, x2: 274, y2: -46, stroke: '#F5B731', 'stroke-width': 4 }, axG);
  const mSRASL = T(axG, 278, -42, 'SRAS', { size: 14, weight: 800, fill: '#F5B731' });
  const mAD = E('line', { x1: 102, y1: -48, x2: 272, y2: 80, stroke: '#38BDF8', 'stroke-width': 4 }, axG);
  const mADL = T(axG, 276, 84, 'AD', { size: 15, weight: 800, fill: '#38BDF8' });
  T(axG, 174, 134, 'Average Price Level (PL) vs Real GDP (Y)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  T(axG, 0, 186, 'Lock these macro axis labels on EVERY Paper 1 and Paper 2 AD/AS diagram!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });

  const cElast = ibeconCard(d.fg,
    '**TWO INSTANT UNIT 3A FIXES:**\n• Inflation **8% → 3.5%** is **disinflation** (prices still RISE slower) — NOT deflation!\n• Flat **10% GST** takes a bigger % of a poorer income → **regressive**, not proportional!',
    { w: 700, size: 23, tab: "ELASTIC'S REALITY CHECK", tabCol: '#B45309', stroke: IBECON.gold, boldFill: '#FFE45C' });

  const cMacro = ibeconCard(d.fg,
    '**UNIT 3A ROADMAP (IB FA2022 · 3.1–3.4):**\n• **3.1** GDP, GNI, Deflator, PPP, Business Cycle & Well-Being\n• **3.2** AD/AS Models: Monetarist Vertical LRAS vs Keynesian AS\n• **3.3** Growth, Unemployment, CPI, **[HL] Debt & Phillips Curve**\n• **3.4** Inequality, Lorenz, Gini, Poverty & **[HL] Tax Math**',
    { w: 700, size: 22, tab: 'UNIT 3A MAP', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#56D69B' });

  const cErase = pill('EMERGENCY ERASER · RELABEL PL & REAL GDP!', { size: 23, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('devon1') - 0.05, { set: 'room', cast: { devon: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('menon1') - 0.05, { set: 'room', cast: { ms_menon: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, devon: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('curve1') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('elast1') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('macro1') - 0.05, { conf: 'macro', cast: { macro: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('devon2') - 0.05, { set: 'room', cast: { devon: { x: 245, y: 495, s: 0.96, mood: 'shock', sweat: 1 } } })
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
  d.pop(axG, at('curve1') + 0.06, end('curve1') + 0.2, 785, 375);
  d.pop(cElast, at('elast1') + 0.08, end('elast1') + 0.2, 785, 360);
  d.pop(cMacro, at('macro1') + 0.08, end('macro1') + 0.2, 785, 365);
  d.pop(cErase, at('devon2') + 0.08, end('devon2') + 0.2, 760, 365);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('menon1') && t < at('curve1')) stmp.set(P(t, at('menon1') + 0.12, 0.35, linear));
    if (t >= at('curve1') && t < at('elast1')) {
      op(badX, P(t, at('curve1') + 0.25, 0.45, pop));
      const pR = P(t, at('curve1') + 0.9, 0.7, easeOut);
      op(lblPL, pR); op(lblY, pR);
      op(mLRAS, pR); op(mLRASL, pR);
      const pC = P(t, at('curve1') + 1.5, 0.7, easeOut);
      op(mSRAS, pC); op(mSRASL, pC); op(mAD, pC); op(mADL, pC);
    }
  };
});
