/* Scene 0: Cold open (no card). IB Econ Room E1: Devon's error-packed Unit 1 speed-run sheet ->
   Ms Menon examiner alert stamp -> Curve animated mini-PPC (actual vs potential growth) ->
   Elastic economic vs free good & capital card -> Policy toolkit card -> Devon IA panic ->
   CETERIS PANIC Episode 1 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibeconDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(13,29,26,0.95)', stroke: o.stroke || IBECON.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibeconRoom(d.bg));
  d.add('title', ibeconTitle(d.bg, 'Episode 1: No Free Lunch'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const cLoc = pill('IB Econ Room E1 · Singapore · IB DP Economics (SL/HL)', { stroke: IBECON.accent });

  const cDevon = ibeconCard(d.fg,
    '1. "Public schools are **free goods** (zero fee at the door)"\n2. "Cash in a bank is **physical capital**"\n3. "Moving inside a PPC to the curve is **potential growth**"',
    { w: 700, size: 25, tab: "DEVON'S UNIT 1 SHEET", tabCol: '#0284C7', stroke: IBECON.accent, boldFill: '#FFE45C' });

  const stmp = ibeconStamp(d.fg, '0 / 3  EXAMINER ALERT', '#EF4444');

  // Showpiece: Animated mini-PPC for Curve (interior U -> curve vs outward shift PPC1 -> PPC2)
  const ppcG = G(d.fg);
  E('rect', { x: -350, y: -205, width: 700, height: 410, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, ppcG);
  T(ppcG, 0, -158, 'ACTUAL GROWTH vs POTENTIAL GROWTH ON A PPC', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  E('line', { x1: -245, y1: 105, x2: 195, y2: 105, stroke: '#F8FAFC', 'stroke-width': 3.5 }, ppcG);
  E('line', { x1: -245, y1: 105, x2: -245, y2: -120, stroke: '#F8FAFC', 'stroke-width': 3.5 }, ppcG);
  T(ppcG, -25, 136, 'Consumer Goods (NOT Quantity!)', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(ppcG, -290, -10, 'Capital Goods', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB, transform: 'rotate(-90 -290 -10)' });
  // Fix rotated y-label cleanly via group transform
  ppcG.lastChild.remove();
  const yLbl = G(ppcG); tr(yLbl, -284, -8, 1, -90);
  T(yLbl, 0, 0, 'Capital Goods', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // PPC1 concave curve
  E('path', { d: 'M-245,-80 Q-40,-75 45,105', fill: 'none', stroke: '#F5B731', 'stroke-width': 5 }, ppcG);
  T(ppcG, 28, 72, 'PPC₁', { size: 20, weight: 800, fill: '#F5B731' });

  // PPC2 outward shifted dashed curve
  const ppc2Path = E('path', { d: 'M-245,-112 Q25,-105 135,105', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5, 'stroke-dasharray': '10 6' }, ppcG);
  const ppc2Lbl = T(ppcG, 118, 66, 'PPC₂', { size: 20, weight: 800, fill: '#34D399' });

  // Interior point U moving north-east to boundary
  E('circle', { cx: -165, cy: 48, r: 7, fill: '#FF6B6B', opacity: 0.45 }, ppcG);
  T(ppcG, -184, 68, 'U', { size: 19, weight: 800, fill: '#FCA5A5' });
  const arrAct = arrow(ppcG, -158, 42, -98, -14, { color: '#F5B731', width: 4, head: 13 });
  const dotAct = E('circle', { cx: -165, cy: 48, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, ppcG);

  // Outward shift arrow
  const arrPot = arrow(ppcG, -42, -20, 12, -52, { color: '#34D399', width: 4.5, head: 14 });

  // Legend boxes on right side of panel
  E('rect', { x: 145, y: -116, width: 184, height: 82, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2 }, ppcG);
  T(ppcG, 237, -86, 'U → Curve', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ppcG, 237, -60, 'ACTUAL growth', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ppcG, 237, -42, '(uses idle factors)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: 145, y: -18, width: 184, height: 82, rx: 12, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2 }, ppcG);
  T(ppcG, 237, 12, 'PPC₁ → PPC₂', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ppcG, 237, 38, 'POTENTIAL growth', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ppcG, 237, 56, '(more capacity)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(ppcG, 0, 174, 'Never label PPC axes **Price** and **Quantity** — always two specific goods!', { size: 18.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FCA5A5', font: FB });

  const cElast = ibeconCard(d.fg,
    '**TWO INSTANT MYTH-BUSTERS:**\n• Zero-priced public schools & healthcare = **economic goods** (real **opportunity cost**!)\n• **Capital** = physical machinery, factories & ports — **NOT cash**!',
    { w: 700, size: 25, tab: "ELASTIC'S CHECK", tabCol: '#B45309', stroke: IBECON.gold, boldFill: '#FFE45C' });

  const cMacro = ibeconCard(d.fg,
    '**UNIT 1 DIPLOMA TOOLKIT (SL & HL CORE):**\n• **Scarcity, Opportunity Cost & PPC** · **5-Sector Circular Flow**\n• **Positive vs Normative** & **Ceteris Paribus** · **9 Key Concepts**\n• **4 Centuries of Economic Thought** (Smith → Raworth)',
    { w: 700, size: 24, tab: 'ROADMAP', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#56D69B' });

  const cErase = pill('EMERGENCY ERASER · BEFORE IA CHECK-IN!', { size: 24, fill: '#7F1D1D', stroke: '#FF6B6B' });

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
  d.pop(cDevon, at('devon1') + 0.08, end('devon1') + 0.2, 775, 345);
  d.pop(stmp, at('menon1') + 0.12, end('menon1') + 0.25, 615, 290);
  d.pop(ppcG, at('curve1') + 0.06, end('curve1') + 0.2, 785, 365);
  d.pop(cElast, at('elast1') + 0.08, end('elast1') + 0.2, 785, 355);
  d.pop(cMacro, at('macro1') + 0.08, end('macro1') + 0.2, 785, 355);
  d.pop(cErase, at('devon2') + 0.08, end('devon2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('menon1') && t < at('curve1')) stmp.set(P(t, at('menon1') + 0.12, 0.35, linear));
    if (t >= at('curve1') && t < at('elast1')) {
      const pAct = P(t, at('curve1') + 0.3, 1.3, easeOut);
      arrAct.set(pAct);
      attr(dotAct, 'cx', lerp(-165, -94, pAct));
      attr(dotAct, 'cy', lerp(48, -18, pAct));
      const pPot = P(t, at('curve1') + 1.8, 1.2, easeOut);
      op(ppc2Path, pPot); op(ppc2Lbl, pPot);
      arrPot.set(pPot);
    }
  };
});
