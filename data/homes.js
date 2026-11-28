/*
 * 房源数据 —— 新增房子：复制一个对象，追加到 HOMES 数组末尾即可，页面会自动生成卡片、对比表和月供计算。
 * 不知道的字段填 null，页面会显示「待补充」。report 字段可省略（没有年报时）。
 * analysis 是第 08 节「分析」里这套房自己那一栏的段落：[标题, 正文]。
 * 金额单位：kr；面积：m²。
 */
window.HOMES = [
  {
    id: "vatmarksvagen-33",
    short: "Våtmarksvägen",
    address: "Våtmarksvägen 33",
    area: "Järvastaden, Solna",
    url: "https://www.hemnet.se/bostad/lagenhet-5rum-jarvastaden-solna-kommun-vatmarksvagen-33-21355120",
    source: "docs/Våtmarksvägen 33 i Järvastaden, Solna kommun - lägenhet till salu - Hemnet.pdf",
    photo: "assets/vatmarksvagen-33.jpg",
    tenure: "Bostadsrätt（äkta förening）",
    rooms: 5,
    size: 111.5,
    price: 6495000,
    fee: 6948,                 // 月费 avgift kr/月
    opCostYear: 5000,          // 运营费 driftkostnad kr/年（经纪人填写）
    floor: 3, floors: 5, elevator: true,
    balconies: "2 个（不同朝向）",
    orientation: null,
    bathrooms: 2,
    storage: "5 m² 地下储藏室",
    parking: "楼下车库（可申请）",
    energyClass: null,
    built: "2014（värdeår 2015）",
    brf: { name: "BRF Liljekonvaljen i Järvastaden", units: 145, registered: 2011, ownsLand: true, feePerSqmYear: 896, debtPerSqm: 10057, report: "2025" },
    visits: 429,
    viewing: "周日 12/6 11:45–12:15",
    broker: "LF Fastighetsförmedling Solna · Mike Chammas",

    report: {
      file: "docs/Liljekonvaljen-2025.pdf",
      orgnr: "769624-0329",
      builder: null,
      buildings: "2 栋，2014 年建成",
      resArea: 11775, localArea: 2353, totalArea: 14128,
      locals: "4 处商铺（2,353 m²）",
      debt: 118425000, bank: "Nordea",
      avgRate: 2.79,
      rateSensitivity: 11.54,       // 平均利率 +1 个百分点 → 月费需上调 %
      savingsPerSqm: 188,           // sparande kr/m² 总面积
      savingsHistory: [[2022, 221], [2023, 260], [2024, 150], [2025, 188]],
      feeHistory: [[2023, 809], [2024, 815], [2025, 896]],   // 年费 kr/m²
      feeChanges: "2025-01 +10%，2026-01 +5%",
      solidity: 77,
      liquidity: 5627796 + 1525000,  // 现金 + 短期投资
      maintFund: 3154396,
      maintAlloc: 610392,
      maintPlan: "2015 年制定，2025 年更新，到 2051 年",
      amortYear: 500000,            // 正常年摊还（2025 年另有 190 万一次性提前还款）
      debtIn5y: 115925000,
      result: -324448,
      opCashFlow: 2384129,
      energyCost: 175,
      feeShareRevenue: 82,
      propertyTaxFree: "约到 2030 年（建成后免 15 年）",
      audit: "无保留意见（Azets）",
      transfers: 23,
      loans: [
        { due: "2026-03-17", amount: 23500000, rate: 0.84 },
        { due: "2026-03-19", amount: 18114000, rate: 2.21 },
        { due: "2027-03-17", amount: 25000000, rate: 3.62 },
        { due: "2028-03-15", amount: 34586000, rate: 3.57 },
        { due: "2029-03-12", amount: 17225000, rate: 3.08 }
      ],
      findings: [
        ["good", "低息贷款到期的冲击基本已经消化：2025 年一笔 1.01% 的贷款到期，月费上调 10%；2026-03 一笔 0.84% 的 2,350 万贷款到期，2026 年月费又上调 5%。"],
        ["good", "剩下最贵的两笔贷款（3.62%、3.57%，共 5,960 万）在 2027 和 2028 年到期。如果届时利率约 3%，重新定息后利息反而会下降。"],
        ["good", "流动资金充足：现金加短期投资约 715 万，维修基金 315 万，经营现金流为正（238 万）。"],
        ["good", "协会负债 10,057 kr/m²，并且逐年下降（2022 年为 10,559）。利率敏感度 11.5%，属于中等。"],
        ["warn", "常规摊还很慢：按计划 5 年后负债仍有 1.159 亿（每年只还约 50 万）。"],
        ["warn", "每 m² 储蓄 188 kr，处于中等水平，2024 年曾降到 150。楼龄 12 年，较大的维护项目（外墙、屋顶、机电）会逐渐到来，要看 2025 年更新的维修计划。"],
        ["warn", "房产费免征期约在 2030 年结束。之后每户每年约多 1,700 kr（以届时的上限为准），相当于月费上涨约 2–3%。"],
        ["info", "2025 年结果包含一次性增值税退款 78 万，不是经常性收入。"],
        ["info", "2025 年有 23 宗转让、145 户，换手率正常。"]
      ]
    },

    analysis: [
      ["实际价格", "起拍价 649.5 万，加上本户分摊的协会贷款约 112 万，实际约 762 万，实际单价约 68,300 kr/m²。"],
      ["利率风险", "协会贷款利率每涨 1 个百分点，本户每月约多 930 kr，利率敏感度 11.5%。最便宜的贷款已在 2026 年到期并通过月费上调消化；剩下 3.6% 左右的贷款 2027–28 年到期，如果届时利率在 3% 左右，协会的利息反而会下降。"],
      ["运营费", "协会的电和热水按户计量另收。按年报里的计量总额和面积估算，这户约 9,000 kr/年，经纪人写的 5,000 kr/年很可能偏低。"],
      ["竞价热度", "Hemnet 浏览量 429，竞争可能比较温和。PDF 里没有上架日期，浏览量只能作参考。"],
      ["生活", "位于 Järvastaden 的 Brotorp，距 Råstasjön 约 950 m。广告写得详细：两个卫生间、储藏室、车库、学校、Igelbäcken 自然保护区都有提到。"],
      ["下一步", "问经纪人：2026-03 两笔贷款重新定息后的利率、2027 年的月费计划；要能源申报和平面图，确认两个阳台的朝向。"]
    ],

    pros: [
      "总价低 150 万，按「房价 + 协会债务分摊」算的实际单价也低约 10,000 kr/m²",
      "协会负债低（10,057 kr/m²）并在下降；利率敏感度 11.5%",
      "超低息贷款到期的冲击已经通过 2025 年 +10%、2026 年 +5% 的月费上调消化",
      "协会现金加投资约 715 万，维修基金 315 万，流动性好",
      "协会大（145 户），2014 年建成，有多年年报可查",
      "两个卫生间（全瓷砖），其中一个带洗衣机和烘干机；两个阳台在不同朝向",
      "5 m² 储藏室，楼下有车库；内院大，适合孩子",
      "门口有公交，步行可到 Igelbäcken 自然保护区、Raoul Wallenbergsskolan（F–9 年级）、ICA 和 Mall of Scandinavia"
    ],
    cons: [
      "111.5 m² 分 5 室，单个房间可能偏小，要看平面图",
      "3 楼（共 5 层），封面照片中对面楼距离较近，视野一般",
      "去 Ulriksdal 通勤火车站步行约 15 分钟；靠近 E4/E18，要实地确认噪音",
      "楼龄 12 年，以后的维护支出会比新楼多；每 m² 储蓄只是中等",
      "约 2031 年开始交房产费，月费有小幅上涨压力",
      "经纪人写的运营费 5,000 kr/年可能偏低（协会的电和热水按户计量另收费，见年报分析）",
      "单价 58,251 kr/m²，比 Brotorp 均价（55,300）高 5.3%"
    ],
    verify: [
      "能源申报（Boverket energideklaration）：能源等级、kWh/m²·年",
      "2026-03 两笔贷款（2,350 万、1,811 万）重新定息后的利率",
      "协会 5 年预算（与 SBC 合作制定）：2027 年会不会再调月费",
      "本户过去 12 个月的电费和热水按户计量费用",
      "两个阳台的具体朝向；车库排队时间和月租"
    ]
  },
  {
    id: "fridensborgsvagen-111",
    short: "Fridensborgsvägen",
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
        ["good", "每 m² 储蓄 242 kr，好于 Liljekonvaljen；新楼头几年维修少，房产费免征到 2039 年。"],
        ["good", "JM 建造，有 Svanen 环保认证和 Trygg BRF 认证（对协会经济指标有更严格的要求）。"],
        ["bad", "利率敏感度 20.5%：平均利率每涨 1 个百分点，月费需要上调约 20%，是 Liljekonvaljen 的近两倍。对这一户来说约多 1,800 kr/月。"],
        ["bad", "流动资金薄：年底现金只有 105 万，维修基金 5 万。遇到意外大额支出，缓冲很小。"],
        ["warn", "商铺租金占收入 11%，4 份租约在 2027–2029 年陆续到期，有空置风险（餐厅那份到 2029 年）。"],
        ["warn", "2025 年是第一个完整运营年度，没有月费历史可以参考。第一笔 2,688 万贷款 2026-10-30 已经到期重新定息，结果要问协会。"],
        ["info", "2025 年账面亏损 181 万主要来自 342 万折旧，现金流为正（162 万）。新建协会这样属于正常。"],
        ["info", "协会正在推进阳台玻璃封闭（分期申请建筑许可，住户自愿参加，费用自理）。"]
      ]
    },

    analysis: [
      ["实际价格", "起拍价 799.5 万，加上本户分摊的协会贷款约 218 万，实际约 1,018 万，实际单价约 78,300 kr/m²。"],
      ["多出的面积贵不贵", "比 Våtmarksvägen 多 18.5 m²，挂牌价多 150 万，相当于每 m² 约 81,000 kr；算上债务分摊，每 m² 约 138,000 kr。如果多出的面积正好解决家里空间不够的问题，可以考虑；只是想住得宽敞一点的话，这个价格偏高。"],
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
      "摊还积极（每年 1.2%），每 m² 储蓄 242 kr，比 Liljekonvaljen 好",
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
  }
];

/* 区域参考：Hemnet「Prisutveckling i Brotorp」，全部面积公寓 */
window.AREA_REF = { name: "Brotorp", avgPricePerSqm: 55300, change12m: "+5.9%" };
