/* Scene 0: Cold open (no card). IB Econ Room E1: Devon's 4-error Unit 3B crisis plan ->
   Ms Menon examiner alert stamp -> Policy Central Bank vs Govt + Flow vs Stock split ->
   Elastic multiplier formula correction -> Curve animated Dual AD/LRAS preview on labelled axes ->
   Devon panic -> CETERIS PANIC Episode 5 title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibeconDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 24, fill: o.fill || 'rgba(13,29,26,0.95)', stroke: o.stroke || IBECON.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibeconRoom(d.bg));
  d.add('title', ibeconTitle(d.bg, 'Episode 5: Pushing on a String'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const cLoc = pill('IB Econ Room E1 · Singapore · Unit 3B (SL & HL)', { stroke: IBECON.accent });

  const cDevon = ibeconCard(d.fg,
    '1. "The **central bank** cuts personal income tax"\n2. "A smaller annual **deficit** shrinks **national debt**"\n3. "Keynesian multiplier: **k = 1 ÷ MPC**"\n4. "Rail investment shifts **ONLY LRAS** (axes P & Q)"',
    { w: 700, size: 23.5, tab: "DEVON'S UNIT 3B CRISIS PLAN", tabCol: '#0284C7', stroke: IBECON.accent, boldFill: '#FFE45C' });

  const stmp = ibeconStamp(d.fg, '0 / 4  EXAMINER ALERT', '#EF4444');

  // Policy: Central Bank vs Government + Flow vs Stock ('macro1')
  const polG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, polG);
  T(polG, 0, -168, 'NEVER MIX UP THE POLICY LEVERS!', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top split: Monetary vs Fiscal
  E('rect', { x: -330, y: -136, width: 318, height: 152, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.8 }, polG);
  T(polG, -171, -100, 'MONETARY POLICY', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(polG, -171, -66, 'Run by the **CENTRAL BANK**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(polG, -171, -36, 'Interest rates & Money supply', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(polG, -171, -8, '(Fed · BoE · ECB · MAS)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  E('rect', { x: 12, y: -136, width: 318, height: 152, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.8 }, polG);
  T(polG, 171, -100, 'FISCAL POLICY', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(polG, 171, -66, 'Run by the **GOVERNMENT**', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(polG, 171, -36, 'Taxation (T) & Spending (G)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(polG, 171, -8, '(Treasury / Parliament)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom bar: Deficit Flow vs Debt Stock
  E('rect', { x: -330, y: 38, width: 660, height: 148, rx: 14, fill: 'rgba(245,183,49,0.10)', stroke: '#F5B731', 'stroke-width': 2.8 }, polG);
  T(polG, 0, 74, 'FLOW  vs  STOCK', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(polG, 0, 114, '**Budget Deficit (G > T)** = yearly **FLOW** (adds to debt)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(polG, 0, 150, '**National Debt** = accumulated **STOCK** (only a surplus shrinks it!)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });

  // Elastic: HL Multiplier correction ('elast1')
  const multG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, multG);
  T(multG, 0, -162, '[HL] #1 PAPER 3 MULTIPLIER BLUNDER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -310, y: -124, width: 620, height: 108, rx: 16, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 3 }, multG);
  T(multG, 0, -84, 'WRONG FORMULA', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(multG, 0, -38, 'k  =  1 ÷ MPC', { size: 38, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const badStrike = strike(multG, -155, -50, 155, '#EF4444');

  const goodBox = G(multG);
  E('rect', { x: -310, y: 12, width: 620, height: 166, rx: 16, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 3.5 }, goodBox);
  T(goodBox, 0, 50, 'EXACT KEYNESIAN MULTIPLIER [HL]', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(goodBox, 0, 102, 'k  =  1 ÷ (1 − MPC)', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(goodBox, 0, 148, '=  1 ÷ (MPS + MPT + MPM)', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Showpiece: Curve's Dual AD + LRAS Animated Preview ('curve1')
  const diagG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, diagG);
  T(diagG, 0, -176, 'DUAL EFFECT: CAPITAL SPENDING SHIFTS AD AND LRAS!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes (origin -245, 130)
  E('line', { x1: -245, y1: 130, x2: 110, y2: 130, stroke: '#F8FAFC', 'stroke-width': 3.5 }, diagG);
  E('line', { x1: -245, y1: 130, x2: -245, y2: -124, stroke: '#F8FAFC', 'stroke-width': 3.5 }, diagG);
  T(diagG, -68, 168, 'Real GDP (Y)  — NEVER Q!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  const ylC = G(diagG); tr(ylC, -304, 4, 1, -90);
  T(ylC, 0, 0, 'Average Price Level (PL)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // LRAS1 & AD1
  E('line', { x1: -110, y1: -112, x2: -110, y2: 130, stroke: '#94A3B8', 'stroke-width': 3.5 }, diagG);
  T(diagG, -110, -118, 'LRAS₁', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('line', { x1: -224, y1: -88, x2: -16, y2: 102, stroke: '#38BDF8', 'stroke-width': 3.5 }, diagG);
  T(diagG, -12, 108, 'AD₁', { size: 15, weight: 800, fill: '#7DD3FC' });

  // Animated Phase 1: AD1 -> AD2
  const ad2G = G(diagG);
  E('line', { x1: -144, y1: -108, x2: 76, y2: 94, stroke: '#FFE45C', 'stroke-width': 4 }, ad2G);
  T(ad2G, 82, 98, 'AD₂', { size: 15.5, weight: 800, fill: '#FFE45C' });
  const adArr = arrow(ad2G, -158, -42, -98, -42, { color: '#FFE45C', width: 3.8, head: 11 });

  // Animated Phase 2: LRAS1 -> LRAS2
  const lras2G = G(diagG);
  E('line', { x1: 10, y1: -112, x2: 10, y2: 130, stroke: '#34D399', 'stroke-width': 4.2 }, lras2G);
  T(lras2G, 10, -118, 'LRAS₂', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const lrArr = arrow(lras2G, -100, -76, -2, -76, { color: '#34D399', width: 3.8, head: 11 });

  // Right callout box
  E('rect', { x: 130, y: -120, width: 204, height: 256, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.5 }, diagG);
  T(diagG, 232, -88, 'TWO STEPS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(diagG, 232, -52, '1. Short Run:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(diagG, 232, -30, 'G↑ shifts AD₁ → AD₂', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(diagG, 232, 16, '2. Long Run:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(diagG, 232, 38, 'New rail expands', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(diagG, 232, 58, 'LRAS₁ → LRAS₂!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  E('line', { x1: 148, y1: 82, x2: 316, y2: 82, stroke: '#334155', 'stroke-width': 2 }, diagG);
  T(diagG, 232, 112, 'Axes: PL & Real GDP!', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const cDesk = pill('REBUILDING UNIT 3B POLICY DESK · SL + HL!', { size: 24, fill: '#7F1D1D', stroke: '#FF6B6B' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('devon1') - 0.05, { set: 'room', cast: { devon: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('menon1') - 0.05, { set: 'room', cast: { ms_menon: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, devon: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('macro1') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('elast1') - 0.05, { conf: 'elast', cast: { elast: { x: 240, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('curve1') - 0.05, { conf: 'curve', cast: { curve: { x: 240, y: 430, s: 1.0, mood: 'happy' } } })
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
  d.lower('macro', at('macro1') + 0.1, 2.7);
  d.lower('elast', at('elast1') + 0.1, 2.7);
  d.lower('curve', at('curve1') + 0.1, 2.7);
  d.shake(at('menon1') + 0.1, 9);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 545);
  d.pop(cDevon, at('devon1') + 0.08, end('devon1') + 0.2, 775, 345);
  d.pop(stmp, at('menon1') + 0.12, end('menon1') + 0.25, 615, 290);
  d.pop(polG, at('macro1') + 0.06, end('macro1') + 0.2, 785, 370);
  d.pop(multG, at('elast1') + 0.06, end('elast1') + 0.2, 785, 370);
  d.pop(diagG, at('curve1') + 0.06, end('curve1') + 0.2, 785, 370);
  d.pop(cDesk, at('devon2') + 0.08, end('devon2') + 0.2, 760, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('menon1') && t < at('macro1')) stmp.set(P(t, at('menon1') + 0.12, 0.35, linear));
    if (t >= at('elast1') && t < at('curve1')) {
      badStrike.set(P(t, at('elast1') + 0.35, 0.55, easeOut));
      op(goodBox, P(t, at('elast1') + 0.75, 0.55, easeOut));
    }
    if (t >= at('curve1') && t < at('devon2')) {
      const p1 = P(t, at('curve1') + 0.3, 0.9, easeOut);
      op(ad2G, p1); adArr.set(p1);
      const p2 = P(t, at('curve1') + 1.5, 0.9, easeOut);
      op(lras2G, p2); lrArr.set(p2);
    }
  };
});
