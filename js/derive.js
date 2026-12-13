// 共用：格式化函数和派生指标。index.html 和 glossary.html 都在 data/homes.js 之后加载它。
const H = window.HOMES, REF = window.AREA_REF;
const L = i => String.fromCharCode(65 + i);
const kr = n => n == null ? null : Math.round(n).toLocaleString('sv-SE').replace(/ /g, ' ') + ' kr';
const nf = (n, d=0) => n == null ? null : Number(n).toLocaleString('sv-SE',{minimumFractionDigits:d,maximumFractionDigits:d}).replace(/ /g,' ');
const mkr = n => (n/1e6).toLocaleString('sv-SE',{minimumFractionDigits:2,maximumFractionDigits:2}) + ' Mkr';

// Google Maps 搜索链接（官方 Maps URLs，不需要 API key）。按街道门牌 + Solna 搜索，去掉「, 5 tr」「, BV」这类楼层后缀。
// 私人房源（own: true）不生成链接：不把它的地址发给外部服务。
const gmapUrl = h => h.own ? null : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`${h.address.split(',')[0].trim()}, Solna, Sweden`);

// 派生指标
H.forEach(h => {
  h.ppsqm = h.price / h.size;
  // 还不知道是哪个协会时 debtPerSqm 为 null：这些值也是 null（显示「待补充」），不能按 0 算
  h.debtShare = h.brf.debtPerSqm == null ? null : h.brf.debtPerSqm * h.size;
  h.effPrice = h.debtShare == null ? null : h.price + h.debtShare;
  h.effPpsqm = h.effPrice == null ? null : h.effPrice / h.size;
  h.feeSqmYear = h.fee * 12 / h.size;
  h.opMonth = h.opCostYear != null ? h.opCostYear / 12 : null;
  h.priceKind = h.status === 'sold' ? '成交' : h.priceGuess ? '推测' : h.priceAgreed ? '议定' : h.priceSuggested ? '中介建议' : '起拍';
  h.vsArea = (h.ppsqm / REF.avgPricePerSqm - 1) * 100;
  h.brfAge = h.brf.registered == null ? null : 2026 - h.brf.registered;
});

// 估价：区域均价 × 本户面积（区域均价不含协会负债信息）
const EST = REF.avgPricePerSqm ? { pp: REF.avgPricePerSqm } : null;
H.forEach(h => {
  if (!EST) return;
  h.est = EST.pp * h.size;
  h.vsEst = h.price - h.est;
});
// 考虑协会负债：缺区域平均负债数据，只给方向。分档参照常用经验（<5,000 很好，>15,000 偏高）
const DEBT_BANDS = [
  [5000,  '↑ 应高于估价',  '负债很低（低于 5,000）'],
  [9000,  '↗ 略高于估价',  '负债偏低（5,000–9,000）'],
  [11000, '≈ 接近估价',    '负债中等（9,000–11,000）'],
  [15000, '↘ 略低于估价',  '负债偏高（11,000–15,000）'],
  [Infinity, '↓ 应低于估价', '负债高（超过 15,000）'],
];
H.forEach(h => {
  const d = h.brf.debtPerSqm;
  if (d == null) { h.debtDir = null; h.debtWhy = '协会还没确认，负债未知'; return; }
  const b = DEBT_BANDS.find(x => d < x[0]);
  h.debtDir = b[1];
  h.debtWhy = `${b[2]}，本户 ${nf(d)} kr/m²；每 1,000 kr/m² 负债差 ≈ ${nf(h.size * 1000 / 1e4, 1)} 万`;
});
