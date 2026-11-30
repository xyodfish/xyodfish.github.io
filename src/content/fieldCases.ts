import type { Locale } from './site';

export const fieldSlugs = ['h2-anybody', 'h2-metatron', 'motionbridge', 'causal-motion-retargeting'] as const;
export type FieldSlug = typeof fieldSlugs[number];

export function fieldCase(slug: FieldSlug, locale: Locale) {
  const t = (zh: string, en: string) => locale === 'zh' ? zh : en;
  if (slug === 'causal-motion-retargeting') {
    return {
      title: 'Causal Motion Retargeting',
      lead: t('同一个人体动作预测模型，换到不同臂长、腿长的 H2 上，还能保留多少动作形状？', 'How much of a predicted motion survives a change in arm and leg proportions?'),
      media: 'h2-causal-transfer', poster: 'h2-causal-transfer.webp',
      caption: t('H2 运动学回放，按原速依次播放弧线行走、向上伸手和舞步。每段跟随骨盆移动镜头，地面方格提供位移参照。', 'H2 kinematic replay at real speed. A curved walk, an upward reach and a dance play in sequence. The camera follows the pelvis while the floor grid shows displacement.'),
      sections: [
        [t('从人体历史到机器人参考', 'From human motion history to robot reference'), t('原项目用最近半秒的人体动作和机器人状态预测未来 300 毫秒的参考姿态。本次复用了 V05 已导出的三条开发集预测，跳过原有暖机帧。迁移过程沿用冻结的预测结果，无需用 H2 动作重新训练。', 'The predictor uses half a second of human motion and the robot state to forecast a 300 ms reference. This transfer reuses three archived V05 development-set predictions after warm-up, with no H2 retraining.')],
        [t('按 H2 的身体比例重建动作', 'Rebuilding motion for H2’s proportions'), t('每一帧提取上臂、前臂、大腿和小腿的方向，以及躯干和双脚朝向。求解器从上一帧的 H2 姿态出发，在关节限位内拟合这些目标。根部位移按腿长缩放，脚底相对地面的高度也随之对齐。', 'Each frame supplies upper-arm, forearm, thigh and shin directions, plus torso and foot orientations. The solver starts from the previous H2 pose and fits those targets within joint limits. Root travel scales with leg length, and sole clearance is matched at the same scale.')],
        [t('迁移保留了什么？', 'What did the transfer preserve?'), t('下表比较源模型预测与 H2 回放的肢段方向。每项对左右侧、两段骨骼和所有帧取平均。1,131 帧均在 H2 关节限位内。这次只评估了参考姿态的几何迁移；足底滑移、动力学平衡和控制器跟踪仍待单独测量。', 'The table measures segment angles between the source prediction and H2, averaged over both sides, both segments and every frame. All 1,131 frames stayed within H2 joint limits. Foot slip, dynamic balance and closed-loop tracking remain open measurements.')],
      ],
      table: [[t('动作','Motion'),t('双臂方向误差','Arm direction error'),t('双腿方向误差','Leg direction error')],[t('弧线行走','Arc walk'),'0.08°','0.59°'],[t('向上伸手','Upward reach'),'0.09°','0.32°'],[t('舞步','Dance'),'0.14°','0.33°']],
      sources: [],
    };
  }

  if (slug === 'h2-anybody') {
    return {
      title: 'H2 AnyBody',
      lead: t('只给骨盆、双手和双脚的轨迹，机器人如何把五个目标连成一个动作？', 'How does H2 turn five trajectories for its pelvis, hands and feet into one coordinated motion?'),
      media: 'h2-anybody-showcase', poster: 'h2-anybody-showcase.jpg',
      caption: t('左侧看动作，右侧用紫色鬼影对照全身参考。红线是目标，青线是实际位置。六段均为原速，每段三秒。', 'Watch the motion on the left. On the right, the purple ghost shows the reference pose, red traces the targets and cyan traces the measured positions. Six three-second clips play at real speed.'),
      sections: [
        [t('从完整参考学到五点输入', 'Learning to act from five targets'), t('先让策略模仿 GMT 和 SONIC 教师，把完整参考动作变成关节指令。第二阶段只给学生五点目标和自身运动历史；学生自己走，教师在它走到的位置给出动作。保留的 160k 学生可以直接控制关节。', 'A full-reference policy first imitates GMT and SONIC. The next student receives five target histories and its own motion history. It acts, then receives teacher labels at the states it reaches. The retained 160k student controls the joints directly.')],
        [t('世界模型怎样参与修正', 'Learning a correction through predicted motion'), t('第二阶段用世界模型补充短时训练轨迹。第三阶段保留学生的基础动作，让可微世界模型预测加上小幅关节修正后，未来几步的手脚会落在哪里。跟踪误差沿预测轨迹反向传播，学到的修正再放回 MuJoCo 检验。', 'Short model rollouts supplement the second stage. In the third stage, a differentiable world model predicts where the limbs will land after a small correction to the student’s action. Tracking error propagates back through those predicted steps. MuJoCo replays test the resulting controller.')],
        [t('同一起点，哪些动作受益？', 'Which motions benefited at the same start?'), t('13 条动作分别回放两种策略。表中为三个对照片段，每个数是三秒内五个目标三维距离的平均值。饮水改善最大，直行几乎持平，跑步机上误差反而增加。视频另选六段，并标明每段使用的策略。', 'Both policies replayed 13 motions. These three comparisons report the mean 3D distance across five targets over three seconds. Drinking improved, straight walking barely changed, and treadmill error increased. The film selects six clips and identifies their policies.')],
      ],
      table: [[t('动作','Motion'),'Stage 2 · 160k','Stage 3 · 12k'],[t('站立饮水','Standing drink'),'21.8 cm','7.1 cm'],[t('直行','Straight walk'),'23.8 cm','23.7 cm'],[t('跑步机','Treadmill'),'60.8 cm','79.1 cm']],
      sources: [[t('实验记录与回放命令','Experiment and replay instructions'),'https://github.com/xyodfish/h2-anybody']],
    };
  }

  if (slug === 'h2-metatron') {
    return {
      title: 'H2 Metatron', lead: t('从起步时的骨盆位置出发，给 H2 五个空间目标，观察它能伸多远、走几步。', 'Starting at its initial pelvis position, H2 receives five spatial targets. How well can it reach and walk?'),
      media: 'h2-metatron-showcase', poster: 'h2-metatron-showcase.jpg',
      caption: t('同一个 9k 学生的十段精选回放。左侧是仿真动作，右侧叠加全身参考和五点轨迹。每段下方显示五点平均误差。', 'Ten selected clips from the same 9k student. Simulated motion is on the left. Reference pose and five target traces are on the right, with mean error below.'),
      sections: [
        [t('没有外部根定位，怎样纠偏？','Tracking without external root localization'), t('所有目标都相对初始骨盆定义。学生从关节读数、IMU 和支撑脚估计当前位置。训练时，H2 SuperMimic 教师在学生实际到达的状态给出动作标签，覆盖起步走偏后的纠正和站立伸手。', 'Targets use the initial pelvis frame. The student estimates its current state from joint readings, the IMU and the supporting foot. H2 SuperMimic labels actions at states reached by the student, including drift after a walking start and standing reaches.')],
        [t('用世界模型节省多少采样时间？','How much throughput did model rollouts add?'), t('P4 在 RTX 4090 上对齐训练配置，每次从真实 MJLab 状态出发，最多预测四步。相对已编译的同配置，吞吐从每秒 2,890 提高到 3,212 条样本，约增加 11%。独立测量中，四步时 14 个刚体的位置误差为 1.17 厘米。', 'In P4, each model rollout started from an MJLab state and predicted up to four steps. On an RTX 4090, throughput rose from 2,890 to 3,212 transitions/s against the same compiled setup, about 11%. An independent measurement found 1.17 cm of body-position error across 14 bodies at step four.')],
        [t('最终控制器能走多远？','How far did the final student walk?'), t('最终 P5 使用真实 MJLab 采样。标准评估每例最多三秒，按完成数保留 9k 权重。四个站立伸手目标都完成了，六条留出直行只完成一条。展示片允许位置误差变大后继续播放，表内评估沿用标准终止条件。', 'The final P5 run sampled in MJLab. Standard evaluations allowed three seconds per case and selected the 9k checkpoint by completions. It completed all four standing reaches and one of six held-out straight walks. The showcase allows positional drift to continue; the table uses standard termination.')],
      ],
      table: [[t('走满三秒','Completed three seconds'),t('教师','Teacher'),t('五点学生 · 9k','Five-target student · 9k')],[t('固定全集','Fixed set'),'11 / 16','7 / 16'],[t('其中站立伸手','Standing reaches'),'4 / 4','4 / 4'],[t('其中留出直行','Held-out straight walks'),'4 / 6','1 / 6']],
      sources: [[t('世界模型测速','World-model benchmark'),'https://github.com/xyodfish/h2-metatron/blob/main/docs/P4_ACCELERATION_ZH.md'],[t('最终评估','Final evaluation'),'https://github.com/xyodfish/h2-metatron/blob/main/docs/FINAL_RESULTS_ZH.md']],
    };
  }

  return {
    title: 'MotionBridge', lead: t('从一段人体动作到可回放的机器人轨迹，在同一个桌面工作台里完成。', 'Turn a human motion into a replayable robot trajectory in one desktop workspace.'),
    media: 'motionbridge-desktop', poster: 'motionbridge-desktop.webp',
    caption: t('原生工作台实录。中央舞台回放 G1 行走轨迹，右侧时间轴显示当前帧和播放时间。', 'Native desktop recording of G1 walking. The timeline to the right of the stage shows the current frame and playback time.'),
    sections: [
      [t('重定向时就能看到结果','See the motion as it is solved'), t('在左侧选择人体输入、目标机器人和求解方法。流式方法每解出一帧就送到中央 MuJoCo 舞台，能边算边看落脚和摆臂。也可把已有 G1 轨迹迁移到 H2。', 'Choose the input, target robot and solver on the left. Streaming solvers send each frame to the central MuJoCo stage as it becomes available, so foot placement and arm swing are visible during the solve. Existing G1 motion can also be transferred to H2.')],
      [t('停在有问题的那一步','Inspect the step that looks wrong'), t('拖动时间轴定位片段，用上一帧和下一帧检查脚落地的瞬间。Puppet 的 Pico 录制可以直接拖进窗口看 24 关节人体骨架；对应的机器人轨迹也能在工作台里打开复核。', 'Scrub the timeline and step forward or backward to inspect the instant a foot lands. Drop a Puppet Pico recording into the window to inspect its 24-joint skeleton, then open the corresponding robot trajectory for review.')],
      [t('把一条动作的设置用到整批数据','Apply the same setup to a motion library'), t('批量页支持递归处理和断点续跑。重新运行时会跳过已验证的输出。任务日志记录处理过程，便于定位需要重跑的片段。', 'The batch panel processes directories recursively and resumes interrupted jobs. A rerun skips verified outputs. The task log helps locate clips that need another pass.')],
    ], table: [], sources: [],
  };
}
