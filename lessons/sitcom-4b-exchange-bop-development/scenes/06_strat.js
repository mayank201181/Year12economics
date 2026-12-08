/* Scene 6: 4.10 Economic Growth & Economic Development Strategies.
   Showpieces: Animated Market-Oriented vs Interventionist Synthesis Bridge (converging onto
   Institutional Synergy & Sustainable Development + Country T aid-then-FDI sequencing),
   Tied-Aid Real Value Math ($400m / 1.25 = $320m), Grameen Bank + Kenya M-Pesa, and IMF vs World Bank! */
scene('strat', S => {
  const { at, end, mid } = S;
  const d = ibeconDirector(S);

  d.add('room', ibeconRoom(d.bg));
  d.add('stage', ibeconStageBg(d.bg));
  d.who('curve'); d.who('elast'); d.who('ms_menon'); d.who('devon'); d.who('macro');

  // 1. Trade Strategies: ISI vs Export Promotion + Vietnam ('trade')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.sky, 'stroke-width': 4 }, trG);
  T(trG, 0, -178, '4.10 TRADE STRATEGIES FOR GROWTH & DEVELOPMENT', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const isiBox = G(trG); tr(isiBox, -166, -34);
  E('rect', { x: -158, y: -112, width: 316, height: 214, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, isiBox);
  T(isiBox, 0, -80, 'IMPORT SUBSTITUTION (ISI)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(isiBox, 0, -46, '+ Shelters infant industries & jobs', { size: 13.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(isiBox, 0, -16, '− Weak competition → inefficiency', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(isiBox, 0, 14, '− Tiny local market limits scale', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(isiBox, 0, 44, '− Raises input costs & retaliation', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FECACA', font: FB });

  const epBox = G(trG); tr(epBox, 166, -34);
  E('rect', { x: -158, y: -112, width: 316, height: 214, rx: 14, fill: 'rgba(52,211,153,0.12)', stroke: '#34D399', 'stroke-width': 2.5 }, epBox);
  T(epBox, 0, -80, 'EXPORT PROMOTION', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(epBox, 0, -46, '+ Global economies of scale & FX', { size: 13.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(epBox, 0, -16, '+ Vietnam Đổi Mới: >45% → <2%!', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(epBox, 0, 14, '+ South Korea, Singapore, Taiwan', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(epBox, 0, 44, '− Global slumps & wage pressure', { size: 13.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('rect', { x: -326, y: 92, width: 652, height: 102, rx: 12, fill: 'rgba(15,23,42,0.92)', stroke: '#F5B731', 'stroke-width': 2.2 }, trG);
  T(trG, 0, 122, '• **Diversification:** escape commodities · **Integration:** ASEAN, AfCFTA (watch trade diversion)', { size: 13, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(trG, 0, 154, '• **Fairtrade:** minimum price + social premium for schools/clinics (tiny share & cert fees)', { size: 13, weight: 700, anchor: 'middle', fill: '#CBD5E1', boldFill: '#56D69B', font: FB });

  // 2. FDI & Multinational Corporations ('fdi')
  const fdG = ibeconCompare(d.fg,
    { title: 'FDI & MNC STRENGTHS', col: '#34D399',
      body: '• Fills **savings gap** & **FX gap** (Financial Account credit)\n• Creates formal employment\n• Transfers **tech, R&D & management** (Samsung, Intel in Vietnam)\n• Boosts corporate tax & infrastructure' },
    { title: 'FDI & MNC LIMITATIONS', col: '#FF6B6B',
      body: '• **Profit repatriation** = ongoing **Primary Income debit** on CA!\n• **Transfer pricing** erodes local taxes\n• Capital-intensive plants bypass low-skilled locals\n• SME crowding-out & pollution risk' },
    { w: 710 });

  // 3. Aid, Tied-Aid Math, Debt Relief & Remittances ('aid')
  const aiG = G(d.fg);
  E('rect', { x: -355, y: -224, width: 710, height: 448, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.gold, 'stroke-width': 4 }, aiG);
  T(aiG, 0, -180, 'FOREIGN AID, TIED-AID MATH, DEBT RELIEF & REMITTANCES', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const aiRows = [
    ['HUMANITARIAN / ODA', 'Emergency relief (food/shelter) vs long-term schools & grids', '#38BDF8'],
    ['TIED BILATERAL', '$400m at +25% markup → 400 ÷ 1.25 = $320m (20% lost!)', '#FF6B6B'],
    ['MULTILATERAL / NGO', 'World Bank/UN & Oxfam avoid ties; watch Dutch Disease', '#34D399'],
    ['DEBT RELIEF (HIPC)', 'Cancels unsustainable debt for health/schools (moral hazard)', '#A78BFA'],
    ['REMITTANCES', 'Direct to families, zero red tape — yet brain drain, no grids!', '#F5B731'],
  ].map(([hd, bd, col], i) => {
    const r = G(aiG); tr(r, 0, -112 + i * 66);
    E('rect', { x: -328, y: -26, width: 656, height: 54, rx: 11, fill: 'rgba(15,23,42,0.92)', stroke: col, 'stroke-width': 2.2 }, r);
    T(r, -310, 6, hd, { size: 14.2, weight: 800, fill: col });
    T(r, -118, 6, bd, { size: 13.2, weight: 700, fill: '#F8FAFC', font: FB });
    return r;
  });

  // 4. Financial Inclusion: Grameen Bank + Kenya M-Pesa ('fininc')
  const fnG = ibeconCompare(d.fg,
    { title: 'MICROFINANCE · GRAMEEN BANK', col: '#F5B731',
      body: '• **Bangladesh (Muhammad Yunus):** collateral-free microloans mostly to **rural women**\n• Empowers women & lowers **GII**\n• **Limits:** High admin interest rates, debt risk, too small for factories or grids!' },
    { title: 'MOBILE BANKING · KENYA M-PESA', col: '#34D399',
      body: '• Instant transfers, savings & micro-credit on **basic phones**\n• Leapfrogs missing bank branches\n• Lifted **~194,000 households (~2%)** out of extreme poverty\n• Pair with **land titles & tax reform**!' },
    { w: 710 });

  // 5. World Bank vs IMF ('imfwb')
  const iwG = ibeconCompare(d.fg,
    { title: 'WORLD BANK (IBRD & IDA)', col: '#34D399',
      body: '• Mandate: **Long-term economic development & poverty reduction**\n• Funds roads, clean water, schools, clinics, renewable energy & institutions\n• Uses concessional low-interest loans & grants' },
    { title: 'IMF (MONETARY FUND)', col: '#FF6B6B',
      body: '• Mandate: **Short-term BoP & macro crisis stability**\n• Emergency liquidity loans during currency/debt crises (Ghana, Sri Lanka)\n• **Critique:** **Austerity conditionality** cuts subsidies & clinics → deeper slump!' },
    { w: 710 });

  // 6. SHOWPIECE: Animated Market-Oriented vs Interventionist Synthesis Bridge ('balance')
  const blG = G(d.fg);
  E('rect', { x: -355, y: -226, width: 710, height: 452, rx: 22, fill: 'rgba(13,29,26,0.96)', stroke: IBECON.teal, 'stroke-width': 4 }, blG);
  T(blG, 0, -182, 'IB SYNTHESIS: BALANCING MARKETS & INTERVENTION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Market box
  const mCol = G(blG); tr(mCol, -168, -44);
  E('rect', { x: -158, y: -102, width: 316, height: 204, rx: 14, fill: 'rgba(37,99,235,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, mCol);
  T(mCol, 0, -72, 'MARKET-ORIENTED PILLARS', { size: 15, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(mCol, 0, -40, '• Export openness & floating FX', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(mCol, 0, -16, '• FDI, deregulation & privatisation', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(mCol, 0, 8, '• Microfinance & mobile banking', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  E('line', { x1: -136, y1: 28, x2: 136, y2: 28, stroke: '#334155', 'stroke-width': 1.6 }, mCol);
  T(mCol, 0, 54, '+ Efficiency & rapid growth', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(mCol, 0, 78, '− Market failure & inequality', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right Interventionist box
  const iCol = G(blG); tr(iCol, 168, -44);
  E('rect', { x: -158, y: -102, width: 316, height: 204, rx: 14, fill: 'rgba(217,119,6,0.16)', stroke: '#F5B731', 'stroke-width': 2.5 }, iCol);
  T(iCol, 0, -72, 'INTERVENTIONIST PILLARS', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(iCol, 0, -40, '• Merit goods: schools & clinics', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(iCol, 0, -16, '• Power grids, roads & clean water', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  T(iCol, 0, 8, '• Property rights & anti-corruption', { size: 13.5, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB });
  E('line', { x1: -136, y1: 28, x2: 136, y2: 28, stroke: '#334155', 'stroke-width': 1.6 }, iCol);
  T(iCol, 0, 54, '+ Equity & human capital', { size: 13.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(iCol, 0, 78, '− Govt failure & fiscal cost', { size: 13.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Converging teal arrows
  const bArr1 = arrow(blG, -140, 62, -62, 108, { color: '#14B8A6', width: 4.5, head: 12 });
  const bArr2 = arrow(blG, 140, 62, 62, 108, { color: '#14B8A6', width: 4.5, head: 12 });

  // Bottom synthesis box
  const synBox = G(blG); tr(synBox, 0, 158);
  E('rect', { x: -322, y: -44, width: 644, height: 88, rx: 14, fill: 'rgba(13,148,136,0.28)', stroke: '#14B8A6', 'stroke-width': 2.8 }, synBox);
  T(synBox, 0, -14, 'INSTITUTIONAL SYNERGY & SUSTAINABLE DEVELOPMENT', { size: 16, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(synBox, 0, 14, 'Country T (14% girls’ schooling, weak grids): **Multilateral aid & institutions FIRST** → then **FDI**!', { size: 13.8, weight: 700, anchor: 'middle', fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { curve: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('fdi') - 0.05, { set: 'stage', cast: { elast: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('aid') - 0.05, { set: 'stage', cast: { ms_menon: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('fininc') - 0.05, { set: 'room', cast: { devon: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('imfwb') - 0.05, { conf: 'macro', cast: { macro: { x: 240, y: 440, s: 1.0, mood: 'neutral' } } })
    .shot(at('balance') - 0.05, { conf: 'ms_menon', cast: { ms_menon: { x: 240, y: 455, s: 1.0, mood: 'happy' } } });

  d.pop(trG, at('trade') + 0.06, end('trade') + 0.2, 780, 385);
  d.pop(fdG, at('fdi') + 0.06, end('fdi') + 0.2, 780, 380);
  d.pop(aiG, at('aid') + 0.06, end('aid') + 0.2, 780, 385);
  d.pop(fnG, at('fininc') + 0.06, end('fininc') + 0.2, 780, 380);
  d.pop(iwG, at('imfwb') + 0.06, end('imfwb') + 0.2, 785, 380);
  d.pop(blG, at('balance') + 0.06, end('balance') + 0.3, 785, 385);

  return t => {
    d.upd(t);
    if (t >= at('trade') && t <= end('trade') + 0.3) {
      op(isiBox, P(t, at('trade') + 0.2, 0.45, pop));
      op(epBox, P(t, mid('trade', 0.35), 0.45, pop));
    }
    if (t >= at('aid') && t <= end('aid') + 0.3) {
      aiRows.forEach((r, i) => op(r, P(t, at('aid') + 0.2 + i * 0.55, 0.4, easeOut)));
    }
    if (t >= at('balance') && t <= end('balance') + 0.4) {
      op(mCol, P(t, at('balance') + 0.15, 0.45, pop));
      op(iCol, P(t, mid('balance', 0.26), 0.45, pop));
      const pA = P(t, mid('balance', 0.48), 0.6, easeOut);
      bArr1.set(pA); bArr2.set(pA);
      op(synBox, P(t, mid('balance', 0.62), 0.45, pop));
    }
  };
});
