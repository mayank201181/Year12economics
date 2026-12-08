/* Scene 6: Save yourself some marks (4 high-yield IB Unit 1 memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const banner = ibeconCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Unit 1 memory hooks + six high-yield examiner traps',
    { w: 720, size: 30, stroke: IBECON.gold, boldFill: '#FFE45C' });

  const hk1 = ibeconCard(d.fg, '**CELL → R-W-I-P:** Land→Rent · Labour→Wages · Capital→Interest · Ent→Profit', { w: 720, size: 17.5, icon: 'tick', stroke: IBECON.emerald, boldFill: '#56D69B' });
  const hk2 = ibeconCard(d.fg, '**STM** Leakages (S+T+M)  vs  **IGX** Injections (I+G+X)', { w: 720, size: 20, icon: 'tick', stroke: IBECON.sky, boldFill: '#38BDF8' });
  const hk3 = ibeconCard(d.fg, '**9 Key Concepts:** 2 S (Scarcity, Sust.) · 2 C · 3 E · 2 I', { w: 720, size: 19, icon: 'tick', stroke: IBECON.gold, boldFill: '#FFE45C' });
  const hk4 = ibeconCard(d.fg, '**18-Smith · 19-Marg/Marx · 20-Keynes/Mon · 21-Behav/Doughnut**', { w: 720, size: 18, icon: 'tick', stroke: IBECON.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · GOODS & CAPITAL', '✗  Calling zero-priced public schools/NHS "free goods", or calling cash "capital"\n✓  State services = **economic goods** · Physical **capital** earns **interest**!'],
    ['t2', 'TRAP 2 · PPC AXES & SHAPE', '✗  Labelling PPC axes Price & Quantity, or drawing a straight line for rising OC\n✓  Label **two specific goods** · Draw a **bowed-out concave** curve!'],
    ['t3', 'TRAP 3 · OC & GROWTH', '✗  Saying OC = "all foregone options", or mixing actual vs potential growth\n✓  OC = **next best alternative** · **U → curve** = actual; **outward shift** = potential!'],
    ['t4', 'TRAP 4 · CIRCULAR FLOW', '✗  Requiring S = I, T = G, M = X separately, or mixing real vs money flow direction\n✓  Only total **I + G + X = S + T + M** matters · Real & money flows run **opposite**!'],
    ['t5', 'TRAP 5 · POS/NORM & EQUITY', '✗  Calling false or future claims "normative", or equating equity with equality\n✓  **Positive** = testable (even if false/future) · **Equality** = sameness; **Equity** = fairness!'],
    ['t6', 'TRAP 6 · SCHOOLS & CONCEPTS', '✗  Painting Smith as zero-government or Keynes as central planning\n✓  Smith backed defence & roads; Keynes stabilised mixed capitalism · Weave **9 Key Concepts**!'],
  ].map(([id, tab, text]) => [id, ibeconCard(d.fg, text, { w: 710, size: 23, tab, tabCol: '#B91C1C', stroke: IBECON.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'macro', cast: { macro: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'devon', cast: { devon: { x: 245, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.42), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.62), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
