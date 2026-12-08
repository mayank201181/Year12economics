/* Scene 7: Save yourself some marks (4 high-yield IB Unit 2B memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const banner = ibeconCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Unit 2B memory hooks + six high-yield examiner traps',
    { w: 720, size: 30, stroke: IBECON.gold, boldFill: '#FFE45C' });

  const hk1 = ibeconCard(d.fg, '**Arrowhead Points to Q∗:** Flat base at Qₘ · Sharp tip straight at Q∗', { w: 720, size: 19, icon: 'tick', stroke: IBECON.emerald, boldFill: '#56D69B' });
  const hk2 = ibeconCard(d.fg, '**RE-Check:** Rivalrous? Excludable? (Private · Club · CPR · Public)', { w: 720, size: 19, icon: 'tick', stroke: IBECON.sky, boldFill: '#38BDF8' });
  const hk3 = ibeconCard(d.fg, '**Cross, Up, Down, Box:** MC=MR → Up to D → Down to AC → Shade Box', { w: 720, size: 18.5, icon: 'tick', stroke: IBECON.gold, boldFill: '#FFE45C' });
  const hk4 = ibeconCard(d.fg, '**AB-MA · SI-SU:** Adverse Before / Moral After · Signal Informed / Screen Uninformed', { w: 720, size: 17.5, icon: 'tick', stroke: IBECON.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · AXES & DWL (SL)', '✗  Labelling externality axes "Price", or aiming DWL toward Qₘ\n✓  Label **Price, Costs & Benefits ($)** · Aim arrowhead straight at **Q∗**!'],
    ['t2', 'TRAP 2 · PUBLIC GOODS & TAX (SL)', '✗  Calling state hospitals "pure public goods", or cutting pollution to 0\n✓  Hospitals/schools = **merit goods** · Optimum **Q∗** stays positive (**MSB = MSC**)!'],
    ['t3', 'TRAP 3 · SHUT-DOWN & PROFIT [HL]', '✗  Shutting down whenever P < AC, or calling normal profit "$0 accounting"\n✓  Stay open in SR if **P ≥ AVC** · Normal profit covers full **opportunity cost**!'],
    ['t4', 'TRAP 4 · MONOPOLY & MIN AC [HL]', '✗  Reading monopoly price at MC = MR, or drawing MC missing min AC\n✓  Travel **UP** to **D = AR** for **Pₘ** · Pass **MC** cleanly through **min AC**!'],
    ['t5', 'TRAP 5 · MONOPOLISTIC & LR [HL]', '✗  Tangent at min AC, or mixing SR diminishing returns with LR diseconomies\n✓  Touch the **downward-sloping** flank of **AC** (excess capacity)!'],
    ['t6', 'TRAP 6 · NASH & EXAMPLES [HL]', '✗  Thinking Prisoner’s Dilemma Nash maxes joint profit, or skipping examples\n✓  Verify **both** rival moves · Cite **SG Carbon Tax**, **EU ETS**, **Ostrom**, **OPEC+**!'],
  ].map(([id, tab, text]) => [id, ibeconCard(d.fg, text, { w: 710, size: 22.5, tab, tabCol: '#B91C1C', stroke: IBECON.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'macro', cast: { macro: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
