/* 项目内容 — 每个模块一条
   字段：title / tag / year / lead / meta / body / items
   item: { type: 'image'|'video'|'file', src, title, note, desc, size }
   加模块：复制一条，往 media/ 里放文件即可，页面不用改。 */

const WORK = {
  essay: {
    title: '随笔', tag: '东岸咖啡馆', lead: '关于学习、生活和这座小城。',
    entries: [{
      title: '从阅读本到一座城',
      paragraphs: [
        '我不是程序员，只是个爱把东西整理清楚的人。最初做这个站，是想给自己留一本英语阅读本。',
        '后来，数学建模的论文、智能车的照片、读过的文献也需要地方放。我就想，干脆给它们各盖一栋楼。',
        '每多做一件事，城里就多一扇能推开的门。几年后，这里大概会变成一片真的街区。'
      ]
    }], items: []
  },
  embodied: {
    title: '具身', tag: '东岸机器人实验室', lead: '机器人怎样从观察和示范中学会动作？',
    pages: [
      ['扩散模型与机器人操作', '动作序列、多种可行解与流匹配。', '../notes/?id=diffusion-robot'],
      ['模仿学习', '从行为克隆到逆强化学习、对抗式模仿。', '../notes/?id=imitation'],
      ['视觉与触觉', '从身体映射看多模态感知。', '?m=course'],
      ['循迹智能车', '从摄像头采集图像到控制转向。', '?m=car']
    ], items: []
  },
  research: {
    title: '研究', tag: '东岸研究院', lead: '医学影像、智能决策与数学建模。',
    pages: [
      ['CT-DSA 路径规划', '介入路径仿真与成像角度优化。', '?m=dsa'],
      ['类脑强化学习', '用自注意力提取信息，用 PPO 学习策略。', '?m=rl'],
      ['数学建模', '预测、评价与优化，六篇竞赛论文。', '?m=modeling'],
      ['文献汇报', '大脑如何联系视觉和触觉。', '?m=course']
    ], items: []
  },
  modeling: {
    title: '数学建模竞赛',
    tag: '论文',
    year: '2025 — 2026',
    lead: '六篇建模论文，涵盖国赛、美赛和校赛。',
    meta: [
      ['角色', '建模、编程、写作'],
      ['工具', 'Python · MATLAB · LaTeX'],
      ['赛题类型', '评价、优化、预测']
    ],
    body: [
      '我们三人分工读题、建模和写作。比赛里最难的，是在有限时间里选定一条值得做下去的思路。',
      '后来写论文，我更愿意讲清两个问题。假设为什么成立？结果在什么条件下会失效？'
    ],
    items: [
      {
        type: 'file', src: 'media/modeling/25-guosai.pdf',
        title: '2025 全国大学生数学建模竞赛', note: '国赛 · 48 页', size: 2140 * 1024,
        desc: '用 Gamma 分布回归刻画胎儿 Y 染色体浓度与孕周、BMI 的关系，再按 BMI 分组做风险优化，给出 NIPT 的建议时点与异常判定。'
      },
      {
        type: 'file', src: 'media/modeling/25-guosai-school-a.pdf',
        title: '2025 国赛校赛 A 题', note: '校赛 · 36 页', size: 1559 * 1024,
        desc: '巨大肾积水的输尿管流量—压降关系：泊肃叶定律加修正项的灰箱模型，与 SVR、LightGBM、Lasso、PLS 四种回归对比。'
      },
      {
        type: 'file', src: 'media/modeling/26-guosai.pdf',
        title: '2026 全国大学生数学建模竞赛', note: '国赛 · 27 页', size: 2050 * 1024,
        desc: '微网购电策略：日前时序预测加日内滚动随机优化，在光伏波动和五倍紧急电价下压低总成本。'
      },
      {
        type: 'file', src: 'media/modeling/26-guosai-school.pdf',
        title: '2026 国赛校赛', note: '校赛 · 32 页', size: 4646 * 1024,
        desc: '锂离子电池快充策略与循环寿命：72 种策略的衰减归因，再用前 100 圈数据预测寿命，最后做充电时间与寿命的权衡。'
      },
      {
        type: 'file', src: 'media/modeling/26-meisai.pdf',
        title: '2026 美国大学生数学建模竞赛', note: '美赛 D 题 · 30 页', size: 7118 * 1024,
        desc: '以 WNBA 印第安纳狂热队为例，用内—外环决策框架把竞技表现和商业收益放进同一套优化里。'
      },
      {
        type: 'file', src: 'media/modeling/26-meisai-school.pdf',
        title: '2026 美赛校赛', note: '校赛 A 题 · 30 页', size: 6729 * 1024,
        desc: '城市污染物跨尺度输运：分段耦合高斯烟羽加对流扩散，算出室外浓度到场内分布的全过程。'
      }
    ]
  },

  rl: {
    title: '类脑强化学习',
    tag: '软著',
    year: '2026',
    lead: '用 PPO 和自注意力训练 Pong 智能体。',
    meta: [
      ['角色', '算法与实现'],
      ['方法', 'PPO · Self-Attention · 稀疏表征'],
      ['软著登记号', '2026SR0601239']
    ],
    body: [
      '人看球时，视线会跟着少数关键位置移动。我用自注意力筛选画面特征，再交给 PPO 决策，想看看能否减少训练所需的样本。',
      '智能体关注的位置和人眼是否一致，仍在验证。下方视频来自另一项腾讯比赛，仅作参赛记录。'
    ],
    items: [
      { type: 'image', src: 'media/rl/copyright.jpg', title: '软件著作权登记证书', note: '国家版权局 · 2026SR0601239' },
      { type: 'file', src: 'media/rl/pong-manual.pdf', title: '软件说明书', note: 'PDF', size: 719 * 1024, desc: 'Pong 智能体的模块划分、接口与运行说明。' },
      { type: 'video', src: 'media/rl/tencent-match.mp4', title: '腾讯比赛 · 实机录屏', note: '宝箱与技能的地图场景' }
    ]
  },

  dsa: {
    title: 'CT-DSA 路径规划',
    tag: '系统',
    year: '2026',
    lead: '在三维血管模型中模拟介入路径，优化成像角度。',
    meta: [
      ['角色', '路径规划与仿真'],
      ['场景', '心脑血管介入'],
      ['获奖', '第十一届全国大学生生物医学工程创新设计竞赛 · 二等奖'],
      ['关键词', '血管分割 · 入路约束 · 角度优化']
    ],
    body: [
      '项目从影像中分割血管，筛选可行路径，再比较不同角度的成像代价。目标是在看清病灶的同时减少扫描次数和造影剂用量。',
      '虚拟模型与实体设备使用同一套坐标，便于核对路径和角度。'
    ],
    items: [
      { type: 'image', src: 'media/dsa/poster.jpg', title: '项目海报', note: '系统总览' },
      { type: 'image', src: 'media/dsa/award.jpg', title: '获奖证书', note: '第十一届生医工创新设计竞赛 · 二等奖' },
      { type: 'file', src: 'media/dsa/paper.pdf', title: '面向低剂量介入的 CT-DSA 虚实联动路径仿真与智能寻角控制系统', note: '论文', size: 2779 * 1024, desc: '方法、实验与结果分析。' },
      { type: 'file', src: 'media/dsa/award.pdf', title: '获奖证书（PDF 原文件）', note: '扫描件', size: 1769 * 1024 },
      { type: 'video', src: 'media/dsa/demo-1.mp4', title: '虚实联动仿真' },
      { type: 'video', src: 'media/dsa/demo-2.mp4', title: '路径与角度演示' }
    ]
  },

  car: {
    title: '智能车',
    tag: '作品',
    year: '2026',
    lead: '用摄像头和 PID 控制履带车沿赛道行驶。',
    meta: [
      ['角色', '整车搭建与调试'],
      ['硬件', '履带底盘 · 舵机 · 摄像头'],
      ['算法', '二值化 · 中线提取 · PID']
    ],
    body: [
      '把灰度图转为黑白图，逐行提取赛道中线。控制器根据中线偏差调整舵机和左右轮速。',
      '调试最费时间。直道要稳，入弯要快，出弯还不能来回摆。同一组参数，换个地面就可能得重来。'
    ],
    items: [
      { type: 'image', src: 'media/car/car-1.jpg', title: '整车', note: '履带底盘 + 摄像头' },
      { type: 'image', src: 'media/car/car-2.jpg', title: '传感器与支架', note: '细节' },
      { type: 'image', src: 'media/car/car-3.jpg', title: '车身', note: '调试中' },
      { type: 'image', src: 'media/car/car-4.jpg', title: '赛道测试', note: '现场' },
      { type: 'video', src: 'media/car/car-run.mp4', title: '循迹运行' }
    ]
  },

  lab: {
    title: '造物工坊',
    tag: '动手',
    year: '2025 — 2026',
    lead: '用 3D 打印、激光雕刻和光固化制作小物件。',
    meta: [
      ['设备', 'FDM 打印机 · 激光雕刻机 · UV 固化'],
      ['材料', 'PLA · 椴木板 · 光敏树脂'],
      ['产出', '面具、徽章、木刻']
    ],
    body: [
      '面具要分件打印再拼接，徽章用紫外光固化，木板上的图案用激光刻出来。大部分模型改自公开素材，切片参数自己调。'
    ],
    items: [
      { type: 'image', src: 'media/lab/lab-1.jpg', title: '3D 打印 · 三星堆面具', note: 'PLA，分件打印后拼接' },
      { type: 'image', src: 'media/lab/lab-2.jpg', title: '光固化 · 校庆徽章', note: 'UV 固化，紫光下' },
      { type: 'image', src: 'media/lab/lab-3.jpg', title: '激光雕刻 · 木板', note: '椴木，300dpi 扫描线' },
      { type: 'image', src: 'media/lab/lab-4.jpg', title: '实验记录 04' },
      { type: 'image', src: 'media/lab/lab-5.jpg', title: '实验记录 05' },
      { type: 'image', src: 'media/lab/lab-6.jpg', title: '实验记录 06' },
      { type: 'image', src: 'media/lab/lab-7.jpg', title: '实验记录 07' },
      { type: 'image', src: 'media/lab/lab-8.jpg', title: '实验记录 08' },
      { type: 'image', src: 'media/lab/lab-9.jpg', title: '实验记录 09' },
      { type: 'image', src: 'media/lab/lab-10.jpg', title: '实验记录 10' }
    ]
  },

  surgery: {
    title: '手术机器人',
    tag: '医学工程',
    year: '',
    lead: '机构、控制与精度验证的记录，还在整理。',
    meta: [['状态', '整理中']],
    body: [],
    items: []
  },

  course: {
    title: '文献汇报',
    tag: '笔记',
    year: '2025 — 2026',
    lead: '从一篇 Nature 论文看大脑如何联系视觉和触觉。',
    meta: [
      ['汇报人', '刘庚翰 · 医电 2403'],
      ['形式', '组会文献汇报'],
      ['原文', 'Nature 650, 173（2026）'],
      ['DOI', '10.1038/s41586-025-09796-0']
    ],
    body: [
      '选这篇是因为它和“多模态融合”这条线对得上。工程上常见的三种融合方式：cross-attention 用一个模态做 Q 去查另一个模态的 K/V；gated fusion 按情况给不同模态分配权重再相加；shared latent space 则假设不同模态能被编码进同一个潜空间，再由不同解码器还原（VLM 已经证明视觉和语言可以做到）。',
      '这篇论文从神经科学给了一个旁证：视觉表征和躯体感觉表征之间存在拓扑对应和功能联系。如果大脑真的用“共享的身体坐标系”来对齐两种感觉，那具身智能领域把视觉与本体感觉放进共同潜空间，就不只是工程技巧，而有生物学上的依据。',
      '文章要解释的现象很具体：人看到别人被触碰时，自己对应部位的躯体感觉区也会激活。作者没有走“神经纤维怎么连”的物理通路建模，而是用统计意义上的连接——哪个位置的视觉输入能更好预测某个身体部位的 BOLD 响应，就认为两者相连——构造了一个连接场模型，同时映射躯体感觉的身体部位调谐和视觉野调谐。',
      '主要发现有三条：视觉皮层里存在身体部位的表征；视觉与躯体感觉之间存在功能联系；两套表征在空间组织上对应，而且这种对应能预测视觉野位置偏好和身体部位的视觉类别偏好。也就是说，视觉和体感不是两套独立系统，而是在皮层空间组织上对齐的。',
      '对 AI 的启发：机器人同时有视觉、触觉和本体感觉，它们来自不同传感器，但描述的是同一个身体及其与环境的交互。能不能让机器人学一个共同的身体状态表征，让不同模态之间建立空间对应？这比简单拼接传感器数据更进一步。',
      '局限也说得很清楚：只发现了统计联系，没有证明信息传递的因果路径；实验主要考察观看他人动作，没有研究自身主动运动与实时本体感觉；连接场模型偏统计描述，难以刻画神经元层面的非线性和动态交互。'
    ],
    items: [
      {
        type: 'file', src: 'media/course/vicarious-body-maps-slides.pptx',
        title: '文献汇报幻灯片', note: 'PPTX · 5 页', size: 1043 * 1024,
        desc: '汇报用的原始幻灯片：选题理由、问题定义、主要发现、对 AI 的启发、文章局限。'
      },
      {
        type: 'link', href: 'https://doi.org/10.1038/s41586-025-09796-0',
        title: 'Vicarious body maps bridge vision and touch in the human brain',
        note: 'Nature · Hedger et al. · DOI', desc: '原文 DOI（Nature 650, 173–185, 2026）。'
      }
    ]
  }
};
