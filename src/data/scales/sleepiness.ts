import { ScaleDefinition, sumScore } from './types';

export const sleepinessScales: Record<string, ScaleDefinition> = {
  ess: {
    id: 'ess', category: 'sleepiness', isImplemented: true, itemCount: '8项',
    title: 'Epworth嗜睡量表 (ESS)', shortTitle: 'ESS 嗜睡评估',
    description: '评估日常情境中入睡倾向',
    remarks: '睡眠呼吸障碍研究标配，>10提示异常，>16高度可疑。',
    questions: [
      { id: 'q1', text: '1. 坐着阅读时', options: [{label:'从不打瞌睡',value:0},{label:'很少打瞌睡',value:1},{label:'有时打瞌睡',value:2},{label:'经常打瞌睡',value:3}] },
      { id: 'q2', text: '2. 看电视时', options: [{label:'从不打瞌睡',value:0},{label:'很少打瞌睡',value:1},{label:'有时打瞌睡',value:2},{label:'经常打瞌睡',value:3}] },
      { id: 'q3', text: '3. 在公共场所静坐时', options: [{label:'从不打瞌睡',value:0},{label:'很少打瞌睡',value:1},{label:'有时打瞌睡',value:2},{label:'经常打瞌睡',value:3}] },
      { id: 'q4', text: '4. 连续乘车超过一小时', options: [{label:'从不打瞌睡',value:0},{label:'很少打瞌睡',value:1},{label:'有时打瞌睡',value:2},{label:'经常打瞌睡',value:3}] },
      { id: 'q5', text: '5. 下午躺下休息时', options: [{label:'从不打瞌睡',value:0},{label:'很少打瞌睡',value:1},{label:'有时打瞌睡',value:2},{label:'经常打瞌睡',value:3}] },
      { id: 'q6', text: '6. 坐着与人交谈时', options: [{label:'从不打瞌睡',value:0},{label:'很少打瞌睡',value:1},{label:'有时打瞌睡',value:2},{label:'经常打瞌睡',value:3}] },
      { id: 'q7', text: '7. 午餐后安静坐着时', options: [{label:'从不打瞌睡',value:0},{label:'很少打瞌睡',value:1},{label:'有时打瞌睡',value:2},{label:'经常打瞌睡',value:3}] },
      { id: 'q8', text: '8. 遇到堵车停车数分钟时', options: [{label:'从不打瞌睡',value:0},{label:'很少打瞌睡',value:1},{label:'有时打瞌睡',value:2},{label:'经常打瞌睡',value:3}] },
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score <= 10) return { severity: '正常范围', description: '您白天的精神状态在正常范围。', color: 'text-green-600' };
      if (score <= 16) return { severity: '异常嗜睡', description: '您白天有明显的嗜睡倾向，可能存在睡眠障碍。', color: 'text-orange-600' };
      return { severity: '高度可疑', description: '极重度嗜睡，强烈建议就医检查睡眠呼吸暂停等疾病。', color: 'text-red-600' };
    },
  },
  sss: {
    id: 'sss', category: 'sleepiness', isImplemented: true, itemCount: '1项',
    title: 'Stanford嗜睡量表 (SSS)', shortTitle: 'SSS',
    description: '评估即时警觉/嗜睡程度',
    remarks: '多用于实验室多次测量（如MSLT前后）。',
    questions: [
      { id: 'q1', text: '1. 请选择此刻最能描述您警觉程度的陈述：', options: [
        {label:'感觉非常活跃，精力充沛，清醒', value:1},
        {label:'能够集中注意力，但未达巅峰', value:2},
        {label:'清醒，放松；反应尚未迟缓', value:3},
        {label:'有点雾水，不在最佳状态', value:4},
        {label:'反应模糊，希望躺下', value:5},
        {label:'想睡觉，更喜欢躺下，正在抗拒睡眠', value:6},
        {label:'很快就要睡着了，经常走神', value:7}
      ] }
    ],
    calculateScore: (answers) => answers['q1'] || 1,
    interpretScore: (score) => ({ 
      severity: score <= 3 ? '状态极佳' : score <= 5 ? '轻度困倦' : '重度困倦',
      description: 'SSS为瞬时反映，建议结合多次测量结果综合判断。',
      color: score > 5 ? 'text-red-600' : 'text-green-600'
    })
  },
  kss: {
    id: 'kss', category: 'sleepiness', isImplemented: true, itemCount: '1项',
    title: 'Karolinska嗜睡量表 (KSS)', shortTitle: 'KSS',
    description: '主观警觉度',
    remarks: '9级评分，常用于驾驶或轮班研究。',
    questions: [
      { id: 'q1', text: '1. 请选择此刻您的主观疲倦等级：', options: [
        {label:'1 - 极度警觉', value:1},
        {label:'2 - 非常警觉', value:2},
        {label:'3 - 警觉', value:3},
        {label:'4 - 比较警觉', value:4},
        {label:'5 - 既不警觉也不困倦', value:5},
        {label:'6 - 稍微有些困意', value:6},
        {label:'7 - 困倦，但不费力就能保持清醒', value:7},
        {label:'8 - 非常困倦，保持清醒需要努力', value:8},
        {label:'9 - 极度困倦，难以保持清醒甚至睡着', value:9}
      ]}
    ],
    calculateScore: (answers) => answers['q1'] || 1,
    interpretScore: (score) => ({ 
      severity: score <= 5 ? '警觉良好' : score <= 7 ? '逐渐困倦' : '严重困乏',
      description: '值越高睡眠压力越大，>7级提示应避免驾驶或高危操作。',
      color: score >= 8 ? 'text-red-600' : 'text-green-600'
    })
  }
};
