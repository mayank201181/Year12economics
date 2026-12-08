/* Scene 4: Macro II — Keynesian Open-Economy Multiplier & Closing Deflationary Gaps.
   Showpiece: Animated Keynesian AD/AS Gap-Closure Diagram ($420bn -> $480bn = $60bn gap;
   MPW = 0.15 + 0.15 + 0.10 = 0.40 -> k = 2.5 -> Delta G = $24bn) showing intermediate AD1+Delta G,
   full k * Delta G shift to AD2, and upward-sloping AS inflation warning (PL1 -> PL2). */
scene('macromult', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('stage', ibeconStageBg(d.bg));
  d.add('room', ibeconRoom(d.bg));
  d.who('elast'); d.who('ms_menon'); d.who('curve'); d.who('devon'); d.who('macro');

  // 1. S-T-M Leaks & Multiplier Card ('leaks')
  const leakSteps = ibeconSteps(d.fg, 'OPEN-ECONOMY MULTIPLIER: S-T-M LEAKS', [
    ['S-T-M', '**MPW = MPS + MPT + MPM** (Save, Tax, iMport)'],
    ['IDENTITY', '**MPC_d + MPW = 1** (domestic re-spending)'],
    ['FORMULA', '**k = 1 / (1 − MPC_d) = 1 / MPW**'],
    ['SERIES', 'Infinite rounds: **1 + c + c² + c³ + …**'],
  ], { w: 710, stroke: IBECON.gold });

  // 2. Open-Economy MPC Trap Comparator ('mpctrap')
  const mpcCmp = ibeconCompare(d.fg,
    { title: 'WRONG: IGNORE MPM!', col: '#FF6B6B', body: 'Total MPC = **0.80** (includes MPM = **0.20**):\nk = 1 / (1 − 0.80) = **5.0** ✗\nForgets that 20% leaks straight into imports!' },
    { title: 'RIGHT: USE MPC_d OR MPW!', col: '#56D69B', body: 'Domestic re-spending:\n**MPC_d = 0.80 − 0.20 = 0.60**\nk = 1 / 0.40 = **2.5** ✓\nSafest: always sum **MPS + MPT + MPM**!' },
    { w: 720 });

  // 3. SHOWPIECE: Animated Keynesian AD/AS Multiplier & Gap Closure ('gapmath', 'taxmult', 'realmult')
  const adG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, adG);
  const adBdg = chip(adG, 'KEYNESIAN AD/AS · MULTIPLIER CHAIN', { size: 15.5, fill: '#047857', stroke: '#6EE7B7', sw: 2.5, color: '#FFFFFF' });
  tr(adBdg, -172, -228, 1, -1.2);
  T(adG, 0, -176, 'CLOSING A $60 BN DEFLATIONARY GAP (k = 2.5)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes left panel: origin (-280, 120) to x=45, y=-132
  E('line', { x1: -280, y1: 120, x2: 48, y2: 120, stroke: '#F8FAFC', 'stroke-width': 3.5 }, adG);
  E('line', { x1: -280, y1: 120, x2: -280, y2: -132, stroke: '#F8FAFC', 'stroke-width': 3.5 }, adG);
  T(adG, -288, -118, 'PL', { size: 15.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(adG, -116, 164, 'Real GDP (Y)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Keynesian L-AS curve: horizontal y=68 from x=-270 to -145, curving up through (-62, 18) to vertical at x=-26 (-120)
  E('path', { d: 'M -270,68 L -145,68 Q -70,68 -44,10 Q -28,-35 -26,-122', fill: 'none', stroke: '#34D399', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, adG);
  T(adG, -18, -110, 'Keynesian AS', { size: 14, weight: 800, fill: '#34D399' });

  // Yf vertical dashed guide at x=-26
  E('line', { x1: -26, y1: -122, x2: -26, y2: 120, stroke: '#34D399', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, adG);
  T(adG, -26, 142, 'Yf=$480b', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // AD1: (-246,-54) to (-116, 98), meets AS flat y=68 at x=-142
  E('line', { x1: -246, y1: -54, x2: -116, y2: 98, stroke: '#38BDF8', 'stroke-width': 4 }, adG);
  T(adG, -114, 108, 'AD₁', { size: 14.5, weight: 800, fill: '#38BDF8' });
  E('line', { x1: -142, y1: 68, x2: -142, y2: 120, stroke: '#38BDF8', 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }, adG);
  E('line', { x1: -280, y1: 68, x2: -142, y2: 68, stroke: '#94A3B8', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, adG);
  E('circle', { cx: -142, cy: 68, r: 5.5, fill: '#38BDF8' }, adG);
  T(adG, -142, 142, 'Y₁=$420b', { size: 13.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(adG, -288, 72, 'PL₁', { size: 14, weight: 800, anchor: 'end', fill: '#CBD5E1' });

  // Intermediate AD1 + Delta G (dashed sky)
  const adMid = E('line', { x1: -210, y1: -54, x2: -80, y2: 98, stroke: '#93C5FD', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, adG);

  // Final AD2 (gold/amber): (-152,-82) to (2, 98), intersects curving AS near (-54, 24)
  const ad2 = E('line', { x1: -152, y1: -82, x2: 2, y2: 98, stroke: '#F5B731', 'stroke-width': 4.5 }, adG);
  const ad2Lbl = T(adG, 4, 104, 'AD₂', { size: 14.5, weight: 800, fill: '#F5B731' });
  const shArr = arrow(adG, -196, -12, -108, -12, { color: '#FFE45C', width: 4, head: 12 });
  const shLbl = T(adG, -152, -32, 'k × ΔG = $60b', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Inflation leak highlight on upward-sloping AS (lit on 'realmult')
  const infMark = G(adG);
  E('circle', { cx: -54, cy: 24, r: 6, fill: '#F97316' }, infMark);
  E('line', { x1: -280, y1: 24, x2: -54, y2: 24, stroke: '#F97316', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, infMark);
  E('line', { x1: -54, y1: 24, x2: -54, y2: 120, stroke: '#F97316', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, infMark);
  T(infMark, -288, 28, 'PL₂', { size: 14, weight: 800, anchor: 'end', fill: '#FB923C' });
  const infArrow = arrow(infMark, -264, 62, -264, 30, { color: '#FB923C', width: 3.5, head: 9 });

  // Right-side 3 stacked calculation / nuance boxes inside adG
  const mBox1 = G(adG);
  E('rect', { x: 80, y: -136, width: 256, height: 102, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, mBox1);
  T(mBox1, 208, -110, '1. MULTIPLIER & ΔG', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(mBox1, 208, -86, 'MPW = 0.15+0.15+0.10 = **0.40**', { size: 13, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mBox1, 208, -64, 'k = 1 / 0.40 = **2.5**', { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(mBox1, 208, -42, 'ΔG = $60 bn / 2.5 = **$24 bn**', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  const mBox2 = G(adG);
  E('rect', { x: 80, y: -22, width: 256, height: 74, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#A78BFA', 'stroke-width': 2.5 }, mBox2);
  T(mBox2, 208, 4, '2. TAX CUTS (ΔT) < ΔG', { size: 14.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  T(mBox2, 208, 28, 'Initial injection = **MPC_d × ΔT**', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mBox2, 208, 46, '(part saved/leaked right away!)', { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const mBox3 = G(adG);
  E('rect', { x: 80, y: 64, width: 256, height: 96, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#F97316', 'stroke-width': 2.5 }, mBox3);
  T(mBox3, 208, 88, '3. REAL-WORLD EVALUATION', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(mBox3, 208, 110, 'Steep AS → **PL₁ → PL₂** + crowding out', { size: 12.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FCA5A5', font: FB });
  T(mBox3, 208, 130, 'SG / Ireland high MPM: **k ≈ 0.5–1.0**', { size: 13, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(mBox3, 208, 150, '(vs **1.4–2.0** in larger economies)', { size: 12.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  T(adG, 0, 192, 'Link your calculated **k** directly into your **10-mark Policy Recommendation**!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#F8FAFC', boldFill: '#56D69B', font: FB });

  d.shot(0, { conf: 'elast', cast: { elast: { x: 240, y: 440, s: 0.98, mood: 'happy' } } })
    .shot(at('mpctrap') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('gapmath') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('taxmult') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('realmult') - 0.05, { set: 'stage', cast: { macro: { x: 205, y: 465, s: 0.96, mood: 'smug' } } });

  d.pop(leakSteps, at('leaks') + 0.06, end('leaks') + 0.2, 780, 375);
  d.pop(mpcCmp, at('mpctrap') + 0.06, end('mpctrap') + 0.2, 780, 375);
  d.pop(adG, at('gapmath') + 0.06, end('realmult') + 0.3, 780, 382);

  return t => {
    d.upd(t);
    if (t >= at('leaks') && t <= end('leaks') + 0.3) {
      leakSteps.step(1 + 3.2 * P(t, at('leaks') + 0.15, Math.max(1.2, (end('leaks') - at('leaks')) * 0.52), linear));
    }
    if (t >= at('gapmath') && t <= end('realmult') + 0.3) {
      const pMid = P(t, at('gapmath') + 0.3, 0.7, easeOut);
      const pAD2 = P(t, mid('gapmath', 0.48), 0.75, easeOut);
      op(adMid, pMid);
      op(ad2, pAD2); op(ad2Lbl, pAD2); shArr.set(pAD2); op(shLbl, pAD2);
      op(mBox2, t >= at('taxmult') - 0.05 ? P(t, at('taxmult') + 0.12, 0.5, pop) : 0.16);
      const inReal = t >= at('realmult') - 0.05;
      const pReal = inReal ? P(t, at('realmult') + 0.12, 0.6, easeOut) : 0;
      op(infMark, pReal); infArrow.set(pReal);
      op(mBox3, inReal ? pReal : 0.16);
    }
  };
});
