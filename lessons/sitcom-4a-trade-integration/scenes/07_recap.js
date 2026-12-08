/* Scene 7: Save yourself some marks (4 Unit 4A memory hooks + 6 rapid confessional examiner traps). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.who('devon'); d.who('ms_menon'); d.who('curve'); d.who('elast'); d.who('macro');

  const banner = ibeconCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour IB Unit 4A memory hooks + six high-yield examiner traps',
    { w: 720, size: 29, stroke: IBECON.gold, boldFill: '#FFE45C' });

  const hk1 = ibeconCard(d.fg, '**O · O · T [HL]:** Output Table OC = Other ÷ This (flip for input hours!)', { w: 720, size: 18.5, icon: 'tick', stroke: IBECON.emerald, boldFill: '#56D69B' });
  const hk2 = ibeconCard(d.fg, '**CS Loss = P + G + 2D [HL]:** PS Gain + Govt Revenue + 2 DWL Triangles', { w: 720, size: 18, icon: 'tick', stroke: IBECON.sky, boldFill: '#38BDF8' });
  const hk3 = ibeconCard(d.fg, '**I · N · D · E · R · S:** Infant · National Sec. · Dumping · Env. · Revenue · Structural', { w: 720, size: 17.5, icon: 'tick', stroke: IBECON.gold, boldFill: '#FFE45C' });
  const hk4 = ibeconCard(d.fg, '**P · F · C · C · M:** Prefer Free Customs, Common Money (5 Cumulative Stages!)', { w: 720, size: 18, icon: 'tick', stroke: IBECON.violet, boldFill: '#C4B5FD' });

  const TRAPS = [
    ['t1', 'TRAP 1 · [HL] OC & RECIPROCITY', '✗  Dividing This ÷ Other on an output table, or assigning CA in BOTH goods\n✓  Use **Other ÷ This** (flip only for input hours) & verify reciprocity!'],
    ['t2', 'TRAP 2 · [HL] DWL TRIANGLES', '✗  Forgetting the ½ factor and computing DWL as a full rectangle\n✓  Both Production & Consumption DWL are **triangles: ½ × base × height**!'],
    ['t3', 'TRAP 3 · PRODUCTION SUBSIDIES', '✗  Shifting S_world, dropping consumer price below P_w, or paying Q₁ × s\n✓  Shift **S_dom right** · Price stays **P_w** (DWL_cons = 0) · Budget = **Q₃ × s**!'],
    ['t4', 'TRAP 4 · IMPORT QUOTA RENTS', '✗  Labelling a quota\'s middle rectangle "government tax revenue"\n✓  It is **quota rent** for licence holders unless licences are **auctioned**!'],
    ['t5', 'TRAP 5 · FTA vs CUSTOMS UNION', '✗  Giving a Free Trade Area (ASEAN/USMCA) a Common External Tariff\n✓  **FTA** = own external tariffs + rules of origin · **Customs Union** adds **CET**!'],
    ['t6', 'TRAP 6 · [HL] DIVERSION & CASES', '✗  Assuming every Customs Union raises welfare, or skipping real cases\n✓  Test **trade creation vs diversion** · Cite **US steel, S. Korea, EU CAP, Eurozone, WTO**!'],
  ].map(([id, tab, text]) => [id, ibeconCard(d.fg, text, { w: 710, size: 21, tab, tabCol: '#B91C1C', stroke: IBECON.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t3') - 0.05, { conf: 'curve', cast: { curve: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'elast', cast: { elast: { x: 245, y: 440, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t5') - 0.05, { conf: 'macro', cast: { macro: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 355);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 775, 175);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 775, 305);
  d.pop(hk3, mid('hooks', 0.44), end('hooks') + 0.25, 775, 435);
  d.pop(hk4, mid('hooks', 0.66), end('hooks') + 0.25, 775, 565);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
