/* Scene 0: Cold open (no card). IB Econ Room E1: Devon's error-packed Unit 2B mock sheet ->
   Ms Menon examiner alert stamp -> Curve animated split mini-diagram (DWL arrowhead to Q* +
   Monopoly MC=MR up to D=AR) -> Elastic merit vs pure public goods card -> Policy Unit 2B
   roadmap -> Devon ruler panic -> CETERIS PANIC Episode 3 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibeconDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(13,29,26,0.95)', stroke: o.stroke || IBECON.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibeconRoom(d.bg));
  d.add('title', ibeconTitle(d.bg, 'Episode 3: Who Pays for the Smog?'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const cLoc = pill('IB Econ Room E1 · Singapore · Unit 2B (SL & HL)', { stroke: IBECON.accent });

  const cDevon = ibeconCard(d.fg,
    '1. "State hospitals are **pure public goods** (tax-funded)"\n2. "Externality welfare loss triangle points **right to Qₘ**"\n3. "Monopoly price sits right at **MC = MR**"',
    { w: 700, size: 25, tab: "DEVON'S UNIT 2B MOCK", tabCol: '#0284C7', stroke: IBECON.accent, boldFill: '#FFE45C' });

  const stmp = ibeconStamp(d.fg, '0 / 3  EXAMINER ALERT', '#EF4444');

  // Showpiece: Curve's Split Animated Mini-Diagram (DWL arrowhead to Q* | Monopoly Up to D=AR)
  const diagG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, diagG);
  T(diagG, 0, -168, 'TWO UNBREAKABLE UNIT 2B DIAGRAM RULES', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // LEFT HALF: Negative Production Externality (DWL points LEFT to Q*)
  E('rect', { x: -332, y: -136, width: 322, height: 298, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#34D399', 'stroke-width': 2 }, diagG);
  T(diagG, -171, -106, 'SL: DWL POINTS TO Q*', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Axes left: origin (-290, 110)
  E('line', { x1: -290, y1: 110, x2: -36, y2: 110, stroke: '#E2E8F0', 'stroke-width': 3 }, diagG);
  E('line', { x1: -290, y1: 110, x2: -290, y2: -86, stroke: '#E2E8F0', 'stroke-width': 3 }, diagG);
  T(diagG, -36, 134, 'Q', { size: 16, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(diagG, -298, -72, '$', { size: 16, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  // Exact coords: u in [0,240], v in [0,185]: D: v=170-0.65u; MPC: v=14+0.65u -> Qm: u=120, v=92 (-170, 18)
  // MSC: v=66+0.65u -> Q*: u=80, v=118 (-210, -8). At Qm (u=120): v_MSC=144 (-170, -34), v_MSB=92 (-170, 18)
  const dwlTri = E('polygon', { points: '-210,-8 -170,-34 -170,18', fill: '#F59E0B', 'fill-opacity': 0.72, stroke: '#FDE68A', 'stroke-width': 2.5 }, diagG);
  E('line', { x1: -275, y1: -50, x2: -62, y2: 88, stroke: '#38BDF8', 'stroke-width': 3.5 }, diagG);
  T(diagG, -58, 96, 'MPB=MSB', { size: 12.5, weight: 800, anchor: 'end', fill: '#7DD3FC' });
  E('line', { x1: -270, y1: 83, x2: -85, y2: -37, stroke: '#94A3B8', 'stroke-width': 3 }, diagG);
  T(diagG, -64, -36, 'MPC', { size: 13.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  E('line', { x1: -270, y1: 31, x2: -115, y2: -70, stroke: '#FF6B6B', 'stroke-width': 3.8 }, diagG);
  T(diagG, -95, -66, 'MSC', { size: 14, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  E('line', { x1: -210, y1: -8, x2: -210, y2: 110, stroke: '#FDE68A', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, diagG);
  E('line', { x1: -170, y1: 18, x2: -170, y2: 110, stroke: '#94A3B8', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, diagG);
  T(diagG, -210, 132, 'Q*', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(diagG, -170, 132, 'Qₘ', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  const arrLeft = arrow(diagG, -134, -8, -198, -8, { color: '#FFE45C', width: 3.5, head: 11 });

  // RIGHT HALF: Monopoly Cross MC=MR -> UP to D=AR for Pm
  E('rect', { x: 10, y: -136, width: 322, height: 298, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#F5B731', 'stroke-width': 2 }, diagG);
  T(diagG, 171, -106, 'HL: GO UP TO D = AR', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Axes right: origin (52, 110)
  E('line', { x1: 52, y1: 110, x2: 306, y2: 110, stroke: '#E2E8F0', 'stroke-width': 3 }, diagG);
  E('line', { x1: 52, y1: 110, x2: 52, y2: -86, stroke: '#E2E8F0', 'stroke-width': 3 }, diagG);
  T(diagG, 306, 134, 'Q', { size: 16, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(diagG, 44, -72, '$', { size: 16, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  // D=AR: (52,-70) to (292,110) slope +0.75; MR: (52,-70) to (172,110) slope +1.5
  // MC: rising through (136, 56) where MR = -70 + 1.5*84 = 56! At x=136, D = -70 + 0.75*84 = -7 (Pm!)
  E('line', { x1: 52, y1: -70, x2: 292, y2: 110, stroke: '#34D399', 'stroke-width': 3.5 }, diagG);
  T(diagG, 294, 92, 'D=AR', { size: 13.5, weight: 800, anchor: 'end', fill: '#56D69B' });
  E('line', { x1: 52, y1: -70, x2: 172, y2: 110, stroke: '#A78BFA', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, diagG);
  T(diagG, 184, 102, 'MR', { size: 13.5, weight: 800, fill: '#C4B5FD' });
  E('path', { d: 'M80,78 Q120,66 136,56 Q180,32 228,-54', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.8 }, diagG);
  T(diagG, 234, -50, 'MC', { size: 14, weight: 800, fill: '#FCA5A5' });
  E('line', { x1: 136, y1: 56, x2: 136, y2: 110, stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, diagG);
  E('circle', { cx: 136, cy: 56, r: 6, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, diagG);
  T(diagG, 136, 132, 'Qₘ', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const upArr = arrow(diagG, 136, 48, 136, 1, { color: '#FFE45C', width: 4, head: 12 });
  const pmDot = E('circle', { cx: 136, cy: -7, r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, diagG);
  const pmDash = E('line', { x1: 52, y1: -7, x2: 136, y2: -7, stroke: '#FFE45C', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, diagG);
  const pmLbl = T(diagG, 44, -2, 'Pₘ', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });

  T(diagG, 0, 188, 'Base at **Qₘ**, tip at **Q∗**  ·  Cross **MC = MR**, shoot **UP** to **D = AR**!', { size: 18, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  const cElast = ibeconCard(d.fg,
    '**MERIT GOOD vs PURE PUBLIC GOOD:**\n• State hospitals & schools = **rivalrous + excludable** → **Merit goods**!\n• Street lights & defence = **non-rivalrous + non-excludable** → **Free-riding**!',
    { w: 700, size: 24, tab: "ELASTIC'S CHECK", tabCol: '#B45309', stroke: IBECON.gold, boldFill: '#FFE45C' });

  const cMacro = ibeconCard(d.fg,
    '**UNIT 2B ROADMAP (SL CORE + HL EXTENSION):**\n• **SL:** 2.8 Externalities & CPRs · 2.9 Public Goods\n• **HL:** 2.10 Asymmetric Info · 2.11 Costs, PC, Monopoly, Mono. Comp., Oligopoly & Game Theory · 2.12 Equity',
    { w: 700, size: 23.5, tab: 'EPISODE 3 MAP', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#56D69B' });

  const cRuler = pill('EMERGENCY RULER · PAPER 1 MOCK LOADING!', { size: 24, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('devon1') - 0.05, { set: 'room', cast: { devon: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('menon1') - 0.05, { set: 'room', cast: { ms_menon: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, devon: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('curve1') - 0.05, { conf: 'curve', cast: { curve: { x: 240, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('elast1') - 0.05, { conf: 'elast', cast: { elast: { x: 240, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('macro1') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 430, s: 1.0, mood: 'happy' } } })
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
  d.pop(cDevon, at('devon1') + 0.08, end('devon1') + 0.2, 775, 345);
  d.pop(stmp, at('menon1') + 0.12, end('menon1') + 0.25, 615, 290);
  d.pop(diagG, at('curve1') + 0.06, end('curve1') + 0.2, 785, 370);
  d.pop(cElast, at('elast1') + 0.08, end('elast1') + 0.2, 785, 355);
  d.pop(cMacro, at('macro1') + 0.08, end('macro1') + 0.2, 785, 355);
  d.pop(cRuler, at('devon2') + 0.08, end('devon2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('menon1') && t < at('curve1')) stmp.set(P(t, at('menon1') + 0.12, 0.35, linear));
    if (t >= at('curve1') && t < at('elast1')) {
      const pL = P(t, at('curve1') + 0.35, 1.0, easeOut);
      op(dwlTri, pL); arrLeft.set(pL);
      const pR = P(t, at('curve1') + 2.4, 1.1, easeOut);
      upArr.set(pR); op(pmDot, pR); op(pmDash, pR); op(pmLbl, pR);
    }
  };
});
