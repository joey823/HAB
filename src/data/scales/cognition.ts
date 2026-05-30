import { ScaleDefinition, sumScore } from './types';

const dbasOptions = [
  { label: '极不赞同 / 完全不符合', value: 0 },
  { label: '不太赞同', value: 1 },
  { label: '比较赞同', value: 2 },
  { label: '非常赞同 / 完全符合', value: 3 }
];

export const cognitionScales: Record<string, ScaleDefinition> = {
  dbas: {
    id: 'dbas', category: 'cognition', isImplemented: true, itemCount: '16项',
    title: '睡眠功能失调信念与态度量表 (DBAS-16)', shortTitle: 'DBAS-16',
    description: '评估错误睡眠认知',
    remarks: 'CBT-I研究核心工具，用于捕捉对睡眠的不合理预期与焦虑。',
    questions: [
      { id: 'q1', text: '1. 我需要8小时睡眠才能在第二天感觉精力充沛，发挥正常。', options: dbasOptions },
      { id: 'q2', text: '2. 当我某天晚上没睡好时，我需要第二天补觉（比如午睡或早睡）。', options: dbasOptions },
      { id: 'q3', text: '3. 因为我变得更老了，所以我需要更多的睡眠。', options: dbasOptions },
      { id: 'q4', text: '4. 慢性失眠会严重影响我的身体健康。', options: dbasOptions },
      { id: 'q5', text: '5. 我担心我会失去控制我睡眠的能力。', options: dbasOptions },
      { id: 'q6', text: '6. 如果某天只睡了短短几个小时，我必定无法应对第二天的任何工作。', options: dbasOptions },
      { id: 'q7', text: '7. 当我在半夜醒来，我常常感到害怕，担心再也睡不着。', options: dbasOptions },
      { id: 'q8', text: '8. 如果我不服药（处方药或褪黑素等），我可能永远无法有一个好睡眠。', options: dbasOptions },
      { id: 'q9', text: '9. 当我有一晚没睡好，我的心情就会受到毁灭性的影响。', options: dbasOptions },
      { id: 'q10', text: '10. 我相信失眠是我生活中一切糟糕事情的原因。', options: dbasOptions },
      { id: 'q11', text: '11. 为了让我进入睡眠状态，我必须在睡前尝试非常努力地去"睡觉"。', options: dbasOptions },
      { id: 'q12', text: '12. 我白天感觉疲乏无力总是因为昨晚没睡好。', options: dbasOptions },
      { id: 'q13', text: '13. 我觉得失眠正在摧毁我享受生活的能力。', options: dbasOptions },
      { id: 'q14', text: '14. 当我在床上躺了很久没睡着，我不能起床，必须继续躺着直到睡着。', options: dbasOptions },
      { id: 'q15', text: '15. 想要治好失眠，靠我自己是不可能的，必须完全依赖医疗干预。', options: dbasOptions },
      { id: 'q16', text: '16. 我经常反复地、灾难化地思考关于"我今晚可能又睡不着"这件事。', options: dbasOptions }
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score < 12) return { severity: '合理的睡眠期望', description: '您拥有相对健康的睡眠信念。', color: 'text-green-600' };
      if (score < 24) return { severity: '部分信念失调', description: '您对失眠存在一定的焦虑和误解，可能加剧睡眠压力。', color: 'text-yellow-600' };
      return { severity: '严重失调的睡眠信念', description: '存在强烈的焦虑预期和错误认知（常导致心理性失眠），高度建议认知行为疗法（CBT-I）。', color: 'text-red-600' };
    }
  },
  fss: {
    id: 'fss', category: 'cognition', isImplemented: true, itemCount: '9项',
    title: '疲劳严重程度量表 (FSS)', shortTitle: 'FSS',
    description: '评估疲劳（非嗜睡）严重程度',
    remarks: '用于评估独立于"嗜睡"之外的"疲乏"困扰。以衡量疲劳对生活和动机的阻碍。',
    questions: [
      { id: 'q1', text: '1. 我的动机降低了。', options: dbasOptions },
      { id: 'q2', text: '2. 运动会使我感觉更疲劳。', options: dbasOptions },
      { id: 'q3', text: '3. 我很容易感到疲劳。', options: dbasOptions },
      { id: 'q4', text: '4. 疲劳影响了我的身体功能（如做体力活受到限制）。', options: dbasOptions },
      { id: 'q5', text: '5. 疲劳频繁地给我造成麻烦。', options: dbasOptions },
      { id: 'q6', text: '6. 疲劳阻碍了我的持续性身体运动。', options: dbasOptions },
      { id: 'q7', text: '7. 疲劳影响了执行职责和责任的能力。', options: dbasOptions },
      { id: 'q8', text: '8. 疲劳是我身上三种最具致残性/困扰性的症状之一。', options: dbasOptions },
      { id: 'q9', text: '9. 疲劳干扰了我的工作、家庭或社交生活。', options: dbasOptions }
    ],
    calculateScore: sumScore,
    interpretScore: (s) => {
      if (s < 10) return { severity: '无明显疲劳', description: '精力良好。', color: 'text-green-600' };
      if (s < 18) return { severity: '轻度至中度疲劳', description: '有一定的疲劳感，但处于可控范围。', color: 'text-yellow-600' };
      return { severity: '重度疲劳', description: '显著疲劳感，严重影响生活功能，需排查内分泌或其他器质性原因。', color: 'text-red-500' };
    }
  },
  hads: {
    id: 'hads', category: 'cognition', isImplemented: true, itemCount: '14项',
    title: '医院焦虑抑郁量表 (HADS)', shortTitle: 'HADS',
    description: '筛查焦虑抑郁（各7项）',
    remarks: '经典科室筛查。过去一周的情况。',
    questions: [
      { id: 'q1', text: '1. (焦虑) 我感到紧张或处于紧急状态中', options: [{label:'大部分时间',value:3},{label:'很多时间',value:2},{label:'有时偶尔',value:1},{label:'完全没有',value:0}] },
      { id: 'q2', text: '2. (抑郁) 我依然享受以前感兴趣的事物', options: [{label:'和以前一样',value:0},{label:'不太多',value:1},{label:'只有一点点',value:2},{label:'几乎没有',value:3}] },
      { id: 'q3', text: '3. (焦虑) 我对某些事情感到一种害怕的预感，好像会有可怕的事情发生', options: [{label:'很肯定且很严重',value:3},{label:'有但不太严重',value:2},{label:'有一点点但是不担心',value:1},{label:'完全没有',value:0}] },
      { id: 'q4', text: '4. (抑郁) 我能看到事物好的一面', options: [{label:'和以前一样多',value:0},{label:'并没有以前那么多',value:1},{label:'现在很少看到了',value:2},{label:'完全没有',value:3}] },
      { id: 'q5', text: '5. (焦虑) 遇到烦恼的事就会脑子里乱糟的想', options: [{label:'很多时间',value:3},{label:'经常的',value:2},{label:'偶尔的，有时',value:1},{label:'只有极少时间',value:0}] },
      { id: 'q6', text: '6. (抑郁) 感到高兴和愉快', options: [{label:'总是',value:0},{label:'多数时间',value:1},{label:'有时候',value:2},{label:'根本没有',value:3}] },
      { id: 'q7', text: '7. (焦虑) 我能安坐并感觉放松', options: [{label:'总是',value:0},{label:'大多数时候',value:1},{label:'偶尔',value:2},{label:'根本没有',value:3}] },
      { id: 'q8', text: '8. (抑郁) 感觉慢条斯理，提不起劲', options: [{label:'几乎所有时间',value:3},{label:'非常经常',value:2},{label:'有时',value:1},{label:'完全没有',value:0}] },
      { id: 'q9', text: '9. (焦虑) 感到一种似有惊恐，坐立不安的感觉', options: [{label:'很非常经常',value:3},{label:'相当经常',value:2},{label:'不是经常的',value:1},{label:'完全没有',value:0}] },
      { id: 'q10', text: '10. (抑郁) 我不再注意自己的外表', options: [{label:'确实是这样了',value:3},{label:'我不像以前那么注意',value:2},{label:'我可能没以前注意',value:1},{label:'我和以前同样关心关注',value:0}] },
      { id: 'q11', text: '11. (焦虑) 我感到焦躁不宁，感觉像要动起来', options: [{label:'真的经常',value:3},{label:'比较多',value:2},{label:'不是很多',value:1},{label:'完全没有',value:0}] },
      { id: 'q12', text: '12. (抑郁) 我对接下来的事情充满期待', options: [{label:'和以前一样期待',value:0},{label:'似乎有些不及以前',value:1},{label:'似乎比以前少的多',value:2},{label:'一点也没期望',value:3}] },
      { id: 'q13', text: '13. (焦虑) 会突然感到突如其来的心慌，胸闷', options: [{label:'非常多',value:3},{label:'相当多',value:2},{label:'不经常',value:1},{label:'完全没有',value:0}] },
      { id: 'q14', text: '14. (抑郁) 能欣赏一本好书或者电视/广播栏目', options: [{label:'总能',value:0},{label:'偶尔能',value:1},{label:'很少能',value:2},{label:'根本不能',value:3}] }
    ],
    calculateScore: sumScore,
    interpretScore: (s) => {
      if (s < 8) return { severity: '无阳性情绪', description: '焦虑/抑郁筛查阴性。', color: 'text-green-600' };
      if (s < 15) return { severity: '可疑/边缘情绪', description: '可能存在一定程度的情绪问题边界。', color: 'text-yellow-600' };
      return { severity: '存在临床症状', description: 'HADS总分离群，提示存在明显的焦虑或抑郁情绪困扰。', color: 'text-red-600' };
    }
  },
  phq9: {
    id: 'phq9', category: 'cognition', isImplemented: true, itemCount: '9项',
    title: '抑郁症筛查量表 (PHQ-9)', shortTitle: 'PHQ-9 抑郁筛查',
    description: '经典抑郁筛查（保留项）',
    remarks: '常用于评估近两周抑郁严重程度。',
    questions: [
      { id: 'q1', text: '1. 做事时提不起劲或没有兴趣', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q2', text: '2. 感到心情低落、沮丧或绝望', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q3', text: '3. 入睡困难、睡不安稳或睡眠过多', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q4', text: '4. 感觉疲倦或没有活力', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q5', text: '5. 食欲不振或吃太多', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q6', text: '6. 觉得自己很糟，或觉得自己是个失败者', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q7', text: '7. 对事物注意力不集中', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q8', text: '8. 动作或说话迟缓，或烦躁不安', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q9', text: '9. 有自杀/自残念头', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score <= 4) return { severity: '无抑郁', description: '情绪良好。', color: 'text-green-600' };
      if (score <= 9) return { severity: '轻度抑郁', description: '建议自我调节。', color: 'text-yellow-600' };
      if (score <= 14) return { severity: '中度抑郁', description: '建议就医。', color: 'text-orange-600' };
      return { severity: '重度抑郁', description: '强烈建议立刻寻求医疗干预。', color: 'text-red-700' };
    },
  },
  gad7: {
    id: 'gad7', category: 'cognition', isImplemented: true, itemCount: '7项',
    title: '广泛性焦虑障碍量表 (GAD-7)', shortTitle: 'GAD-7 焦虑筛查',
    description: '经典焦虑筛查（保留项）',
    remarks: '用于评估过去两周内焦虑症状。',
    questions: [
      { id: 'q1', text: '1. 感觉紧张，焦虑或急躁', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q2', text: '2. 不能停止烦恼或控制烦恼', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q3', text: '3. 对各种各样的事情担忧过多', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q4', text: '4. 很难放松下来', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q5', text: '5. 由于不安而无法静坐', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q6', text: '6. 变得容易烦恼或急躁', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
      { id: 'q7', text: '7. 感到害怕，似乎有可怕的事情发生', options: [{ label: '完全不会', value: 0 }, { label: '好几天', value: 1 }, { label: '一半以上的日子', value: 2 }, { label: '几乎每天', value: 3 }] },
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score <= 4) return { severity: '无焦虑', description: '情绪良好。', color: 'text-green-600' };
      if (score <= 9) return { severity: '轻度焦虑', description: '建议自我调节。', color: 'text-yellow-600' };
      if (score <= 14) return { severity: '中度焦虑', description: '建议就医。', color: 'text-orange-600' };
      return { severity: '重度焦虑', description: '建议立刻寻求医疗干预。', color: 'text-red-700' };
    },
  }
};
