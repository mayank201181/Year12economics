/* Scene 0: Cold open (no card). IB Econ Room E1: Devon's 4-blunder Unit 4B Global Economy sheet ->
   Ms Menon CETERIS PANIC stamp -> Curve animated Forex Axis & Term Audit (USD per SGD vs Qty SGD,
   floating depreciate vs fixed devalue) -> Elastic BoP zero-sum + remittances + GII/MPI fix ->
   Policy Unit 4B roadmap -> Devon relabelling panic -> CETERIS PANIC Episode 7 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibeconDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(13,29,26,0.95)', stroke: o.stroke || IBECON.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibeconRoom(d.bg));
  d.add('title', ibeconTitle(d.bg, 'Episode 7: No Economy Is an Island'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const cLoc = pill('IB Econ Room E1 · Unit 4B: Global Economy (SL & HL)', { stroke: IBECON.accent });

  const cDevon = ibeconCard(d.fg,
    '1. "Floating SGD **devalued** on **P and Q** forex axes!"\n2. "The US Current Account deficit **unbalanced** its BoP!"\n3. "Put **remittances** in Finance — and **higher GII** rocks!"',
    { w: 700, size: 23, tab: "DEVON'S UNIT 4B SHEET", tabCol: '#0284C7', stroke: IBECON.accent, boldFill: '#FFE45C' });

  const stmp = ibeconStamp(d.fg, '0 / 4  CETERIS PANIC!', '#EF4444');

  // Showpiece: Animated Forex Axis & Terminology Audit
  const axG = G(d.fg);
  E('rect', { x: -355, y: -216, width: 710, height: 432, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, axG);
  T(axG, 0, -172, 'IB FOREX DIAGRAM AUDIT: LABEL BOTH CURRENCIES!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Wrong P/Q + "devalued"
  E('rect', { x: -332, y: -138, width: 316, height: 280, rx: 14, fill: 'rgba(239,68,68,0.10)', stroke: '#EF4444', 'stroke-width': 2.5 }, axG);
  T(axG, -174, -108, 'WRONG FOR FOREX!', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('line', { x1: -282, y1: 88, x2: -54, y2: 88, stroke: '#94A3B8', 'stroke-width': 3 }, axG);
  E('line', { x1: -282, y1: 88, x2: -282, y2: -74, stroke: '#94A3B8', 'stroke-width': 3 }, axG);
  T(axG, -292, -56, 'P', { size: 20, weight: 800, anchor: 'end', fill: '#EF4444' });
  T(axG, -48, 110, 'Q', { size: 20, weight: 800, anchor: 'end', fill: '#EF4444' });
  E('line', { x1: -255, y1: -50, x2: -82, y2: 72, stroke: '#94A3B8', 'stroke-width': 3.5 }, axG);
  E('line', { x1: -255, y1: 72, x2: -82, y2: -50, stroke: '#94A3B8', 'stroke-width': 3.5 }, axG);
  const badX = cross(axG, 50, '#EF4444'); tr(badX, -174, 12);
  T(axG, -174, 128, 'Generic P/Q & floating "devalued"!', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right panel: Correct Forex Axes
  E('rect', { x: 16, y: -138, width: 316, height: 280, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, axG);
  T(axG, 174, -108, 'CORRECT FOREX AXES', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 86, y1: 88, x2: 306, y2: 88, stroke: '#F8FAFC', 'stroke-width': 3.5 }, axG);
  E('line', { x1: 86, y1: 88, x2: 86, y2: -74, stroke: '#F8FAFC', 'stroke-width': 3.5 }, axG);
  const lblY = T(axG, 78, -56, 'USD/SGD', { size: 13.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const lblX = T(axG, 308, 110, 'Qty of SGD', { size: 14.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  const fxS = E('line', { x1: 112, y1: 70, x2: 274, y2: -54, stroke: '#38BDF8', 'stroke-width': 4 }, axG);
  const fxSL = T(axG, 278, -48, 'S', { size: 15, weight: 800, fill: '#38BDF8' });
  const fxD1 = E('line', { x1: 112, y1: -50, x2: 244, y2: 70, stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, axG);
  const fxD2 = E('line', { x1: 152, y1: -50, x2: 284, y2: 70, stroke: '#F5B731', 'stroke-width': 4 }, axG);
  const fxD2L = T(axG, 286, 74, 'D₂', { size: 14.5, weight: 800, fill: '#F5B731' });
  T(axG, 174, 128, 'Price of SGD in USD vs Qty of SGD', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  T(axG, 0, 184, '**Floating:** appreciate / depreciate   ·   **Fixed peg:** revalue / devalue!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  const cElast = ibeconCard(d.fg,
    '**THREE INSTANT UNIT 4B FIXES:**\n• Overall BoP ALWAYS sums to **0** (**CA + KA + FA + E&O = 0**)\n• Migrant **remittances** belong in **Secondary Income** (Current Account)\n• For **GII** and **MPI**, **LOWER** (closer to 0) is better!',
    { w: 700, size: 22, tab: "ELASTIC'S REALITY CHECK", tabCol: '#B45309', stroke: IBECON.gold, boldFill: '#FFE45C' });

  const cMacro = ibeconCard(d.fg,
    '**UNIT 4B ROADMAP (IB 4.5–4.10 · SL & HL):**\n• **4.5** Floating, Fixed & Managed Exchange Rates (MAS S$NEER)\n• **4.6** Balance of Payments & **[HL] Marshall–Lerner / J-Curve**\n• **4.7–4.9** HDI, IHDI, GII, MPI, HPI & Poverty Cycle Barriers\n• **4.10** Trade, FDI, Aid, Microfinance, M-Pesa, IMF & World Bank',
    { w: 700, size: 21.5, tab: 'UNIT 4B MAP', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#56D69B' });

  const cErase = pill('EMERGENCY ERASER · RELABEL USD PER SGD!', { size: 23, fill: '#7F1D1D', stroke: '#FF6B6B' });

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
      const pR = P(t, at('curve1') + 0.85, 0.65, easeOut);
      op(lblY, pR); op(lblX, pR); op(fxS, pR); op(fxSL, pR); op(fxD1, pR);
      const pD = P(t, at('curve1') + 1.5, 0.65, easeOut);
      op(fxD2, pD); op(fxD2L, pD);
    }
  };
});
