/* Scene 2: Micro II — Schedule Elasticities, HL Firm Cost/Revenue/Profit Rules & Regional Ferry Table.
   Showpiece: Interactive Regional Ferry Schedule (TFC=$48, Q=4..9) with animated row scanner locking
   onto Profit Max Q=6 (MC=MR=$17, AC=$22, Abnormal Profit=$60) vs Revenue Max Q=8 (TR=$208, Profit=$26). */
scene('microfirm', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('stage', ibeconStageBg(d.bg));
  d.add('room', ibeconRoom(d.bg));
  d.who('elast'); d.who('curve'); d.who('ms_menon'); d.who('devon');

  // 1. Schedule Elasticities Table ('elasts')
  const elSteps = ibeconSteps(d.fg, 'PAPER 3 SCHEDULE ELASTICITIES', [
    ['PED', '|**%ΔQ_d / %ΔP**| (magnitude: **>1** elastic, **<1** inelastic)'],
    ['YED', '**%ΔQ_d / %ΔY** (**keep sign**: <0 inf, 0–1 nec, >1 lux)'],
    ['PES', '**%ΔQ_s / %ΔP ≥ 0** (low spare capacity → **<1**)'],
  ], { w: 720, stroke: IBECON.gold });

  // 2. Three HL Firm Objectives Card ('firmrules')
  const fmSteps = ibeconSteps(d.fg, 'HL FIRM COST, REVENUE & PROFIT RULES', [
    ['PROFIT MAX', '**MC = MR** · Abnormal Profit = **(AR − AC) × Q**'],
    ['REV. MAX', '**MR = 0** (last MR > 0) · Trades profit for share'],
    ['SHUT-DOWN', 'Short-run shut-down if **P < AVC** (**TR < TVC**)'],
  ], { w: 720, stroke: IBECON.accent });

  // 3. SHOWPIECE: Regional Ferry Cost & Revenue Schedule ('ferry1', 'ferry2', 'ferry3')
  const ferG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, ferG);
  const fBdg = chip(ferG, 'HL FIRM SCHEDULE · TFC = $48 / TRIP', { size: 15.5, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(fBdg, -180, -228, 1, -1.2);
  T(ferG, 0, -176, 'REGIONAL FERRY OPERATOR: PROFIT MAX vs REVENUE MAX', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Table header
  const cols = [
    [-296, 'Q'], [-204, 'Price (AR)'], [-102, 'TR ($)'], [0, 'MR ($)'], [102, 'TC ($)'], [204, 'MC ($)'], [298, 'Profit']
  ];
  E('rect', { x: -332, y: -150, width: 664, height: 36, rx: 8, fill: '#1E293B' }, ferG);
  cols.forEach(([x, h]) => T(ferG, x, -126, h, { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' }));

  // Row highlights (Q=6 at row index 2, Q=8 at row index 4)
  const hiProf = E('rect', { x: -332, y: -108 + 2 * 36, width: 664, height: 34, rx: 7, fill: 'rgba(52,211,153,0.26)', stroke: '#34D399', 'stroke-width': 2.5 }, ferG);
  const hiRev = E('rect', { x: -332, y: -108 + 4 * 36, width: 664, height: 34, rx: 7, fill: 'rgba(245,183,49,0.24)', stroke: '#F5B731', 'stroke-width': 2.5 }, ferG);

  const rows = [
    ['4', '$38', '$152', '—', '$102', '—', '$50'],
    ['5', '$35', '$175', '$23', '$115', '$13', '$60'],
    ['6', '$32', '$192', '$17', '$132', '$17', '$60'],
    ['7', '$29', '$203', '$11', '$154', '$22', '$49'],
    ['8', '$26', '$208', '$5', '$182', '$28', '$26'],
    ['9', '$23', '$207', '−$1', '$216', '$34', '−$9'],
  ];
  rows.forEach((r, ri) => {
    const y = -85 + ri * 36;
    if (ri > 0) E('line', { x1: -328, y1: y - 24, x2: 328, y2: y - 24, stroke: '#1E3A34', 'stroke-width': 1.2 }, ferG);
    r.forEach((val, ci) => {
      const hl = (ri === 2 && (ci === 3 || ci === 5 || ci === 6)) || (ri === 4 && (ci === 2 || ci === 3 || ci === 6));
      const fill = ri === 2 && hl ? '#56D69B' : ri === 4 && hl ? '#FFE45C' : (ri === 5 && ci === 3 ? '#FCA5A5' : '#F8FAFC');
      T(ferG, cols[ci][0], y, val, { size: 15.5, weight: hl ? 800 : 700, anchor: 'middle', fill, font: FB });
    });
  });

  // Bottom twin callout boxes inside ferG
  const boxProf = G(ferG);
  E('rect', { x: -332, y: 112, width: 322, height: 96, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#34D399', 'stroke-width': 2.5 }, boxProf);
  T(boxProf, -171, 138, 'PROFIT MAX: Q = 6 (MC = MR = $17)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(boxProf, -171, 164, 'AC = $132 / 6 = **$22**', { size: 15, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(boxProf, -171, 190, '(32 − 22) × 6 = **$60**  (check TR − TC = $60 ✓)', { size: 13.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  const boxRev = G(ferG);
  E('rect', { x: 10, y: 112, width: 322, height: 96, rx: 12, fill: 'rgba(15,23,42,0.94)', stroke: '#F5B731', 'stroke-width': 2.5 }, boxRev);
  T(boxRev, 171, 138, 'REVENUE MAX: Q = 8 (LAST MR > 0)', { size: 14, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(boxRev, 171, 164, 'Peak TR = **$208** (MR = $5; Q=9 is −$1)', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(boxRev, 171, 190, 'Profit drops to **$26** (sacrifices **$34**!)', { size: 14, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 4. Precision Markscheme Card ('precision')
  const precCard = ibeconCard(d.fg,
    '**PAPER 3 MARKSCHEME PRECISION RULES:**\n• Write **units** ($ thousand, $ million, %, units) beside EVERY line\n• Always **show full working** (method marks save arithmetic slips!)\n• Keep **4+ significant figures** mid-chain → round final answers to **2 d.p.**\n• Cross-check **TR − TC** alongside **MC = MR** on discrete tables!',
    { w: 710, size: 21.5, tab: 'EXAMINER PRECISION', tabCol: '#047857', stroke: IBECON.gold, boldFill: '#FFE45C' });

  d.shot(0, { conf: 'elast', cast: { elast: { x: 240, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('firmrules') - 0.05, { conf: 'curve', cast: { curve: { x: 240, y: 440, s: 0.98, mood: 'happy' } } })
    .shot(at('ferry1') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 490, s: 0.95, mood: 'neutral' } } })
    .shot(at('ferry2') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ferry3') - 0.05, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('precision') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 0.98, mood: 'deadpan' } } });

  d.pop(elSteps, at('elasts') + 0.06, end('elasts') + 0.2, 780, 375);
  d.pop(fmSteps, at('firmrules') + 0.06, end('firmrules') + 0.2, 780, 375);
  d.pop(ferG, at('ferry1') + 0.06, end('ferry3') + 0.2, 780, 382);
  d.pop(precCard, at('precision') + 0.06, end('precision') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('elasts') && t <= end('elasts') + 0.3) {
      elSteps.step(1 + 2.2 * P(t, at('elasts') + 0.15, Math.max(1.2, (end('elasts') - at('elasts')) * 0.52), linear));
    }
    if (t >= at('firmrules') && t <= end('firmrules') + 0.3) {
      fmSteps.step(1 + 2.2 * P(t, at('firmrules') + 0.15, Math.max(1.2, (end('firmrules') - at('firmrules')) * 0.52), linear));
    }
    if (t >= at('ferry1') && t <= end('ferry3') + 0.3) {
      const p1 = P(t, mid('ferry1', 0.45), 0.5, easeOut);
      const in2 = t >= at('ferry2') - 0.05;
      const in3 = t >= at('ferry3') - 0.05;
      op(hiProf, p1);
      op(boxProf, in2 ? P(t, at('ferry2') + 0.1, 0.5, pop) : 0.15);
      op(hiRev, in3 ? P(t, at('ferry3') + 0.1, 0.5, easeOut) : 0);
      op(boxRev, in3 ? P(t, at('ferry3') + 0.2, 0.5, pop) : 0.15);
    }
  };
});
