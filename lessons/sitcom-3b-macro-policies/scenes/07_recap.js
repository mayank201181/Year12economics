/* Scene 7: Save yourself some marks (4 high-yield IB Unit 3B memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const banner = ibeconCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Unit 3B memory hooks + six high-yield examiner traps',
    { w: 720, size: 30, stroke: IBECON.gold, boldFill: '#FFE45C' });

  const hk1 = ibeconCard(d.fg, '**C–I–X:** Monetary channels — Consumption, Investment, Net eXports', { w: 720, size: 18.5, icon: 'tick', stroke: IBECON.sky, boldFill: '#38BDF8' });
  const hk2 = ibeconCard(d.fg, '**C–C–T:** Govt spending — Current (G), Capital (G+LRAS), Transfers (C)', { w: 720, size: 18.5, icon: 'tick', stroke: IBECON.emerald, boldFill: '#56D69B' });
  const hk3 = ibeconCard(d.fg, '**S–T–M:** "Stop The Multiplier!" — Savings + Taxes + iMports = MPW', { w: 720, size: 18.5, icon: 'tick', stroke: IBECON.gold, boldFill: '#FFE45C' });
  const hk4 = ibeconCard(d.fg, '**H–T–I–I:** Interventionist — Human capital, Tech, Infrastructure, Industrial', { w: 720, size: 18, icon: 'tick', stroke: IBECON.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · AXES & POLICYMAKER (SL)', '✗  Labelling AD/AS "P & Q", or letting the central bank cut income tax\n✓  Label **Average Price Level & Real GDP** · Central bank = monetary, Govt = fiscal!'],
    ['t2', 'TRAP 2 · VERTICAL M_s & QE [HL]', '✗  Drawing upward-sloping M_s, or saying QE prints cash for households\n✓  **M_s is vertical** · **QE** creates electronic reserves to buy long-term bonds!'],
    ['t3', 'TRAP 3 · FLOW vs STOCK & TRANSFERS (SL)', '✗  Equating annual budget deficit with national debt, or putting transfers in G\n✓  **Deficit = yearly flow** · **Debt = stock** · **Transfers** boost **C**, not G!'],
    ['t4', 'TRAP 4 · MULTIPLIER FORMULA [HL]', '✗  Writing k = 1 ÷ MPC, omitting MPT/MPM, or applying full k at Y_fe\n✓  Use **k = 1 ÷ (MPS + MPT + MPM)** and note inflation erosion near **Y_fe**!'],
    ['t5', 'TRAP 5 · DUAL SHIFT & PRIVATISATION (SL)', '✗  Saying supply-side never shifts AD, or privatisation always lowers prices\n✓  Capital spending & tax cuts shift **AD now** · Natural monopolies need regulation!'],
    ['t6', 'TRAP 6 · STAGFLATION & EXAMPLES', '✗  Claiming tight AD fixes cost-push stagflation painlessly, or skipping cases\n✓  Show unemployment trade-off · Cite **Fed/BoE**, **BoJ**, **UK 2022**, **Hartz**, **SkillsFuture**!'],
  ].map(([id, tab, text]) => [id, ibeconCard(d.fg, text, { w: 710, size: 22, tab, tabCol: '#B91C1C', stroke: IBECON.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'macro', cast: { macro: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.24), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.48), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.72), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
