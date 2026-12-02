import type { Locale } from './site';

export const fieldSlugs = [
  'policy-compare',
  'inekf-estimator',
  'h2-anybody',
  'h2-metatron',
  'motionbridge',
  'causal-motion-retargeting',
] as const;
export type FieldSlug = (typeof fieldSlugs)[number];

export function fieldCase(slug: FieldSlug, locale: Locale) {
  const t = (zh: string, en: string) => (locale === 'zh' ? zh : en);

  if (slug === 'policy-compare') {
    return {
      category: t('多策略评测基础设施', 'Multi-policy sim2sim benchmark'),
      title: 'Policy Sim2Sim Compare',
      lead: t(
        '在同一 MuJoCo 动力学模型、同一参考轨迹与相同扰动条件下，横向并排评测自研策略与 SONIC v1.1、ProtoMotions 等开源全身跟踪器。',
        'Evaluate our own whole-body trackers head-to-head against SONIC v1.1, ProtoMotions, and other open-source policies inside one shared MuJoCo scene.',
      ),
      media: 'showreel/clips/policy-compare',
      poster: 'showreel/policy-compare.webp',
      caption: t(
        'A5 深蹲搬箱同台闭环回放：左为自研 TCN v2.2（3.1 cm / 0.083 rad），中为 SONIC v1.1（9.2 cm / 0.140 rad），右为 ProtoMotions（6.1 cm / 0.102 rad）。',
        'Head-to-head A5 Pick-Up Box rollout: Ours TCN v2.2 (left, 3.1 cm / 0.083 rad), SONIC v1.1 (center, 9.2 cm / 0.140 rad), and ProtoMotions (right, 6.1 cm / 0.102 rad).',
      ),
      sections: [
        [
          t('为什么不能靠各自论文里的数字横评？', 'Why standalone benchmark numbers mislead'),
          t(
            '不同仓库使用的参考动作预处理、初始关节速度、PD 增益、足底接触刚度和观测噪声都不一致。直接对比各自日志里的误差，分不清差异来自策略本身、物理建模还是接口对齐。Policy Sim2Sim Compare 把所有策略放进同一个 MuJoCo 宿主进程，共用一份参考流与统一的机器人动力学模型。',
            'Each repository ships different reference preprocessing, initial joint velocities, PD gains, foot contact models, and observation conventions. Policy Sim2Sim Compare loads every ONNX adapter into one shared MuJoCo host with identical reference motion and dynamics so differences reflect policy behavior alone.',
          ),
        ],
        [
          t('统一适配器接口与受控扰动注入', 'Unified adapter boundary & controlled perturbations'),
          t(
            '新增策略只需在 compare/policies/ 下实现观测打包与动作解码，无需修改宿主仿真。支持在同一窗口并排观察，也可在无头模式按固定种子注入外力推击、观测噪声（realistic0 偏置/漂移/丢帧）、力矩延迟与摩擦变化，逐帧导出控制诊断 JSON。',
            'Adding a policy requires only an observation/action adapter under compare/policies/. The host supports both live side-by-side playback and headless seeded evaluation with push impulses, realistic0 IMU/encoder noise, command delay, and friction scaling.',
          ),
        ],
        [
          t('A5 深蹲搬箱三方同台实测结果', 'A5 Pick-Up Box three-way measurement'),
          t(
            '在 50 Hz 闭环下以同一段深蹲搬箱动作评测 60–245 帧核心动作窗口：三套策略均稳定站立无跌倒。自研 TCN v2.2 完整下蹲至 0.36 m（与参考 0.34 m 误差 2 cm），根部与关节误差均为最低；ProtoMotions 下蹲深度接近但起立相位略提前；SONIC v1.1 保持更高骨盆（0.45 m），视觉上可直观分辨高度差异。',
            'Over frames 60–245 of the A5 crouch-and-lift trajectory at 50 Hz, all three trackers remain balanced without falling. Ours TCN v2.2 reaches 0.36 m pelvis depth (within 2 cm of the 0.34 m reference) with the lowest root and joint error, ProtoMotions lifts slightly early, and SONIC v1.1 stays visibly higher at 0.45 m.',
          ),
        ],
      ],
      table: [
        [t('策略', 'Policy'), t('根部位置误差', 'Root Pos Err'), t('29 关节 RMSE', '29-DoF Joint RMSE'), t('最低骨盆高度', 'Min Pelvis Z')],
        [t('OURS · TCN v2.2', 'OURS · TCN v2.2'), '3.1 cm', '0.083 rad', '0.36 m'],
        ['ProtoMotions', '6.1 cm', '0.102 rad', '0.37 m'],
        ['SONIC v1.1', '9.2 cm', '0.140 rad', '0.45 m'],
      ],
      sources: [
        [t('在首页作品集 0:43 观看', 'Watch at 0:43 in showreel'), `${locale === 'zh' ? '/' : '/en/'}#showreel`],
      ],
    };
  }

  if (slug === 'inekf-estimator') {
    return {
      category: t('C++17 状态估计', 'C++17 state estimation'),
      title: 'InEKF State Estimation',
      lead: t(
        '面向 29 自由度 Unitree G1 的独立 C++17 李群不变扩展卡尔曼滤波器，融合机载 IMU 与双脚触地运动学实时解算基座速度与姿态。',
        'Standalone C++17 Lie-group Invariant Extended Kalman Filter for 29-DoF Unitree G1, fusing onboard IMU and foot-contact kinematics for real-time base velocity.',
      ),
      media: 'showreel/clips/inekf-estimator',
      poster: 'showreel/inekf-estimator.webp',
      caption: t(
        'G1 步态实时状态估计可视化：骨盆三轴坐标架、青色基座速度矢量箭头、左右足底触地光环与右下角实时速度/接触示波器。',
        'Real-time G1 estimation view showing pelvis 6-DoF triad, cyan base velocity vector, left/right stance contact discs, and live velocity/contact HUD.',
      ),
      sections: [
        [
          t('为什么全身 RL 部署绕不开独立状态估计？', 'Why closed-loop RL deployment needs an estimator'),
          t(
            '仿真训练阶段可以直接读取骨盆线速度真值，但真机部署只能依赖机载 IMU、关节编码器和足底接触状态。如果没有低漂移、低延迟的基座速度估计，全身跟踪策略在连续迈步与转向时会出现明显的步频偏移或重心前倾。',
            'Policies trained in simulation often read ground-truth pelvis linear velocity, whereas real hardware only exposes IMU, joint encoders, and stance contacts. A low-drift velocity estimator closes this gap cleanly without external mocap.',
          ),
        ],
        [
          t('右不变李群建模与 Pinocchio 正运动学融合', 'Right-invariant Lie-group filter + Pinocchio FK'),
          t(
            '滤波器在 SE_k(3) 矩阵李群上联合维护旋转、速度、位置与支撑脚世界坐标：预测步由 IMU 角速度与线加速度驱动，观测更新步通过 Pinocchio 实时计算支撑脚相对骨盆的位置与雅可比矩阵。得益于不变误差动力学，线性化雅可比与绝对状态解耦，在大角度转向时依然保持稳定收敛。',
            'State propagation evolves rotation, velocity, position, and stance-foot anchors on SE_k(3) driven by IMU rates and accelerations. Contact updates use Pinocchio forward kinematics and Jacobians; the invariant error dynamics keep Jacobians independent of absolute yaw/position.',
          ),
        ],
        [
          t('工程封装与独立回归验证', 'Standalone C++17 package & verification'),
          t(
            '以独立 CMake / C++17 工程封装，不绑定特定仿真器或通信中间件；支持离线回放步态轨迹与在线接入控制运行时，逐帧输出机体坐标系速度（vx / vy / vz）和左右脚支撑状态，便于直接喂给下游 50 Hz 策略观测。',
            'Packaged as a standalone C++17 / CMake library decoupled from simulator or middleware code. Supports both offline gait replay diagnostics and live 50 Hz policy observation streaming.',
          ),
        ],
      ],
      table: [
        [t('维度', 'Component'), t('实现规格', 'Specification')],
        [t('数学模型', 'Formulation'), 'Right-Invariant EKF on SE_k(3)'],
        [t('运动学后端', 'Kinematics'), 'Pinocchio C++17 (29-DoF Unitree G1)'],
        [t('融合传感器', 'Sensors'), 'Onboard IMU + Joint Encoders + L/R Foot Contact'],
        [t('实时输出', 'Output'), t('机体基座速度 vx/vy/vz · 姿态 · 双脚支撑状态', 'Body-frame vx/vy/vz · attitude · stance flags')],
      ],
      sources: [
        [t('在首页作品集 1:00 观看', 'Watch at 1:00 in showreel'), `${locale === 'zh' ? '/' : '/en/'}#showreel`],
      ],
    };
  }

  if (slug === 'causal-motion-retargeting') {
    return {
      category: t('因果动作重定向', 'Causal motion retargeting'),
      title: 'Causal Motion Retargeting',
      lead: t(
        '从人体运动历史预测全身参考，再把同一条参考映射到 G1 和 H2。预测器学习动作怎样延续，几何求解器负责适应两副不同的身体。',
        'Forecast a whole-body reference from human motion history, then fit that reference to G1 and H2. The predictor learns how motion continues; the geometry solver accounts for each robot’s proportions.',
      ),
      media: 'showreel/clips/causal-retarget',
      poster: 'showreel/causal-soma.webp',
      caption: t(
        '左：原始人体骨架（SOMA BVH / SMPL-X）。中：Unitree G1（29 DoF）。右：Unitree H2（31 DoF）。仅凭最近 9 帧历史滚动预测 300 ms，零离线未来帧。',
        'Left: human input skeleton (SOMA BVH / SMPL-X). Center: Unitree G1 (29-DoF). Right: Unitree H2 (31-DoF). 9-frame causal horizon predicting 300 ms with zero future frames.',
      ),
      sections: [
        [
          t('把不同骨架变成同一种观测', 'A shared observation across skeletons'),
          t(
            'SOMA、Noitom 和 SMPL-X 各自保留原始骨架用于回放。模型读取 17 个有身体含义的位置，每个位置包含相对骨盆的坐标、两条朝向轴和可见标记。Noitom 这段的两个趾端缺失，用标记区分缺测与零位移。每帧转到人体朝向坐标系，并加入根部高度和速度。',
            'The adapters preserve each native skeleton for playback and map observations to 17 anatomical landmarks. Each carries pelvis-relative position, two orientation axes and a visibility flag. The two missing toe landmarks in the Noitom take are masked. Each frame is expressed in the person’s heading frame and augmented with root height and velocity.',
          ),
        ],
        [
          t('九帧历史如何变成一段预测', 'From nine frames to a short forecast'),
          t(
            'V05 先根据已观测关节的抖动幅度做平滑，再把每帧的 174 个输入量编码成 96 维特征。最近三帧分别保留，较早六帧分两组取平均。多层感知机把这五组特征、骨架来源和机器人状态一起解码，预测三个 36 维关键点，对应根部平移、旋转和 30 个关节分量。沿时间插值得到未来 15 拍，也就是 300 毫秒的参考。',
            'V05 estimates jitter from visible joints, smooths the observations and encodes 174 inputs per frame into 96 features. It keeps the latest three frames separately and averages the earlier six in two groups. An MLP combines those features with a source embedding and robot state to predict three 36-component knots for root translation, rotation and 30 joints. Temporal interpolation gives 15 reference steps over 300 ms.',
          ),
        ],
        [
          t('训练怎样约束手和脚', 'Training for reach and support'),
          t(
            '连续动作训练让模型把自己的预测回馈为机器人状态。通过可微正运动学，训练可以直接比较手腕相对躯干走过的轨迹，并按臂长归一化。对完整观测到的单脚支撑区间，另行惩罚支撑脚的移动。两项约束分别关注手势是否保真、脚落地后是否滑动。展示使用该训练的第 2 轮权重。',
            'During training the model feeds its own predictions back as robot state. Differentiable forward kinematics allows a loss on wrist travel relative to the torso, normalized by arm length. A separate loss penalizes foot motion through fully observed stance bouts for each foot. These objectives target gesture fidelity and support-foot sliding. The film uses the epoch-two checkpoint.',
          ),
        ],
        [
          t('一份预测，两副机身', 'One forecast, two robot bodies'),
          t(
            '回放从记录中的机器人状态初始化，略去最初 25 拍。随后每 20 毫秒采纳预测的第一步，用更新的状态和新观测重新预测。对每一步，G1 与 H2 各自从上一姿态出发，用三次阻尼最小二乘迭代拟合上下肢方向、躯干和足部朝向，同时限制关节角。根部位移按腿长缩放，最后对齐脚底离地高度。两台机器人独立求解，无需各训练一个预测器。',
            'Playback initializes from recorded robot state and omits the first 25 ticks. Every 20 ms it takes the first predicted step and replans using updated state and a new observation. Each robot starts at its own previous pose and runs three damped least-squares iterations to fit limb directions and torso and foot orientations within joint limits. Root displacement scales with leg length, followed by sole-clearance alignment.',
          ),
        ],
        [
          t('换机身后保留了多少动作形状？', 'How closely did each robot preserve the motion?'),
          t(
            '下表分别比较两台机器人与源预测的肢段方向，单位为度。双臂取左右上臂和前臂的平均，双腿取左右大腿和小腿的平均，再对片段时间取平均。视频展示运动学参考；平衡、足底滑移和控制器执行误差仍需在闭环中测量。',
            'The table compares each robot’s limb directions against the source prediction in degrees. Values average both sides and both segments of each limb over the clip. The film shows kinematic references. Balance, foot slip and controller tracking require closed-loop measurement.',
          ),
        ],
      ],
      table: [
        [t('输入', 'Input'), t('G1 臂 / 腿', 'G1 arm / leg'), t('H2 臂 / 腿', 'H2 arm / leg')],
        ['SOMA', '0.06° / 0.97°', '0.08° / 0.59°'],
        ['Noitom', '0.05° / 1.06°', '0.11° / 0.77°'],
        ['SMPL-X', '0.04° / 0.40°', '0.05° / 0.20°'],
      ],
      sources: [[t('查看原始长版 MP4', 'Play full original MP4'), '/media/causal-g1-h2.mp4']],
    };
  }

  if (slug === 'h2-anybody') {
    return {
      category: t('五点稀疏世界模型', 'Sparse 5-point world model'),
      title: 'H2 AnyBody',
      lead: t(
        '只给骨盆、双手和双脚的轨迹，机器人如何把五个目标连成一个动作？',
        'How does H2 turn five trajectories for its pelvis, hands and feet into one coordinated motion?',
      ),
      media: 'showreel/clips/world-fivepoint',
      poster: 'showreel/world-fivepoint.webp',
      caption: t(
        '琥珀色圆环为五个稀疏空间目标（骨盆、双手、双脚），青色球体为策略实际到达位置；展示站立饮水与倒退行走两段 31-DoF H2 闭环回放。',
        'Amber rings mark the 5 sparse targets (pelvis, hands, feet) and cyan spheres show executed positions across standing drink and backward walk on 31-DoF H2.',
      ),
      sections: [
        [
          t('从完整参考学到五点输入', 'Learning to act from five targets'),
          t(
            '先让策略模仿 GMT 和 SONIC 教师，把完整参考动作变成关节指令。第二阶段只给学生五点目标和自身运动历史；学生自己走，教师在它走到的位置给出动作。保留的 160k 学生可以直接控制关节。',
            'A full-reference policy first imitates GMT and SONIC. The next student receives five target histories and its own motion history. It acts, then receives teacher labels at the states it reaches. The retained 160k student controls the joints directly.',
          ),
        ],
        [
          t('世界模型怎样参与修正', 'Learning a correction through predicted motion'),
          t(
            '第二阶段用世界模型补充短时训练轨迹。第三阶段保留学生的基础动作，让可微世界模型预测加上小幅关节修正后，未来几步的手脚会落在哪里。跟踪误差沿预测轨迹反向传播，学到的修正再放回 MuJoCo 检验。',
            'Short model rollouts supplement the second stage. In the third stage, a differentiable world model predicts where the limbs will land after a small correction to the student’s action. Tracking error propagates back through those predicted steps. MuJoCo replays test the resulting controller.',
          ),
        ],
        [
          t('同一起点，哪些动作受益？', 'Which motions benefited at the same start?'),
          t(
            '13 条动作分别回放两种策略。表中为三个对照片段，每个数是三秒内五个目标三维距离的平均值。饮水改善最大，直行几乎持平，跑步机上误差反而增加。',
            'Both policies replayed 13 motions. These three comparisons report the mean 3D distance across five targets over three seconds. Drinking improved, straight walking barely changed, and treadmill error increased.',
          ),
        ],
      ],
      table: [
        [t('动作', 'Motion'), 'Stage 2 · 160k', 'Stage 3 · 12k'],
        [t('站立饮水', 'Standing drink'), '21.8 cm', '7.1 cm'],
        [t('直行', 'Straight walk'), '23.8 cm', '23.7 cm'],
        [t('跑步机', 'Treadmill'), '60.8 cm', '79.1 cm'],
      ],
      sources: [[t('实验记录与回放命令', 'Experiment and replay instructions'), 'https://github.com/xyodfish/h2-anybody']],
    };
  }

  if (slug === 'h2-metatron') {
    return {
      category: t('五点稀疏目标控制', 'Sparse 5-point control'),
      title: 'H2 Metatron',
      lead: t(
        '从起步时的骨盆位置出发，给 H2 五个空间目标，观察它能伸多远、走几步。',
        'Starting at its initial pelvis position, H2 receives five spatial targets. How well can it reach and walk?',
      ),
      media: 'h2-metatron-showcase',
      poster: 'h2-metatron-showcase.jpg',
      caption: t(
        '同一个 9k 学生的十段精选回放。左侧是仿真动作，右侧叠加全身参考和五点轨迹。每段下方显示五点平均误差。',
        'Ten selected clips from the same 9k student. Simulated motion is on the left. Reference pose and five target traces are on the right, with mean error below.',
      ),
      sections: [
        [
          t('没有外部根定位，怎样纠偏？', 'Tracking without external root localization'),
          t(
            '所有目标都相对初始骨盆定义。学生从关节读数、IMU 和支撑脚估计当前位置。训练时，H2 SuperMimic 教师在学生实际到达的状态给出动作标签，覆盖起步走偏后的纠正和站立伸手。',
            'Targets use the initial pelvis frame. The student estimates its current state from joint readings, the IMU and the supporting foot. H2 SuperMimic labels actions at states reached by the student, including drift after a walking start and standing reaches.',
          ),
        ],
        [
          t('用世界模型节省多少采样时间？', 'How much throughput did model rollouts add?'),
          t(
            'P4 在 RTX 4090 上对齐训练配置，每次从真实 MJLab 状态出发，最多预测四步。相对已编译的同配置，吞吐从每秒 2,890 提高到 3,212 条样本，约增加 11%。独立测量中，四步时 14 个刚体的位置误差为 1.17 厘米。',
            'In P4, each model rollout started from an MJLab state and predicted up to four steps. On an RTX 4090, throughput rose from 2,890 to 3,212 transitions/s against the same compiled setup, about 11%. An independent measurement found 1.17 cm of body-position error across 14 bodies at step four.',
          ),
        ],
        [
          t('最终控制器能走多远？', 'How far did the final student walk?'),
          t(
            '最终 P5 使用真实 MJLab 采样。标准评估每例最多三秒，按完成数保留 9k 权重。四个站立伸手目标都完成了，六条留出直行只完成一条。展示片允许位置误差变大后继续播放，表内评估沿用标准终止条件。',
            'The final P5 run sampled in MJLab. Standard evaluations allowed three seconds per case and selected the 9k checkpoint by completions. It completed all four standing reaches and one of six held-out straight walks. The showcase allows positional drift to continue; the table uses standard termination.',
          ),
        ],
      ],
      table: [
        [t('走满三秒', 'Completed three seconds'), t('教师', 'Teacher'), t('五点学生 · 9k', 'Five-target student · 9k')],
        [t('固定全集', 'Fixed set'), '11 / 16', '7 / 16'],
        [t('其中站立伸手', 'Standing reaches'), '4 / 4', '4 / 4'],
        [t('其中留出直行', 'Held-out straight walks'), '4 / 6', '1 / 6'],
      ],
      sources: [
        [t('世界模型测速', 'World-model benchmark'), 'https://github.com/xyodfish/h2-metatron/blob/main/docs/P4_ACCELERATION_ZH.md'],
        [t('最终评估', 'Final evaluation'), 'https://github.com/xyodfish/h2-metatron/blob/main/docs/FINAL_RESULTS_ZH.md'],
      ],
    };
  }

  return {
    category: t('重定向工作台', 'Retargeting workbench'),
    title: 'MotionBridge',
    lead: t(
      '从一段人体动作到可回放的机器人轨迹，在同一个 C++ 原生工作台里完成逐帧接触审计与批量重定向。',
      'Turn a human motion into a replayable robot trajectory with frame-by-frame stance contact inspection in one native C++ desktop workspace.',
    ),
    media: 'showreel/clips/motionbridge',
    poster: 'showreel/motionbridge.webp',
    caption: t(
      'MotionBridge SOMA 接触约束步态实时求解与双脚支撑时序审计。',
      'MotionBridge SOMA contact-constrained gait streaming with frame-by-frame stance contact inspection.',
    ),
    sections: [
      [
        t('重定向时就能看到结果', 'See the motion as it is solved'),
        t(
          '在左侧选择人体输入、目标机器人和求解方法。流式方法每解出一帧就送到中央 MuJoCo 舞台，能边算边看落脚和摆臂。也可把已有 G1 轨迹迁移到 H2。',
          'Choose the input, target robot and solver on the left. Streaming solvers send each frame to the central MuJoCo stage as it becomes available, so foot placement and arm swing are visible during the solve. Existing G1 motion can also be transferred to H2.',
        ),
      ],
      [
        t('停在有问题的那一步', 'Inspect the step that looks wrong'),
        t(
          '拖动时间轴定位片段，用上一帧和下一帧检查脚落地的瞬间。Puppet 的 Pico 录制可以直接拖进窗口看 24 关节人体骨架；对应的机器人轨迹也能在工作台里打开复核。',
          'Scrub the timeline and step forward or backward to inspect the instant a foot lands. Drop a Puppet Pico recording into the window to inspect its 24-joint skeleton, then open the corresponding robot trajectory for review.',
        ),
      ],
      [
        t('把一条动作的设置用到整批数据', 'Apply the same setup to a motion library'),
        t(
          '批量页支持递归处理和断点续跑。重新运行时会跳过已验证的输出。任务日志记录处理过程，便于定位需要重跑的片段。',
          'The batch panel processes directories recursively and resumes interrupted jobs. A rerun skips verified outputs. The task log helps locate clips that need another pass.',
        ),
      ],
    ],
    table: [],
    sources: [[t('查看原生桌面录屏', 'Watch desktop UI recording'), '/media/motionbridge-desktop.mp4']],
  };
}
