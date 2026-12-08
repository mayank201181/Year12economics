/* Scene 6: 2.12 The Market's Inability to Achieve Equity [HL].
   Equality (positive) vs Equity (normative) -> 3-Pillar Equity Failure board (Initial Factor
   Endowments, Effective Demand "Dollar Votes", Market Power Regressive Surplus Transfer) ->
   Animated Policy Balance Scale (Equity Policies vs Efficiency Trade-offs) -> Paper 1 Part (b) Rubric. */
scene('equity', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('macro'); d.who('curve'); d.who('elast');

  // 1. Equality vs Equity ('eqdef')
  const defG = ibeconCompare(d.fg,
    { title: 'EQUALITY (POSITIVE)', col: '#38BDF8', body: 'Objective, measurable sameness.\n• Identical income or wealth shares\n• Can be tested statistically (Gini)' },
    { title: 'EQUITY (NORMATIVE)', col: '#34D399', body: '**Fairness** & basic human needs.\n• Value judgement on justice\n• Free markets fail equity even if efficient!' },
    { w: 710 });

  // 2. Three Market Mechanisms Failing Equity ('endow', 'votes', 'power')
  const failG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, failG);
  T(failG, 0, -178, 'WHY FREE MARKETS FAIL EQUITY [HL 2.12]', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mkPillar = (y, num, title, desc, col) => {
    const pg = G(failG);
    E('rect', { x: -322, y, width: 644, height: 102, rx: 14, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2.8 }, pg);
    E('rect', { x: -306, y: y + 18, width: 64, height: 64, rx: 12, fill: col }, pg);
    T(pg, -274, y + 60, num, { size: 30, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(pg, -226, y + 40, title, { size: 18.5, weight: 800, fill: col });
    T(pg, -226, y + 74, desc, { size: 14.2, weight: 700, fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });
    return pg;
  };
  const p1 = mkPillar(-142, '1', 'UNEQUAL INITIAL FACTOR ENDOWMENTS', 'Unequal wealth, land & human capital compound across generations.', '#A78BFA');
  const p2 = mkPillar(-22, '2', 'EFFECTIVE DEMAND ("DOLLAR VOTES")', 'Markets serve only buyers willing **and able** to pay — excluding the poor.', '#38BDF8');
  const p3 = mkPillar(98, '3', 'MARKET POWER TRANSFERS SURPLUS UPWARD', 'Monopolies set **P > MC**, shifting surplus regressively to shareholders.', '#FF6B6B');

  // 3. Showpiece: Animated Equity vs Efficiency Policy Scale ('tradeoff')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, trG);
  T(trG, 0, -174, 'THE EQUITY–EFFICIENCY POLICY TRADE-OFF [HL]', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Fulcrum + oscillating beam
  E('polygon', { points: '0,108 -34,158 34,158', fill: '#F5B731', stroke: '#0F172A', 'stroke-width': 3 }, trG);
  const beam = G(trG); tr(beam, 0, 108);
  E('line', { x1: -235, y1: 0, x2: 235, y2: 0, stroke: '#E2E8F0', 'stroke-width': 8, 'stroke-linecap': 'round' }, beam);
  E('circle', { cx: 0, cy: 0, r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, beam);

  // Left pan: Equity Toolkit
  E('rect', { x: -318, y: -124, width: 292, height: 196, rx: 14, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2.5 }, trG);
  T(trG, -172, -92, 'EQUITY INTERVENTIONS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(trG, -172, -56, '• Progressive income taxes', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(trG, -172, -28, '• Transfer payments (welfare)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(trG, -172, 0, '• Subsidised / direct merit goods', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(trG, -172, 28, '• Minimum wages & antitrust', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Right pan: Efficiency / Incentive Trade-offs
  E('rect', { x: 26, y: -124, width: 292, height: 196, rx: 14, fill: 'rgba(245,158,11,0.14)', stroke: '#F59E0B', 'stroke-width': 2.5 }, trG);
  T(trG, 172, -92, 'EFFICIENCY TRADE-OFFS', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(trG, 172, -56, '• Work & investment incentives', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(trG, 172, -28, '• Government budget opp. cost', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(trG, 172, 0, '• Admin & compliance costs', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(trG, 172, 28, '• Possible unintended distortions', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(trG, 0, 190, 'Top IB essays weigh BOTH sides instead of claiming one policy is flawless!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Paper 1 Part (b) 15-Mark Rubric ('paper1')
  const rubG = ibeconSteps(d.fg, 'PAPER 1 PART (b) 15-MARK ESSAY BLUEPRINT', [
    ['1. DEFINE', 'Define **equity vs equality** upfront'],
    ['2. DIAGRAMS', 'Exact axes, **Q∗** tips, **MC = min AC**'],
    ['3. EVALUATE', 'Compare **TWO** policies (PED, SR/LR)'],
    ['4. EXAMPLES', 'Cite **SG Carbon Tax, EU ETS, OPEC+**'],
  ], { w: 710, stroke: IBECON.gold });

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('endow') - 0.05, { conf: 'macro', cast: { macro: { x: 235, y: 445, s: 1.0, mood: 'neutral' } } })
    .shot(at('votes') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('power') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('tradeoff') - 0.05, { conf: 'macro', cast: { macro: { x: 235, y: 445, s: 1.0, mood: 'happy' } } })
    .shot(at('paper1') - 0.05, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(defG, at('eqdef') + 0.06, end('eqdef') + 0.2, 780, 380);
  d.pop(failG, at('endow') + 0.06, end('power') + 0.2, 780, 385);
  d.pop(trG, at('tradeoff') + 0.06, end('tradeoff') + 0.2, 785, 385);
  d.pop(rubG, at('paper1') + 0.06, end('paper1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('endow') && t <= end('power') + 0.3) {
      op(p1, P(t, at('endow') + 0.1, 0.4, pop));
      op(p2, t >= at('votes') - 0.05 ? P(t, at('votes') + 0.08, 0.4, pop) : 0.15);
      op(p3, t >= at('power') - 0.05 ? P(t, at('power') + 0.08, 0.4, pop) : 0.15);
    }
    if (t >= at('tradeoff') && t <= end('tradeoff') + 0.3) {
      const ang = S.reduce ? 0 : Math.sin((t - at('tradeoff')) * 2.2) * 5.5;
      tr(beam, 0, 108, 1, ang);
    }
    if (t >= at('paper1') && t <= end('paper1') + 0.4) {
      rubG.step(1 + 3.5 * P(t, at('paper1') + 0.1, end('paper1') - at('paper1') - 0.6, linear));
    }
  };
});
