/* Scene 7: Save yourself some marks (3 Unit 4B memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const banner = ibeconCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nThree IB Unit 4B memory hooks + six high-yield examiner traps',
    { w: 720, size: 29, stroke: IBECON.gold, boldFill: '#FFE45C' });

  const hk1 = ibeconCard(d.fg, '**T · I · I · F · S (FX Shifters):** Trade · Inflation · Interest rates · FDI/Remittances · Speculation', { w: 720, size: 18, icon: 'tick', stroke: IBECON.sky, boldFill: '#38BDF8' });
  const hk2 = ibeconCard(d.fg, '**G · S · P · S (Current Account):** Goods · Services · Primary Income · Secondary Income', { w: 720, size: 18.5, icon: 'tick', stroke: IBECON.emerald, boldFill: '#56D69B' });
  const hk3 = ibeconCard(d.fg, '**H-I-H Up · G-M-G Down:** Higher = better (HDI, IHDI, HPI) · LOWER = better (GII, MPI, Gini)!', { w: 720, size: 18, icon: 'tick', stroke: IBECON.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · FOREX AXES & TERMS', '✗  Generic P/Q axes, calling floating falls "devaluation", or shifting D left for imports\n✓  Label **USD per SGD** vs **Qty SGD** · Floating **depreciates** · Imports shift **Supply S right**!'],
    ['t2', 'TRAP 2 · BOP & REMITTANCES', '✗  Claiming a CA deficit unbalances BoP, or putting remittances in Primary / Financial\n✓  **CA + KA + FA = 0** always · **Remittances** = Secondary · MNC profits = Primary · Factory = **FDI**!'],
    ['t3', 'TRAP 3 · [HL] MARSHALL–LERNER', '✗  Forgetting absolute values (|−0.6| + |−0.7|) or expecting instant CA improvement\n✓  Check **|PED_X| + |PED_M| > 1** · Locked short-run contracts create the downward **J-curve** dip!'],
    ['t4', 'TRAP 4 · COMPOSITE DIRECTIONS', '✗  Cheering a higher GII or MPI, or equating raw GDP per capita with development\n✓  **GII & MPI** improve toward **0** · Always compare **GNI vs GDP, PPP, IHDI & HPI**!'],
    ['t5', 'TRAP 5 · AID, IMF & WORLD BANK', '✗  Treating all aid as identical or confusing IMF crisis loans with World Bank projects\n✓  Split **humanitarian vs ODA** & **tied vs untied** · **IMF** = short-term BoP · **World Bank** = long-term!'],
    ['t6', 'TRAP 6 · PAPER 1(b) EXAMPLES', '✗  Writing 15-mark essays with zero named real-world examples or one-sided strategies\n✓  Cite **MAS S$NEER, Japan Yen, Vietnam, M-Pesa, Grameen & Botswana** · Pair markets & institutions!'],
  ].map(([id, tab, text]) => [id, ibeconCard(d.fg, text, { w: 710, size: 21, tab, tabCol: '#B91C1C', stroke: IBECON.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'macro', cast: { macro: { x: 245, y: 440, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'devon', cast: { devon: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t6') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 220);
  d.pop(hk2, mid('hooks', 0.30), end('hooks') + 0.25, 775, 365);
  d.pop(hk3, mid('hooks', 0.60), end('hooks') + 0.25, 775, 510);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
