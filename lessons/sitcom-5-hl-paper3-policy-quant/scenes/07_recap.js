/* Scene 7: Save yourself some marks (4 HL Paper 3 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const banner = ibeconCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour HL Paper 3 memory hooks + six high-yield examiner traps',
    { w: 720, size: 28, stroke: IBECON.gold, boldFill: '#FFE45C' });

  const hk1 = ibeconCard(d.fg, '**D-A-T-E-C (10m Policy):** Decide · Anchor · Transmission · Evaluate · Complement', { w: 720, size: 17.5, icon: 'tick', stroke: IBECON.emerald, boldFill: '#56D69B' });
  const hk2 = ibeconCard(d.fg, '**S·L·A·P (Evaluation):** Stakeholders · Lags (SR/LR) · Assumptions · Priorities', { w: 720, size: 18, icon: 'tick', stroke: IBECON.sky, boldFill: '#38BDF8' });
  const hk3 = ibeconCard(d.fg, '**S-T-M Leaks (Multiplier):** k = 1 / (MPS + MPT + MPM) — Save, Tax, iMport!', { w: 720, size: 18, icon: 'tick', stroke: IBECON.gold, boldFill: '#FFE45C' });
  const hk4 = ibeconCard(d.fg, '**a-b-c-d = CS Loss (Tariffs):** Producer Gain + Prod DWL + Govt Rev + Cons DWL', { w: 720, size: 17.5, icon: 'tick', stroke: IBECON.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · TAX SHIFT & PS TRAPEZOID', '✗  Cutting c by t (c − t), or computing PS as a triangle when c > 0\n✓  Substitute **(P − t)** for P · Use trapezoid **½(c + Q_e)P_e** if **c > 0**!'],
    ['t2', 'TRAP 2 · CPI BASE & LABOUR FORCE', '✗  Subtracting non-base CPI points, or dividing U by working-age pop\n✓  Use **[(CPI₂ − CPI₁)/CPI₁] × 100%** · Divide unemployed by **Labour Force**!'],
    ['t3', 'TRAP 3 · TAX BRACKETS & MPM LEAK', '✗  Taxing gross income at the top MTR, or ignoring MPM in k\n✓  Slice brackets (**ATR < MTR**) · Always use **k = 1 / (MPS + MPT + MPM)**!'],
    ['t4', 'TRAP 4 · TARIFF DWL & AREA a', '✗  Reporting only ONE DWL triangle, or treating PS gain a as a rectangle\n✓  Total DWL is **b + d** · **a** is trapezoid **½(Q₁+Q₃)t** · **a+b+c+d = CS Loss**!'],
    ['t5', 'TRAP 5 · FOREX SIGN & RESERVES', '✗  Flipping the minus sign on forex %, or mis-signing reserve additions\n✓  Quote change = **[(e₁/e₂)−1]×100%** · **CA+KA+FA+NEO = 0** · Reserves ↑ = **−**!'],
    ['t6', 'TRAP 6 · UNITS, LISTS & TIMING', '✗  Missing units, early rounding, 4-policy lists, Paper 1 anecdotes, rushing Q2\n✓  Keep **4 s.f. → 2 d.p.** + units · **1 policy** from stimulus · **18 mins** each!'],
  ].map(([id, tab, text]) => [id, ibeconCard(d.fg, text, { w: 710, size: 22, tab, tabCol: '#B91C1C', stroke: IBECON.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'macro', cast: { macro: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.66), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
