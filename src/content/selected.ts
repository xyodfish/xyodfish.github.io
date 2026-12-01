import type { Locale } from './site';

export function selectedProjects(locale: Locale) {
  const t = (zh: string, en: string) => locale === 'zh' ? zh : en;
  return [
    {
      slug: 'causal-motion-retargeting', name: 'Causal Retargeting', task: t('动作预测', 'Motion prediction'),
      media: 'causal-g1-h2.mp4', poster: 'causal-g1-h2.webp',
      title: t('同一段人体运动，两副机器人机身', 'One human motion, two robot bodies'),
      note: t('左侧是人体观测，中间是 G1，右侧是 H2。预测器给出下一拍参考，再按各自的肢体比例求解机器人姿态。','Human observations are on the left, G1 in the middle and H2 on the right. A shared predictor forecasts the next reference, then each robot fits it to its own proportions.'),
      role: t('我主导了这个项目，从因果动作预测到跨机身重定向。','I led the project, from causal motion prediction through cross-robot retargeting.'),
      result: t('三种输入骨架在 G1、H2 上完成运动学回放。肢段方向误差衡量姿态形状，闭环平衡仍待验证。','Three input skeletons were replayed on G1 and H2. Limb-direction error measures pose shape. Closed-loop balance remains untested.'),
    },
    {
      slug: 'h2-anybody', name: 'H2 AnyBody', task: t('五点控制', 'Five-target control'),
      media: 'h2-anybody-showcase.mp4', poster: 'h2-anybody-showcase.jpg',
      title: t('给五个目标，H2 如何协调整个身体？','How does H2 coordinate its body from five targets?'),
      note: t('输入是骨盆、双手和双脚的目标。左侧看仿真动作，右侧比较紫色参考姿态、红色目标和青色实际位置。','The inputs are pelvis, hand and foot targets. Watch the simulation on the left. On the right, compare the purple reference, red targets and cyan actual positions.'),
      role: t('在 H2 的 AnyBody 适配中，我设计了用于训练的世界模型。','I designed the world model used for training in the H2 adaptation of AnyBody.'),
      result: t('三秒仿真对照中，残差修正改善了站立饮水；直行几乎持平，跑步机片段误差增大。','In three-second simulation replays, the residual correction improved a standing drink. Straight walking barely changed and treadmill error increased.'),
    },
    {
      slug: 'motionbridge', name: 'MotionBridge', task: t('工程工作台', 'Desktop tooling'),
      media: 'motionbridge-bvh-g1.mp4', poster: 'motionbridge-bvh-g1.webp',
      title: t('把人体动作变成可逐帧检查的轨迹','Inspect a retargeted motion frame by frame'),
      note: t('输入 SOMA BVH 直行片段，在桌面工作台求解 G1 关节轨迹。中央回放动作，右侧时间轴定位落脚帧。','A SOMA BVH walk is retargeted to G1 in the desktop workspace. The viewport replays the motion and the timeline identifies each footfall.'),
      role: t('我主导了 MotionBridge 工作台，将输入适配、求解器和轨迹复核整合到一个桌面工具。','I led MotionBridge, bringing input adapters, solvers and trajectory inspection into one desktop tool.'),
      result: t('原生工作台实录展示了 SOMA 输入到 G1 回放的流程。GMR、UMR、SOMA 是工作台接入的求解方法。','A native desktop recording shows SOMA input through G1 playback. GMR, UMR and SOMA are solver methods integrated into the workspace.'),
    },
  ];
}
