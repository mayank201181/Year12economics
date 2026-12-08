/* Scene 7: Save yourself some marks (4 Unit 2A memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const banner = ibeconCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Unit 2A memory hooks + six high-yield examiner traps',
    { w: 720, size: 29, stroke: IBECON.gold, boldFill: '#FFE45C' });

  const hk1 = ibeconCard(d.fg, '**S · P · A · T (PED):** Substitutes · Proportion · Addiction · Time', { w: 720, size: 19, icon: 'tick', stroke: IBECON.emerald, boldFill: '#56D69B' });
  const hk2 = ibeconCard(d.fg, '**T · S · S · M · C (PES):** Time · Spare capacity · Stocks · Mobility · Costs', { w: 720, size: 18, icon: 'tick', stroke: IBECON.sky, boldFill: '#38BDF8' });
  const hk3 = ibeconCard(d.fg, '**Ceiling Below** (Hit head! → Shortage) · **Floor Above** (Stand! → Surplus)', { w: 720, size: 18, icon: 'tick', stroke: IBECON.gold, boldFill: '#FFE45C' });
  const hk4 = ibeconCard(d.fg, '**[HL] 3 B\'s + I:** Bounded rationality · self-control · selfishness + Imperfect info', { w: 720, size: 17.5, icon: 'tick', stroke: IBECON.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · MOVEMENT vs SHIFT', '✗  Saying "demand increases" when the good\'s own price dropped\n✓  Own price = **movement along D** · Only **non-price shifters** shift the curve!'],
    ['t2', 'TRAP 2 · PED & YED SIGNS', '✗  Calling straight-line PED constant, using midpoint, or dropping YED\'s sign\n✓  Linear **PED falls ∞ → 1 → 0** · Use **initial values** · **YED < 0** = inferior!'],
    ['t3', 'TRAP 3 · BINDING CONTROLS', '✗  Drawing a price ceiling above P_e or a price floor below P_e\n✓  **Ceilings bind BELOW P_e** (shortage) · **Floors bind ABOVE P_e** (surplus)!'],
    ['t4', 'TRAP 4 · TAX INCIDENCE & P_p', '✗  Saying firms pay 100% of a tax billed to them, or omitting P_p on S₁\n✓  Burden follows **PED vs PES** · Don\'t mix **consumer burden** with **total revenue**!'],
    ['t5', 'TRAP 5 · SUBSIDY DWL & NUDGES', '✗  Claiming subsidies have zero DWL, or calling taxes & bans "nudges"\n✓  Subsidies create overproduction **DWL (MC > MB)** · **[HL]** nudges keep free choice!'],
    ['t6', 'TRAP 6 · HL MATH & PAPER 1(b)', '✗  Using Q-intercept a in CS, or subtracting t from c instead of P\n✓  Set **Q = 0 → P_max = a/b** · Substitute **(P − t)** · Name **real-world examples**!'],
  ].map(([id, tab, text]) => [id, ibeconCard(d.fg, text, { w: 710, size: 22.5, tab, tabCol: '#B91C1C', stroke: IBECON.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'macro', cast: { macro: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.66), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
