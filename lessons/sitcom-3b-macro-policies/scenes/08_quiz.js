/* Scene 8: Quick-fire quiz + callback stinger (outro card automatically hidden by ibeconQuizScene
   before sting1; Curve certifies Devon's Unit 3B policy desk examiner-proof as Devon jokes about
   cutting his marginal propensity to procrastinate before Unit 4!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'IB ECON ROOM E1 · UNIT 3B POLICY DESK', { size: 23, weight: 800, anchor: 'middle', fill: IBECON.gold, ls: 1 });
  const pass = T(panel, 0, -24, 'EXAMINER-PROOF DESK', { size: 46, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  VERTICAL M_s · k = 1÷(1−MPC) · DUAL SHIFT', { size: 19, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 126, '"Cutting my marginal propensity to procrastinate — see you in Unit 4!"', { size: 18.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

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
