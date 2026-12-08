/* Scene 7: Save yourself some marks (4 Unit 3A memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const banner = ibeconCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Unit 3A memory hooks + six high-yield examiner traps',
    { w: 720, size: 29, stroke: IBECON.gold, boldFill: '#FFE45C' });

  const hk1 = ibeconCard(d.fg, '**R · P · P (Living Standards):** Real (deflate) → Per Capita → PPP', { w: 720, size: 19, icon: 'tick', stroke: IBECON.emerald, boldFill: '#56D69B' });
  const hk2 = ibeconCard(d.fg, '**W · I · N (AD Slope):** Wealth · Interest-rate · Net-exports (NOT substitution!)', { w: 720, size: 18, icon: 'tick', stroke: IBECON.sky, boldFill: '#38BDF8' });
  const hk3 = ibeconCard(d.fg, '**S · F · S · C (Unemployment):** Structural · Frictional · Seasonal = NRU · Cyclical = AD', { w: 720, size: 17.5, icon: 'tick', stroke: IBECON.gold, boldFill: '#FFE45C' });
  const hk4 = ibeconCard(d.fg, '**[HL] Phillips Bridge:** AD Slides Along SRPC · AS & Expectations Shift SRPC!', { w: 720, size: 18, icon: 'tick', stroke: IBECON.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · AD/AS AXES', '✗  Labelling macroeconomic AD/AS axes "Price (P)" and "Quantity (Q)"\n✓  ALWAYS label **Average Price Level (PL)** and **Real GDP (Y)** — clear Keynesian zones!'],
    ['t2', 'TRAP 2 · GDP INCLUSIONS', '✗  Adding transfer payments (pensions/benefits) into G, or forgetting −M\n✓  Cross out **transfers**, intermediate & second-hand sales before **C + I + G + (X − M)**!'],
    ['t3', 'TRAP 3 · CPI & DISINFLATION', '✗  Writing 126 − 120 = 6% inflation, or calling disinflation "falling prices"\n✓  Divide by **CPI₁** (**5.0%**) · **Disinflation** = prices still RISE (just slower)!'],
    ['t4', 'TRAP 4 · UNEMPLOYMENT & NRU', '✗  Reading lower U-rate as job growth, or calling full employment 0% U\n✓  Check **discouraged workers** · Full employment = **NRU** (zero cyclical, NOT 0%)!'],
    ['t5', 'TRAP 5 · [HL] DEBT & SRPC', '✗  Thinking a smaller deficit shrinks debt, or sliding along SRPC in oil shocks\n✓  Any deficit adds to **debt stock** · Supply shocks **shift SRPC right** · **LRPC vertical**!'],
    ['t6', 'TRAP 6 · [HL] TAX & EQUITY', '✗  Multiplying total income by top MTR, or calling flat VAT proportional\n✓  **Slice tax brackets** · Flat VAT = **regressive** · **Equity ≠ Equality** + country examples!'],
  ].map(([id, tab, text]) => [id, ibeconCard(d.fg, text, { w: 710, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBECON.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'macro', cast: { macro: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'devon', cast: { devon: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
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
