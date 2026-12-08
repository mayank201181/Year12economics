/* Scene 8: Quick-fire quiz + callback stinger (outro card hidden by ibeconQuizScene before sting1;
   Policy certifies Devon's HL Paper 3 diagnostic Band 9-10 ready as he recommends one decisive bubble-tea break!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'IB ECON ROOM E1 · HL PAPER 3 DIAGNOSTIC', { size: 22.5, weight: 800, anchor: 'middle', fill: IBECON.gold, ls: 1 });
  const pass = T(panel, 0, -24, 'BAND 9–10 PAPER 3 READY', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  QUANT VERIFIED + D-A-T-E-C SEALED', { size: 19.5, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 126, '"Complementary policy: 5-min bubble-tea break — Ep 8 complete!"', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ibeconQuizScene(S, {
    accent: IBECON.accent,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ibeconPop(panel, t, at('sting1'), 760, 395);
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
