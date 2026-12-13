/*
 * 房源数据 —— 新增房子：复制一个对象，追加到 HOMES 数组末尾即可，页面会自动生成卡片、对比表和月供计算。
 * 不知道的字段填 null，页面会显示「待补充」。report 字段可省略（没有年报时）。
 * analysis 是第 08 节「分析」里这套房自己那一栏的段落：[标题, 正文]。
 * status: "sold" 表示已售，price 是实际成交价。priceAgreed: true 表示 price 是和卖方谈定、还没签约的价格（显示「议定」）；priceSuggested: true 表示 price 是中介建议的价格（显示「中介建议」）。feeNote 说明月费是怎么得来的（推算时必填）。
 * bathrooms 用 1.5 表示「1 个完整卫生间 + 1 个 WC」。
 * viewing 显示在第 02 节卡片底部；已经看过房时加 viewingDone: true，卡片显示「✓ 已看房」。
 * 金额单位：kr；面积：m²。
 */
window.HOMES = [
  {
    id: "fridensborgsvagen-111",
    geo: [59.38306, 17.986233],   // Google Geocoding（ROOFTOP），tools/geocode.html 查于 2026-12-03
    short: "Fridensborgsv. 111 · 5 tr",
    address: "Fridensborgsvägen 111, 5 tr",
    area: "Järvastaden, Solna",
    url: "https://www.hemnet.se/bostad/lagenhet-5rum-jarvastaden-solna-kommun-fridensborgsvagen-111,-5tr-21906808",
    source: "docs/Fridensborgsvägen 111, 5th floor in Järvastaden, Solna municipality - apartment for sale - Hemnet.pdf",
    photo: "assets/fridensborgsvagen-111.jpg",
    tenure: "Bostadsrätt（äkta förening）",
    rooms: 5,
    size: 130,
    price: 7995000,
    fee: 7703,
    opCostYear: 13200,
    floor: 5, floors: 6, elevator: true,
    balconies: "1 个大阳台",
    orientation: "西南",
    bathrooms: null,
    storage: null,
    parking: "共用车库（与 Brf Ängsviolen 共有）",
    energyClass: null,
    built: "2024（JM 新建，värdeår 2024）",
    brf: { name: "BRF Strandviolen", units: 72, registered: 2021, ownsLand: true, feePerSqmYear: 820, debtPerSqm: 16790, report: "2025" },
    visits: 1985,
    viewing: null,
    broker: "Notar · Suleman Saleemi",

    report: {
      file: "docs/Strandviolen-2025.pdf",
      orgnr: "769640-5617",
      builder: "JM",
      buildings: "2024 年由 JM 建成，有 Svanen 环保认证和 Trygg BRF 认证",
      resArea: 6328, localArea: 411, totalArea: 6739,
      locals: "4 处商铺（411 m²）：餐厅、理疗、健康、办公",
      debt: 106247000, bank: "Handelsbanken",
      avgRate: 2.93,
      rateSensitivity: 20.47,
      savingsPerSqm: 242,
      savingsHistory: [[2025, 242]],
      feeHistory: [[2025, 820]],
      feeChanges: "2025 年是第一个完整年度，暂无调价记录",
      solidity: 77,
      liquidity: 1053154,
      maintFund: 50404,
      maintAlloc: 189840,
      maintPlan: "2024 年制定，到 2074 年",
      amortYear: 1253000,
      interestCost: 3155596,        // 2025 Räntekostnader och liknande resultatposter（Not 10）
      feeRevenue: 4934523,          // 2025 Årsavgifter bostäder（Not 2）
      debtIn5y: 99982000,
      result: -1805967,
      opCashFlow: 1616220,
      energyCost: 165,
      feeShareRevenue: 72.5,
      propertyTaxFree: "到 2039 年（2025–2039 年免征）",
      audit: "无保留意见（EY）",
      transfers: 11,
      loans: [
        { due: "2026-10-30", amount: 26875000, rate: 2.85 },
        { due: "2027-10-30", amount: 26875000, rate: 2.88 },
        { due: "2028-10-30", amount: 26875000, rate: 2.96 },
        { due: "2029-10-30", amount: 25622000, rate: 2.87 }
      ],
      findings: [
        ["good", "贷款结构好：4 笔金额相近，到期日 2026–2029 年每年一笔，利率都在 2.85–2.96%，已经是市场利率，没有隐藏的超低息贷款到期冲击。"],
        ["good", "摊还积极：每年还 125 万（约 1.2%），5 年后负债降到 1 亿以下。"],
        ["good", "每 m² 储蓄 242 kr，在本页协会里仅次于 Blåbärsskogen（257）；新楼头几年维修少，房产费免征到 2039 年。"],
        ["good", "JM 建造，有 Svanen 环保认证和 Trygg BRF 认证（对协会经济指标有更严格的要求）。"],
        ["bad", "利率敏感度 20.5%：平均利率每涨 1 个百分点，月费需要上调约 20%，是 Torghusen 1（9.4%）的两倍多。对这一户来说约多 1,800 kr/月。"],
        ["bad", "流动资金薄：年底现金只有 105 万，维修基金 5 万。遇到意外大额支出，缓冲很小。"],
        ["warn", "商铺租金占收入 11%，4 份租约在 2027–2029 年陆续到期，有空置风险（餐厅那份到 2029 年）。"],
        ["warn", "2025 年是第一个完整运营年度，没有月费历史可以参考。第一笔 2,688 万贷款 2026-10-30 已经到期重新定息，结果要问协会。"],
        ["info", "2025 年账面亏损 181 万主要来自 342 万折旧，现金流为正（162 万）。新建协会这样属于正常。"],
        ["info", "协会正在推进阳台玻璃封闭（分期申请建筑许可，住户自愿参加，费用自理）。"]
      ]
    },

    analysis: [
      ["实际价格", "起拍价 799.5 万，加上本户分摊的协会贷款约 218 万，实际约 1,018 万，实际单价约 78,300 kr/m²。"],
      ["多出的面积贵不贵", "比 Morkullagatan 多 20 m²，挂牌价多 150 万，相当于每 m² 约 75,000 kr；算上债务分摊，每 m² 约 99,000 kr。如果多出的面积正好解决家里空间不够的问题，可以考虑；只是想住得宽敞一点的话，这个价格偏高。"],
      ["利率风险", "年报纠正了我之前的担心：贷款都是 2.85–2.96% 的市场利率，没有开发商人为压低月费的迹象。真正的风险是负债规模：利率敏感度 20.5%，协会利率每涨 1 个百分点，本户每月约多 1,800 kr；而且协会现金只有 105 万，缓冲小。贷款都在 2.9% 左右，利率不涨就没什么变化，利率上涨则全部承担。"],
      ["运营费", "协会的电和热水按户计量另收。按年报估算，这户约 8,200 kr/年，经纪人写的 13,200 kr/年可能还包含了别的项目，要问清楚。"],
      ["竞价热度", "Hemnet 浏览量 1,985，竞价人可能较多，成交溢价可能较高。月供计算里可以输入更高的预计成交价，例如起拍价 +10%。"],
      ["生活", "同在 Brotorp，距 Råstasjön 约 950 m。广告几乎没有具体信息，卫生间数量、储藏室都要问经纪人。"],
      ["下一步", "问经纪人：2026-10-30 到期那笔贷款的新利率、2026 和 2027 年的月费计划、看房时间和竞价情况；要能源申报和平面图。"]
    ],

    pros: [
      "面积大 18.5 m²（130 m²），房间宽敞",
      "5 楼（共 6 层）的高层视野，大阳台朝西南，部分层高 2.85 m",
      "2024 年 JM 新建，有 Svanen 环保认证和 Trygg BRF 认证；头几年维修少，房产费免征到 2039 年",
      "协会贷款都已是市场利率（约 2.9%），分 4 年错开到期，没有超低息贷款到期的冲击",
      "摊还积极（每年 1.2%），每 m² 储蓄 242 kr，在本页协会里第二高",
      "每 m² 月费目前略低（711 vs 748 kr/m²·年）"
    ],
    cons: [
      "协会负债高（16,790 kr/m²），本户分摊约 218 万；利率敏感度 20.5%，利率每涨 1%，约多 1,800 kr/月",
      "协会现金只有 105 万，维修基金几乎为零，抗风险缓冲小",
      "协会小（72 户），商铺租约 2027–29 年陆续到期，有空置风险",
      "总价高 150 万；单价 61,500 kr/m²，比 Brotorp 均价高 11%",
      "广告措辞空泛：卫生间数量、储藏室都没写",
      "浏览量 1,985，是另一套的 4.6 倍，竞价可能激烈，成交价恐怕明显高于起拍价"
    ],
    verify: [
      "2026-10-30 到期的 2,688 万贷款重新定息后的利率",
      "2026 和 2027 年的月费计划（年报里没有写）",
      "能源申报；卫生间数量、储藏室、平面图",
      "运营费 13,200/年包含哪些项目（按年报估算，这户按户计量的电费和热水约 8,200 kr/年）",
      "看房时间；问经纪人现在的竞价情况"
    ]
  },
  {
    id: "fridensborgsvagen-111-4tr",
    geo: [59.38306, 17.986233],   // 和 Fridensborgsv. 111 · 5 tr 同一个门牌（同一栋楼），坐标相同，地图上两个标记重叠
    short: "Fridensborgsv. 111 · 4 tr",
    address: "Fridensborgsvägen 111, 4 tr",
    area: "Järvastaden, Solna",
    url: "https://www.lansfast.se/till-salu/bostadsratt/stockholm/solna/solna/fridensborgsvagen-111/obj5qd24sh2l4sbb7v3b9/?intake=true",
    urlLabel: "Länsförsäkringar",  // 价格未公布，链接是经纪公司的房源页
    source: "docs/Fridensborgsvägen 111.pdf",
    photo: "assets/fridensborgsvagen-111-4tr.jpg",   // 广告第一张：带玻璃的阳台
    tenure: "Bostadsrätt（äkta förening）",
    rooms: 6,
    size: 119,
    price: 6700000,
    priceSuggested: true,          // 2026-12-07 用户告知：中介建议价 670 万（12-06 先提过一口价 680 万）
    priceNote: "中介建议的价格（2026-12-07；12-06 先提过 680 万），未在网上公布，卖方是否接受未确认",
    fee: 7346,
    // 月费含暖气和冷水；另有强制宽带 230 kr/月（Telia Triple Play）。电费自己签。
    opCostYear: null,
    floor: 4, floors: 6, elevator: true,
    balconies: "7 m² 阳台（平面图，卧室 2 旁；照片上带玻璃）+ 客厅外 1 m² 小阳台",
    orientation: null,
    bathrooms: 3,                  // 平面图（中介展示，用户 2026-12-06 拍照）：浴室 6 m²（浴缸）+ 2 个 WC/淋浴各 3 m²
    storage: "地下室有每户的储藏室；另有可租的额外储藏室",
    parking: "共用车库（与 Ängsviolen 共有）：普通车位 1,100 kr/月（有空位），充电车位 1,600 kr/月（排队 3 人）",
    energyClass: "C（59 kWh/m²·年）",
    built: "2024（JM 新建）",
    brf: { name: "BRF Strandviolen", units: 72, registered: 2021, ownsLand: true, feePerSqmYear: 820, debtPerSqm: 16790, report: "2025" },
    visits: null,                  // 不是 Hemnet 页面，没有浏览量
    extraPages: [
      { href: "docs/Fridensborgsv%C3%A4gen%20111%204tr-floor-plan.jpg", label: "平面图（照片）" }
    ],
    viewing: "周日 12/6 12:50",
    viewingDone: true,            // 用户 2026-12-06 看房后拿到平面图，中介提出一口价
    broker: "Länsförsäkringar Fastighetsförmedling Solna · Mike Chammas",
    // report：和 Fridensborgsv. 111 · 5 tr 同一个协会（Strandviolen 2025 年报），在数组后面复制过来

    analysis: [
      ["同一个协会", "和 Fridensborgsv. 111 · 5 tr 在同一栋楼、同一个协会（Strandviolen），年报、负债、利率风险完全一样；区别只在本户：4 楼、119 m²、6 室，比 5 tr 那套小 11 m²、多一个房间、低一层。"],
      ["实际价格", "中介建议价 670 万（2026-12-07；12-06 先提过 680 万），单价约 56,303 kr/m²。本户分摊协会贷款约 200 万（16,790 × 119；广告写的间接净负债是 189 万，按协会现在的负债和本户份额 1.796% 算，比年报年底的数字低一些）。要让含债务的实际单价不高于 Dammtorps allé（64,032），价格要在约 562 万以下；不高于 Morkullagatan（75,952，按议定价 665 万），约 704 万以下。按 670 万，实际约 870 万，实际单价约 73,093 kr/m²，比 Morkullagatan 低约 3.8%。"],
      ["报价", "中介 12-06 先提一口价 680 万，12-07 建议 670 万，超出 650 万预算 20 万，比 Morkullagatan 的议定价 665 万多 5 万。对照：同楼 5 tr 起拍 799.5 万，折合 61,500 kr/m²，按同样单价这套约 732 万；670 万折合 56,303 kr/m²，低约 8%。"],
      ["利率风险", "协会利率敏感度 20.5%，是所有协会里最高的之一。协会利率每涨 1 个百分点，本户每月约多 1,665 kr；涨 2 个百分点约多 3,330 kr。协会现金只有约 105 万，缓冲小。第一笔 2,688 万贷款 2026-10-30 已经重新定息，新利率要问。"],
      ["月费", "7,346 kr，折合 741 kr/m²·年，比 5 tr 那套（711）高：月费按份额分摊，这户份额 1.796%，面积却小 11 m²。另加强制宽带 230 kr/月；电费自己签合同。"],
      ["生活", "2024 年 JM 新楼，能源等级 C（59 kWh/m²·年）。平面图（2026-12-06 看房时拍）：客厅 20 m²、独立厨房 16 m²（带餐区）；卧室 17 / 8 / 7 / 7 m²；入口旁另有一间 11 m² 的房间，带独立 WC/淋浴（3 m²），可选装小厨房（pentry），适合做客房、办公室或给成年子女；共 3 个卫生间（浴缸浴室 6 m² + 两个 WC/淋浴 3 m²）。阳台 7 m²（卧室 2 旁）+ 客厅外 1 m² 小阳台。客厅比 Morkullagatan 小（20 vs 26 m²，JM 户型图标注），卧室 1、4 只有 7 m²。层高没写（5 tr 那套写了部分 2.85 m）。"],
      ["下一步", "已于 12 月 6 日看房。中介建议价 670 万（12-07），卖方是否接受未确认。决定前要问：2026-10-30 重新定息后的协会贷款利率、2027 年月费计划、阳台朝向、层高。"]
    ],

    pros: [
      "2024 年 JM 新楼，äkta 协会，房产费免征到 2039 年；能源等级 C（59 kWh/m²·年）",
      "6 室、119 m²，3 个卫生间：房间和卫生间数都是所有房源里最多的",
      "入口旁 11 m² 的房间带独立 WC/淋浴，可选装小厨房，能做客房或办公室；厨房独立、16 m²",
      "4 楼（共 6 层），有电梯；阳台带玻璃",
      "和 5 tr 那套同一个协会：贷款都已是市场利率（约 2.9%），分 4 年错开到期",
      "中介建议价 670 万时，含债务实际单价约 73,093 kr/m²，比 Morkullagatan（按 665 万）低约 3.8%，面积多 9 m²"
    ],
    cons: [
      "协会负债 16,790 kr/m²（和 5 tr 那套并列最高），本户分摊约 200 万；利率敏感度 20.5%，利率每涨 1%，约多 1,665 kr/月",
      "协会现金只有约 105 万，维修基金几乎为零；商铺租约 2027–29 年陆续到期",
      "中介建议价 670 万，超预算 20 万；每月利息（抵税后）加月费约 17,550 kr，比 Morkullagatan（665 万）多约 750 kr",
      "月费 741 kr/m²·年，比同楼 5 tr（711）高",
      "客厅只有 20 m²（Morkullagatan 26），卧室 1、4 只有 7 m²；层高没写"
    ],
    verify: [
      "中介建议价 670 万：卖方是否接受，是否不用竞价",
      "平面图是看房时拍的照片：确认就是 4 tr 这一户、面积标注以合同为准",
      "阳台朝向、面积；层高是否和 5 tr 一样部分 2.85 m",
      "2026-10-30 重新定息的 2,688 万贷款的新利率；2027 年月费计划",
      "车位：普通车位有空位（1,100 kr/月），充电车位排队"
    ]
  },
  {
    id: "morkullagatan-6",
    geo: [59.382597, 17.988084],   // Google Geocoding（ROOFTOP），tools/geocode.html 查于 2026-12-03
    short: "Morkullagatan",
    address: "Morkullagatan 6",
    area: "Järvastaden, Solna",
    url: "https://www.hemnet.se/bostad/lagenhet-5rum-solna-kommun-morkullagatan-6-22095204",
    source: "docs/Morkullagatan 6, Solna - Apartment, 5 rooms, 110 m² _ Erik Olsson Real Estate Agency.pdf",
    photo: "assets/morkullagatan-6.jpg",
    tenure: "Bostadsrätt（目前是 oäkta förening，计划转为 äkta）",
    rooms: 5,
    size: 110,
    price: 6650000,
    priceAgreed: true,            // 2026-12-07 卖方经 Erik Olsson 表示：不竞价、665 万可以成交（尚未签约）
    priceNote: "卖方同意不竞价以 665 万成交（2026-12-07，未签约）；Hemnet 起拍 649.5 万",
    fee: 6686,
    feeNote: "新建房，按协会成本计算书定的首年月费（含暖气和冷水）；另有强制的 Telia Triple Play 230 kr/月",
    opCostYear: 15720,
    floor: 5, floors: 6, elevator: true,
    balconies: "7 m² 阳台，朝西南（JM 官网），面向内院",
    orientation: "西南（JM 官网；下午阳光）",
    bathrooms: 2,
    storage: "地下室储藏间",
    parking: "协会 55 个车位：38 个车库车位约 1,200 kr/月，17 个带充电约 1,650 kr/月；5 个摩托车位",
    energyClass: null,
    built: "JM 新建，计划 2027 年第 1 季度起入住；本户 2027-03-17 交房",
    brf: { name: "Brf Kattfoten", units: 78, registered: 2025, ownsLand: true, feePerSqmYear: 773, debtPerSqm: 15497, report: "2025" },
    visits: null,
    viewing: "周四 12/3 16:00",
    viewingDone: true,            // 已经看过房（用户 2026-12-04 告知）；广告上另有 12/9 的看房场次
    broker: "Erik Olsson · Patrick Haataja",
    extraPages: [
      { href: "morkullagatan-6-tillval.html", label: "选配清单 147,060 kr" },
      { href: "morkullagatan-6-ekonomisk-plan.html", label: "协会经济计划（贷款、利率、年费预测）" },
      { href: "docs/Morkullagatan%206-floor-plan-areas.pdf", label: "房型图（标了各房间面积和墙面颜色）" },
      { href: "docs/Morkullagatan%206-layout1.webp", label: "JM 户型图（带家具和面积）" },
      { href: "docs/Morkullagatan%206-layout2.webp", label: "楼内位置图" },
      { href: "https://www.jm.se/stockholm-lan/solna-kommun/jarvastaden/kattfoten/61503/", label: "JM 官网房源 61503" }   // 存档 PDF：docs/61503, Lägenhet 5 rok, Kattfoten, Stockholm län.pdf（卡片上不链接）
    ],

    report: {
      year: 2025,
      file: "docs/Brf Kattfoten-2025.pdf",
      orgnr: "769643-3916",
      builder: "JM AB（总包合同 2025-12-11）",
      buildings: "1 栋多户住宅（物业 Svärdsliljan 2），2025 年底仍在建",
      resArea: 6311, localArea: 219, totalArea: 6530,
      locals: "2 处商铺（约 219 m²），租约情况年报未写",
      debt: 97800000, debtNote: "竣工后的计划长期贷款（经济计划 Sida 7）", bank: "Handelsbanken（经济计划 Sida 2）",
      avgRate: null,
      rateSensitivity: 20.0,
      rateSensNote: "推算：9,780 万 × 1% ÷（773 × 6,311 m² 的年费收入）",
      savingsPerSqm: null,
      savingsHistory: [],
      feeHistory: [],
      feeChanges: "尚未运营；成本计算书（2026-02-18 版）里平均年费约 773 kr/m²",
      solidity: 0,
      liquidity: 0,
      maintFund: 0,
      maintAlloc: null,
      maintPlan: "Sustend 50 年维修计划（2026-02-18），2028 年起；50 年平均 217 kr/m²·年，但每年只存 30 kr/m² 进维修基金（经济计划）。2025 年报写的「没有维修计划」是当时的情况",
      amortYear: null,
      interestCost: null, feeRevenue: null,   // 建设期，还没有运营年度
      debtIn5y: null,
      result: 0,
      opCashFlow: null,
      energyCost: null,
      feeShareRevenue: null,
      propertyTaxFree: "推测免征到约 2042 年（新建，värdeår 应为 2027，免 15 年）",
      audit: "无保留意见（Ernst & Young，授权会计师）",
      transfers: 0,
      loanNote: "建设阶段：只有建设贷款（1.815 亿，额度 3.55 亿），竣工后换成 9,780 万长期贷款（Handelsbanken，4 笔各 2,445 万，固定期 1–4 年，经济计划假设利率 3.30–3.80%、平均 3.60%）",
      loanShort: "建设阶段，尚无长期贷款",
      loans: [],
      findings: [
        ["bad", "还在建设阶段，没有任何运营数据：协会 2025-10-15 才注册，第一个财年只到 2025-12-31，没有收入和支出，没有月费历史、没有储蓄。所有数字都来自开发商的成本计算书（2026-02-18 版），是预算不是实绩。"],
        ["bad", "竣工后计划长期贷款 9,780 万，按住宅面积 6,311 m² 算约 15,497 kr/m²，本页协会里第二高（仅低于 Strandviolen 16,790）。利率敏感度推算约 20%，和 Strandviolen（20.5%）差不多高。经纪人按年费份额算的本户间接净负债是 1,608,200 kr（约 14,620 kr/m²）。"],
        ["bad", "目前是 oäkta förening（不是 äkta），年报写「计划转为 äkta」。经纪人 2026-12-03 回复：未来一年仍是 oäkta，之后可能转 äkta，但没有明确时间。期间对买家的税务影响经纪人没有回答，要另外问 Skatteverket 或税务顾问。"],
        ["warn", "长期贷款的利率在明年年中放款时才定。经济计划（2026-08）假设平均 3.60%，比 2026-08-11 Handelsbanken 的参考利率 3.34% 多留 0.26 个百分点储备；经纪人 2026-12-07 说，届时利率高于 3.60% 就要上调年费。敏感度：+1% 时平均年费从 888 涨到 1,043 kr/m²（含宽带、热水、用电），本户约多 1,420 kr/月。计划本身还假设年费每年涨 2%。"],
        ["good", "销售情况好：经纪人 2026-12-03 回复，78 套只剩 6 套没卖出（已售约 92%）；最后卖不出去的由开发商（JM）按计划价买下，协会不会因为空置少收月费。这项承诺写在总包合同里，有 GarBo 履约保险担保（经济计划 Sida 2、6）。（2025 年底年报里预售合同还是 0 套，因为收预付款的许可 2026-02-24 才拿到。）"],
        ["warn", "理事会 2 名成员和 1 名候补由 JM 指定（年报写明）。按章程 §9，这个安排持续到最终融资（全部长期贷款放款）后的第一次年会；在那之前改章程还要 JM 同意（§20）。"],
        ["warn", "收购物业时产生的潜在税负（latent skatt）账面记为 0，只有将来协会出售物业时才会触发。年报写约 1,900 万，经济计划（2026-08）更新为约 1,770 万。"],
        ["warn", "第一年几乎没有缓冲：经济计划里收支正好打平（709 万），第一年末现金约 19.6 万，维修基金每年只存 30 kr/m²，sparande 108 kr/m²。利率或运营费超预算时只能提高年费。"],
        ["warn", "年底现金为 0（资产只有物业、在建工程和对开发商的应收款 67 万），没有维修基金。"],
        ["good", "新楼，房产费推测可免征到约 2042 年；JM 建造，有 Svanen 环保标签，申请了 Trygg BRF 标签（对成本计算书的指标要求更严）。"],
        ["good", "本户月费 6,686 kr，折合约 729 kr/m²·年，低于楼内平均 773。"],
        ["info", "成本计算书里的平均入住价（insats + upplåtelseavgift）约 59,891 kr/m²，这套按起拍价折合约 59,045 kr/m²，和楼内平均差不多，没有明显的楼层溢价。"],
        ["info", "和隔壁的 Brf Kungsliljan 同属一片 JM 项目，两个协会共用一个内院。审计师是 Ernst & Young 的授权会计师，意见无保留。"]
      ]
    },

    analysis: [
      ["实际价格", "卖方 2026-12-07 同意不竞价以 665 万成交（未签约；起拍 649.5 万，高 15.5 万），110 m²，单价约 60,455 kr/m²。加上本户分摊的协会计划贷款约 170 万，实际约 835 万，实际单价约 75,952 kr/m²：比 Dammtorps allé（64,032，按起拍价）高约 19%，比 Fridensborgsvägen 111 · 5 tr（78,290，按起拍价）低约 3%。"],
      ["和 Dammtorps allé 比", "两套起拍价一样，都是 649.5 万，这套议定价 665 万；这套 110 m²，Dammtorps 116 m²。这套协会计划负债约 15,497 kr/m²，Dammtorps 的协会 8,041，本户多分摊约 77 万。月费这套低 627 kr，新楼也省去近期维修；代价是协会负债和利率风险更高，而且没有运营历史。"],
      ["利率风险", "协会还没有长期贷款，利率和期限未知。本户分摊约 170 万，协会利率每涨 1%，每月约多 1,421 kr；利率敏感度推算约 20%，接近在售房源的协会里最高的 Strandviolen。"],
      ["新建房的不确定性", "没有运营历史；已有 2028 年起的 50 年维修计划（经济计划附件），但维修基金存得少；目前是 oäkta 协会；理事会由 JM 指定。月费 6,686 kr 是首年预算，另加强制 Telia 230 kr/月，热水按用量另付。"],
      ["生活", "5/6 楼，有电梯；4 间卧室（一间带步入式衣帽间）加开放式客厅厨房，两个卫生间（大的带洗衣区），西南向 7 m² 阳台对着内院，地下室有储藏间。到 Ulriksdal 通勤火车站步行约 10 分钟。 合同房型图（2026-12-06 量）：房间净面积合计 104.8 m²，其中客厅加厨房 39.6（JM 户型图标注客厅 26、厨房 14；房型图上两者之间没有墙，我之前按自己画的分界线分成 31.6 / 8.0，以 JM 标注为准）、门厅 15.4、卧室 8.8 / 13.7 / 7.8 / 8.7、浴室 5.5、WC 2.8、衣帽间 2.3；阳台 7.2 m²（1.80 × 4.00 m）。层高：默认 2.5 m，客厅靠里约一半和卧室 2、3 是 2.85 m，卧室 1 是 2.48 m。"],
      ["卖方和选配", "卖方是个人：已经和 JM 签了预售合同，交房前转让（据用户 2026-12-02 了解）。147,060 kr 的 JM 选配已含在价格里（起拍 649.5 万、议定 665 万），所以和起拍价相同的 Dammtorps allé 比，这套已经带了约 15 万的升级。转让预售合同需要 JM / 协会同意，交房日也不应再有付给 JM 的额外款项——都要写进合同。"],
      ["经纪人回复（2026-12-03）", "① 利率不涨的话月费不会大幅上涨（没给假设利率，月费没有保证）；② 78 套只剩 6 套未售，卖不出去由开发商回购；③ 未来一年仍是 oäkta，之后可能转 äkta，没有明确时间。销售风险基本解除；月费和 oäkta 两项仍不确定。"],
      ["oäkta 的影响", "至少未来一年仍是 oäkta（一般规则，以 Skatteverket 为准）：① 住进去之后要申报住房福利（bostadsförmån）：年费低于同类出租公寓的市场租金，差额按 25% 交税；按 Solna 新楼租金 2,300–2,600 kr/m²·年的 90% 估算，本户每年约 3.7–4.4 万，按约 10 个月 oäkta 算共约 3.1–3.7 万，这是最大的一项；② 卖旧房有收益的买家，这套不能作 uppskov 的替代住房，旧房收益的税（22%）要先交；③ oäkta 期间再卖出，收益税 25%（äkta 22%），不能 uppskov。房贷利息照样抵税。更正（2026-12-05）：之前这里写居住期间的影响「通常很小」、oäkta 卖出「按 30% 计税」，都不对。"],
      ["JM 户型图和位置", "JM 户型图（Lgh 61503，Plan 5）标注：客厅 26 m²、厨房 14 m²（带 6 人餐桌位）、卧室 9 / 14 / 8 / 9 m²、衣帽间 2 m²、阳台 7 m²；门厅分外厅（HALL）和内厅（INRE HALL）；浴室兼洗衣房带浴缸，另有 WC/淋浴。层高标注和合同房型图一致：客厅靠里、卧室 2 和 3 是 2.8 m，卧室 1 是 2,480 mm。窗台高 0.7–0.9 m。位置图：这户在楼的东侧、沿 Morkullagatan，5 楼（共 6 层；从编号 61503 推测是 6 号楼梯），阳台和客厅朝西对着内院，卧室朝东对着 Morkullagatan。"],
      ["JM 官网（2026-12-07 存档）", "本户是 JM 的 61503 号，状态「Sold from JM」（JM 已卖给现在的卖方）。官网写：5 楼/共 6 层，110 m²，5 室，7 m² 阳台朝西南，2027 年 3 月交房，有电梯，北欧天鹅环保标志；「公寓大部分层高较高（2.8 m）」；门厅旁另有带淋浴的卫生间；户型可做 5 室，也可改成客厅更大的 4 室。同一项目 JM 还在卖：3 室 72–82 m² 顶层 629–650 万（月费 5,068–5,420）；6 室 113 m² 顶层约 900 万（月费 7,136）；4 室 99 m² 3 楼的 61302 已预留，价格 569 万（月费 6,345，折合 57,475 kr/m²）。和本户最可比的是 61302：按它的单价，110 m² 约 632 万；本户高两层，挂 649.5 万也已含 14.7 万选配。所以 JM 自己的价目表不支持大幅压价，合理还价区间大约 620–640 万。2026-12-07 卖方回复：低于起拍价的报价不考虑，不竞价的话 665 万可以成交。"],
      ["下一步", "假设利率（3.60%）、JM 回购承诺、维修计划都已在经济计划里找到（见「协会经济计划」子页面）。还要问：转 äkta 的时间（书面）；oäkta 期间的税务影响问 Skatteverket 或税务顾问；能源等级。"]
    ],

    pros: [
      "卖方同意不竞价以 665 万成交（2026-12-07），不用参加竞价；单价约 60,455 kr/m²",
      "实际单价约 75,952 kr/m²（按 665 万），比 Fridensborgsvägen 111 · 5 tr（按起拍价）低约 3%",
      "110 m²，5 室，两个卫生间，步入式衣帽间，地下室储藏间",
      "部分房间层高 2.85 m（合同房型图）：客厅靠里约一半、卧室 2、卧室 3；其他地方 2.5 m，卧室 1 是 2.48 m。JM 官网写「公寓大部分层高较高（2.8 m）」",
      "位置（用户实地了解）：离车站近，楼下是公园绿地，前后都是学校",
      "西南向 7 m² 阳台对着内院；5/6 楼，有电梯",
      "全新 JM 建造，房产费推测免征到约 2042 年；Svanen 环保标签",
      "月费折合约 729 kr/m²·年，低于楼内平均 773",
      "车库车位约 1,200 kr/月，带充电的约 1,650 kr/月"
    ],
    cons: [
      "协会计划负债约 15,497 kr/m²，比 Dammtorps allé 的协会高约 7,460；本户比它多分摊约 77 万",
      "利率敏感度推算约 20%，接近最高；协会利率 +1% 本户每月约多 1,421 kr",
      "目前是 oäkta förening：住进去后到转 äkta 之前要交住房福利税，估算每年约 3.7–4.4 万；卖旧房的税不能延期",
      "没有运营历史；月费是预算，第一年收支打平几乎没有缓冲；维修基金每年只存 30 kr/m²",
      "理事会由 JM 指定；年报时一套都还没卖",
      "Telia 230 kr/月强制；热水按用量另付；运营费 1,310 kr/月是经纪人按 5 人家庭估算，口径和其他房源不同",
      "2027-03-17 才交房，要等约 3.5 个月；没有 Hemnet 浏览量数据"
    ],
    verify: [
      "卖方是个人（已签预售合同、交房前转让）：JM 和协会是否已同意转让？合同里写明交房日买方不再向 JM 另付任何款项（包括选配尾款）",
      "oäkta 期间（经纪人说至少还有一年，之后转 äkta 没有明确时间）的税务影响：问 Skatteverket 2027 年按 äkta 还是 oäkta 认定、住房福利的市场租金怎么定；要协会或 JM 书面说明转 äkta 的时间和条件",
      "假设利率已知：平均 3.60%（经济计划 Sida 7）。长期贷款 2027 年年中放款时的实际利率；高于 3.60% 年费会上调",
      "JM 回购未售房已写进总包合同、有 GarBo 担保（经济计划 Sida 2、6）",
      "还价参考：同一单元 61302（3 楼，99 m²，4 室）JM 预留价 569 万，折合 57,475 kr/m²，按此本户约 632 万",
      "层高已由合同房型图确认（2.85 m 只在客厅靠里部分、卧室 2、卧室 3）；看房时确认客厅 2.85 m 的范围",
      "最终融资（slutfinansiering）预计什么时候完成？按章程 §9，JM 指定理事会多数成员到那之后的第一次年会为止（见「协会章程要点」子页面）",
      "维修计划已有（Sustend，2028 年起 50 年，平均 217 kr/m²·年）；维修基金每年只存 30 kr/m²",
      "能源等级；热水按户计量的预估费用",
      "价格已谈到 665 万（不竞价，2026-12-07，未签约）；付款方式（定金 10% 的时间、余款时间）；Handelsbanken 贷款承诺的最终确认"
    ]
  },
  {
    id: "dammtorps-alle-4",
    geo: [59.38373, 17.983247],   // Google Geocoding（ROOFTOP），tools/geocode.html 查于 2026-12-03
    short: "Dammtorps allé",
    address: "Dammtorps allé 4",
    area: "Järvastaden, Solna",
    url: "https://www.hemnet.se/bostad/lagenhet-5rum-jarvastaden-solna-kommun-dammtorps-alle-4-22077996",
    source: "docs/Dammtorps allé 4 in Järvastaden, Solna municipality - apartment for sale - Hemnet.pdf",
    photo: "assets/dammtorps-alle-4.jpg",
    tenure: "Bostadsrätt（äkta förening）",
    rooms: 5,
    size: 116,
    price: 6495000,
    fee: 7313,
    opCostYear: null,
    floor: null, floors: null, elevator: true,
    floorNote: "推测底层（带私人露台）",
    balconies: "私人露台和小花园（推测，见封面照片）",
    orientation: null,
    bathrooms: 2,
    storage: null,
    parking: "协会自有车库（出租车位，有充电桩）",
    energyClass: null,
    built: "2012–2013（värdeår 2013）",
    priceHistory: "2022-02 成交 6,800,000 kr；现起拍比那次低 4.5%",
    brf: { name: "Brf Torghusen 1", units: 33, registered: 2012, ownsLand: true, feePerSqmYear: 857, debtPerSqm: 8041, report: "2025" },
    visits: 964,
    viewing: null,
    broker: "Notar · Suleman Saleemi",

    report: {
      file: "docs/Brf Torghusen 1.pdf",
      orgnr: "769624-9916",
      builder: null,
      buildings: "3 栋多户住宅 + 1 个车库，2012–2013 年建成",
      resArea: 2706, localArea: 0, totalArea: 3787,   // 总面积含车库约 1,081 m²
      locals: "没有商铺；车库约 1,081 m²（总面积 − 住宅面积），车位出租收入约 38 万/年",
      debt: 21760000, bank: "Handelsbanken",
      avgRate: 3.08,                // 年报的全年平均；按年底 4 笔贷款加权约 3.33%
      rateSensitivity: 9.38,
      savingsPerSqm: 125,
      savingsHistory: [[2022, 206], [2023, 172], [2024, 178], [2025, 125]],
      feeHistory: [[2023, 770], [2024, 847], [2025, 857]],
      feeChanges: "2024 年约 +10%（770 → 847 kr/m²），2025-01 +2%",
      solidity: 81,
      liquidity: 1206417,           // 交易账户 + Borgo 储蓄账户
      maintFund: 1722489,
      maintAlloc: 217608,
      maintPlan: "2023 年制定，2025 年更新，到 2043 年",
      amortYear: 300000,            // 按「5 年后 2,026 万」推算；2025 年实际还了 69 万（含 35 万提前还款）
      interestCost: 681351,         // 2025 Räntekostnader（扫描件，按页面图像读）
      feeRevenue: 2177988,          // 2025 Årsavgifter bostäder（Not 2，按页面图像读；= 2024 年 2,135,256 × 1.02）
      debtIn5y: 20260000,
      result: -286899,
      opCashFlow: 526667,
      energyCost: 144,
      feeShareRevenue: 84.5,
      propertyTaxFree: "约到 2027 年（värdeår 2013，免 15 年），2028 年起要交",
      audit: "无保留意见（BDO Mälardalen，授权会计师）",
      transfers: 2,
      loans: [
        { due: "2026-06-30", amount: 5600000, rate: 3.35 },
        { due: "2027-06-30", amount: 5590000, rate: 4.17 },
        { due: "2028-06-30", amount: 4990000, rate: 3.14 },
        { due: "2029-06-30", amount: 5580000, rate: 2.64 }
      ],
      findings: [
        ["good", "负债低：8,041 kr/m²，本页协会里最低，并逐年下降（2022 年 8,799）。2025 年除正常摊还外又提前还了 35 万。"],
        ["good", "利率敏感度 9.38%，在售房源的协会里最低，也是唯一低于 10% 的。超低息贷款已全部到期：最后一笔 0.85% 的贷款 2025 年转为 2.64%，冲击已经算在 2025 年的账里。"],
        ["good", "最贵的一笔（4.17%，559 万）2027-06-30 到期；如果届时利率在 3% 左右，协会利息会下降。"],
        ["good", "股权比率（soliditet）81%，经营现金流为正（53 万）。没有商铺，不受租约空置影响；车库出租每年约 38 万。"],
        ["warn", "协会很小，只有 33 户。大额维修分摊到的人少，一次意外支出对每户的影响比 130 户的 Blåbärsskogen 大。"],
        ["warn", "每 m² 储蓄只有 125 kr，在售房源有数据的协会里最低，并在下降（2022 年 206）。楼龄 13 年，维修计划到 2043 年，要看里面 2026–2030 年有哪些大项目。"],
        ["warn", "房产费免征约在 2027 年结束（värdeår 2013），是本页协会里最早的，2028 年起月费有小幅上涨压力。"],
        ["warn", "2026-06-30 一笔 560 万（3.35%）已重新定息，新利率要问协会。"],
        ["warn", "现金约 121 万，折合每 m² 总面积约 319 kr，比 Blåbärsskogen（约 340）略薄；维修基金 172 万。"],
        ["info", "2025 年账面亏损 29 万来自 76 万折旧，现金流为正。车库充电桩维修有问题，年报里提到要找外部安装商。"],
        ["info", "热水按户计量另收（2025 年全协会 48,030 kr，本户估约 2,100 kr/年）；住户的电费不经协会，自己和电力公司签约。年费里含暖气、冷水、宽带和有线电视。"]
      ]
    },

    analysis: [
      ["实际价格", "起拍 649.5 万，116 m²，单价约 55,991 kr/m²，只比 Brotorp 均价高 1.3%。加上本户分摊的协会贷款约 93 万，实际约 743 万，实际单价约 64,032 kr/m²，已公布价格的三套里最低：比 Morkullagatan（75,952，按议定价 665 万）低约 16%。"],
      ["和 Morkullagatan 比", "起拍价一样，这套多 6 m²，本户分摊的协会贷款少约 77 万，所以含债务的实际价格低约 77 万。月费高 627 kr（7,313 vs 6,686），但协会利率每涨 1%，这套只多约 777 kr/月，Morkullagatan 约 1,421。代价是协会小（33 户 vs 78 户）、2013 年的楼、推测是底层。"],
      ["价格历史", "这套 2022 年 2 月以 680 万成交，现在起拍 649.5 万，低 4.5%。2022 年初是市场高点；卖方心理价位可能接近 680 万，竞价可能会到那附近。"],
      ["利率风险", "协会利率敏感度 9.38%，在售房源的协会里最低。本户分摊约 93 万，协会利率每涨 1%，每月约多 777 kr。低息贷款已经全部换成市场利率，2027 年还有一笔 4.17% 的贷款到期，有下降空间。"],
      ["底层", "封面是带木平台和小花园的一楼，广告说「像联排别墅一样自由」、层高 3 米、位于楼的端头（gavel），所以推测是底层。底层要实地看：隐私、安全、采光、噪音。PDF 里没有楼层、运营费、阳台、看房时间这些详细信息。"],
      ["竞价热度", "Hemnet 浏览量 964，竞价可能比较激烈。"],
      ["下一步", "问经纪人要完整广告（楼层、运营费、平面图、能源申报、看房时间）；问协会 2026-06 重新定息后的利率、2026 和 2027 年的月费计划、维修计划里 2026–2030 年的项目。"]
    ],

    pros: [
      "实际单价约 64,032 kr/m²（含协会债务），已公布价格的三套里最低，比 Morkullagatan（按议定价 665 万）低约 16%",
      "116 m²，起拍价和 Morkullagatan 一样（649.5 万；Morkullagatan 已议定 665 万），面积多 6 m²；单价只比 Brotorp 均价高 1.3%",
      "协会负债 8,041 kr/m²，在售房源里最低，并逐年下降；利率敏感度 9.38%，也是最低",
      "超低息贷款已全部到期，2027 年一笔 4.17% 的贷款到期后利息可能下降",
      "äkta förening，拥有土地，股权比率 81%；没有商铺租约风险",
      "4 间卧室、2 个卫生间、层高 3 米；推测有私人露台和小花园",
      "协会有自己的车库，有充电桩"
    ],
    cons: [
      "推测是底层：隐私、安全、采光要实地确认",
      "协会只有 33 户，大额维修分摊的人少",
      "每 m² 储蓄 125 kr，在售房源有数据的协会里最低，并在下降；现金约 121 万",
      "房产费免征约 2027 年结束，是本页协会里最早的",
      "月费 7,313 kr，比 Morkullagatan 高 627 kr；运营费不知道（电费自己签约）",
      "2022 年成交价 680 万，卖方期望可能偏高；浏览量 964，竞价可能激烈",
      "PDF 只有 Hemnet 摘要：楼层、运营费、阳台、储藏室、看房时间都没有"
    ],
    verify: [
      "楼层（是否底层）、露台和花园是否属于本户使用（upplåten mark）",
      "运营费：电费和热水每年多少",
      "2026-06-30 重新定息的 560 万贷款新利率；2026、2027 年月费计划",
      "维修计划里 2026–2030 年的大项目和预计费用",
      "能源申报；平面图；储藏室；车库车位排队和月租",
      "看房时间（Hemnet 链接已补上，PDF 里没有）"
    ]
  },

  {
    id: "fridensborgsvagen-131",
    geo: [59.382611, 17.98358],   // Google Geocoding（ROOFTOP），tools/geocode.html 查于 2026-12-03
    address: "Fridensborgsvägen 131, 5 tr",
    short: "Fridensborgsv. 131",
    area: "Järvastaden, Solna",
    url: "https://www.lansfast.se/till-salu/bostadsratt/stockholm/solna/solna/fridensborgsvagen-131/obj5qcp6242l4s8xk5wbd/?intake=true",
    urlLabel: "Länsförsäkringar",   // 还没上 Hemnet，链接是经纪公司的房源页
    source: "docs/Condominium for sale in Solna - Fridensborgsvägen 131, Floor 5 of 5 _ Länsförsäkringar Real Estate Agency.pdf",
    photo: "assets/fridensborgsvagen-131.jpg",
    tenure: "Bostadsrätt（äkta förening）",
    rooms: 5,
    size: 106,
    price: 5860000,
    priceGuess: true,              // 广告写「Price not specified」：占位价 = Brotorp 均价 55,300 × 106 m²
    priceNote: "未公布价格（Länsförsäkringar Försprång 预售）；占位价 = Brotorp 均价 × 106 m²，仅供估算",
    fee: 6432,
    // 月费含暖气、冷水、产权附加险；另有强制 Telia 150 kr/月，热水按季度按用量另付
    opCostYear: null,
    floor: 5, floors: 5, elevator: true,
    balconies: "顶层大露台（照片：L 形转角，俯瞰内院）",
    orientation: null,
    bathrooms: null,
    storage: "每户一个公寓储藏室，可另租",
    parking: "协会车库有空位：1,200 kr/月（带电 1,400 + 2 kr/kWh）；露天 800–950 kr/月",
    energyClass: "C（63 kWh/m²·年）",
    built: "2016–2018（värdeår 2017）",
    priceHistory: null,
    brf: { name: "Brf Blåbärsskogen", units: 130, registered: 2015, ownsLand: true, feePerSqmYear: 831, debtPerSqm: 11640, report: "2025" },
    visits: null,                  // Försprång：还没上 Hemnet，没有浏览量
    viewing: "周日 12/6 12:20–12:45（要预约）",
    broker: "Länsförsäkringar Fastighetsförmedling（Försprång 预售，未上市）",

    report: {
      file: "docs/brf-Blåbärsskogen.pdf",
      orgnr: "769630-8373",
      builder: null,
      buildings: "2 栋 5–6 层多户住宅（Fridensborgsvägen 125–139，7 个门洞）+ 地下车库，2016–2018 年建成",
      resArea: 10426, localArea: 0, totalArea: 13031,   // 总面积含车库约 2,605 m²
      locals: "没有商铺；车库约 2,605 m²（106 个车库位 + 26 个露天位），车位和储藏室出租约 147 万/年",
      debt: 121356702, bank: "Handelsbanken",
      avgRate: 2.68,
      rateSensitivity: 14.01,
      savingsPerSqm: 257,
      savingsHistory: [[2022, 267], [2023, 184], [2024, 216], [2025, 257]],
      feeHistory: [[2023, 720], [2024, 778], [2025, 831]],
      feeChanges: "2025 年月费未变（年报口径的 831 含按户计量的热水）；2026-03 起 +2%",
      solidity: 81,
      liquidity: 4428141,           // 现金流量表口径，含物业公司代管的客户资金；银行账户 151.6 万
      maintFund: 4617291,
      maintAlloc: 3059000,
      maintPlan: "2025 年制定，50 年，到 2074 年",
      amortYear: 1525372,           // 按「5 年后 1.137 亿」推算；2025 年实际还了 253 万，2026-03 又提前还 150 万
      interestCost: 3280120,        // 2025 Räntekostnader och liknande resultatposter（Not 11）
      feeRevenue: 7849728,          // 2025 Årsavgifter bostäder（Not 2）
      debtIn5y: 113729842,
      result: -296786,
      opCashFlow: 3543264,
      energyCost: 109,
      feeShareRevenue: 83.4,
      propertyTaxFree: "免 15 年（värdeår 2017），约到 2031 年",
      audit: "无保留意见（Kvadrat Revision）",
      transfers: 12,
      loans: [
        { due: "2026-03-01", amount: 36059710, rate: 2.03 },
        { due: "2027-03-01", amount: 28875000, rate: 3.64 },
        { due: "2028-03-01", amount: 20267152, rate: 2.72 },
        { due: "2029-06-01", amount: 36154840, rate: 2.71 }
      ],
      findings: [
        ["good", "经营现金流 354 万，在售房源的协会里最高；股权比率 81%；2025 年还了 253 万贷款，2026-03 又提前还了 150 万。负债每 m² 从 2022 年的 12,439 降到 11,640。"],
        ["good", "每 m² 储蓄 257 kr，在售房源有数据的协会里最高（Dammtorps 的 Torghusen 只有 125）；2025 年按章程往维修基金存了 306 万，基金升到 462 万。"],
        ["good", "130 户、10,426 m²，规模大；房产费免征到约 2031 年，比 Torghusen（约 2027）晚 4 年。维修计划 2025 年新做，覆盖到 2074 年，近几年只有围院子、冲洗管道、OVK、刷木板这类小项目。"],
        ["warn", "负债 11,640 kr/m²，比 Torghusen（8,041）高约 45%；利率敏感度 14.01%，月费对利率更敏感。"],
        ["warn", "最大一笔 3,606 万（2.03%）2026-03-01 到期，已重新定息 3 年，新利率年报里没写。如果是 3% 左右，协会每年利息多约 33 万，约等于年费的 4%，而 2026 年月费只涨了 2%。"],
        ["warn", "2027-03 到期的 2,888 万利率 3.64%，是最贵的一笔；到时利率不降的话没有下降空间，降了就是利好。"],
        ["info", "2025 年账面亏损 30 万来自 366 万折旧，现金流为正。2024 年亏损 76 万、2023 年 146 万，正在收窄。"],
        ["info", "按户计量热水 2025 年全协会 55 万 kr（本户估约 5,600 kr/年）；电费自己和电力公司签约。年费里含暖气、冷水、宽带电视。全年 12 次转手。"]
      ]
    },

    analysis: [
      ["价格未公布", "这是 Länsförsäkringar 的 Försprång 预售房源，还没上 Hemnet，广告写「Price not specified」。页面上的 586 万是占位价（Brotorp 均价 55,300 × 106 m²），不是卖方报价；凡是用到价格的行都不参与比较。月供计算里可以输入经纪人给的价格。"],
      ["多少钱才划算", "本户分摊的协会贷款约 123 万。要让实际单价不高于 Dammtorps allé（64,032 kr/m²），价格要在约 555 万以下。如果和同街 Fridensborgsvägen 111 · 5 tr 一样按约 61,500 kr/m² 报价（约 652 万），实际单价约 73,140，比 Morkullagatan 还贵。"],
      ["利率风险", "协会利率敏感度 14.01%。本户分摊约 123 万，协会利率每涨 1%，每月多约 1,028 kr，比 Dammtorps（约 777）多。2026-03 重新定息的 3,606 万原来是 2.03%，新利率会让 2026–2027 年的月费有上涨压力。"],
      ["月费", "6,432 kr，加 Telia 150 kr 共 6,582 kr，在售房源里第二低（更正：之前写「在售五套里最低」；2026-12-03 加入的 Fridensborgsv. 60 月费 5,100 kr 更低）；折合 728 kr/m²·年，低于协会平均 831，大户型分摊比例偏低。热水另付约 470 kr/月（估）。"],
      ["生活", "顶层（5/5），有电梯，照片里是一个很大的转角露台，朝内院和 Ursvik 方向。2018 年建成，比 Dammtorps（2013）新。协会有两间客房、车库有空位、充电桩 38 个。"],
      ["下一步", "问经纪人：12 月 6 日（周日）12:20–12:45 看房，要先预约。问经纪人：预期价格、平面图（卫生间数量、露台面积和朝向）、什么时候上市；问协会：2026-03 重新定息后的利率、2027 年月费计划。"]
    ],

    pros: [
      "月费 6,432 kr（+ Telia 150），在售房源里第二低（只比 Fridensborgsv. 60 的 5,100 高）；折合 728 kr/m²·年",
      "顶层 5/5，有电梯，大转角露台；2018 年建成",
      "协会财务稳：股权比率 81%，经营现金流 354 万，每 m² 储蓄 257 kr（在售房源有数据的协会里最高），维修基金 462 万并每年存 306 万",
      "130 户，规模大；房产费免征到约 2031 年；50 年维修计划，近年没有大项目",
      "äkta förening，拥有土地；没有商铺租约风险；车库有空位",
      "还没上 Hemnet（Försprång），现在谈可能少一些竞争"
    ],
    cons: [
      "价格未公布：页面上的 586 万只是占位，实际价格要问经纪人",
      "协会负债 11,640 kr/m²，比 Dammtorps 的协会高约 45%；本户分摊约 123 万",
      "利率敏感度 14.01%：协会利率 +1%，本户每月多约 1,028 kr",
      "最大一笔 3,606 万（2.03%）2026-03 已重新定息，新利率未知；2027-03 还有 2,888 万到期",
      "106 m²，在售房源里最小；卫生间数量、露台面积、朝向都不知道（没有平面图）",
      "热水按用量另付（估约 5,600 kr/年），电费自己签约；运营费没写"
    ],
    verify: [
      "预期价格和上市时间（Försprång 何时上 Hemnet）",
      "平面图：卫生间数量、露台面积和朝向、储藏室",
      "2026-03 重新定息的 3,606 万新利率；2027 年月费计划",
      "运营费：电费和热水每年多少",
      "Hemnet 房源链接（目前没有）；看房定在 12 月 6 日 12:20"
    ]

  },

  {
    id: "fridensborgsvagen-60",
    geo: [59.382642, 17.993627],   // Google Geocoding（ROOFTOP），tools/geocode.html 查于 2026-12-03
    address: "Fridensborgsvägen 60, BV",
    short: "Fridensborgsv. 60",
    area: "Järvastaden, Solna",
    url: "https://www.maklarhuset.se/bostad/sverige/stockholm/solna/fridensborgsvagen/585175",
    urlLabel: "Mäklarhuset",       // Kommande försäljning：还没上 Hemnet
    source: "docs/Fridensborgsvägen 60.pdf",
    photo: "assets/fridensborgsvagen-60.jpg",   // 广告没有照片，封面就是平面图
    tenure: "Bostadsrätt（äkta / oäkta 待确认）",   // 英文页把 upplåtelseform 机翻成「Tenancy agreement」；瑞典语页写 Bostadsrätt
    rooms: 5,
    size: 107,
    price: 5917100,
    priceGuess: true,              // 「Kommande försäljning」，没有价格：占位价 = Brotorp 均价 55,300 × 107 m²
    priceNote: "未公布价格（Mäklarhuset 即将出售）；占位价 = Brotorp 均价 × 107 m²，仅供估算",
    fee: 5100,
    // 月费包含什么（暖气、水、宽带）广告没写
    opCostYear: null,
    floor: null, floors: null, elevator: null,
    floorNote: "BV（bottenvåning，底层）；平面图上阳台有台阶下到露台，推测是略高的底层",
    balconies: "2 个露台（uteplats）+ 1 个小阳台：客厅外一个大弧形露台；另一个在阳台下面，走台阶下去（平面图）",
    orientation: null,
    bathrooms: 2,                  // 平面图：浴室（浴缸 + 淋浴，放洗衣机烘干机）+ 卧室 3 旁的 WC/淋浴间
    storage: "嵌入式衣柜、步入式衣帽间和储藏间（广告）；楼内储藏室没写",
    parking: "有车库和车位，排队分配（kösystem）；价格没写",
    energyClass: null,
    built: null,
    priceHistory: null,
    brf: { name: null, units: null, registered: null, ownsLand: null, feePerSqmYear: null, debtPerSqm: null, report: null },
    visits: null,                  // 还没上 Hemnet，没有浏览量
    viewing: null,                 // 广告：「Inga visningar inbokade ännu」
    broker: "Mäklarhuset Bromma/Solna/Sundbyberg（Kommande försäljning，未上 Hemnet）",

    analysis: [
      ["资料很少", "这是 Mäklarhuset 的「Kommande försäljning」（即将出售）房源，还没上 Hemnet。广告只有面积、房间数、楼层、月费和一张平面图：没有价格、没有协会名称、没有年报、没有照片和能源等级。页面上的 592 万是占位价（Brotorp 均价 55,300 × 107 m²），不是卖方报价；凡是用到价格或协会负债的行都显示「待补充」，不参与比较。"],
      ["月费", "5,100 kr，折合 572 kr/m²·年，比在售其他房源低得多：比 Fridensborgsv. 131（728）低约 21%，每月比它少 1,332 kr。但月费低不一定便宜：可能是协会负债低，也可能是月费不含暖气或水，或者协会靠贷款压低月费。要等协会名称和年报才能判断。"],
      ["协会负债是关键", "还不知道是哪个协会，所以算不出实际价格。本户 107 m²，协会负债每 1,000 kr/m² 的差别 ≈ 10.7 万。如果负债和 Fridensborgsv. 131 的协会一样（11,640 kr/m²），本户分摊约 125 万；和 Dammtorps 的协会一样（8,041），约 86 万。"],
      ["生活", "底层，两个露台，适合有小孩、想要室外空间的家庭；平面图上 4 个卧室加客厅，两个卫生间（一个带浴缸），洗衣机和烘干机在浴室里，楼里还有洗衣房。底层的缺点是私密性、安全和采光，要看露台朝向和外面是不是路或公共通道。"],
      ["下一步", "问经纪人：协会名称、预期价格、上市和看房时间、月费包含什么、露台朝向和面积、楼层（BV 是不是高于地面）；拿到协会名称后下载年报（årsredovisning）放进 docs/。"]
    ],

    pros: [
      "月费 5,100 kr，折合 572 kr/m²·年，在售房源里最低（第二低是 Fridensborgsv. 111 · 5 tr 的 711）",
      "两个露台 + 一个小阳台，室外空间可能是在售房源里最多的（面积广告没写）",
      "5 室，平面图上 4 个卧室；两个卫生间，其中一个带浴缸",
      "洗衣机、烘干机在浴室里，楼内也有洗衣房；有车库和车位（排队）",
      "离 Ulriksdal 通勤火车站约 450 m，Fridensborgsvägen 公交站约 110 m（广告里的距离）",
      "还没上 Hemnet，现在联系经纪人可能少一些竞争"
    ],
    cons: [
      "价格未公布：页面上的 592 万只是占位，实际价格要问经纪人",
      "不知道是哪个协会：负债、利率风险、维修计划、财务状况都不知道，实际价格算不出来",
      "月费低的原因不清楚：可能不含暖气或水，也可能是协会负债低；不能直接当成便宜",
      "底层：私密性、安全和采光通常不如高层；能源等级和建成年份也没写",
      "107 m²，比 Morkullagatan（110）、Dammtorps（116）、Fridensborgsv. 111 · 5 tr（130）都小，只比 Fridensborgsv. 131（106）大"
    ],
    verify: [
      "协会名称和年报（årsredovisning）：负债每 m²、利率、贷款到期日、维修计划",
      "预期价格；什么时候上 Hemnet 和看房",
      "月费包含什么（暖气、水、宽带电视）；电费和热水每年多少",
      "露台朝向、面积，外面是什么（路、公共通道还是内院）；BV 是否高于地面",
      "能源等级、建成年份；车位排队要多久、多少钱"
    ]
  }
];

/* Fridensborgsv. 111 · 4 tr 和 5 tr 是同一个协会，共用年报；只把 5 tr 专属的数字换掉 */
(function () {
  const b = window.HOMES.find(h => h.id === "fridensborgsvagen-111");
  const g = window.HOMES.find(h => h.id === "fridensborgsvagen-111-4tr");
  g.report = Object.assign({}, b.report, {
    file: "docs/Brf-Strandviolen.pdf",   // 同一份 2025 年报的文字版（随这套房的资料一起提供）
    findings: b.report.findings.map(([lv, t]) => [lv, t.replace("对这一户来说约多 1,800 kr/月", "对这一户来说约多 1,665 kr/月")])
  });
})();

/* 区域参考：Hemnet「Prisutveckling i Brotorp」，全部面积公寓 */
window.AREA_REF = { name: "Brotorp", avgPricePerSqm: 55300, change12m: "+5.9%" };
