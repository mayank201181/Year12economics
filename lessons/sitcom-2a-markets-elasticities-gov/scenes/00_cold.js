/* Scene 0: Cold open (no card). IB Econ Room E1: Devon's 3-error Unit 2A mock sheet ->
   Ms Menon CETERIS PANIC stamp -> Curve animated Movement-Along vs Curve-Shift side-by-side ->
   Elastic PED-along-a-line + YED sign check -> Policy Unit 2A roadmap -> Devon eraser panic ->
   CETERIS PANIC Episode 2 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibeconDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(13,29,26,0.95)', stroke: o.stroke || IBECON.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibeconRoom(d.bg));
  d.add('title', ibeconTitle(d.bg, 'Episode 2: Shift Happens'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const cLoc = pill('IB Econ Room E1 · Unit 2A: Microeconomics (SL & HL)', { stroke: IBECON.accent });

  const cDevon = ibeconCard(d.fg,
    '1. "Coffee got cheaper, so the **demand curve shifted right**"\n2. "**PED stays constant** along a straight-line demand curve"\n3. "I put the **rent ceiling above equilibrium** to cut rents"',
    { w: 700, size: 24, tab: "DEVON'S UNIT 2A SHEET", tabCol: '#0284C7', stroke: IBECON.accent, boldFill: '#FFE45C' });

  const stmp = ibeconStamp(d.fg, '0 / 3  CETERIS PANIC!', '#EF4444');

  // Showpiece: Animated Movement-Along vs Curve-Shift Comparator
  const cmpG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, cmpG);
  T(cmpG, 0, -162, 'MOVEMENT ALONG D  vs  SHIFT OF ENTIRE D CURVE', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: Movement along D (own price falls)
  E('rect', { x: -332, y: -130, width: 318, height: 280, rx: 14, fill: 'rgba(56,189,248,0.09)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cmpG);
  T(cmpG, -173, -98, 'OWN PRICE FALLS (P₁ → P₂)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  E('line', { x1: -286, y1: 102, x2: -46, y2: 102, stroke: '#E2E8F0', 'stroke-width': 3 }, cmpG);
  E('line', { x1: -286, y1: 102, x2: -286, y2: -68, stroke: '#E2E8F0', 'stroke-width': 3 }, cmpG);
  T(cmpG, -296, -54, 'P', { size: 16, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  T(cmpG, -42, 122, 'Q', { size: 16, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  E('line', { x1: -260, y1: -54, x2: -76, y2: 86, stroke: '#38BDF8', 'stroke-width': 4.5 }, cmpG);
  T(cmpG, -68, 86, 'D₁', { size: 17, weight: 800, fill: '#38BDF8' });
  E('circle', { cx: -214, cy: -19, r: 6.5, fill: '#94A3B8' }, cmpG);
  const movArr = arrow(cmpG, -206, -13, -138, 39, { color: '#FFE45C', width: 4, head: 13 });
  const movDot = E('circle', { cx: -214, cy: -19, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, cmpG);
  T(cmpG, -173, 134, 'Extension ALONG D₁ (same curve!)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right panel: Shift of D (non-price determinant)
  E('rect', { x: 14, y: -130, width: 318, height: 280, rx: 14, fill: 'rgba(52,211,153,0.10)', stroke: '#34D399', 'stroke-width': 2.5 }, cmpG);
  T(cmpG, 173, -98, 'NON-PRICE SHIFTER (e.g. Income ↑)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 60, y1: 102, x2: 300, y2: 102, stroke: '#E2E8F0', 'stroke-width': 3 }, cmpG);
  E('line', { x1: 60, y1: 102, x2: 60, y2: -68, stroke: '#E2E8F0', 'stroke-width': 3 }, cmpG);
  T(cmpG, 50, -54, 'P', { size: 16, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  T(cmpG, 304, 122, 'Q', { size: 16, weight: 800, anchor: 'end', fill: '#E2E8F0' });
  E('line', { x1: 82, y1: -50, x2: 204, y2: 86, stroke: '#94A3B8', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, cmpG);
  T(cmpG, 206, 94, 'D₁', { size: 16, weight: 800, fill: '#CBD5E1' });
  const shfD2 = E('line', { x1: 148, y1: -50, x2: 270, y2: 86, stroke: '#34D399', 'stroke-width': 4.5 }, cmpG);
  const shfLbl = T(cmpG, 272, 92, 'D₂', { size: 17, weight: 800, fill: '#34D399' });
  const shfArr = arrow(cmpG, 148, 16, 204, 16, { color: '#56D69B', width: 4.5, head: 14 });
  T(cmpG, 173, 134, 'Entire curve shifts right: D₁ → D₂', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  T(cmpG, 0, 184, 'Always label **Price (P)** on the vertical axis and **Quantity (Q)** on the horizontal!', { size: 17, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  const cElast = ibeconCard(d.fg,
    '**TWO INSTANT ELASTICITY FIXES:**\n• Straight-line demand has constant slope, YET **PED falls: ∞ → 1 → 0**!\n• **PED** takes absolute value — NEVER drop the plus/minus sign on **YED**!',
    { w: 700, size: 24, tab: "ELASTIC'S CHECK", tabCol: '#B45309', stroke: IBECON.gold, boldFill: '#FFE45C' });

  const cMacro = ibeconCard(d.fg,
    '**UNIT 2A ROADMAP (IB FA2022 · 2.1–2.7):**\n• **2.1–2.3** Markets, Price Mechanism & Social Surplus (**+ HL Linear**)\n• **2.4** Behavioural Economics & Nudges (**HL**) · **2.5–2.6** PED, YED & PES\n• **2.7** Price Ceilings (below P_e!), Floors, Indirect Taxes & Subsidies',
    { w: 700, size: 22.5, tab: 'UNIT 2A MAP', tabCol: '#5B21B6', stroke: IBECON.violet, boldFill: '#56D69B' });

  const cErase = pill('EMERGENCY ERASER · UN-SHIFT THAT CURVE!', { size: 23, fill: '#7F1D1D', stroke: '#FF6B6B' });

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
  d.pop(cmpG, at('curve1') + 0.06, end('curve1') + 0.2, 785, 370);
  d.pop(cElast, at('elast1') + 0.08, end('elast1') + 0.2, 785, 355);
  d.pop(cMacro, at('macro1') + 0.08, end('macro1') + 0.2, 785, 355);
  d.pop(cErase, at('devon2') + 0.08, end('devon2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('menon1') && t < at('curve1')) stmp.set(P(t, at('menon1') + 0.12, 0.35, linear));
    if (t >= at('curve1') && t < at('elast1')) {
      const pM = P(t, at('curve1') + 0.25, 1.3, easeOut);
      movArr.set(pM);
      attr(movDot, 'cx', lerp(-214, -134, pM));
      attr(movDot, 'cy', lerp(-19, 42, pM));
      const pS = P(t, at('curve1') + 1.6, 1.1, easeOut);
      op(shfD2, pS); op(shfLbl, pS); shfArr.set(pS);
    }
  };
});
