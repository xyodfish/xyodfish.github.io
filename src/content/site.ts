export type Locale = 'zh' | 'en';

export const siteMeta = {
  brand: 'xyodfish',
  github: 'https://github.com/xyodfish',
  githubPages: 'https://xyodfish.github.io',
};

type Media = {
  src: string;
  alt: string;
};

export type FeaturedProject = {
  name: string;
  role: string;
  summary: string;
  tags: string[];
  proofs: string[];
  href: string;
  media?: Media;
};

type ToolProject = {
  href?: string;
  name: string;
  role: string;
  summary: string;
  tags: string[];
  media?: Media;
};

type Clip = {
  src: string;
  caption: string;
  context: string;
};

type Copy = {
  meta: { title: string; description: string };
  nav: {
    work: string;
    atlas: string;
    evidence: string;
    demos: string;
    about: string;
    contact: string;
    langOther: string;
    langHref: string;
  };
  hero: {
    role: string;
    lead: string;
    support: string;
    ctaGithub: string;
    ctaWork: string;
    mediaCaption: string;
    signals: { value: string; label: string }[];
  };
  work: {
    title: string;
    intro: string;
    detailCta: string;
  };
  featured: FeaturedProject[];
  systems: {
    title: string;
    intro: string;
    items: ToolProject[];
  };
  clips: Clip[];
  about: {
    title: string;
    intro: string;
    steps: { title: string; body: string }[];
    stackLabel: string;
    stackItems: string[];
  };
  contact: { title: string; body: string; github: string };
  footer: { note: string };
};

export const copy: Record<Locale, Copy> = {
  zh: {
    meta: {
      title: 'xyodfish · 机器人遥操作与运动系统',
      description: '从视觉与动捕输入、动作重定向和全身跟踪，到 C++ 运行时、仿真验证与部署。',
    },
    nav: {
      work: '案例',
      atlas: '系统图谱',
      evidence: '证据',
      demos: '片段',
      about: '方法',
      contact: '联系',
      langOther: 'EN',
      langHref: '/en/',
    },
    hero: {
      role: '机器人遥操作与运动系统',
      lead: '把人体动作变成机器人可执行的运动。',
      support: '从视觉与动捕输入、动作重定向和全身跟踪，到 C++ 运行时、仿真验证与部署。',
      ctaGithub: 'GitHub',
      ctaWork: '查看案例',
      mediaCaption: 'G1 全身跟踪 · TCN 90k · 36 秒',
      signals: [
        { value: 'G1 / H2', label: '机器人平台' },
        { value: '视觉 / 动捕', label: '人体动作输入' },
        { value: '训练 → 运行', label: '完整工作链路' },
        { value: '仿真 / 真机接口', label: '验证与集成' },
      ],
    },
    work: {
      title: '精选项目',
      intro: '从人体动作到机器人参考，再到策略跟踪。每个案例都可以打开，查看实现和回放。',
      detailCta: '阅读案例',
    },
    featured: [
      {
        name: 'PUPPET',
        role: '多源可插拔遥操作运行时',
        summary:
          '统一接入 RGB-D 相机、Noitom 惯捕、PICO VR 24 关节与手柄组合输入，经 PrimitiveFrame 边界按任务热插拔 7-DoF IK / GMR / UMR 求解器，实时驱动 G1 与 H2。',
        tags: ['Runtime', 'Retargeting', 'C++ 1.77 ms'],
        proofs: ['RGB-D 视觉右臂遥操', 'Noitom 全身重定向', 'PICO 24 关节同步驱动 G1'],
        href: '/work/puppet/',
        media: { src: '/media/showreel/clips/puppet-suite.mp4', alt: 'PUPPET 多源可插拔遥操演示' },
      },
      {
        name: 'H2 Motion Tracking',
        role: '31 自由度全身动作策略',
        summary:
          '为 H2 设计并训练一套 31 关节全身跟踪策略：从动作数据、训练输入和奖励，到困难样本采样、恢复训练和固定测试集评估。训练完成后导出到 C++ 做独立回放验证。',
        tags: ['Reinforcement Learning', 'Motion Tracking', 'H2'],
        proofs: ['2,810 条训练动作', '45/45 扰动通过', '0.0477 rad RMSE'],
        href: '/work/h2-motion-tracking/',
        media: { src: '/media/showreel/clips/h2-rl-suite.mp4', alt: 'H2 31 自由度全身闭环跟踪' },
      },
      {
        name: 'G1 Motion Tracking',
        role: '29 自由度大规模动作策略',
        summary:
          '把 2,730 条动作放进同一个 29 关节因果时序策略，并用 20 条固定训练外动作检查姿态、移动、手脚、接触和稳定性，代表动作根部误差低至 2.5–3.8 cm。',
        tags: ['Reinforcement Learning', 'Temporal Policy', 'G1'],
        proofs: ['2,730 条动作统一训练', '2.5–3.8 cm 根部误差', '0.068 rad RMSE'],
        href: '/work/g1-motion-tracking/',
        media: { src: '/media/showreel/clips/g1-rl-suite.mp4', alt: 'G1 全身闭环跟踪' },
      },
      {
        name: 'Causal Motion Retargeting',
        role: '多骨架跨机型因果重定向',
        summary: '人体动作逐帧到达。模型只用最近 9 帧观测和上一拍的机器人状态，预测接下来 300 毫秒的全身运动，零离线未来帧，同步映射到 G1 与 H2。',
        tags: ['G1 / H2', '9-Frame Causal', '50 Hz'],
        proofs: ['SOMA / SMPL-X 统一表示', '50 Hz 滚动预测', '跨机型几何映射'],
        href: '/work/causal-motion-retargeting/',
        media: { src: '/media/showreel/clips/causal-retarget.mp4', alt: '人体、G1 与 H2 同步因果重定向回放' },
      },
      {
        name: 'Trajectory Repair',
        role: '局部碰撞修复',
        summary:
          '在尽量保留原规划结果的前提下，只修复发生碰撞的局部路段。修复前先判断问题是否适合局部处理，修复后重新检查碰撞、终点误差和执行速度。',
        tags: ['HQP', 'Collision', 'TOPPRA'],
        proofs: ['只修改局部碰撞窗口', '每次路径变化后重新验收', '支持 x86_64 / arm64'],
        href: '/work/trajectory-repair/',
        media: { src: '/media/hpn-traj.mp4', alt: '规划轨迹局部碰撞修复' },
      },
    ],
    systems: {
      title: '评测、状态估计与工程工具',
      intro: '为运动系统补齐公平横评、机载状态估计、逐帧接触审计与批量转换能力。',
      items: [
        {
          name: 'Policy Sim2Sim Compare',
          role: '多策略同场景 Sim2Sim 对比',
          summary: '在同一 MuJoCo 场景和共享参考下公平对标自研 TCN v2.2（3.1 cm）、SONIC v1.1（9.2 cm）与 ProtoMotions（6.1 cm）。',
          href: '/work/policy-compare/',
          tags: ['MuJoCo', 'ONNX', 'SONIC / ProtoMotions'],
          media: { src: '/media/showreel/clips/policy-compare.mp4', alt: 'TCN v2.2、SONIC v1.1 与 ProtoMotions 同台对比' },
        },
        {
          name: 'InEKF State Estimation',
          role: 'C++17 李群状态估计',
          summary: '独立 C++17 / Pinocchio 李群滤波器，融合机载 IMU 与双脚触地运动学实时解算 G1 基座速度与支撑状态。',
          href: '/work/inekf-estimator/',
          tags: ['C++17', 'Pinocchio', 'Lie-Group InEKF'],
          media: { src: '/media/showreel/clips/inekf-estimator.mp4', alt: 'G1 足底接触与 InEKF 基座速度估计' },
        },
        {
          name: 'MotionBridge',
          role: '重定向与逐帧接触审计',
          summary: '在原生 C++ 桌面工作台实时解算 SOMA 步态，拖动时间轴逐帧审查落脚时序并支持批量转换。',
          href: '/work/motionbridge/',
          media: { src: '/media/showreel/clips/motionbridge.mp4', alt: 'MotionBridge 逐帧接触审计与 G1 步态' },
          tags: ['C++ / ImGui', 'MuJoCo', 'G1 / H2'],
        },
        {
          name: 'Retarget Arena',
          role: '可解释重定向评测',
          summary: '同一 SMPL-X 动作下逐项对照 UMR 与 GMR Online-QP 姿态差异；缺失证据保持不可用，不合成黑箱总分。',
          tags: ['Metrics', 'UMR vs GMR QP'],
          media: { src: '/media/showreel/clips/retarget-arena.mp4', alt: 'UMR 与 GMR Online-QP 同台评测' },
        },
      ],
    },
    clips: [
      { src: '/media/vision-teleop.mp4', caption: '视觉遥操作', context: 'RealSense → G1 arm IK' },
      { src: '/media/online-qp-compare.mp4', caption: '在线重定向对比', context: 'UMR / GMR Online QP' },
      { src: '/media/h2-gmt-showcase.mp4', caption: 'H2 多风格跟踪', context: '50 Hz policy rollout' },
      { src: '/media/g1-gmt-showcase.mp4?v=2e6af26ac31a', caption: 'G1 全身跟踪', context: '2,730-motion policy' },
      { src: '/media/hpn-traj.mp4', caption: '局部轨迹修复', context: 'HQP projection' },
      { src: '/media/pivot-viewer.mp4', caption: '运动学调试', context: 'PIVOT workbench' },
      { src: '/media/chassis-plan.mp4', caption: '四舵轮规划', context: 'Hybrid A* + optimization' },
    ],
    about: {
      title: '工程判断比技术标签更重要。',
      intro: '我更关心接口是否清楚、时序是否稳定，以及一个结果究竟证明了什么。',
      steps: [
        { title: '先固定数据契约', body: '输入、输出、坐标系、关节顺序和时间基准先明确，再谈算法替换。' },
        { title: '让模块可以独立替换', body: '设备、求解器、通信和控制后端通过稳定边界组合，而不是彼此硬编码。' },
        { title: '比较时只改变一个问题', body: '保留相同参考、模型和评价条件，区分训练差异、接口错误与物理后端差异。' },
        { title: '明确结果边界', body: '运动学回放、sim2sim 和真机验证分别表述；没有证据的指标不使用默认值补齐。' },
      ],
      stackLabel: '常用技术',
      stackItems: ['C++', 'Python', 'MuJoCo', 'Pinocchio', 'ONNX Runtime', 'HQP / QP', 'CMake', 'Conan'],
    },
    contact: {
      title: '聊聊机器人运动。',
      body: '如果你在做遥操作、动作重定向、全身跟踪或机器人控制运行时，欢迎通过 GitHub 联系。',
      github: 'GitHub',
    },
    footer: { note: 'Human motion → executable robot motion.' },
  },
  en: {
    meta: {
      title: 'xyodfish · Robot Teleoperation & Motion Systems',
      description: 'From vision and mocap input through retargeting and whole-body tracking to C++ runtime, simulation validation, and deployment.',
    },
    nav: {
      work: 'Cases',
      atlas: 'System maps',
      evidence: 'Evidence',
      demos: 'Clips',
      about: 'Method',
      contact: 'Contact',
      langOther: '中文',
      langHref: '/',
    },
    hero: {
      role: 'Robot teleoperation & motion systems',
      lead: 'Turning human motion into executable robot motion.',
      support: 'From vision and mocap input through retargeting and whole-body tracking to C++ runtime, simulation validation, and deployment.',
      ctaGithub: 'GitHub',
      ctaWork: 'View cases',
      mediaCaption: 'G1 tracking · TCN 90k · 36 s',
      signals: [
        { value: 'G1 / H2', label: 'Robot platforms' },
        { value: 'Vision / mocap', label: 'Human motion input' },
        { value: 'Train → runtime', label: 'End-to-end workflow' },
        { value: 'Sim / hardware I/O', label: 'Validation & integration' },
      ],
    },
    work: {
      title: 'Selected projects',
      intro: 'Explore the implementations and replays behind human motion capture, robot references and policy tracking.',
      detailCta: 'Read the case',
    },
    featured: [
      {
        name: 'PUPPET',
        role: 'Pluggable teleoperation runtime',
        summary:
          'Unifies RGB-D camera, Noitom mocap, 24-joint PICO VR, and gamepad fusion through PrimitiveFrame contracts, hot-swapping 7-DoF IK, GMR, and UMR solvers across G1 and H2.',
        tags: ['Runtime', 'Retargeting', 'C++ 1.77 ms'],
        proofs: ['RGB-D arm teleoperation', 'Noitom whole-body retargeting', '24-joint PICO VR driving G1'],
        href: '/work/puppet/',
        media: { src: '/media/showreel/clips/puppet-suite.mp4', alt: 'PUPPET pluggable multi-device teleoperation' },
      },
      {
        name: 'H2 Motion Tracking',
        role: '31-DoF whole-body RL policy',
        summary:
          'Designed and trained a 31-joint H2 whole-body tracker covering hard-sample scheduling, recovery training, and fixed-suite perturbation tests before exporting to C++.',
        tags: ['Reinforcement Learning', 'Motion Tracking', 'H2'],
        proofs: ['2,810 training motions', '45/45 perturbed passes', '0.0477 rad RMSE'],
        href: '/work/h2-motion-tracking/',
        media: { src: '/media/showreel/clips/h2-rl-suite.mp4', alt: 'H2 31-DoF closed-loop whole-body tracking' },
      },
      {
        name: 'G1 Motion Tracking',
        role: '29-DoF large-scale RL policy',
        summary:
          'Trains one causal 29-joint policy on 2,730 motions and validates posture, foot contact, and stability across 20 fixed held-out motions down to 2.5–3.8 cm root error.',
        tags: ['Reinforcement Learning', 'Temporal Policy', 'G1'],
        proofs: ['2,730 motions in one policy', '2.5–3.8 cm root err', '0.068 rad RMSE'],
        href: '/work/g1-motion-tracking/',
        media: { src: '/media/showreel/clips/g1-rl-suite.mp4', alt: 'G1 held-out whole-body tracking' },
      },
      {
        name: 'Causal Motion Retargeting',
        role: 'Causal multi-skeleton retargeting',
        summary: 'Uses only the latest 9 frames and previous robot state to forecast 300 ms of whole-body motion at 50 Hz with zero future frames, mapping cleanly onto G1 and H2.',
        tags: ['G1 / H2', '9-Frame Causal', '50 Hz'],
        proofs: ['SOMA & SMPL-X inputs', '50 Hz receding horizon', 'Cross-robot geometry'],
        href: '/work/causal-motion-retargeting/',
        media: { src: '/media/showreel/clips/causal-retarget.mp4', alt: 'Synchronized human, G1 and H2 causal retargeting' },
      },
      {
        name: 'Trajectory Repair',
        role: 'Local collision repair',
        summary:
          'Repairs only the colliding section while preserving the useful structure of an existing plan, then revalidates collision clearance, goal error, and timing.',
        tags: ['HQP', 'Collision', 'TOPPRA'],
        proofs: ['Local collision-window edits', 'Revalidation after every path change', 'x86_64 / arm64'],
        href: '/work/trajectory-repair/',
        media: { src: '/media/hpn-traj.mp4', alt: 'Local collision repair for a planned trajectory' },
      },
    ],
    systems: {
      title: 'Benchmarks, estimation & tools',
      intro: 'Infrastructure for fair multi-policy benchmarking, onboard state estimation, contact auditing, and batch retargeting.',
      items: [
        {
          name: 'Policy Sim2Sim Compare',
          role: 'Multi-policy sim2sim arena',
          summary: 'Compares Ours TCN v2.2 (3.1 cm) head-to-head against SONIC v1.1 (9.2 cm) and ProtoMotions (6.1 cm) inside one shared MuJoCo physics plant.',
          href: '/work/policy-compare/',
          tags: ['MuJoCo', 'ONNX', 'SONIC / ProtoMotions'],
          media: { src: '/media/showreel/clips/policy-compare.mp4', alt: 'TCN v2.2 vs SONIC v1.1 vs ProtoMotions in MuJoCo' },
        },
        {
          name: 'InEKF State Estimation',
          role: 'C++17 Lie-group estimator',
          summary: 'Standalone C++17 / Pinocchio Right-Invariant EKF fusing IMU and foot contacts for real-time Unitree G1 base velocity estimation.',
          href: '/work/inekf-estimator/',
          tags: ['C++17', 'Pinocchio', 'Lie-Group InEKF'],
          media: { src: '/media/showreel/clips/inekf-estimator.mp4', alt: 'Unitree G1 foot-contact and InEKF velocity estimation' },
        },
        {
          name: 'MotionBridge',
          role: 'Retargeting & contact audit',
          summary: 'Native C++ desktop workbench streaming SOMA contact-constrained gait with frame-by-frame timeline inspection and batch conversion.',
          href: '/work/motionbridge/',
          media: { src: '/media/showreel/clips/motionbridge.mp4', alt: 'MotionBridge contact audit on G1 gait' },
          tags: ['C++ / ImGui', 'MuJoCo', 'G1 / H2'],
        },
        {
          name: 'Retarget Arena',
          role: 'Explainable solver benchmark',
          summary: 'Compares UMR and GMR Online-QP side-by-side on identical SMPL-X references with explicit per-metric evidence and no opaque composite score.',
          tags: ['Metrics', 'UMR vs GMR QP'],
          media: { src: '/media/showreel/clips/retarget-arena.mp4', alt: 'UMR vs GMR Online-QP comparison' },
        },
      ],
    },
    clips: [
      { src: '/media/vision-teleop.mp4', caption: 'Vision teleoperation', context: 'RealSense → G1 arm IK' },
      { src: '/media/online-qp-compare.mp4', caption: 'Online retarget comparison', context: 'UMR / GMR Online QP' },
      { src: '/media/h2-gmt-showcase.mp4', caption: 'H2 multi-style tracking', context: '50 Hz policy rollout' },
      { src: '/media/g1-gmt-showcase.mp4?v=2e6af26ac31a', caption: 'G1 whole-body tracking', context: '2,730-motion policy' },
      { src: '/media/hpn-traj.mp4', caption: 'Local trajectory repair', context: 'HQP projection' },
      { src: '/media/pivot-viewer.mp4', caption: 'Kinematics debugging', context: 'PIVOT workbench' },
      { src: '/media/chassis-plan.mp4', caption: 'Four-steer planning', context: 'Hybrid A* + optimization' },
    ],
    about: {
      title: 'Engineering judgment over technology labels.',
      intro: 'I care whether interfaces are explicit, timing is stable, and a result proves exactly what it claims.',
      steps: [
        { title: 'Fix the data contract first', body: 'Inputs, outputs, frames, joint order, and timebase come before swapping algorithms.' },
        { title: 'Keep modules replaceable', body: 'Devices, solvers, transports, and control backends compose through stable boundaries.' },
        { title: 'Change one question at a time', body: 'Hold references, models, and evaluation conditions fixed to separate training, interface, and physics effects.' },
        { title: 'State the evidence boundary', body: 'Kinematic playback, sim2sim, and hardware evidence are named separately; missing metrics are not filled with defaults.' },
      ],
      stackLabel: 'Working stack',
      stackItems: ['C++', 'Python', 'MuJoCo', 'Pinocchio', 'ONNX Runtime', 'HQP / QP', 'CMake', 'Conan'],
    },
    contact: {
      title: 'Let’s talk robot motion.',
      body: 'If you are working on teleoperation, motion retargeting, whole-body tracking, or robot control runtimes, reach me on GitHub.',
      github: 'GitHub',
    },
    footer: { note: 'Human motion → executable robot motion.' },
  },
};
