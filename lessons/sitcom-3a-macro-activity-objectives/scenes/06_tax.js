/* Scene 6: 3.4 Taxation Systems, [HL] Progressive Bracket Waterfall, Indirect Tax Burden & Redistribution.
   Showpiece: 10% GST Regressivity Proof (9.0% vs 5.0%), animated [HL] Country K Progressive Income Tax
   Ladder ($60k -> $7,500 total tax, MTR 25%, ATR 12.50%), 12% VAT + Singapore GST Vouchers, and Policy Matrix! */
scene('tax', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('ms_menon'); d.who('elast'); d.who('devon'); d.who('macro');

  // 1. Three Tax Systems by Average Tax Rate (ATR) ('taxtypes')
  const ttG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.accent, 'stroke-width': 4 }, ttG);
  T(ttG, 0, -176, '3.4 CLASSIFYING TAXES BY AVERAGE TAX RATE (ATR)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tCols = [
    [-222, 'PROGRESSIVE', 'ATR RISES as Y ↑\n(MTR > ATR)', 'Multi-bracket\nincome tax\n(cuts Gini)', '#34D399', 'M -64 46 L 64 -10'],
    [0, 'PROPORTIONAL', 'ATR CONSTANT\n(MTR = ATR)', 'Flat income\ntax rate at\nevery income', '#38BDF8', 'M -64 18 L 64 18'],
    [222, 'REGRESSIVE', 'ATR FALLS as Y ↑\n(MTR < ATR)', 'Flat indirect\ntaxes: VAT,\nGST & excise', '#FF6B6B', 'M -64 -10 L 64 46'],
  ].map(([cx, hd, sub, ex, col, pathD]) => {
    const r = G(ttG); tr(r, cx, 10);
    E('rect', { x: -104, y: -152, width: 208, height: 312, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.8 }, r);
    T(r, 0, -122, hd, { size: 17, weight: 800, anchor: 'middle', fill: col });
    // Mini ATR vs Income graph
    E('line', { x1: -76, y1: 60, x2: 76, y2: 60, stroke: '#94A3B8', 'stroke-width': 2 }, r);
    E('line', { x1: -76, y1: 60, x2: -76, y2: -22, stroke: '#94A3B8', 'stroke-width': 2 }, r);
    T(r, -78, -28, 'ATR%', { size: 11, weight: 800, anchor: 'start', fill: '#CBD5E1' });
    T(r, 76, 75, 'Income', { size: 11, weight: 800, anchor: 'end', fill: '#CBD5E1' });
    E('path', { d: pathD, fill: 'none', stroke: col, 'stroke-width': 4.5, 'stroke-linecap': 'round' }, r);
    sub.split('\n').forEach((ln, k) => T(r, 0, -90 + k * 20, ln, { size: 13.8, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    ex.split('\n').forEach((ln, k) => T(r, 0, 100 + k * 20, ln, { size: 13.8, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB }));
    return r;
  });
  T(ttG, 0, 196, 'Always classify taxes relative to **TOTAL INCOME** — never checkout rate!', { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', boldFill: '#FFE45C', font: FB });

  // 2. Discovery Solved: Why Flat 10% GST Is Regressive ('gstreg')
  const gsG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: '#FF6B6B', 'stroke-width': 4 }, gsG);
  T(gsG, 0, -176, 'DISCOVERY PROOF: WHY FLAT 10% GST IS REGRESSIVE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Worker A vs Worker B panels
  const gA = G(gsG); tr(gA, 0, -82);
  E('rect', { x: -326, y: -48, width: 652, height: 102, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FF6B6B', 'stroke-width': 2.6 }, gA);
  T(gA, -304, -18, 'WORKER A: Earns $20,000 · Spends $18,000 (high APC)', { size: 16, weight: 800, fill: '#FCA5A5', font: FB });
  T(gA, -304, 10, '10% GST Paid = $1,800   →   ($1,800 ÷ $20,000) × 100 =', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(gA, 304, 10, '9.0% of income!', { size: 20, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  E('rect', { x: -304, y: 28, width: 608, height: 14, rx: 7, fill: 'rgba(255,255,255,0.08)' }, gA);
  const gBarA = E('rect', { x: -304, y: 28, width: 0, height: 14, rx: 7, fill: '#FF6B6B' }, gA);

  const gB = G(gsG); tr(gB, 0, 44);
  E('rect', { x: -326, y: -48, width: 652, height: 102, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.6 }, gB);
  T(gB, -304, -18, 'WORKER B: Earns $100,000 · Spends $50,000 (saves half)', { size: 16, weight: 800, fill: '#7DD3FC', font: FB });
  T(gB, -304, 10, '10% GST Paid = $5,000   →   ($5,000 ÷ $100,000) × 100 =', { size: 15.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(gB, 304, 10, '5.0% of income', { size: 20, weight: 800, anchor: 'end', fill: '#38BDF8' });
  E('rect', { x: -304, y: 28, width: 608, height: 14, rx: 7, fill: 'rgba(255,255,255,0.08)' }, gB);
  const gBarB = E('rect', { x: -304, y: 28, width: 0, height: 14, rx: 7, fill: '#38BDF8' }, gB);

  E('rect', { x: -326, y: 122, width: 652, height: 74, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F5B731', 'stroke-width': 2.2 }, gsG);
  T(gsG, 0, 150, 'Worker A pays **9.0%** of income vs Worker B’s **5.0%** (ATR falls as income rises)!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(gsG, 0, 178, 'Same 10% checkout rate ≠ proportional — flat indirect taxes are **REGRESSIVE**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });

  // 3. [HL] SHOWPIECE: Multi-Bracket Progressive Income Tax Ladder ('taxladder')
  const tlG = G(d.fg);
  E('rect', { x: -355, y: -228, width: 710, height: 456, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, tlG);
  const hlTTag1 = chip(tlG, 'HL PAPER 3 TAX LADDER · 3.4', { size: 15, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(hlTTag1, -196, -228, 1, -1.5);
  T(tlG, 40, -182, 'PROGRESSIVE TAX ON $60,000 (COUNTRY K)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const slices = [
    ['SLICE 1: $0 – $15,000', 'Width: $15,000  ×  0%', '=  $0', '#34D399', 150],
    ['SLICE 2: $15,001 – $40,000', 'Width: $25,000  ×  10%', '=  $2,500', '#38BDF8', 250],
    ['SLICE 3: $40,001 – $60,000', 'Width: $20,000  ×  25%', '=  $5,000', '#F5B731', 200],
  ].map(([band, math, taxVal, col, barW], i) => {
    const r = G(tlG); tr(r, 0, -110 + i * 78);
    E('rect', { x: -326, y: -30, width: 652, height: 64, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, r);
    T(r, -306, -5, band, { size: 15.5, weight: 800, fill: col });
    T(r, -306, 20, math, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    E('rect', { x: 18, y: -14, width: barW * 0.72, height: 28, rx: 8, fill: col, opacity: 0.25 }, r);
    T(r, 306, 8, taxVal, { size: 22, weight: 800, anchor: 'end', fill: col });
    return r;
  });

  const tlTot = G(tlG);
  E('rect', { x: -326, y: 100, width: 392, height: 84, rx: 14, fill: 'rgba(52,211,153,0.16)', stroke: '#34D399', 'stroke-width': 3 }, tlTot);
  T(tlTot, -130, 132, 'TOTAL INCOME TAX PAID', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tlTot, -130, 166, '$0 + $2,500 + $5,000 = $7,500!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tlMyth = G(tlG);
  E('rect', { x: 80, y: 100, width: 246, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#EF4444', 'stroke-width': 2.5 }, tlMyth);
  T(tlMyth, 203, 132, '✗ NEVER DO THIS:', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tlMyth, 203, 162, '$60k × 25% = $15,000', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const mythStr = strike(tlMyth, 102, 156, 304, '#EF4444');
  T(tlG, 0, 208, '(Over $80,000 band is 40% — untouched here since income stops at $60,000)', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. [HL] MTR vs ATR Check ('mtratr')
  const maG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.violet, 'stroke-width': 4 }, maG);
  const hlTTag2 = chip(maG, 'HL MTR vs ATR · 3.4', { size: 15.5, fill: '#5B21B6', stroke: '#C4B5FD', sw: 2.5, color: '#FFFFFF' });
  tr(hlTTag2, -216, -222, 1, -1.5);
  T(maG, 36, -170, 'MARGINAL TAX RATE (MTR)  vs  AVERAGE TAX RATE (ATR)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const maL = G(maG); tr(maL, -168, -22);
  E('rect', { x: -158, y: -116, width: 316, height: 224, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#F5B731', 'stroke-width': 2.8 }, maL);
  T(maL, 0, -82, 'MARGINAL TAX RATE', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(maL, 0, -52, '(ΔTax ÷ ΔIncome) × 100', { size: 15.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(maL, 0, 4, '25%', { size: 44, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(maL, 0, 48, 'Rate ONLY on the NEXT $1', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(maL, 0, 72, 'earned ($40,001–$80,000)!', { size: 14, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(maL, 0, 94, 'Take-home pay NEVER drops!', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const maR = G(maG); tr(maR, 168, -22);
  E('rect', { x: -158, y: -116, width: 316, height: 224, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#34D399', 'stroke-width': 2.8 }, maR);
  T(maR, 0, -82, 'AVERAGE TAX RATE', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(maR, 0, -52, '(Total Tax ÷ Total Income) × 100', { size: 14.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(maR, 0, 4, '12.50%', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(maR, 0, 48, '($7,500 ÷ $60,000) × 100', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(maR, 0, 82, 'MTR (25%) > ATR (12.50%)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  E('rect', { x: -326, y: 112, width: 652, height: 74, rx: 12, fill: 'rgba(52,211,153,0.14)', stroke: '#34D399', 'stroke-width': 2.4 }, maG);
  T(maG, 0, 144, 'Confirmed **PROGRESSIVE**: MTR > ATR at every income above the $15k allowance!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(maG, 0, 170, 'Earning $1 into a higher bracket leaves you with $0.75 MORE net pay — never less!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. [HL] 12% VAT Worked Check + Singapore GST Vouchers ('vatworked')
  const vwG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, vwG);
  const hlTTag3 = chip(vwG, 'HL INDIRECT TAX + SG CASE', { size: 15, fill: '#B45309', stroke: '#FFE45C', sw: 2.5, color: '#FFFFFF' });
  tr(hlTTag3, -198, -224, 1, -1.5);
  T(vwG, 40, -178, '12% VAT BURDEN & SINGAPORE GST OFFSET', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -326, y: -146, width: 316, height: 158, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, vwG);
  T(vwG, -168, -114, 'HOUSEHOLD 1 ($25,000)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(vwG, -168, -80, 'Spends $20,000 on VAT goods', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(vwG, -168, -52, 'VAT = $20,000 × 12% = $2,400', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(vwG, -168, -12, '9.6% of income', { size: 24, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  E('rect', { x: 10, y: -146, width: 316, height: 158, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, vwG);
  T(vwG, 168, -114, 'HOUSEHOLD 2 ($120,000)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(vwG, 168, -80, 'Spends $60,000 on VAT goods', { size: 14.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(vwG, 168, -52, 'VAT = $60,000 × 12% = $7,200', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(vwG, 168, -12, '6.0% of income', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  const sgBox = G(vwG);
  E('rect', { x: -326, y: 34, width: 652, height: 164, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.8 }, sgBox);
  T(sgBox, 0, 68, 'REAL-WORLD POLICY OFFSET: SINGAPORE GST (2023–2024)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sgBox, 0, 102, '• Raised Goods & Services Tax (GST) from **7% → 9%** to fund healthcare & ageing', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(sgBox, 0, 132, '• Paired with permanent **means-tested GST Vouchers** & the **Assurance Package**', { size: 14, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(sgBox, 0, 166, 'Paper 1 evaluation: indirect tax revenue + targeted cash transfers protect equity!', { size: 14, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. Redistribution Policy Matrix & Paper 1 Evaluation ('policies')
  const polG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.emerald, 'stroke-width': 4 }, polG);
  T(polG, 0, -178, 'REDISTRIBUTION POLICIES: EQUITY vs EFFICIENCY', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pTiles = [
    [-168, -68, 'TRANSFER PAYMENTS', 'Pensions, child & jobless aid\nMeans-tested (targeted) vs\nUniversal (avoids stigma/traps)', '#38BDF8'],
    [168, -68, 'UNIVERSAL BASIC INCOME', 'Unconditional cash to all\nCuts poverty-trap disincentives\nvs huge fiscal & inflation cost', '#F5B731'],
    [-168, 76, 'HUMAN CAPITAL (MERIT)', 'Free/subsidised education,\nhealthcare & retraining —\nLifts BOTH Equity AND LRAS!', '#34D399'],
    [168, 76, 'LABOUR & LEGAL LAWS', 'Minimum wage, unions &\nanti-discrimination laws —\nHigher pay vs job-loss risk', '#A78BFA'],
  ].map(([qx, qy, hd, bd, col]) => {
    const r = G(polG); tr(r, qx, qy);
    E('rect', { x: -158, y: -64, width: 316, height: 128, rx: 14, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.6 }, r);
    T(r, 0, -36, hd, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    bd.split('\n').forEach((ln, k) => T(r, 0, -4 + k * 22, ln, { size: 13.8, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
    return r;
  });
  T(polG, 0, 186, 'Paper 1 Tip: Contrast **fast short-run transfers** vs **long-run human capital (LRAS↑)**!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('gstreg') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('taxladder') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('mtratr') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('vatworked') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('policies') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(ttG, at('taxtypes') + 0.06, end('taxtypes') + 0.2, 785, 385);
  d.pop(gsG, at('gstreg') + 0.06, end('gstreg') + 0.2, 780, 385);
  d.pop(tlG, at('taxladder') + 0.06, end('taxladder') + 0.2, 780, 385);
  d.pop(maG, at('mtratr') + 0.06, end('mtratr') + 0.2, 780, 385);
  d.pop(vwG, at('vatworked') + 0.06, end('vatworked') + 0.2, 785, 385);
  d.pop(polG, at('policies') + 0.06, end('policies') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('taxtypes') && t <= end('taxtypes') + 0.3) {
      tCols.forEach((r, i) => op(r, P(t, at('taxtypes') + 0.2 + i * 0.75, 0.4, pop)));
    }
    if (t >= at('gstreg') && t <= end('gstreg') + 0.3) {
      const pA = P(t, at('gstreg') + 0.25, 0.8, easeOut);
      op(gA, pA); attr(gBarA, 'width', 540 * pA);
      const pB = P(t, mid('gstreg', 0.42), 0.8, easeOut);
      op(gB, pB); attr(gBarB, 'width', 300 * pB);
    }
    if (t >= at('taxladder') && t <= end('taxladder') + 0.3) {
      slices.forEach((r, i) => op(r, P(t, at('taxladder') + 0.25 + i * 0.85, 0.4, easeOut)));
      op(tlTot, P(t, mid('taxladder', 0.52), 0.45, pop));
      const pM = P(t, mid('taxladder', 0.64), 0.45, easeOut);
      op(tlMyth, pM); mythStr.set(pM);
    }
    if (t >= at('mtratr') && t <= end('mtratr') + 0.3) {
      op(maL, P(t, at('mtratr') + 0.2, 0.45, pop));
      op(maR, P(t, mid('mtratr', 0.45), 0.45, pop));
    }
    if (t >= at('vatworked') && t <= end('vatworked') + 0.3) {
      op(sgBox, P(t, mid('vatworked', 0.48), 0.5, pop));
    }
    if (t >= at('policies') && t <= end('policies') + 0.4) {
      pTiles.forEach((r, i) => op(r, P(t, at('policies') + 0.2 + i * 0.65, 0.4, pop)));
    }
  };
});
