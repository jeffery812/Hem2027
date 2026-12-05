// 术语表数据：glossary.html 渲染这里的内容；index.html 用 labels 给表格行标题加「?」链接。
// 新增术语：在对应 group 里加一个对象。
//   id       锚点，glossary.html#id
//   term     中文名；sv 瑞典语原文
//   labels   index.html 表格里哪些行标题链接到这条（要和行标题完全一致）
//   short    一句话解释（也用作「?」的悬停提示）
//   body     详细解释（HTML）
//   example  可选，(H, u) => HTML，用本页房源的实际数字举例；u 里有 nf/kr/mkr 格式化函数
window.GLOSSARY = [
  {
    group: '价格',
    items: [
      {
        id: 'asking', term: '起拍价', sv: 'Utgångspris',
        labels: ['价格'],
        short: '经纪人挂出来的起始报价，不是成交价。',
        body: `<p>瑞典买房通常是竞价（budgivning）。起拍价是经纪人定的出发点，最后成交价由竞价决定，在斯德哥尔摩一带常常高于起拍价。已售房源在本页用的是实际成交价（slutpris），会标「成交」。</p>
<p>所以起拍价低不一定真的便宜，要结合浏览量、区域均价和协会负债一起看。</p>`,
      },
      {
        id: 'ppsqm', term: '单价', sv: 'Kvadratmeterpris',
        labels: ['单价'],
        short: '价格 ÷ 居住面积，单位 kr/m²。',
        body: `<p>单价 = 价格 ÷ 居住面积（boarea）。它方便比较不同大小的房子，但有一个系统偏差：<b>大户型的单价通常更低</b>，因为厨房、卫生间这些贵的部分不会随面积等比增加。</p>`,
        example: (H, u) => H.map(h => `${h.short}：${u.kr(h.price)} ÷ ${u.nf(h.size, 1)} m² ≈ ${u.nf(h.ppsqm)} kr/m²`).join('<br>'),
      },
      {
        id: 'area-avg', term: '区域均价', sv: 'Snittpris i området',
        labels: ['相对区域均价'],
        short: '这个区域最近成交的公寓的平均单价。',
        body: `<p>来自 Hemnet 房源页上的区域统计，是这一带近 12 个月成交的公寓（bostadsrätt）的平均单价。它混合了不同年份、户型、楼层和协会的房子，<b>不包含协会负债的信息</b>，所以只能当粗略的参照。</p>
<p>「相对区域均价」= 本户单价 ÷ 区域均价 − 1。正数表示比平均贵。</p>`,
        example: (H, u, R) => `${R.name} 均价 ${u.nf(R.avgPricePerSqm)} kr/m²（近 12 个月 ${R.change12m}）。<br>` + H.map(h => `${h.short}：${h.vsArea > 0 ? '+' : ''}${u.nf(h.vsArea, 1)}%`).join('<br>'),
      },
      {
        id: 'debt-share', term: '协会债务分摊', sv: 'Andel av föreningens lån',
        labels: ['协会债务分摊'],
        short: '协会的贷款按面积摊到本户头上的那一份。',
        body: `<p>买 bostadsrätt 时，你不是只付了挂牌价：协会（BRF）自己也有银行贷款，这些贷款由所有住户通过月费一起还。按面积算，本户「间接背」的那部分就是债务分摊：</p>
<p class="f">债务分摊 = 协会负债每 m² × 本户面积</p>
<p>这笔钱不出现在挂牌价里，但会体现在月费里，利率上涨时月费也会跟着涨。比较两套房时，应该把它加回去看。</p>`,
        example: (H, u) => H.filter(h => h.debtShare != null).map(h => `${h.short}：${u.nf(h.brf.debtPerSqm)} × ${u.nf(h.size, 1)} ≈ ${u.kr(h.debtShare)}`).join('<br>'),
      },
      {
        id: 'eff-price', term: '实际价格 / 实际单价', sv: 'Pris inklusive andel av skulden',
        labels: ['实际价格（含债务）', '实际单价（含债务）'],
        short: '价格 + 协会债务分摊；更公平地比较不同协会的房子。',
        body: `<p class="f">实际价格 = 价格 + 协会债务分摊<br>实际单价 = 实际价格 ÷ 面积</p>
<p>两套挂牌价一样的房子，如果一套的协会负债高得多，它实际上更贵：多出来的负债要通过月费慢慢还。实际单价把这一点算进去，是本页比较价格时最主要的指标。</p>`,
        example: (H, u) => H.filter(h => h.debtShare != null).map(h => `${h.short}：${u.kr(h.price)} + ${u.kr(h.debtShare)} = ${u.kr(h.effPrice)}，即 ${u.nf(h.effPpsqm)} kr/m²`).join('<br>'),
      },
      {
        id: 'estimate', term: '估价', sv: 'Uppskattat värde',
        labels: ['估价（区域均价 × 面积）', '价格 − 估价'],
        short: '区域均价 × 本户面积，一个很粗的参照价。',
        body: `<p class="f">估价 = 区域均价 × 本户面积<br>价格 − 估价 = 起拍价（已售的用成交价）− 估价</p>
<p>这是本页自己算的粗略估价，不是经纪人或 Booli 的估价。它没有考虑协会负债、楼层、朝向、装修和房龄，所以下面一行再按协会负债判断方向（见「考虑协会负债后」）。</p>`,
        example: (H, u) => H.map(h => `${h.short}：估价 ${u.mkr(h.est)}，价格 − 估价 ${h.vsEst > 0 ? '+' : '−'}${u.kr(Math.abs(h.vsEst))}`).join('<br>'),
      },
      {
        id: 'debt-dir', term: '考虑协会负债后', sv: '',
        labels: ['考虑协会负债后'],
        short: '按协会负债高低，判断合理价格应该高于还是低于估价。',
        body: `<p>区域均价里每套房的协会负债都不一样，但我们没有「这一带协会平均负债」的数据，所以算不出具体要调多少钱，只判断方向：<b>协会负债越高，买家间接背的债越多，合理价格越低</b>；负债越低，合理价格越高。</p>
<table class="bands"><thead><tr><th>协会负债（kr/m²）</th><th>叫法</th><th>本页判断</th></tr></thead><tbody>
<tr><td>低于 5,000</td><td>很低</td><td>↑ 应高于估价</td></tr>
<tr><td>5,000 – 9,000</td><td>偏低</td><td>↗ 略高于估价</td></tr>
<tr><td>9,000 – 11,000</td><td>中等</td><td>≈ 接近估价</td></tr>
<tr><td>11,000 – 15,000</td><td>偏高</td><td>↘ 略低于估价</td></tr>
<tr><td>超过 15,000</td><td>高</td><td>↓ 应低于估价</td></tr>
</tbody></table>
<p>5,000 和 15,000 是瑞典常用的经验线（各家说法略有不同）；中间三档是本页为了判断方向自己划的，不是官方标准。比如「负债中等（9,000–11,000）」的意思是：协会负债处在这一档，和一般协会差不多，估价不需要明显往上或往下调。</p>
<p><b>调整幅度怎么估</b>：协会负债每差 1,000 kr/m²，本户就多（或少）背「面积 × 1,000 kr」。如果将来知道区域平均负债，就可以用 (本户负债 − 平均负债) × 面积 算出具体调整金额。</p>`,
        example: (H, u) => H.filter(h => h.debtDir != null).map(h => `${h.short}：${u.nf(h.brf.debtPerSqm)} kr/m² → ${h.debtDir}；每 1,000 kr/m² ≈ ${u.kr(h.size * 1000)}`).join('<br>'),
      },
    ],
  },
  {
    group: '协会（BRF）',
    items: [
      {
        id: 'brf', term: '住房合作协会', sv: 'Bostadsrättsförening（BRF）',
        labels: ['名称', '户数', '注册年份'],
        short: '拥有整栋楼的协会；你买的是协会里一套房的居住权。',
        body: `<p>瑞典的公寓大多是 bostadsrätt：整栋楼（常常连同土地）归协会所有，你买的是协会的会员资格和一套房的永久使用权，可以自由转卖。</p>
<p>协会自己负责楼的贷款、维修、保险和运营，钱主要来自住户每月交的月费。所以<b>协会的财务状况直接影响你的月费和房子的价值</b>：协会负债高、储蓄少，将来月费上涨或要求住户额外出钱的风险就大。这也是本页要读年报的原因。</p>
<p>协会由谁管理、谁担责任，见 <a href="#governance">协会由谁负责</a>；为什么楼的债在协会头上，见 <a href="#cn-se">中瑞对比</a>。</p>
<p>户数越多，一次大修的费用分摊到每户越少；注册年份越早，协会通常越成熟，财务数据也更多。</p>`,
      },
      {
        id: 'governance', term: '协会由谁负责', sv: 'Föreningsstämma / styrelse / revisor',
        labels: [],
        short: '协会是在 Bolagsverket 登记的独立法人，由住户大会选出的理事会管理，审计师监督；住户个人不对协会的债务负连带责任。',
        body: `<p><b>协会是独立的法人。</b>住房合作协会在法律上是「经济协会」（ekonomisk förening），在瑞典公司注册局 Bolagsverket 登记，有自己的组织号、银行账户和贷款，整栋楼登记在协会名下。银行贷款的借款人是协会，用整栋楼抵押，住户不用拿个人财产担保，但会通过月费共同承担。如果协会资不抵债（很少见），最坏的情况是楼被卖掉，住户损失的是自己付的入住款（insats）；银行不能直接找住户个人还协会的债。</p>
<table class="bands"><thead><tr><th>角色</th><th>是谁</th><th>负责什么</th></tr></thead><tbody>
<tr><td>全体会员大会<br>föreningsstämma</td><td>全体住户，每户一票（不按面积）</td><td>最高决策机构：选理事会，批准年报，决定是否免除理事会的责任（ansvarsfrihet），修改章程，决定重大事项</td></tr>
<tr><td>理事会、主席<br>styrelse, ordförande</td><td>大会选出的住户，一般是义务兼职</td><td>日常决策和对外代表协会：定月费、谈贷款、安排维修、签合同</td></tr>
<tr><td>审计师<br>revisor</td><td>大会选的，最好是授权会计师（auktoriserad revisor）</td><td>每年审查账目和理事会的管理，出审计报告</td></tr>
<tr><td>物业管理公司<br>förvaltare</td><td>理事会聘请的外部公司，如 SBC、HSB、Riksbyggen</td><td>记账、收月费、技术维护，但不做决策</td></tr>
</tbody></table>
<p><b>理事会成员要担责任。</b>如果他们因为疏忽或违反法律、章程而让协会受到损失，可能要承担赔偿责任，所以协会一般会给理事会买责任保险（ansvarsförsäkring）。每年大会决定是否「免除理事会责任」，就是对过去一年工作的正式认可。</p>
<p><b>新建协会先由开发商控制。</b>新楼的协会一开始还没有住户，由开发商成立并指定理事会（例如 Brf Kattfoten 的年报写明 2 名理事和 1 名候补由 JM 指定）。通常住户入住后召开大会，选出住户自己的理事会，开发商退出。在那之前，贷款怎么谈、月费怎么定，主要由开发商决定，买新房时要问清楚交接时间。</p>
<p><b>开发商卖不完怎么办。</b>协会必须在竣工时付清全部造价，如果房子大量没卖出去，就收不到这部分入住款，还不清建设期贷款。常见的保护有两层：一是开发商的回购承诺（köpåtagande），竣工结算时把未售出的房子按价格自己买下、把入住款付给协会，这样协会的长期贷款仍然是计划里的数字（Trygg BRF 标签也有这类要求）；二是法律要求的担保，正式成交前要有登记过的经济计划和入住款担保（insatsgaranti），项目出事时买家已付的入住款能拿回。结果是开发商以会员身份持有空房、自己交月费，以后再卖或先出租。</p>
<p>开发商持有很多套也不等于一直控制协会：表决一般是每个会员一票，不按套数（以章程为准）；开发商控制理事会，靠的是章程里「由开发商指定理事会多数成员」的特别条款，通常只到竣工结算后的某次大会或入住后一段时间。具体到哪一天，要看章程原文。即使控制权交出，大量空房仍有风险：开发商长期是最大业主、可能出租空房；开发商财务出问题时可能交不起空房的月费；少数住户也难以管理整个协会。买新房时要问：有没有书面回购承诺、章程里开发商的指定权何时结束、目前卖出了多少套。</p>
<p><b>对买家的意义。</b>买了房就成为会员，可以去开大会、投票，也可以参选理事会；反过来，理事会定的月费和借的贷款，作为会员都要接受。协会运营得好不好，主要看年报（负债、储蓄、维修计划、审计意见），以及近几年大会和理事会的决定。</p>`,
        example: (H) => H.filter(h => h.report).map(h => `${h.brf.name}：审计 ${h.report.audit}`).join('<br>'),
      },
      {
        id: 'cn-se', term: '为什么负债在协会头上（中瑞对比）', sv: 'Bostadsrätt jämfört med Kina',
        labels: [],
        short: '瑞典买 bostadsrätt 要背两层债：自己的房贷，加上协会贷款里属于本户的那一份；中国商品房只有个人房贷。',
        body: `<p><b>开发商只负责盖楼，付钱的是协会。</b>瑞典的新楼动工前，开发商（比如 JM）先成立一个住房合作协会。协会买下土地和项目，再请开发商来建。楼盖好后，协会要付清全部造价，钱有两个来源：买家付的入住款（insats + upplåtelseavgift，也就是挂牌的「房价」），和协会自己用整栋楼抵押借的长期贷款。开发商拿到钱就退出，不背任何债。剩下的协会贷款，由全体住户通过每月的月费来还。</p>
<p>以 Brf Kattfoten（Morkullagatan 6）为例：总造价约 4.76 亿 kr = 买家入住款约 3.78 亿（约 59,891 kr/m²）+ 协会长期贷款 9,780 万（约 15,497 kr/m²），合计约 75,388 kr/m²，开发商的利润已经包含在里面。</p>
<table class="bands"><thead><tr><th></th><th>中国商品房</th><th>瑞典 bostadsrätt</th></tr></thead><tbody>
<tr><td>盖楼的钱</td><td>开发商用开发贷款、自有资金和预售款</td><td>开发商用建设期贷款（byggnadskreditiv）</td></tr>
<tr><td>卖房后</td><td>买家付全款（首付 + 个人房贷），开发商用这笔钱还清开发贷款</td><td>买家付入住款，协会用这笔钱加上自己的长期贷款，还清建设期贷款</td></tr>
<tr><td>最后留下的债</td><td>只有你的个人房贷</td><td>两层：你的个人房贷 + 协会的集体贷款</td></tr>
<tr><td>你买到的是什么</td><td>房子本身的产权（土地 70 年使用权）</td><td>协会的会员资格和一套房的永久使用权；整栋楼归协会所有</td></tr>
<tr><td>每月固定支出</td><td>房贷 + 物业费（物业费只管服务和维修，不含任何贷款）</td><td>房贷 + 月费（avgift，含协会贷款的利息和摊还、维修、保险等）</td></tr>
</tbody></table>
<p><b>前半段两国差不多</b>：开发商都是先借钱盖楼，卖房后用买家的钱还掉。区别在最后一步：中国是楼的全部造价都由买家用房价付清，楼本身不留债；瑞典是只付一部分，剩下的留成协会的长期贷款。</p>
<p>所以在瑞典买房，相当于背了两份贷款。<b>个人房贷</b>：自己选银行、利率和固定期限。<b>协会贷款里属于本户的那一份</b>：你没法选，利率由协会理事会去谈，利率上涨时协会会提高月费，所有住户一起承担。这就是本页要把「协会债务分摊」加到价格上（见「实际价格」），也要读协会年报的原因。</p>
<p><b>这种设计的利弊</b>。好处：挂牌价更低，首付门槛更低；楼的维修费由协会统一安排和存钱。坏处：两份债都要承担利率风险，其中协会那份你控制不了；开发商可以把挂牌价做低、协会负债做高，让房子看起来便宜；邻居欠月费、商铺空置这类问题，最后由全体住户分担。</p>
<p>瑞典也有和中国类似的独立产权公寓（ägarlägenhet）和独栋房子（villa），这两种都只有个人房贷，没有协会负债；但在斯德哥尔摩，公寓绝大多数是 bostadsrätt。</p>`,
        example: (H, u) => H.filter(h => h.debtShare != null).map(h => `${h.short}：${h.priceKind}价 ${u.mkr(h.price)}（你直接付）+ 协会债务分摊 ${u.mkr(h.debtShare)}（通过月费还）= 实际 ${u.mkr(h.effPrice)}`).join('<br>'),
      },
      {
        id: 'akta', term: '真协会', sv: 'Äkta bostadsrättsförening',
        labels: ['产权类型'],
        short: '主要收入来自住户的协会，税务上对买家最常见也最有利。',
        body: `<p>如果协会的房产主要用于会员自己居住（按收入、面积或评税值，大约 60% 以上；而不是商铺、出租等），它就是「äkta」协会，在税法上算 privatbostadsföretag。买家可以正常享受利息抵税，卖房时按普通的 bostadsrätt 规则缴资本利得税。新建协会在建设期常常是「oäkta」，住满后再转成 äkta。</p>
<p>「oäkta」协会的公寓不算 privatbostad，对会员的主要影响（一般规则，具体以 Skatteverket 为准）：</p>
<ul>
<li><b>卖旧房的延期交税（uppskov）</b>：卖掉自住房有收益时，买了替代住房可以把税推迟到将来（2021 年起延期不收利息），但替代住房要是 privatbostad。oäkta 协会的公寓不能作为替代住房，旧房收益的税（22%）要在卖房次年报税后交。替代住房比「旧房卖价 − 中介费」便宜时，可延期的金额按比例减少，低于 5 万就不能延期。</li>
<li><b>oäkta 期间卖房</b>：äkta 的收益按 22/30 × 30% 计税，实际 22%；oäkta 按 5/6 × 30% 计税，实际 25%，也不能 uppskov。等转成 äkta 后再卖，就没有这个问题。</li>
<li><b>居住期间：住房福利（bostadsförmån）</b>：年费低于同类出租公寓的市场租金时，差额算作协会给你的「分红」，每年在 K9 表申报，按 5/6 × 30% = 25% 交税。新楼年费低、市场租金高，这一项可能是 oäkta 最大的代价；市场租金怎么认定以 Skatteverket 为准（旧指引 SKVA 2008:25：住户自己负责内部维修时按市场租金的 90%）。</li>
<li><b>不受影响</b>：房贷利息照样抵税；月费、所有权、转让流程一样。协会自己要按公司为盈余交所得税，新协会前几年折旧大、账面亏损，一般交不了多少。</li>
</ul>
<p style="font-size:13px;color:#b5532f">更正（2026-12-05）：这里之前写 oäkta 期间卖房「按全部收益的 30% 计税」，应为 5/6 × 30% = 25%；之前写居住期间的利益「实际中很少执行，影响通常很小」，不对：Skatteverket 要求每年在 K9 表申报住房福利。</p>`,
        example: (H, u) => H.map(h => `${h.short}：${h.tenure}`).join('<br>') + H.filter(h => /目前是 oäkta/.test(h.tenure)).map(h => { const t = [2300, 2600].map(r => Math.max(0, h.size * r * 0.9 - h.fee * 12) * 5 / 6 * 0.3); return `<br><br>住房福利估算（${h.short}）：市场租金按 2,300–2,600 kr/m²·年 × 90% × ${u.nf(h.size)} m²，减去年费 ${u.kr(h.fee * 12)}，差额 × 25% ≈ 每年 ${u.kr(t[0])}–${u.kr(t[1])}。`; }).join(''),
      },
      {
        id: 'kalkyl', term: '成本计算书 / 经济计划', sv: 'Kostnadskalkyl / ekonomisk plan',
        labels: [],
        short: '新建协会在还没运营时，由开发商做的预算：建造成本、贷款、月费。',
        body: `<p>新建的协会没有运营历史，年报里也就没有月费、储蓄这些实际数字。买家能依据的是开发商（比如 JM）做的成本计算书（kostnadskalkyl），入住后再换成经济计划（ekonomisk plan）。里面写了建造总成本、计划长期贷款、假设的贷款利率、首年的平均年费等。</p>
<p><b>要注意</b>：这些都是预算，不是实绩。关键要看假设的利率是多少——如果竣工时市场利率高于假设，首年月费就可能上调。也要问开发商对未售出的房子、首年月费有没有担保。Trygg BRF 标签对计算书的指标有更严格的要求。</p>`,
        example: (H) => H.filter(h => h.report && !(h.report.feeHistory || []).length).map(h => `${h.short}（${h.brf.name}）：还没有运营数据，年费 ${h.brf.feePerSqmYear} kr/m² 来自成本计算书`).join('<br>') || '本页房源的协会都已有运营数据。',
      },
      {
        id: 'kreditiv', term: '建设贷款', sv: 'Byggnadskreditiv',
        labels: [],
        short: '建设期间的临时贷款，竣工后换成长期贷款。',
        body: `<p>协会在建楼期间用建设贷款（byggnadskreditiv）支付工程款，金额会随工程进度增加，可能远高于最终的长期贷款。竣工、住户付清入住款（insats）后，建设贷款被还清，换成计划中的长期贷款（按成本计算书）。所以在建协会年报里的负债数字不能直接拿来算负债每 m²，要用计划长期贷款。</p>`,
      },
      {
        id: 'land', term: '拥有土地 / 地租', sv: 'Äganderätt / Tomträtt',
        labels: ['拥有土地'],
        short: '协会是否自己拥有楼下的土地；不拥有时要每年付地租。',
        body: `<p>协会拥有土地（äganderätt）最好。如果是 tomträtt，土地属于市政府，协会每年要付地租（tomträttsavgäld），地租会定期重新谈判，可能大幅上涨，最后体现在月费里。</p>`,
        example: (H) => H.map(h => `${h.short}：${h.brf.ownsLand == null ? '协会未确认' : h.brf.ownsLand ? '协会拥有土地' : 'tomträtt（地租）'}`).join('<br>'),
      },
      {
        id: 'debt', term: '协会负债', sv: 'Föreningens lån / belåning per kvm',
        labels: ['协会负债 / m²', '协会总负债', '负债 / m² 住宅'],
        short: '协会向银行借的钱，通常按每 m² 住宅面积表示。',
        body: `<p>协会负债是协会自己向银行借的贷款，大多是建楼或买楼时借的，用整栋楼做抵押。<b>这笔钱不是你个人的贷款，但要靠全体住户的月费来还利息和本金。</b></p>
<p class="f">协会负债每 m² = 协会贷款总额 ÷ 住宅总面积</p>
<p>为什么楼是开发商建的，债却在协会头上？见 <a href="#cn-se">为什么负债在协会头上（中瑞对比）</a>。</p>
<p>按每 m² 表示，是为了方便比较大小不同的协会，也方便算出本户的那一份（见「协会债务分摊」）。</p>
<p><b>高低怎么看</b>：常见的经验是低于 5,000 kr/m² 很好，超过 15,000 偏高（不同来源的界线略有不同）。新建的协会通常负债较高，因为楼是借钱建的，之后再慢慢摊还；老协会经过多年摊还，负债往往更低。本页对估价的方向判断用了更细的分档，见「考虑协会负债后」。</p>
<p><b>为什么重要</b>：负债越高，协会利息支出越大，对利率越敏感（见「利率敏感度」），月费上涨的空间也越大。买家在出价时一般会把它考虑进去。</p>`,
        example: (H, u) => H.filter(h => h.brf.debtPerSqm != null).map(h => `${h.short}（${h.brf.name}）：${u.nf(h.brf.debtPerSqm)} kr/m²${h.report ? `，总负债 ${u.nf(h.report.debt / 1e6, 1)} Mkr` : ''}`).join('<br>'),
      },
      {
        id: 'avg-rate', term: '平均利率与贷款到期', sv: 'Genomsnittlig ränta / villkorsändringsdag',
        labels: ['平均利率'],
        short: '协会所有贷款的加权平均利率；到期时要按当时的市场利率重新定息。',
        body: `<p>协会的贷款通常分成几笔，每笔有自己的固定期限和到期日（villkorsändringsdag）。到期时要按当时的市场利率重新定息。如果一笔贷款是几年前定的低息（比如 1% 以下），到期后利率可能翻几倍，协会利息支出会一下子增加。</p>
<p>第 05 节的贷款到期时间表就是用来看这个：颜色越红，利率越低，到期时冲击越大。</p>`,
      },
      {
        id: 'rate-sens', term: '利率敏感度', sv: 'Räntekänslighet',
        labels: ['利率敏感度'],
        short: '协会平均利率每升 1 个百分点，月费需要上调的比例。',
        body: `<p class="f">利率敏感度 = 协会负债 × 1% ÷ 全年月费收入</p>
<p>例如 10% 表示：利率涨 1 个百分点，协会要把月费提高 10% 才能抵消多出来的利息。数字越低越稳。常见的经验是 10% 以下较好，超过 15–20% 偏高。年报里通常直接给出这个数。</p>`,
      },
      {
        id: 'rate-house', term: '利率 +1% 对本户影响', sv: '',
        labels: ['利率 +1% 对本户影响', '本户：利率 +1%'],
        short: '协会利率涨 1 个百分点，本户月费大约多出多少。',
        body: `<p class="f">本户每月多付 ≈ 协会债务分摊 × 1% ÷ 12</p>
<p>假设协会把多出来的利息全部转嫁到月费。这是本页自己算的，用来把「利率敏感度」换成本户每个月的金额。</p>`,
        example: (H, u) => H.filter(h => h.debtShare != null).map(h => `${h.short}：${u.kr(h.debtShare)} × 1% ÷ 12 ≈ +${u.kr(h.debtShare * 0.01 / 12)}/月`).join('<br>'),
      },
      {
        id: 'amort-brf', term: '协会摊还', sv: 'Amortering',
        labels: ['年摊还', '5 年后负债'],
        short: '协会每年还掉的贷款本金。',
        body: `<p>协会每年还掉一部分本金，负债就逐年下降，利率风险也跟着变小。年摊还比例越高越好，但也意味着更多月费用于还本金。</p>`,
      },
      {
        id: 'interest-share', term: '利息和摊还占月费收入', sv: 'Räntekostnader och amortering / årsavgifter',
        labels: ['利息占月费收入', '摊还占月费收入'],
        short: '住户交的月费里，大约有多少用来付协会贷款的利息、多少用来还本金。',
        body: `<p class="f">利息占比 = 年利息（Räntekostnader）÷ 住宅月费收入（Årsavgifter bostäder）<br>摊还占比 = 年摊还（Amortering av lån）÷ 住宅月费收入</p>
<p>月费里没有单独一项叫「还贷款」，协会把所有收入放在一起，付利息、摊还、运营和维修。这两个比例把年报里的数字放在一起看：利息在损益表（Resultaträkning）的「Räntekostnader och liknande resultatposter」，摊还在现金流量表（Kassaflödesanalys）的「Amortering av lån」，月费收入在附注「Nettoomsättning」的「Årsavgifter bostäder」。</p>
<p>利息占比越高，月费越受利率影响，也越少钱留给运营和维修；它和利率敏感度是同一个问题的两面。摊还占比不分好坏：多还本金负债降得快，但也占用月费。协会还有商铺、车库等收入，所以两项加起来可以超过一半甚至接近 100%，并不表示运营没钱。</p>
<p>注意：这里的摊还用的是「正常年摊还」，不含一次性提前还款；新建协会还没有运营年度，显示「待补充」。</p>`,
        example: (H, u) => { const seen = new Set(); return H.filter(h => h.report && h.report.interestCost != null && h.report.feeRevenue != null && !seen.has(h.brf.name) && seen.add(h.brf.name)).map(h => `${h.brf.name}：利息 ${u.kr(h.report.interestCost)} ÷ 月费 ${u.kr(h.report.feeRevenue)} ≈ ${u.nf(h.report.interestCost / h.report.feeRevenue * 100, 1)}%；摊还 ${u.kr(h.report.amortYear)} ≈ ${u.nf(h.report.amortYear / h.report.feeRevenue * 100, 1)}%`).join('<br>'); },
      },
      {
        id: 'sparande', term: '每 m² 储蓄', sv: 'Sparande per kvm',
        labels: ['每 m² 储蓄'],
        short: '协会每年从经营中存下来、可用于维修和还贷的钱。',
        body: `<p>年报里的「sparande」大致等于：年度结果 + 折旧 + 计划维修支出，再除以面积。它衡量协会每年能存下多少钱，用于将来的大修或还贷。存得太少，以后大修时可能要涨月费或借更多钱。</p>
<p>常见的建议：新楼约 150 kr/m² 以上算合理，楼龄越高需要存得越多。</p>`,
      },
      {
        id: 'liquidity', term: '现金与流动性', sv: 'Likvida medel / kassalikviditet',
        labels: ['现金 + 短期投资', '折合每 m² 总面积'],
        short: '协会手上的现金，用来应付突发支出。',
        body: `<p>现金越多，协会遇到意外维修或利率上涨时越有缓冲，不必马上涨月费或借钱。本页把现金除以总面积，方便比较大小不同的协会。</p>`,
      },
      {
        id: 'maint', term: '维修基金与维修计划', sv: 'Underhållsfond / underhållsplan',
        labels: ['维修基金 / 年拨备', '维修计划'],
        short: '为将来大修预留的钱，以及未来几十年的维修安排。',
        body: `<p>维修计划（underhållsplan）列出未来 30–50 年要做的大修，比如屋顶、外墙、电梯、管道。维修基金是账面上为此预留的钱，每年按计划拨入。</p>
<p>注意：维修基金只是账面上的指定用途，不代表银行里一定有这么多现金，要和「现金」一起看。</p>`,
      },
      {
        id: 'cashflow', term: '经营现金流与账面结果', sv: 'Kassaflöde / årets resultat',
        labels: ['经营现金流', '账面结果'],
        short: '账面结果常因折旧为负，经营现金流更能看出协会是否真的入不敷出。',
        body: `<p>新协会的账面结果（årets resultat）经常是负数，因为楼的折旧（avskrivningar）很大，但折旧不是真正花出去的钱。经营现金流（kassaflöde från den löpande verksamheten）为正，说明月费收入够付日常开支和利息。</p>`,
      },
      {
        id: 'fee-share', term: '月费占收入', sv: 'Årsavgifternas andel av intäkterna',
        labels: ['月费占收入'],
        short: '协会收入中来自住户月费的比例。',
        body: `<p>比例越低，越多收入来自商铺、车库或出租，住户负担越轻。但商铺租金也有风险：租户搬走或租约到期时收入可能下降，所以要看租约到期时间。</p>`,
      },
      {
        id: 'lokaler', term: '商铺 / 非住宅空间', sv: 'Lokaler（英文页常译作 premises）',
        labels: ['住宅 / 商铺面积', '商铺'],
        short: '协会楼里不是住宅的空间，比如底层的店铺、餐厅、诊所、办公室；「Number of premises」就是这类空间有几处。',
        body: `<p>房源页上的「Antal lokaler」（英文页译作 Number of premises）是协会拥有的<b>非住宅空间</b>的数量，一般在楼的底层，租给商店、餐厅、理疗、办公等。车库和储藏室通常不算在内。</p>
<p><b>对买家的影响</b>。商铺租金是协会除月费以外的收入，可以减轻住户负担；但也有风险：租户搬走、租约到期后空置或降租，收入就会减少，缺口最后要由月费补上。所以看年报时要看三件事：商铺面积占总面积多少、租金占协会收入多少（见「月费占收入」）、各份租约什么时候到期。</p>
<p>新建协会的商铺往往还没租出去，年报里看不到租约，要问开发商或协会。</p>`,
        example: (H, u) => H.filter(h => h.report).map(h => `${h.short}：${h.report.localArea ? u.nf(h.report.localArea) + ' m² 商铺，占总面积 ' + u.nf(h.report.localArea / h.report.totalArea * 100, 1) + '%' : '无商铺'}`).join('<br>'),
      },
      {
        id: 'property-tax', term: '房产费免征', sv: 'Kommunal fastighetsavgift',
        labels: ['房产费免征'],
        short: '新楼从「价值年」起 15 年不用交市政房产费。',
        body: `<p>协会每年要为住宅交市政房产费（kommunal fastighetsavgift），新建住宅从价值年（värdeår）起 15 年免征。免征期结束后，协会每年多一笔支出，通常会反映到月费上。看年报时要留意免征期哪一年结束。</p>`,
      },
      {
        id: 'audit', term: '审计意见', sv: 'Revisionsberättelse',
        labels: ['审计意见'],
        short: '审计师对年报的意见；「无保留」表示没有发现问题。',
        body: `<p>年报最后有审计报告。「无保留意见」（utan anmärkning）是正常结果。也要看审计师是不是授权或认可的会计师（auktoriserad / godkänd revisor）：如果只是协会会员担任的非专业审计（lekmannarevisor），或审计公司不是授权审计师，审计的可靠性会低一些。</p>`,
      },
    ],
  },
  {
    group: '每月费用',
    items: [
      {
        id: 'avgift', term: '月费', sv: 'Månadsavgift / årsavgift',
        labels: ['月费', '月费折算', '协会平均年费 / m²', '年费 / m² 历史', '调价记录'],
        short: '每月交给协会的费用，用于协会的贷款、维修和运营。',
        body: `<p>月费由协会决定，可以调整。它通常包括协会的利息和摊还、楼的维修、保险、公共区域的水电和管理；有时也包括暖气、水或网络，各协会不同。</p>
<p>「月费折算」= 本户月费 × 12 ÷ 面积，方便比较不同大小的房子。</p>`,
      },
      {
        id: 'drift', term: '运营费', sv: 'Driftkostnad',
        labels: ['运营费'],
        short: '月费以外，住户自己付的开销（电费、热水、保险等）。',
        body: `<p>经纪人在房源页写的运营费，一般包括家庭用电、按户计量的热水和暖气、房屋保险（bostadsrättstillägg）等。它是估算，常常偏低，要和年报里的计量费用核对（见「按户计量」）。</p>`,
      },
      {
        id: 'imd', term: '按户计量', sv: 'IMD（individuell mätning och debitering）',
        labels: ['按户计量电费和热水（估）'],
        short: '电、热水等按每户的实际用量单独收费。',
        body: `<p>有 IMD 的协会，会把每户的电或热水用量单独计费，账单另外寄或加在月费里。本页的估算：</p>
<p class="f">本户估算 = 年报里的计量总额 ÷ 住宅总面积 × 本户面积</p>
<p>这是平均值，实际取决于家里的用量。</p>`,
      },
      {
        id: 'energy', term: '能源等级', sv: 'Energiklass（energideklaration）',
        labels: ['能源等级', '能源成本 / m²'],
        short: 'A–G 七档，A 最节能；来自楼的能源申报。',
        body: `<p>能源等级来自整栋楼的能源申报（energideklaration），按每 m² 每年的能耗分为 A 到 G。新楼一般在 A–C。等级越好，暖气和公共用电越省，长期月费压力越小。广告里没写时，可以向经纪人要能源申报，或在 Boverket 的数据库里查。</p>`,
      },
    ],
  },
  {
    group: '贷款与税',
    items: [
      {
        id: 'down', term: '首付', sv: 'Kontantinsats',
        labels: [],
        short: '自己出的现金部分；最低是房价的 10%。',
        body: `<p>瑞典的房贷上限（bolånetak）从 2026-04-01 起是房价的 90%，所以首付至少 10%。本页的月费计算里，首付是一个固定金额，所有房源共用，所以贷款比例会随房价不同。</p>`,
      },
      {
        id: 'amort', term: '摊还要求', sv: 'Amorteringskrav',
        labels: [],
        short: '贷款占房价越高，每年必须还的本金比例越高。',
        body: `<p>贷款超过房价 70% 时，每年至少还贷款的 2%；50–70% 之间每年 1%；50% 以下不要求摊还。摊还是在还本金，相当于强制储蓄，不是真正的成本。</p>`,
      },
      {
        id: 'ranteavdrag', term: '利息抵税', sv: 'Ränteavdrag',
        labels: [],
        short: '房贷利息的一部分可以从个人所得税里扣回。',
        body: `<p>每人每年利息支出 100,000 kr 以内的部分，可以抵扣 30%；超过的部分抵扣 21%。本页的月供计算目前统一按 30% 简化计算。</p>`,
      },
    ],
  },
];
