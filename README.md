# Hem 2027 · 公寓横向比较

买公寓前用来比较各套房源的页面：产权、面积、单价、总价、能源等级、楼层、协会财务、月供和优缺点。房源会逐步增加。

用浏览器直接打开 `index.html` 即可，不需要服务器或构建步骤（字体从 Google Fonts 加载，离线时会退回系统字体）。

每套房在所有区块里都是同一列：房源卡片、指标对比、协会年报、月供上下对齐（优缺点和分析两节不对齐，每套一栏平分整行），不换行。房源多到屏幕放不下时，整页横向滚动。

手机上的排版和电脑相同（固定 1240px 布局宽度），不会折成单列；可以双指缩放，横向、纵向自由滚动，方便横向比较。

## 目前的房源

| | 地址 | 面积 | 起拍价 | 协会 |
|---|---|---|---|---|
| A | Fridensborgsvägen 111, 5 tr, Järvastaden | 130 m² · 5 室 · 5/6 楼 | 7,995,000 kr | BRF Strandviolen |
| B | Fridensborgsvägen 111, 4 tr, Järvastaden（Länsförsäkringar，未公布价格） | 119 m² · 6 室 · 4/6 楼 | 6,700,000 kr（中介建议，2026-12-07；网上未公布） | BRF Strandviolen（和 A 同一个协会，同一份年报） |
| C | Morkullagatan 6, Järvastaden（JM 新建，在建协会） | 110 m² · 5 室 · 5/6 楼 | 6,650,000 kr（议定，不竞价，2026-12-07 未签约；起拍 6,495,000） | Brf Kattfoten（2025 年报，建设期） |
| D | Dammtorps allé 4, Järvastaden | 116 m² · 5 室 · 推测底层 | 6,495,000 kr | Brf Torghusen 1（2025 年报） |
| E | Fridensborgsvägen 131, 5 tr, Järvastaden（Länsförsäkringar Försprång，未上 Hemnet） | 106 m² · 5 室 · 5/5 楼 | 未公布（页面用占位价 5,860,000 = 区域均价 × 面积） | Brf Blåbärsskogen（2025 年报） |
| F | Fridensborgsvägen 60, BV, Järvastaden（Mäklarhuset 即将出售，未上 Hemnet） | 107 m² · 5 室 · 底层，2 个露台 | 未公布（页面用占位价 5,917,100 = 区域均价 × 面积） | 待确认（广告没写协会名称，没有年报） |

已排除：Lekparksgatan 13（99 m²，起拍 829 万，单价太高）；Våtmarksvägen 33（2026-12-06 用户决定不考虑：2014 年楼、3 楼）。原始资料仍在 `docs/`。

数据日期：2026-12-06。

## 页面内容

1. **结论**：当前判断和几个关键差距；下面是位置地图（Google Maps JavaScript API），每套房一个字母标记，右边的地址列表可以点击定位。坐标在 `data/homes.js` 的 `geo` 字段，用 `tools/geocode.html` 从 Google 按地址查到（都精确到楼）；以后如果 Google 只给近似位置，标 `geoApprox: true`，画成虚线圈。私人房源不在地图上。每套房的卡片、地图弹出框和地址列表都有「Google Maps ↗」链接（官方 Maps URLs，按地址搜索，不需要 API key），用来看街景和查公交路线；私人房源没有这个链接。
   本机直接双击打开 `index.html`（file://）时 Google 地图不加载（key 限制了网址），要在目录里运行 `python3 -m http.server 8000` 后打开 `http://localhost:8000`；线上页面不受影响。
2. **房源**：照片卡片和主要标签。
3. **指标对比**：产权、面积、楼层、价格、加上协会债务分摊后的实际单价、月费、运营费、协会信息。每项更优的一方标绿点，缺失的数据显示「待补充」。另有估价一行：区域均价 × 本户面积，并算出价格比估价高或低多少；「考虑协会负债后」一行按协会负债高低判断合理价格应高于还是低于估价；点估价行的「估价是怎么算的」可以展开算法说明。
4. **图示**：总价构成、单价对比区域均价、协会负债、浏览量。
5. **协会年报**：各协会年报的指标对比、贷款到期时间表、逐条利弊。
6. **月供计算**：默认按 Hemnet 起拍价计算，每套房可以输入自己的成交价，也可以用滑块统一加价；首付款是一个固定金额，所有房源共用，因此贷款比例随房价不同。房贷利率、协会利率上涨幅度也可以调整。首付不足房价 10% 时会显示警告。设置保存在本机浏览器（localStorage）里。按现行规则计算：最低首付 10%；贷款占房价 70% 以上每年摊还 2%，50–70% 摊还 1%；利息按 30% 抵税。
7. **优缺点 · 待核实**：每套房的优点、缺点和看房前要问的问题。
8. **分析**：每套房一栏的文字分析（`data/homes.js` 的 `analysis` 字段）。
9. **推荐**：在售房源里最推荐、不推荐哪套及理由（手写，目前假设 Fridensborgsvägen 谈到 700 万；2026-12-02 加入 Dammtorps allé 4 后改为最推荐它；Fridensborgsvägen 131 价格未公布，单列「待定」，给出划算的价格线；2026-12-03 加入的 Fridensborgsvägen 60 价格和协会都未知，也单列「待定」；2026-12-04 加入的 Fridensborgsvägen 111 · 4 tr 单列「待定」并给出价格线，2026-12-07 起按中介建议价 670 万计算）。

**私人房源**：自己的房子不公开。它的明文只在本机的 `private/`（不进 git），仓库里只有用密码加密的 `data/private.enc.js`。页面默认不显示；点页脚右下角的「·」输入密码后显示（这台设备会记住，点「隐藏私人房源」清除）。私人房源标 `own: true`，显示时也不参与任何比较。修改私人房源后运行 `node tools/encrypt-private.mjs` 重新加密（macOS 对话框输入密码）。

另有子页面 **Morkullagatan 6 选配清单**（`morkullagatan-6-tillval.html`）：卖方向 JM 订的室内选配（tillval），按房间列出加价和中文翻译，从该房源卡片的「选配清单」链接进入。另有 **Kattfoten 协会章程要点**（`morkullagatan-6-stadgar.html`）：JM 在建成初期的控制权、收费上限、住户和协会的维修分工、逐条概要。2026-12-07 起房源卡片上不再链接这个页面（用户要求删掉链接），文件保留。

另有子页面 **术语表**（`glossary.html`）：解释协会负债、利率敏感度、估价分档等术语，每条附上用本页房源算出的例子。比较页表格里行标题旁的「?」会跳到对应条目。

## 目录结构

```
index.html        比较页（样式和渲染逻辑）
glossary.html     术语表子页面
morkullagatan-6-tillval.html  Morkullagatan 6 的 JM 选配清单（147,060 kr），从该房源卡片链接
morkullagatan-6-ekonomisk-plan.html  Kattfoten 协会经济计划（ekonomisk plan）的中文摘要：贷款、利率假设、年费预测和敏感度，从该房源卡片链接
morkullagatan-6-stadgar.html  Morkullagatan 6 所属协会（Kattfoten）的章程要点（卡片上已不再链接）
data/homes.js     房源数据，新增房子只改这里
data/glossary.js  术语表内容，新增术语只改这里
js/derive.js      两个页面共用的格式化函数和派生指标（单价、债务分摊、估价等）
js/map.js         第 01 节的位置地图（Google Maps；API key 和 Map ID 写在文件开头，key 已限制网址和 API）
assets/           房源封面图（从 Hemnet PDF 中提取）
tools/geocode.html  本机工具：按地址查 Google 坐标（http://localhost:8000/tools/geocode.html）
docs/             原始资料：Hemnet 房源页 PDF、协会年报 PDF
```

## 新增一套房子

1. 把 Hemnet 房源页存成 PDF 放进 `docs/`；有协会年报（årsredovisning）的话也放进去。
2. 在 `data/homes.js` 的 `HOMES` 数组末尾复制一个对象，填上新数据：
   - 不知道的字段填 `null`，页面会显示「待补充」。
   - `report` 字段放年报数据；没有年报时可以整个省略，页面会跳过这一部分。
   - `pros`、`cons`、`verify` 是优点、缺点、待核实问题的列表；`analysis` 是这套房在「分析」一节里的段落。
3. 封面图放到 `assets/`，在 `photo` 字段里写相对路径。
4. 刷新页面。对比表、图示、月供计算会自动包含新房源。

顶部结论的文字写在 `index.html` 里，房源变化后需要手动更新。

## 数据来源和注意事项

- 房源数据来自 Hemnet 房源页，协会数据来自协会 2025 年报（原件在 `docs/`）。
- Hemnet 英文页把 Strandviolen 机翻成了「Beachviolet」，两者是同一个协会。
- 「按户计量电费和热水」是估算值：年报里的计量总额 ÷ 住宅总面积 × 本户面积。
- 月供计算只是估算，以银行的贷款承诺为准。
- 能源等级在售房源里只有 Fridensborgsvägen 131 和 Fridensborgsvägen 111 · 4 tr 有数据（都是 C），其他几套都要向经纪人要能源申报（energideklaration）。
- Morkullagatan 6 的协会（Kattfoten）还在建设期：计划长期贷款 9,780 万 ÷ 6,311 m² ≈ 15,497 kr/m²，利率敏感度推算约 20%。房源数据来自 Erik Olsson 经纪页面（Hemnet 页面只有摘要，没有浏览量）。
- Fridensborgsvägen 131 没有挂牌价：`priceGuess: true` 的房源用占位价，价格相关的行显示为灰色斜体，不参与绿点和结论区比较；拿到报价后改 `price` 并删掉 `priceGuess`、`priceNote`。能源等级 C 是从广告页的小图标读的。
- Fridensborgsvägen 60 还不知道属于哪个协会：`brf` 里的字段都是 `null`，页面上和协会负债有关的格子（债务分摊、实际价格、负债分档、利率 +1% 影响）都显示「待补充」，不按 0 计算。拿到协会名称和年报后填 `brf` 和 `report`。广告没有照片，卡片封面用的是平面图；英文页把 upplåtelseform 机翻成「Tenancy agreement」，瑞典语页写的是 Bostadsrätt。
- Fridensborgsvägen 111 · 4 tr 和 B（5 tr）是同一个协会：`homes.js` 末尾把 B 的 `report` 复制给它，只替换年报发现里「本户每月多付」的数字。两套在地图上是同一个门牌，标记重叠。`docs/Brf-Strandviolen.pdf` 是 Strandviolen 2025 年报的文字版，内容和 `Strandviolen-2025.pdf` 相同。
- 第 05 节「利息占月费收入」「摊还占月费收入」用 `report.interestCost`（损益表 Räntekostnader）、`report.feeRevenue`（附注 Nettoomsättning 里的 Årsavgifter bostäder）和 `report.amortYear`。新加年报时要填这两个字段；建设期协会填 `null`。
- 第 09 节「卖旧房的税和 oäkta 的实际影响」：旧房的买卖数字只在私人数据里（`private/own-homes.json` 的 `sale`，加密后进 `data/private.enc.js`），解锁后由 `index.html` 计算显示；公开页面只有一行提示。改了 `sale` 要重新运行 `node tools/encrypt-private.mjs`。住房福利的市场租金假设（`MKT_RENT`、`RENT_FACTOR`、`OAKTA_MONTHS`）在 `index.html` 里。
- Dammtorps allé 4 的 Hemnet PDF 只有摘要页：楼层、运营费、阳台、储藏室、看房时间都没有，「底层」是按封面照片和广告措辞推测的。Torghusen 1 年报扫描件的文字层缺 2025 年那一栏，数字按页面图像读取，并和合计核对过（贷款 4 笔合计 2,176 万 ÷ 2,706 m² = 8,041 kr/m²）。
