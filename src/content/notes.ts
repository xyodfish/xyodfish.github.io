import type { Locale } from './site';

export const noteSlugs = [
  'touchdown-sim2real-diagnosis',
  'retargeting-tradeoffs',
  'sim2sim-fair-evaluation',
  'qp-hqp-tsid-to-rl',
] as const;

export type NoteSlug = (typeof noteSlugs)[number];

export type NoteBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'callout'; label: string; tone?: 'cyan' | 'amber'; text: string }
  | { type: 'code'; lang: string; caption?: string; code: string }
  | { type: 'table'; caption: string; headers: string[]; rows: string[][] }
  | { type: 'list'; items: string[] };

export type NoteArticleData = {
  slug: NoteSlug;
  number: string;
  date: string;
  readTime: string;
  tag: string;
  title: string;
  subtitle: string;
  summary: string;
  relatedHref?: string;
  relatedLabel?: string;
  blocks: NoteBlock[];
};

export type NoteListItem = {
  slug: string;
  number: string;
  date: string;
  readTime: string;
  tag: string;
  title: string;
  summary: string;
  href: string;
};

const articlesZh: Record<NoteSlug, NoteArticleData> = {
  'touchdown-sim2real-diagnosis': {
    slug: 'touchdown-sim2real-diagnosis',
    number: '01',
    date: '2026.11',
    readTime: '6 分钟',
    tag: 'SIM2REAL · 诊断实验',
    title: '从实机日志反推仿真偏差：为什么“慢一点落脚”不等于“更安全”？',
    subtitle: '把 9 次行走日志对齐回 MuJoCo 后看到的重力角偏离，以及一次反直觉的 40 ms 踝关节受控实验。',
    summary:
      '仿真里走得很稳，上真机走几步就开始歪，第一反应往往是盲调奖励或者加大随机化。这篇记录我怎么先用实机日志定位最早偏离的信号，又怎么用一个 40 ms 局部干预实验推翻了“压小踝动作就能减小砸地冲击”的直觉假设。',
    relatedHref: '/work/h2-motion-tracking/',
    relatedLabel: '查看 H2 31-DoF 全身跟踪案例',
    blocks: [
      {
        type: 'p',
        text: '做人形全身跟踪，最让人头疼的局面不是策略在仿真里学不会，而是仿真里看着挺顺，一接真机走几步就开始偏。遇到这种事，最常见的本能反应是回去加随机化、调 PD 增益，或者把触地惩罚权重翻倍重训一轮。但重训一轮动辄十几个小时，如果连“到底是哪一拍、哪个信号最先和仿真分叉”都没搞清楚，调参基本等于碰运气。',
      },
      {
        type: 'h2',
        id: 'gravity-signal',
        text: '先别急着猜：把 9 次行走日志按参考帧对齐回 MuJoCo',
      },
      {
        type: 'p',
        text: '在 H2 上接通 Noitom 动捕、在线重定向和本体反馈之后，我们拿到了 9 次实机行走记录。我没有直接盯最终摔不摔或者某几个关节误差，而是把这 9 条日志按参考帧一根一根对齐回 MuJoCo 闭环回放，专门找“最早持续偏离仿真的那一个量”。',
      },
      {
        type: 'p',
        text: '结果挺出乎意料，但也非常干净：9 次里，最早开始持续偏离的信号全都是同一个——重力方向角。还没等骨盆位置飘远，机身倾角就已经先和仿真拉开了一小截。顺着这个时间点往回看关节反馈，线索直接指向了左右踝关节的实际响应不对称。',
      },
      {
        type: 'callout',
        label: '定位经验',
        tone: 'cyan',
        text: '对比 Sim 和 Real 的时候，不要只看整段平均误差。平均数会把前 1 秒的微小分叉和后 2 秒的救火动作混成一团；把首次持续偏离的那 100 ms 揪出来，往往比看一百张全局曲线有用得多。',
      },
      {
        type: 'h2',
        id: 'ankle-experiment',
        text: '直觉假设：脚砸地太猛，把踝关节动作收小一点行不行？',
      },
      {
        type: 'p',
        text: '定位到踝部之后，紧接着遇到第二个现实问题：高速迈步落地时，脚底接近地面的速度偏大。当时一个很自然的想法是——既然策略在落脚前输出了较大的踝关节残差，那我只在触地前那短短 40 ms 窗口里，把踝关节的策略残差按比例收小，让脚“轻一点落下去”，接触冲击力是不是就会跟着掉下来？',
      },
      {
        type: 'p',
        text: '如果直接在奖励里改、再重训一套模型，变量太多，根本说不清是踝动作起了作用，还是整条步态被顺手改掉了。所以我做了一个很克制的受控回放实验：从完全相同的初始状态出发，挑出 4 个固定落脚事件（直走左右脚、绕圈左右脚），一共跑 20 次有效闭环回放，唯一改动的就是触地前 40 ms 窗口里的踝关节残差幅值。',
      },
      {
        type: 'table',
        caption: '4 个固定落脚事件的触地接近速度对比（40 ms 局部干预窗口）',
        headers: ['落脚事件', '原策略（m/s）', '减小踝残差（m/s）', '速度变化'],
        rows: [
          ['直走 · 右脚', '3.281', '1.833', '−44.1%'],
          ['直走 · 左脚', '2.660', '2.161', '−18.8%'],
          ['绕圈 · 左脚', '1.324', '1.027', '−22.5%'],
          ['绕圈 · 右脚', '2.354', '2.101', '−10.7%'],
        ],
      },
      {
        type: 'h2',
        id: 'what-broke-intuition',
        text: '反直觉的地方：速度全降了，但峰值接触力没有一致下降',
      },
      {
        type: 'p',
        text: '如果只看上面这张表，故事简直太完美了——4 个事件全降，最高降了 44.1%，写个“有效抑制高速砸地”似乎顺理成章。但把地面峰值接触力（peak contact force）拉出来一对照，问题就露出来了：4 个事件里，峰值接触力并没有跟着触地速度一起稳定往下走。',
      },
      {
        type: 'p',
        text: '冷静一想其实很好理解。脚掌着地那一瞬间的冲击峰值，不只是脚踝末端速度决定的，还和整条腿此刻的屈膝角度、重心下降动量、足底先着跟还是全掌拍地，以及落地后 10 ms 内的等效刚度强耦合。把踝残差硬压小以后，脚尖是慢下来了，但着地姿态变了，支撑腿的缓冲路径也被打乱了，冲击力反而可能转嫁到下一瞬间的整条腿上。',
      },
      {
        type: 'callout',
        label: '这次实验到底证明了什么',
        tone: 'amber',
        text: '它证明了两件事，也划清了一个边界：第一，踝关节策略输出确实直接参与了高速触地；第二，单独削弱踝输出并不是完整解法，不能拿触地速度下降直接等同于“落地更安全”。',
      },
      {
        type: 'h2',
        id: 'takeaway',
        text: '留给后续工作的两条习惯',
      },
      {
        type: 'list',
        items: [
          '查 Sim2Real 问题先对齐时间轴找“第一分叉点”，别一上来就盲改奖励权重。',
          '哪怕是看起来很顺眼的局部指标改善，也要配对检查它下游真正关心的物理量（比如速度配冲击力、关节误差配根部漂移），否则很容易在仿真里修出一个自欺欺人的假象。',
        ],
      },
    ],
  },

  'retargeting-tradeoffs': {
    slug: 'retargeting-tradeoffs',
    number: '02',
    date: '2026.11',
    readTime: '7 分钟',
    tag: 'RETARGETING · 运动学',
    title: '在线动作重定向的工程取舍：逐帧 IK、Online QP、Batch TO 与 9 帧因果预测',
    subtitle: '为什么同一个“人体动作转机器人动作”，到最后还是拆成了四条不同的求解路线？',
    summary:
      '离线洗训练集和在线遥操看起来都是在做 Motion Retargeting，实际上约束完全相反。结合 G1 / H2 上四套求解器的实测耗时、滑移和 PoseScript 对比，聊清楚每条路线的真实账本。',
    relatedHref: '/work/causal-motion-retargeting/',
    relatedLabel: '查看多骨架因果重定向案例',
    blocks: [
      {
        type: 'p',
        text: '刚接触人形动作重定向的时候，我也想过能不能写一个“通吃所有场景”的万能求解器——既能把 AMASS / LAFAN 几千条数据洗得干干净净拿去训 RL，又能直接塞进实时遥操链路里跑 50 Hz。真做下来才发现，这俩活从根上就在打架。',
      },
      {
        type: 'p',
        text: '离线做训练集，你可以把整段 10 秒动作全读进内存，知道哪只脚从第 42 帧踩实到第 78 帧，顺手把整个支撑期的脚底钉死、把骨盆高度磨顺；可在线遥操里，操作者下一秒是抬手还是迈步你根本不知道，你手里只有“此刻和过去几帧”，而且算完一帧最多给你几毫秒预算。',
      },
      {
        type: 'h2',
        id: 'four-solvers',
        text: '四条路线的真实账本',
      },
      {
        type: 'table',
        caption: '四类重定向路线在 G1 / H2 工程中的核心取舍',
        headers: ['路线', '典型耗时', '是否依赖未来帧', '最适合的场景 / 短板'],
        rows: [
          ['逐帧 IK', '< 2 ms', '不需要', '延迟最低、逻辑最简单；但帧间没约束，支撑脚滑移和抖动明显'],
          ['短时域 Online QP', '约 8 ms/帧（G1）', '不需要', '能顺手管住自碰撞、穿地与速度限幅；视野短，换重心提前量有限'],
          ['离线 Batch TO', '约 3.5 ms/帧（摊薄）', '需要整段动作', '足底滑移较逐帧 IK 降约 33%，最适合洗训练数据；不能用于实时遥操'],
          ['9 帧因果预测', '50 Hz 实时滚动', '不需要', '用 9 帧历史预测 300 ms 趋势再几何映射到 G1/H2；仍需下游动力学兜底'],
        ],
      },
      {
        type: 'p',
        text: '你看表里有个挺有意思的反差：离线 Batch TO 摊下来每帧只要 3.5 ms，反而比短时域 Online QP 的 8 ms 更快。原因很简单——离线批处理可以把整段稀疏结构一次组装求解，而在线 QP 每来一帧都要重热启动、重检碰撞。但哪怕离线再快，它吃的是“未来帧”，在实时遥操里一步也用不了。',
      },
      {
        type: 'h2',
        id: 'causal-middle-ground',
        text: '既然不能偷看未来帧，就用 9 帧历史“猜一点趋势”',
      },
      {
        type: 'p',
        text: '这就是后来做 Causal Motion Retargeting 的初衷。在线遥操里，纯逐帧求解最大的毛病是滞后和毛刺，可又不允许引入几百毫秒的缓存延迟。于是我们折中了一下：把 SOMA、Noitom、SMPL-X 这些不同人体骨架统一映射到 17 个有解剖含义的关键点（加可见性掩码，缺测不拿 0 硬填），只给模型看最近 9 帧人体观测和上一拍机器人状态，让它往后滚 300 ms（15 拍），但每 20 ms 只采纳第一步。',
      },
      {
        type: 'p',
        text: '更有意思的是跨机型那一步：预测器本身不用为 G1 和 H2 各训一套，它先吐出统一参考，再让 G1 和 H2 各自从上一姿态出发跑 3 次阻尼最小二乘拟合上下肢方向、按腿长缩放根部位移并贴齐鞋底高度。实测下来，在 SOMA / Noitom / SMPL-X 三种输入上，两台机器人的双臂方向误差在 0.04°–0.11°，双腿在 0.20°–1.06°。',
      },
      {
        type: 'h2',
        id: 'upstream-bug',
        text: '一个很容易背错锅的坑：策略学不好，先查上游重定向',
      },
      {
        type: 'p',
        text: '在做 PoseScript 文本生成动作那段时间，我撞过一个特别有教育意义的例子。输入完全同一句英文提示词 “standing with both arms raised straight above the head”，固定随机种子 7，PoseScript 吐出来的 52 个人体关节旋转逐项一模一样。但换成两套不同的手臂映射规则转到 G1 后，老版 GMR 映射一只手举过头顶、另一只手死活卡在肩旁；改成保留手臂方向的映射后，两只手才一起抬上去。',
      },
      {
        type: 'callout',
        label: '为什么后来专门写了 MotionBridge 和 Retarget Arena',
        tone: 'cyan',
        text: '上游重定向把动作拧歪了，下游 RL 策略要么学成别扭的补偿姿态，要么干脆在那一帧训崩。所以后来我坚持两条规矩：数据进训练前必须在 MotionBridge 里拉时间轴肉眼抽查落脚，求解器迭代必须在 Retarget Arena 里用同一段输入逐项对比，不凭感觉换算法。',
      },
      {
        type: 'h2',
        id: 'when-to-pick',
        text: '现在我自己的选型习惯',
      },
      {
        type: 'list',
        items: [
          '离线大批量造 RL 训练集：优先 Batch TO 或带支撑区间锁定的离线求解，把滑移和穿地先压干净。',
          '真机/桌面在线遥操：走 C++ 运行时（像 PUPPET 的 1.77 ms 主链路），按任务热插拔单链 7-DoF IK 或在线全身求解器，不让单帧耗时拖垮控制周期。',
          '跨骨架/缺测流式输入：先把观测契约和缺测掩码定死，再谈因果预测平滑。',
        ],
      },
    ],
  },

  'sim2sim-fair-evaluation': {
    slug: 'sim2sim-fair-evaluation',
    number: '03',
    date: '2026.12',
    readTime: '7 分钟',
    tag: 'BENCHMARK · SIM2SIM',
    title: '别拿各自论文里的数字横评：一套人形全身跟踪的 Sim2Sim 公平评测思路',
    subtitle: '把自研 TCN、SONIC v1.1、ProtoMotions 拉进同一个 MuJoCo 窗口之后，我为什么决定放弃“综合总分”。',
    summary:
      '不同开源跟踪器各自报告的数字几乎没法直接比。这篇结合 A5 深蹲搬箱和 Clip 9 弹跳的真实三方实测，拆开 4 个最容易把评测做歪的细节，以及我打算放进开源版 policy_sim2sim_compare 的三层分层打分协议。',
    relatedHref: '/work/policy-compare/',
    relatedLabel: '查看三策略同台对比实测',
    blocks: [
      {
        type: 'p',
        text: '这两年开源的人形全身跟踪策略越来越多——GMT、TWIST/TWIST2、SONIC、ProtoMotions、OmniXtreme……每个仓库都附了一张挺好看的表格。但真等你把它们全拉下来，想搞清楚“在我的机器人、我的动作集上到底谁更稳”，直接对着论文数字比基本毫无意义。',
      },
      {
        type: 'h2',
        id: 'four-traps',
        text: '四个最容易把对比做废的隐蔽细节',
      },
      {
        type: 'list',
        items: [
          '初始速度怎么给：动态动作起手时，有的脚本把物理关节速度直接清零，有的按参考首两帧差分初始化。前 0.2 秒的救火动作就能把两条误差曲线拉开一截。',
          '物理后端细节不对齐：同样叫 Unitree G1 / H2，不同仓库里的足底接触刚度、闭链传动 proxy、PD 增益限幅甚至仿真步长都不一样。',
          '参考动作被各自悄悄洗过：同一条动捕，重定向时平滑半径差两帧、或者裁掉了难走的头尾，任务难度就完全变了。',
          '拿“通过率 100%”当遮羞布：只要不摔倒都算通过，一个把深蹲偷懒成半蹲的策略，在完成率上能和贴合参考的策略打平。',
        ],
      },
      {
        type: 'h2',
        id: 'real-numbers',
        text: '两组真实同台数据：为什么单个数字一定会骗人',
      },
      {
        type: 'p',
        text: '在 policy_sim2sim_compare 里，我把自研的 TCN v2.2、开源的 SONIC v1.1 和 ProtoMotions 塞进了同一个 MuJoCo 宿主，吃完全一致的参考轨迹和物理参数。看下面两组实测，很有意思：',
      },
      {
        type: 'table',
        caption: '同一 MuJoCo G1 场景下的两组三方实测对比',
        headers: ['动作 / 策略', '根部位置误差', '29 关节 RMSE', '肉眼与关键行为观察'],
        rows: [
          ['A5 深蹲搬箱 · OURS TCN v2.2', '3.1 cm', '0.083 rad', '完整下蹲至 0.36 m（参考 0.34 m），三者最贴合'],
          ['A5 深蹲搬箱 · ProtoMotions', '6.1 cm', '0.102 rad', '下蹲至 0.37 m，起立相位略微提前'],
          ['A5 深蹲搬箱 · SONIC v1.1', '9.2 cm', '0.140 rad', '下蹲明显偏浅（0.45 m），头部高出一截'],
          ['Clip 9 弹跳 · OURS TCN v2.2', '10.1 cm', '0.079 rad', '全身姿态还原最准，水平位置略有微漂'],
          ['Clip 9 弹跳 · ProtoMotions', '15.8 cm', '0.143 rad', '姿态与根部误差居中'],
          ['Clip 9 弹跳 · SONIC v1.1', '4.2 cm', '0.172 rad', '根部钉得极稳，但上身与关节细节松弛得多'],
        ],
      },
      {
        type: 'p',
        text: '注意看 Clip 9 那一组：如果只排根部位置误差，SONIC（4.2 cm）排第一，看起来吊打 TCN（10.1 cm）；可一看 29 关节 RMSE，TCN 是 0.079 rad，SONIC 是 0.172 rad，姿态还原精度翻了一倍还多。而在 A5 深蹲搬箱里，三家完成率都是 100%，不把最低骨盆高度拉出来，根本看不出 SONIC 少蹲了将近 10 厘米。',
      },
      {
        type: 'h2',
        id: 'three-tier-protocol',
        text: '我为什么不想凑“0–100 综合总分”，而是打算用三层分层协议',
      },
      {
        type: 'p',
        text: '想把 policy_sim2sim_compare 开源出来，我卡了挺久的一件事就是“到底怎么给策略打分”。想来想去，靠拍脑袋配一组权重（比如 0.4×根部 + 0.4×关节 + 0.2×平滑）只会引来无穷无尽的扯皮。更诚实的做法是把评测拆成三层：',
      },
      {
        type: 'callout',
        label: '分层评测草案：Gate → Profile → Scenario',
        tone: 'cyan',
        text: '第 0 层是硬安全门槛（是否摔倒、力矩/限位饱和、穿地），不过直接标 FAIL，不靠前两秒准来洗白；第 1 层输出 5 维独立指标向量（姿态保真、足底接触与滑移、控制平滑与功耗、外力/参数抗扰、真机观测噪声保持率），缺失的维度保持 N/A；第 2 层只在具体场景预设下展示 Pareto 前沿（比如“遥操贴合优先” vs “抗扰部署优先”）。',
      },
      {
        type: 'p',
        text: '这样做还有一个实打实的好处：选 checkpoint 再也不用靠“顺眼”或者盲选最后一轮。在 G1 上我们也踩过类似坑——最后一轮权重平均姿态误差确实降了一点，但转身滑移和倾角反而变差了，最后留下来当默认的反而是 90k 那版。评测协议越透明，这种隐蔽退化越藏不住。',
      },
    ],
  },

  'qp-hqp-tsid-to-rl': {
    slug: 'qp-hqp-tsid-to-rl',
    number: '04',
    date: '2026.12',
    readTime: '6 分钟',
    tag: 'CONTROL · HQP & RL',
    title: '从 QP / HQP / TSID 到 RL 全身残差控制：什么时候写求解器，什么时候训策略？',
    subtitle: '从机械臂与传统优化走过来做人形 RL，说说两层 HQP 零空间写法和学习控制各自最舒服的边界。',
    summary:
      '端到端学习火了之后，经常有人问传统 QP / HQP / TSID 还有没有必要写。结合我在两阶段 HQP 求解器、双臂实时 IK 和 G1/H2 全身 RL 里的实际代码，聊聊这两派工具怎么分工最省心。',
    relatedHref: '/work/inekf-estimator/',
    relatedLabel: '查看 C++17 InEKF 与实时控制链路',
    blocks: [
      {
        type: 'p',
        text: '我最早是从传统控制与优化入行的——机械臂速度规划、6D 力控、无人机 H∞/PID、Pinocchio + QP/HQP 全身 IK 和局部轨迹碰撞修复。后来转过来做人形全身 RL，反而越来越觉得“学习派 vs 优化派”这个对立是个伪命题。真要交付一套能跑的系统，两边各有自己干得最顺手的地盘。',
      },
      {
        type: 'h2',
        id: 'hqp-vs-tsid',
        text: '先看优化侧的精致之处：两阶段 HQP 到底在锁什么？',
      },
      {
        type: 'p',
        text: '写速度级全身 IK 或者轨迹局部修复的时候，最核心的需求是“高优先级任务绝对不能被低优先级带偏”——比如末端避障或关节限位是第 0 层，姿态美化是第 1 层。我们工程里常用一种特别直白的两阶段显式锁定写法，把它和经典 TSID 求解器放在一起看，其实数学本质一模一样：',
      },
      {
        type: 'code',
        lang: 'pseudo',
        caption: '两阶段显式锁定 HQP（核心语义：只在第 0 层任务雅可比 J0 的零空间里优化第 1 层）',
        code: `sol0 = solveQP(qp0)                      # 先解高优先级层
if is_strictly_convex(qp0.H):
    return sol0                          # 唯一解，第 1 层已无剩余自由度

# 把第 0 层不等式复制到第 1 层：C0 x ∈ [l0, u0]
qp1.CI[mid_rows]    = qp0.CI
qp1.lb[mid_rows]    = qp0.lb
qp1.ub[mid_rows]    = qp0.ub

# 锁定第 0 层任务输出：lb == ub 退化为等式 J0 x = J0 x0
qp1.CI[bottom_rows] = J0
qp1.lb[bottom_rows] = J0 * sol0.x
qp1.ub[bottom_rows] = J0 * sol0.x

return solveQP(qp1)`,
      },
      {
        type: 'p',
        text: '写成矩阵就更透明了：单个最小二乘任务 min ||Jx − e||² 展开正好对应标准二次型 H = JᵀJ、g = −Jᵀe，这和 TSID 里 solver-HQP-eiquadprog 组装 H += w·AᵀA、g −= w·Aᵀb 完全对齐。加上 J0 x = J0 x0 这条等式，几何上等价于 x = x0 + N0 z——强迫第 1 层只能在 J0 的零空间里活动，绝对不破坏上层结果。',
      },
      {
        type: 'p',
        text: '这种确定性太迷人了：单臂实测 0.7–2.5 ms、双臂 1.5–3.5 ms，约束写进去就严格成立，出问题也能直接查哪一行约束 infeasible。',
      },
      {
        type: 'h2',
        id: 'where-opt-hits-wall',
        text: '那什么时候传统优化会撞墙，必须上 RL？',
      },
      {
        type: 'p',
        text: '只要任务开始涉及频繁的离散接触切换、大范围动态动作库（比如一次覆盖 2,730 到 2,810 段截然不同的舞蹈、转身、跳跃、搬箱），或者只给 5 个稀疏末端目标让机器人自己决定怎么屈膝、什么时候迈步救平衡，纯模型预测控制/TSID 很快就会撞上两堵墙：一是接触时序和支撑多边形的组合爆炸，二是模型失配和外力扰动下的调参维护成本。',
      },
      {
        type: 'p',
        text: '这时候用 PPO 在参考姿态上学习关节残差（或者再叠加可微世界模型学小幅修正），把非光滑接触动力学和扰动恢复压缩进一个 50 Hz ONNX 策略里，泛化能力和抗冲击余量会高出一个量级。',
      },
      {
        type: 'table',
        caption: '我自己在人形系统里划分“优化求解器 vs 学习策略”的经验边界',
        headers: ['问题特征', '优先工具', '工程原因'],
        rows: [
          ['单/双臂末端跟踪、局部避障修复、在线重定向', 'QP / HQP / DLS IK', '毫秒级确定性、硬限位严格满足、不用重训就能改约束'],
          ['数千动作全身跟踪、动态跳跃与抗扰平衡', 'RL 全身残差策略', '自动吞掉离散接触切换与全身协调，50 Hz 推理耗时稳定'],
          ['无外部动捕时的机体速度与接触估计', '李群 InEKF + Pinocchio', '物理可解释、大角度转向不漂移、独立于下游策略权重'],
          ['多设备遥操与真机安全边界', '确定性 C++ 运行时 + FSM', '乱序过滤、超时降级、限速限幅绝不能交给黑箱网络猜'],
        ],
      },
      {
        type: 'callout',
        label: '最后一句大实话',
        tone: 'amber',
        text: '好的机器人系统很少是“纯优化”或者“纯端到端”赢下来的。把确定性几何、硬约束和状态估计交给数学最清楚的模块，把高维接触动力学与泛化交给 RL 策略，中间用清晰的接口契约隔开——这比追任何一个单一技术标签都靠谱。',
      },
    ],
  },
};

const articlesEn: Record<NoteSlug, NoteArticleData> = {
  'touchdown-sim2real-diagnosis': {
    slug: 'touchdown-sim2real-diagnosis',
    number: '01',
    date: '2026.11',
    readTime: '6 min',
    tag: 'SIM2REAL · DIAGNOSTICS',
    title: "Tracing Sim2Real Drift from Walk Logs: Why Slower Touchdowns Don't Automatically Mean Safer Landings",
    subtitle: 'Aligning 9 hardware walk logs back to MuJoCo exposed projected gravity as the first diverging signal—followed by a counter-intuitive 40 ms ankle study.',
    summary:
      'When a policy looks clean in simulation but drifts after a few steps on hardware, blind reward tuning wastes days. Here is how frame-aligned log replay isolated the earliest divergence signal, and why a controlled 40 ms ankle intervention disproved a seemingly obvious fix.',
    relatedHref: '/en/work/h2-motion-tracking/',
    relatedLabel: 'Read the H2 31-DoF tracking case',
    blocks: [
      {
        type: 'p',
        text: 'The most frustrating failure mode in humanoid tracking is not failing to train—it is watching a clean MuJoCo rollout start drifting a few steps into hardware testing. The usual instinct is to crank up domain randomization, retune PD gains, or retrain with heavier contact penalties. Without knowing which signal diverged first and on which tick, that turns into expensive guesswork.',
      },
      {
        type: 'h2',
        id: 'gravity-signal',
        text: 'Align 9 walk logs back to MuJoCo before touching a single weight',
      },
      {
        type: 'p',
        text: 'After wiring Noitom mocap, online retargeting, and Unitree state feedback on H2, we aligned 9 walking logs frame-by-frame against closed-loop MuJoCo replays to find the earliest signal that consistently separated from simulation.',
      },
      {
        type: 'p',
        text: 'Across all 9 runs, the very first sustained divergence was projected gravity orientation—before pelvis translation drifted noticeably. Tracing backward from that timestamp pointed directly toward left/right ankle response asymmetry.',
      },
      {
        type: 'callout',
        label: 'Diagnostic habit',
        tone: 'cyan',
        text: 'Whole-clip averages blur the initial fault together with two seconds of recovery flailing. Isolating the first 100 ms of sustained divergence tells you far more than a hundred episode-mean plots.',
      },
      {
        type: 'h2',
        id: 'ankle-experiment',
        text: 'The intuitive fix: damp ankle residuals right before touchdown?',
      },
      {
        type: 'p',
        text: 'Fast footsteps also showed high contact approach speed. The obvious hypothesis was simple: scale down the policy’s ankle residual only inside the 40 ms window before touchdown so the foot lands more gently. To avoid confounding variables from retraining, we held the initial state identical across 4 fixed touchdown events (20 closed-loop replays) and modified nothing except that 40 ms ankle window.',
      },
      {
        type: 'table',
        caption: 'Contact-point approach speed across 4 fixed touchdown events (40 ms window)',
        headers: ['Touchdown event', 'Original (m/s)', 'Reduced ankle (m/s)', 'Delta'],
        rows: [
          ['Straight · right', '3.281', '1.833', '−44.1%'],
          ['Straight · left', '2.660', '2.161', '−18.8%'],
          ['Circle · left', '1.324', '1.027', '−22.5%'],
          ['Circle · right', '2.354', '2.101', '−10.7%'],
        ],
      },
      {
        type: 'h2',
        id: 'what-broke-intuition',
        text: 'The catch: approach speed dropped everywhere, peak impact force did not',
      },
      {
        type: 'p',
        text: 'Looking at velocity alone makes the intervention look like a slam dunk—up to 44.1% slower touchdown. Checking peak ground reaction force broke that story immediately: peak force did not decrease consistently across the four events.',
      },
      {
        type: 'p',
        text: 'Physically it makes sense. Peak impact depends on whole-body downward momentum, knee compliance, heel-vs-flat landing attitude, and post-contact stiffness—not foot-tip velocity in isolation. Suppressing the ankle slowed the tip, altered landing geometry, and shifted impulse into the rest of the leg.',
      },
      {
        type: 'callout',
        label: 'Evidence boundary',
        tone: 'amber',
        text: 'The study confirms ankle output contributes to high-speed touchdown—and simultaneously rules out naive ankle damping as a standalone safety fix.',
      },
    ],
  },

  'retargeting-tradeoffs': {
    slug: 'retargeting-tradeoffs',
    number: '02',
    date: '2026.11',
    readTime: '7 min',
    tag: 'RETARGETING · KINEMATICS',
    title: 'Engineering Trade-offs in Motion Retargeting: Frame IK, Online QP, Batch TO, and 9-Frame Causal Forecasting',
    subtitle: 'Why one “human-to-robot” problem naturally split into four distinct solvers across G1 and H2.',
    summary:
      'Offline dataset preparation and live teleoperation have opposite constraints. Drawing on real timings, slip numbers, and a PoseScript arm-mapping bug, here is how each retargeting solver earns its keep.',
    relatedHref: '/en/work/causal-motion-retargeting/',
    relatedLabel: 'Read the causal retargeting case',
    blocks: [
      {
        type: 'p',
        text: 'Early on it is tempting to build one universal retargeter for both offline RL dataset curation and live 50 Hz teleoperation. In practice those two workloads pull in opposite directions: offline data lets you inspect full stance bouts and lock feet across the entire clip, while live teleoperation gives you zero future frames and only a few milliseconds per tick.',
      },
      {
        type: 'h2',
        id: 'four-solvers',
        text: 'The real ledger across four approaches',
      },
      {
        type: 'table',
        caption: 'Practical trade-offs measured across G1 and H2 pipelines',
        headers: ['Approach', 'Typical cost', 'Needs future frames?', 'Best fit / main limitation'],
        rows: [
          ['Per-frame IK', '< 2 ms', 'No', 'Lowest latency; no temporal coupling so stance slip and jitter show up'],
          ['Online QP', '~8 ms/frame (G1)', 'No', 'Handles self-collision, ground clearance & velocity caps; short horizon'],
          ['Offline Batch TO', '~3.5 ms/frame avg', 'Yes (full clip)', 'Cuts foot slip ~33% vs per-frame IK; ideal for training data, unusable live'],
          ['9-Frame Causal Net', '50 Hz receding', 'No', 'Forecasts 300 ms from 9 frames then fits G1/H2; still needs closed-loop RL'],
        ],
      },
      {
        type: 'h2',
        id: 'causal-middle-ground',
        text: 'Predicting 300 ms causally without peeking ahead',
      },
      {
        type: 'p',
        text: 'To smooth live streams without adding buffering latency, we unified SOMA, Noitom, and SMPL-X into 17 anatomical landmarks with explicit visibility masks (so missing toes are masked rather than zeroed). Using only the last 9 frames and previous robot state, the predictor forecasts 300 ms and executes the first step every 20 ms. Independent 3-iteration damped least-squares geometry adapters then map that single forecast onto both G1 and H2, holding limb-direction deviation within 0.04°–0.11° (arms) and 0.20°–1.06° (legs).',
      },
      {
        type: 'h2',
        id: 'upstream-bug',
        text: 'Before blaming RL, inspect the retargeted reference',
      },
      {
        type: 'p',
        text: 'With PoseScript prompt “standing with both arms raised straight above the head” at fixed seed 7, identical 52-joint human poses mapped into wildly different G1 postures under two arm-mapping rules—one arm overhead and the other stuck by the shoulder under baseline GMR, vs both arms raised under direction-preserving mapping. That single side-by-side is why we built MotionBridge timeline contact auditing and Retarget Arena before trusting any new training dataset.',
      },
    ],
  },

  'sim2sim-fair-evaluation': {
    slug: 'sim2sim-fair-evaluation',
    number: '03',
    date: '2026.12',
    readTime: '7 min',
    tag: 'BENCHMARK · SIM2SIM',
    title: 'Stop Comparing Standalone Paper Numbers: Designing a Fair Sim2Sim Protocol for Humanoid Trackers',
    subtitle: 'Running Ours TCN v2.2, SONIC v1.1, and ProtoMotions in one MuJoCo host—and why I refuse to invent a single 0–100 composite score.',
    summary:
      'Paper metrics rarely survive a shared simulator. Using head-to-head G1 numbers on A5 Pick-Up Box and Clip 9 Hopping, this note lays out four hidden comparison traps and a three-tier scoring protocol.',
    relatedHref: '/en/work/policy-compare/',
    relatedLabel: 'View the 3-way Sim2Sim comparison',
    blocks: [
      {
        type: 'p',
        text: 'Open-source humanoid trackers—GMT, TWIST/TWIST2, SONIC, ProtoMotions, OmniXtreme—all publish strong tables. Once you put them inside the exact same MuJoCo scene on the exact same reference clip, those standalone numbers stop being comparable.',
      },
      {
        type: 'h2',
        id: 'four-traps',
        text: 'Four quiet confounders that invalidate naive comparisons',
      },
      {
        type: 'list',
        items: [
          'Velocity initialization: zeroing initial joint velocities vs finite-differencing the first two reference frames completely changes the first 200 ms of dynamic clips.',
          'Plant mismatch: contact stiffness, actuator limits, PD gains, and closed-loop transmission proxies vary silently across repositories.',
          'Reference preprocessing: smoothing radius or trimming hard clip ends changes task difficulty before the policy even runs.',
          'Completion-rate illusion: counting every non-fall as 100% hides policies that survive by refusing to crouch or extend.',
        ],
      },
      {
        type: 'h2',
        id: 'real-numbers',
        text: 'Two real side-by-side clips proving why one scalar metric lies',
      },
      {
        type: 'table',
        caption: 'Head-to-head measurements inside one shared MuJoCo G1 plant',
        headers: ['Clip / Policy', 'Root Pos Err', '29-DoF RMSE', 'Observed behavior'],
        rows: [
          ['A5 Pick-Up Box · OURS TCN v2.2', '3.1 cm', '0.083 rad', 'Full crouch to 0.36 m (ref 0.34 m), tightest overall'],
          ['A5 Pick-Up Box · ProtoMotions', '6.1 cm', '0.102 rad', 'Reaches 0.37 m, lifts slightly ahead of reference'],
          ['A5 Pick-Up Box · SONIC v1.1', '9.2 cm', '0.140 rad', 'Visibly shallower squat at 0.45 m'],
          ['Clip 9 Hop · OURS TCN v2.2', '10.1 cm', '0.079 rad', 'Sharpest joint fidelity, minor XY drift'],
          ['Clip 9 Hop · ProtoMotions', '15.8 cm', '0.143 rad', 'Mid-pack pose and root tracking'],
          ['Clip 9 Hop · SONIC v1.1', '4.2 cm', '0.172 rad', 'Tightest root anchor, much looser joint tracking'],
        ],
      },
      {
        type: 'p',
        text: 'Look at Clip 9: ranking by root error alone puts SONIC (4.2 cm) first, yet its joint RMSE (0.172 rad) is more than double TCN’s (0.079 rad). Meanwhile on A5 Pick-Up Box all three score 100% survival while differing by nearly 10 cm in squat depth.',
      },
      {
        type: 'callout',
        label: 'Three-tier benchmark protocol',
        tone: 'cyan',
        text: 'Tier 0: Hard safety gates (fall, saturation, penetration)—a fail stays a fail. Tier 1: Five independent metric axes (pose fidelity, foot contact & slip, control smoothness, disturbance resilience, realistic0 sensor noise retention) with missing metrics left as N/A. Tier 2: Scenario-specific Pareto views rather than a single arbitrary weighted sum.',
      },
    ],
  },

  'qp-hqp-tsid-to-rl': {
    slug: 'qp-hqp-tsid-to-rl',
    number: '04',
    date: '2026.12',
    readTime: '6 min',
    tag: 'CONTROL · HQP & RL',
    title: 'From QP / HQP / TSID to Whole-Body RL Residuals: When to Write a Solver vs Train a Policy',
    subtitle: 'A practical division of labor between deterministic optimization, Lie-group estimation, and RL tracking.',
    summary:
      'Classical optimization is not obsolete in the era of humanoid RL. Walking through explicit two-stage HQP nullspace locking alongside our 29/31-DoF RL trackers, here is where each tool wins cleanly.',
    relatedHref: '/en/work/inekf-estimator/',
    relatedLabel: 'Read the C++17 InEKF case',
    blocks: [
      {
        type: 'p',
        text: 'Coming from industrial manipulators, 6D hybrid force control, UAV flight control, and Pinocchio QP/HQP before building humanoid RL trackers, I find “optimization vs learning” to be a false dichotomy. In shipping systems, each side dominates a remarkably crisp domain.',
      },
      {
        type: 'h2',
        id: 'hqp-vs-tsid',
        text: 'What two-stage HQP nullspace locking actually buys you',
      },
      {
        type: 'p',
        text: 'When a high-priority constraint—collision clearance, joint limits, or an end-effector pose—must never be compromised by secondary posture objectives, explicit two-stage HQP matches TSID’s lexicographic intent directly:',
      },
      {
        type: 'code',
        lang: 'pseudo',
        caption: 'Explicit two-stage HQP: restrict level 1 strictly to Null(J0)',
        code: `sol0 = solveQP(qp0)                      # solve priority level 0
if is_strictly_convex(qp0.H):
    return sol0                          # unique solution, no remaining nullspace

qp1.CI[mid_rows]    = qp0.CI             # copy C0 x ∈ [l0, u0]
qp1.lb[mid_rows]    = qp0.lb
qp1.ub[mid_rows]    = qp0.ub

qp1.CI[bottom_rows] = J0                 # enforce J0 x = J0 x0 via lb == ub
qp1.lb[bottom_rows] = J0 * sol0.x
qp1.ub[bottom_rows] = J0 * sol0.x

return solveQP(qp1)`,
      },
      {
        type: 'p',
        text: 'Expanding min ||Jx − e||² gives H = JᵀJ and g = −Jᵀe—identical to TSID’s H += w·AᵀA, g −= w·Aᵀb. Locking J0 x = J0 x0 is geometrically identical to x = x0 + N0 z. You get deterministic 0.7–2.5 ms single-arm / 1.5–3.5 ms dual-arm solves, hard constraint guarantees, and exact infeasibility diagnostics.',
      },
      {
        type: 'h2',
        id: 'where-opt-hits-wall',
        text: 'Where classical optimization hits a wall and RL takes over',
      },
      {
        type: 'p',
        text: 'Once a task spans thousands of diverse dynamic motions (2,730–2,810 clips), non-smooth footstep contact transitions, disturbance recovery, or sparse 5-point goals that require autonomous stepping, hand-crafted contact schedules and gain scheduling become unmaintainable. Compressing contact dynamics into a 50 Hz RL joint-residual policy (or world-model residual correction) scales cleanly.',
      },
      {
        type: 'table',
        caption: 'Practical engineering boundary across our humanoid stack',
        headers: ['Problem class', 'Preferred tool', 'Why'],
        rows: [
          ['Arm IK, local collision repair, online retargeting', 'QP / HQP / DLS IK', 'Millisecond determinism, strict hard limits, instant constraint edits'],
          ['Multi-thousand-motion whole-body tracking & recovery', 'RL residual policy', 'Absorbs discrete contact switches and disturbances at fixed 50 Hz cost'],
          ['Onboard base velocity without external mocap', 'Lie-group InEKF + Pinocchio', 'Physically grounded, yaw-invariant, decoupled from policy weights'],
          ['Multi-device teleop routing & safety clamping', 'Deterministic C++ runtime', 'Stale-frame filtering, mode handoff, and limits should never be guessed'],
        ],
      },
    ],
  },
};

export function getNote(slug: NoteSlug, locale: Locale): NoteArticleData {
  return locale === 'zh' ? articlesZh[slug] : articlesEn[slug];
}

export function getNoteList(locale: Locale): NoteListItem[] {
  const zh = locale === 'zh';
  const base = zh ? '/notes/' : '/en/notes/';
  const src = zh ? articlesZh : articlesEn;
  const items: NoteListItem[] = noteSlugs.map((slug) => ({
    slug,
    number: src[slug].number,
    date: src[slug].date,
    readTime: src[slug].readTime,
    tag: src[slug].tag,
    title: src[slug].title,
    summary: src[slug].summary,
    href: `${base}${slug}/`,
  }));

  items.push({
    slug: 'world-model-residual',
    number: '05',
    date: '2026.10',
    readTime: zh ? '4 分钟' : '4 min',
    tag: zh ? 'WORLD MODEL · 消融记录' : 'WORLD MODEL · ABLATION',
    title: zh
      ? '世界模型训练的动作修正，在哪些动作上有效？'
      : 'When does a world-model-trained correction help?',
    summary: zh
      ? 'H2 五点稀疏控制中，可微世界模型残差让站立饮水误差从 21.8 降到 7.1 cm，直行持平，跑步机却恶化——为什么我们决定把它保留为对照实验而非默认基线。'
      : 'Differentiable world-model residuals cut standing-drink five-point error from 21.8 to 7.1 cm, left straight walking flat, and regressed on treadmill—why Stage 2 stayed the baseline.',
    href: `${base}world-model-residual/`,
  });

  return items;
}
