/*
 * 房源数据 —— 新增房子：复制一个对象，追加到 HOMES 数组末尾即可，页面会自动生成卡片、对比表和月供计算。
 * 不知道的字段填 null，页面会显示「待补充」。report 字段可省略（没有年报时）。
 * analysis 是第 08 节「分析」里这套房自己那一栏的段落：[标题, 正文]。
 * status: "sold" 表示已售，price 是实际成交价。feeNote 说明月费是怎么得来的（推算时必填）。
 * bathrooms 用 1.5 表示「1 个完整卫生间 + 1 个 WC」。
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
  },
  {
    id: "brotorps-alle-3",
    short: "Brotorps allé",
    address: "Brotorps allé 3（1302）",
    area: "Järvastaden（Brotorp），Sundbyberg",
    status: "sold",                 // 已售：price 是实际成交价
    url: null,
    source: "docs/4 rooms, 102 m² at Brotorps allé 3 is valued at SEK 6,370,000 – Booli.pdf",
    photo: "assets/brotorps-alle-3.jpg",
    tenure: "Bostadsrätt（äkta förening）",
    rooms: 4,
    size: 102,
    price: 6500000,
    priceHistory: "2021-01 成交 630 万；2024-07 成交 607.5 万；Booli 估价 637 万（606–667 万）",
    fee: 6336,
    feeNote: "推算：Booli 上 2024 年的 6,034 kr，加上 2025 年上调 5%；2026 年的数字未知",
    opCostYear: null,
    floor: 3, floors: null, elevator: true,
    balconies: "阳台 + 露台（terrass）",
    orientation: null,
    bathrooms: 1.5,
    storage: null,
    parking: "车库（协会，25 个带充电的车位）",
    energyClass: null,
    built: "2011–2012（värdeår 2012）",
    brf: { name: "BRF Silverlönnen", units: 84, registered: 2011, ownsLand: true, feePerSqmYear: 823, debtPerSqm: 7399, report: "2024" },
    visits: null,
    viewing: "已售",
    broker: "Länsförsäkringar Fastighetsförmedling",

    report: {
      year: 2024,
      file: "docs/A_rsredovisning_2024_BRF_Silverlo_nnen.pdf",
      orgnr: "769622-5817",
      builder: null,
      buildings: "3 栋，2011–2012 年建成",
      resArea: 6178, localArea: 0, totalArea: 7526,
      locals: "无商铺（只有车库）",
      debt: 45709600, bank: "Handelsbanken（Stadshypotek）",
      avgRate: 1.45,
      rateSensitivity: 8.99,
      savingsPerSqm: 234,
      savingsHistory: [[2021, 226], [2022, 245], [2023, 175], [2024, 234]],
      feeHistory: [[2023, 781], [2024, 823]],
      feeChanges: "2024-01 +5%，2025-01 +5%",
      solidity: 80,
      liquidity: 924742,
      maintFund: 1318869,
      maintAlloc: 154450,
      maintPlan: "2018 年制定，2021 年更新，到 2070 年",
      amortYear: 1450000,
      debtIn5y: 38659600,
      result: 217957,
      opCashFlow: 1464516,
      energyCost: 190,
      feeShareRevenue: 81.7,
      propertyTaxFree: "约到 2027 年（värdeår 2012，免 15 年）",
      audit: "无保留意见（Rävisor AB）",
      transfers: 10,
      loans: [
        { due: "2025-03-03", amount: 14479000, rate: 3.34 },
        { due: "2025-03-03", amount: 6968500, rate: 3.34 },
        { due: "2025-03-03", amount: 7668500, rate: 3.34 },
        { due: "2025-12-01", amount: 9543600, rate: 0.66 },
        { due: "2026-03-01", amount: 7050000, rate: 3.92 }
      ],
      findings: [
        ["good", "四个协会里负债最低：7,399 kr/m²，并且下降很快（2021 年为 8,250）。协会规定每年至少摊还年初贷款的 3%，2024 年还了 145 万。"],
        ["good", "利率敏感度 9.0%，是四个协会里最低的。本户分摊约 75 万，协会利率每涨 1%，每月约多 630 kr。"],
        ["good", "每 m² 储蓄 234 kr，年报写明高于维修计划的需要；协会有 5 年经济计划，月费按通胀上调。"],
        ["good", "没有商铺，收入不依赖商业租约；车库租金占一部分收入。"],
        ["bad", "2024 年平均利率只有 1.45%，低息贷款在 2025–2026 年全部到期：其中一笔 954 万的贷款利率 0.66%，2025-12 到期。如果全部按 3% 左右重新定息，利息每年约多 70 万，相当于月费约 +14% 的压力；2024、2025 年各上调了 5%，还没有完全覆盖。"],
        ["warn", "流动资金薄：年底现金约 92 万，折合每 m² 总面积约 123 kr，在三个已运营的协会里最低（在建的 Kattfoten 为 0）；维修基金 132 万。"],
        ["warn", "房产费免征期约在 2027 年结束，之后每户每年约多 1,700 kr（以届时的上限为准）。"],
        ["warn", "手上的是 2024 年报。2025 年的重新定息结果、2026 年月费都要看 2025 年报。"],
        ["info", "家庭用电不在月费里，要自己签电费合约；热水按户计量，含在月费里。"],
        ["info", "签字的是外部审计师（Rävisor AB），不是授权会计师（auktoriserad revisor）；其他三个协会都是授权会计师。"]
      ]
    },

    analysis: [
      ["这是一笔已成交的参考", "650 万成交，单价约 63,700 kr/m²；加上本户分摊的协会贷款约 75 万，实际约 725 万，实际单价约 71,100 kr/m²。同一套房 2024-07 成交 607.5 万，两年多涨了约 7%；Booli 估价 637 万，这次成交略高于估价。"],
      ["更正：不再用它估其他房", "之前这里用这套的实际单价倒推其他房的价格（Våtmarksvägen 约 680 万，Fridensborgsvägen 约 706 万）。只有一笔成交，户型、房龄和协会都不同，这个方法已撤回；估价改看第 03 节按区域均价算的估价。"],
      ["利率风险", "协会负债低，利率敏感度 9%，长期看最稳。但短期有压力：2024 年平均利率只有 1.45%，2025–2026 年所有贷款重新定息，月费很可能还要再上调。"],
      ["月费和运营费", "Booli 上的月费 6,034 kr 是 2024 年的数字，2025 年上调 5% 后约 6,336 kr。家庭用电要自己付，运营费的数字缺失。"],
      ["房子本身", "4 室（3 间卧室加客厅），102 m²，开放式厨房；一个带浴缸的卫生间，另有一个带洗衣机的 WC；阳台加露台，从照片看视野开阔，正对内院。"],
      ["要补的资料", "2025 年报（重新定息后的利率、2026 年月费）、成交日期、楼层总数、阳台朝向、能源等级。"]
    ],

    pros: [
      "四个协会里负债最低（7,399 kr/m²），下降很快，每年至少摊还 3%",
      "利率敏感度 9.0%，长期抗利率风险最好",
      "每 m² 储蓄 234 kr，高于维修计划的需要",
      "阳台加露台，从照片看视野开阔，正对内院",
      "成交价 650 万，加上债务分摊后约 725 万，总价最低"
    ],
    cons: [
      "只有 4 室、102 m²，比其他三套少一个房间",
      "低息贷款 2025–26 年全部到期（其中一笔 0.66%），月费还有上调压力",
      "协会现金只有约 92 万，缓冲小",
      "房产费免征约 2027 年结束",
      "只有一个完整卫生间，另一个是 WC",
      "已售，只能作参考"
    ],
    verify: [
      "协会 2025 年报：重新定息后的利率、2026 年月费",
      "成交日期；楼层总数；阳台和露台朝向",
      "能源等级；家庭用电每年多少"
    ]
  },

  {
    id: "morkullagatan-6",
    short: "Morkullagatan",
    address: "Morkullagatan 6",
    area: "Järvastaden, Solna",
    url: "https://www.hemnet.se/bostad/lagenhet-5rum-solna-kommun-morkullagatan-6-22095204",
    source: "docs/Morkullagatan 6, Solna - Apartment, 5 rooms, 110 m² _ Erik Olsson Real Estate Agency.pdf",
    photo: "assets/morkullagatan-6.jpg",
    tenure: "Bostadsrätt（目前是 oäkta förening，计划转为 äkta）",
    rooms: 5,
    size: 110,
    price: 6495000,
    fee: 6686,
    feeNote: "新建房，按协会成本计算书定的首年月费（含暖气和冷水）；另有强制的 Telia Triple Play 230 kr/月",
    opCostYear: 15720,
    floor: 5, floors: 6, elevator: true,
    balconies: "1 个大阳台，朝西，面向内院",
    orientation: "西（下午阳光）",
    bathrooms: 2,
    storage: "地下室储藏间",
    parking: "协会 55 个车位：38 个车库车位约 1,200 kr/月，17 个带充电约 1,650 kr/月；5 个摩托车位",
    energyClass: null,
    built: "JM 新建，计划 2027 年第 1 季度起入住；本户 2027-03-17 交房",
    brf: { name: "Brf Kattfoten", units: 78, registered: 2025, ownsLand: true, feePerSqmYear: 773, debtPerSqm: 15497, report: "2025" },
    visits: null,
    viewing: "周三 12/9（需向经纪人预约）",
    broker: "Erik Olsson · Patrick Haataja",

    report: {
      year: 2025,
      file: "docs/Brf Kattfoten-2025.pdf",
      orgnr: "769643-3916",
      builder: "JM AB（总包合同 2025-12-11）",
      buildings: "1 栋多户住宅（物业 Svärdsliljan 2），2025 年底仍在建",
      resArea: 6311, localArea: 219, totalArea: 6530,
      locals: "2 处商铺（约 219 m²），租约情况年报未写",
      debt: 97800000, debtNote: "竣工后的计划长期贷款", bank: null,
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
      maintPlan: "年报：没有维修计划（Föreningen har ingen aktuell underhållsplan）；经纪人说已有从 2028 年起的 50 年维修计划，待核实",
      amortYear: null,
      debtIn5y: null,
      result: 0,
      opCashFlow: null,
      energyCost: null,
      feeShareRevenue: null,
      propertyTaxFree: "推测免征到约 2042 年（新建，värdeår 应为 2027，免 15 年）",
      audit: "无保留意见（Ernst & Young，授权会计师）",
      transfers: 0,
      loanNote: "建设阶段：只有建设贷款（1.815 亿，额度 3.55 亿），竣工后换成约 9,780 万长期贷款，利率和期限未知",
      loanShort: "建设阶段，尚无长期贷款",
      loans: [],
      findings: [
        ["bad", "还在建设阶段，没有任何运营数据：协会 2025-10-15 才注册，第一个财年只到 2025-12-31，没有收入和支出，没有月费历史、没有储蓄。所有数字都来自开发商的成本计算书（2026-02-18 版），是预算不是实绩。"],
        ["bad", "竣工后计划长期贷款 9,780 万，按住宅面积 6,311 m² 算约 15,497 kr/m²，四个协会里第二高（仅低于 Strandviolen 16,790）。利率敏感度推算约 20%，和 Strandviolen（20.5%）差不多高。经纪人按年费份额算的本户间接净负债是 1,608,200 kr（约 14,620 kr/m²）。"],
        ["bad", "目前是 oäkta förening（不是 äkta），年报写「计划转为 äkta」。转成之前买家的税务处理不同，要问清楚什么时候、凭什么转。"],
        ["warn", "长期贷款的利率和期限都还没定：773 kr/m² 的平均年费取决于成本计算书假设的利率，竣工时利率更高的话首年月费可能上调。"],
        ["warn", "2025 年底预售合同（förhandsavtal）签了 0 套——收预付款的许可 2026-02-24 才拿到，所以那时还没开卖。现在卖出多少套，年报里看不到。"],
        ["warn", "理事会 2 名成员和 1 名候补由 JM 指定（年报写明），入住前由开发商主导。"],
        ["warn", "收购物业时产生约 1,900 万的潜在税负（latent skatt），账面记为 0；只有将来协会出售物业时才会触发。"],
        ["warn", "年底现金为 0（资产只有物业、在建工程和对开发商的应收款 67 万），没有维修基金。"],
        ["good", "新楼，房产费推测可免征到约 2042 年；JM 建造，有 Svanen 环保标签，申请了 Trygg BRF 标签（对成本计算书的指标要求更严）。"],
        ["good", "本户月费 6,686 kr，折合约 729 kr/m²·年，低于楼内平均 773。"],
        ["info", "成本计算书里的平均入住价（insats + upplåtelseavgift）约 59,891 kr/m²，这套折合约 59,045 kr/m²，和楼内平均差不多，没有明显的楼层溢价。"],
        ["info", "和隔壁的 Brf Kungsliljan 同属一片 JM 项目，两个协会共用一个内院。审计师是 Ernst & Young 的授权会计师，意见无保留。"]
      ]
    },

    analysis: [
      ["实际价格", "起拍 649.5 万，110 m²，单价约 59,045 kr/m²。加上本户分摊的协会计划贷款约 170 万，实际约 820 万，实际单价约 74,542 kr/m²：比 Våtmarksvägen（68,308）高约 9%，比 Fridensborgsvägen（78,290）低约 5%。"],
      ["和 Våtmarksvägen 比", "两套起拍价一样，都是 649.5 万，面积也差不多（110 和 111.5 m²）。但这套协会计划负债约 15,497 kr/m²，Våtmarksvägen 约 10,057，本户多分摊约 58 万。月费这套低 262 kr，新楼也省去近期维修；代价是协会负债和利率风险更高，而且没有运营历史。"],
      ["利率风险", "协会还没有长期贷款，利率和期限未知。本户分摊约 170 万，协会利率每涨 1%，每月约多 1,421 kr；利率敏感度推算约 20%，接近四个协会里最高的 Strandviolen。"],
      ["新建房的不确定性", "没有运营历史；年报说没有维修计划，经纪人说有；目前是 oäkta 协会；理事会由 JM 指定。月费 6,686 kr 是首年预算，另加强制 Telia 230 kr/月，热水按用量另付。"],
      ["生活", "5/6 楼，有电梯；4 间卧室（一间带步入式衣帽间）加开放式客厅厨房，两个卫生间（大的带洗衣区），西向大阳台对着内院，地下室有储藏间。到 Ulriksdal 通勤火车站步行约 10 分钟。"],
      ["下一步", "问清卖方是 JM 还是转让预售合同的买家；要成本计算书：假设的贷款利率、首年月费保证、转 äkta 的时间；现在卖出多少套；维修计划；能源等级。"]
    ],

    pros: [
      "起拍 649.5 万，和 Våtmarksvägen 一样，单价约 59,045 kr/m²，在售的三套里第二低",
      "实际单价约 74,542 kr/m²，比 Fridensborgsvägen 低约 5%",
      "110 m²，5 室，两个卫生间，步入式衣帽间，地下室储藏间",
      "西向大阳台对着内院；5/6 楼，有电梯",
      "全新 JM 建造，房产费推测免征到约 2042 年；Svanen 环保标签",
      "月费折合约 729 kr/m²·年，低于楼内平均 773",
      "车库车位约 1,200 kr/月，带充电的约 1,650 kr/月"
    ],
    cons: [
      "协会计划负债约 15,497 kr/m²，比 Våtmarksvägen 高约 5,440；本户比它多分摊约 58 万",
      "利率敏感度推算约 20%，接近最高；协会利率 +1% 本户每月约多 1,421 kr",
      "目前是 oäkta förening，税务处理要先问清楚",
      "没有运营历史和储蓄；月费是预算；年报说没有维修计划",
      "理事会由 JM 指定；年报时一套都还没卖",
      "Telia 230 kr/月强制；热水按用量另付；运营费 1,310 kr/月是经纪人按 5 人家庭估算，口径和其他房源不同",
      "2027-03-17 才交房，要等约 3.5 个月；没有 Hemnet 浏览量数据"
    ],
    verify: [
      "卖方是 JM 还是已签预售合同、现在转让的买家？如果是转让，JM 是否同意、价格里含不含原买家已付的预付款？",
      "协会什么时候、凭什么转成 äkta förening？在那之前对买家的税务影响？",
      "成本计算书里假设的长期贷款利率是多少？首年月费有没有保证？",
      "现在 78 套里卖出了多少套？JM 对未售房有没有书面回购承诺（köpåtagande）？",
      "章程（stadgar）里 JM 指定理事会成员的权利到什么时候结束？",
      "维修计划：年报说没有，经纪人说有从 2028 年起的 50 年计划——要一份",
      "能源等级；热水按户计量的预估费用",
      "价格能不能议价；付款方式（预付款、余款时间）"
    ]
  }
];

/* 区域参考：Hemnet「Prisutveckling i Brotorp」，全部面积公寓 */
window.AREA_REF = { name: "Brotorp", avgPricePerSqm: 55300, change12m: "+5.9%" };
