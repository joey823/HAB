import { ScaleDefinition, sumScore, createQuestions } from './types';

const freqOptions = [
  { label: '过去一个月没有', value: 0 },
  { label: '不到一周一次', value: 1 },
  { label: '一周一两次', value: 2 },
  { label: '一周三次或更多', value: 3 }
];

export const insomniaScales: Record<string, ScaleDefinition> = {
  psqi: {
    id: 'psqi', category: 'insomnia', isImplemented: true, itemCount: '19项',
    title: '匹兹堡睡眠质量指数 (PSQI)', shortTitle: 'PSQI 睡眠质量',
    description: '综合评估近1个月睡眠质量',
    remarks: '临床与科研最常用。本版本将矩阵题平铺为19道核心主观评估题。',
    questions: [
      { id: 'q1', text: '1. 您过去一个月通常上床睡觉的时间是？', options: [{label:'晚上9点前', value:0}, {label:'晚上9-11点', value:1}, {label:'晚上11-凌晨1点', value:2}, {label:'凌晨1点后', value:3}] },
      { id: 'q2', text: '2. 您每晚通常需要多长时间连续入睡？', options: [{label:'≤15分钟', value:0}, {label:'16-30分钟', value:1}, {label:'31-60分钟', value:2}, {label:'>60分钟', value:3}] },
      { id: 'q3', text: '3. 您早上通常起床的时间是？', options: [{label:'早上6点前', value:3}, {label:'早上6-7点', value:2}, {label:'早上7-8点', value:1}, {label:'早上8点后', value:0}] }, 
      { id: 'q4', text: '4. 过去一个月，您每晚实际睡眠时间大约是多少？', options: [{label:'>7小时', value:0}, {label:'6-7小时', value:1}, {label:'5-6小时', value:2}, {label:'<5小时', value:3}] },
      { id: 'q5', text: '5. 不能在30分钟内入睡：', options: freqOptions },
      { id: 'q6', text: '6. 夜间易醒或早醒：', options: freqOptions },
      { id: 'q7', text: '7. 必须起来上厕所：', options: freqOptions },
      { id: 'q8', text: '8. 呼吸不畅：', options: freqOptions },
      { id: 'q9', text: '9. 大声打鼾：', options: freqOptions },
      { id: 'q10', text: '10. 感觉很冷：', options: freqOptions },
      { id: 'q11', text: '11. 感觉很热：', options: freqOptions },
      { id: 'q12', text: '12. 做恶梦：', options: freqOptions },
      { id: 'q13', text: '13. 疼痛不适：', options: freqOptions },
      { id: 'q14', text: '14. 其他影响睡眠的事情：', options: freqOptions },
      { id: 'q15', text: '15. 服用安眠药物（医生处方或自购）：', options: freqOptions },
      { id: 'q16', text: '16. 白天感觉困倦或精力不济：', options: freqOptions },
      { id: 'q17', text: '17. 做事时缺乏热情或精力：', options: [{label:'没有问题', value:0}, {label:'只有一点问题', value:1}, {label:'有些问题', value:2}, {label:'问题很严重', value:3}] },
      { id: 'q18', text: '18. 过去一个月，您对自己睡眠质量的总体评价：', options: [{label:'很好', value:0}, {label:'较好', value:1}, {label:'较差', value:2}, {label:'很差', value:3}] },
      { id: 'q19', text: '19. 有人认为您在睡眠中有不良情况（如打鼾、呼吸暂停、腿抽动等）：', options: freqOptions }
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score <= 5) return { severity: '睡眠质量好', description: '睡眠质量良好，无明显睡眠障碍。', color: 'text-green-600' };
      if (score <= 10) return { severity: '睡眠质量一般', description: '存在轻度睡眠问题，注意调节作息。', color: 'text-yellow-600' };
      if (score <= 15) return { severity: '睡眠质量差', description: '存在中度睡眠问题，建议采取改善措施。', color: 'text-orange-600' };
      return { severity: '睡眠质量极差', description: '严重的睡眠障碍，建议就医详查。', color: 'text-red-700' };
    }
  },
  isi: {
    id: 'isi', category: 'insomnia', isImplemented: true, itemCount: '7项',
    title: '失眠严重程度指数 (ISI)', shortTitle: 'ISI 失眠评估',
    description: '评估近2周失眠严重度',
    remarks: '常用于疗效终点，总分0–7无失眠，8–14轻度，15–21中度，22–28重度。',
    questions: [
      { id: 'q1', text: '1. 入睡困难的严重程度：', options: [{ label: '无', value: 0 }, { label: '轻度', value: 1 }, { label: '中度', value: 2 }, { label: '重度', value: 3 }, { label: '极重度', value: 4 }] },
      { id: 'q2', text: '2. 维持睡眠困难（夜间易醒）的严重程度：', options: [{ label: '无', value: 0 }, { label: '轻度', value: 1 }, { label: '中度', value: 2 }, { label: '重度', value: 3 }, { label: '极重度', value: 4 }] },
      { id: 'q3', text: '3. 早醒问题的严重程度：', options: [{ label: '无', value: 0 }, { label: '轻度', value: 1 }, { label: '中度', value: 2 }, { label: '重度', value: 3 }, { label: '极重度', value: 4 }] },
      { id: 'q4', text: '4. 您对目前睡眠模式的满意度：', options: [{ label: '非常满意', value: 0 }, { label: '满意', value: 1 }, { label: '一般', value: 2 }, { label: '不满意', value: 3 }, { label: '非常不满意', value: 4 }] },
      { id: 'q5', text: '5. 您认为您的睡眠问题在多大程度上影响了您的日间功能？', options: [{ label: '没有影响', value: 0 }, { label: '轻微影响', value: 1 }, { label: '中度影响', value: 2 }, { label: '严重影响', value: 3 }, { label: '极严重影响', value: 4 }] },
      { id: 'q6', text: '6. 您认为您的睡眠问题在多大程度上引起了别人的注意？', options: [{ label: '没有引起注意', value: 0 }, { label: '轻微引起注意', value: 1 }, { label: '中度引起注意', value: 2 }, { label: '严重引起注意', value: 3 }, { label: '极严重引起注意', value: 4 }] },
      { id: 'q7', text: '7. 您对目前睡眠问题的担忧/焦虑程度：', options: [{ label: '完全不担忧', value: 0 }, { label: '轻微担忧', value: 1 }, { label: '中度担忧', value: 2 }, { label: '严重担忧', value: 3 }, { label: '极严重担忧', value: 4 }] },
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score <= 7) return { severity: '无临床显著失眠', description: '您的睡眠质量良好，没有明显的失眠症状。', color: 'text-green-600' };
      if (score <= 14) return { severity: '阈下失眠（轻度）', description: '您可能存在轻度的失眠症状，建议注意睡眠卫生。', color: 'text-yellow-600' };
      if (score <= 21) return { severity: '临床失眠（中度）', description: '您存在中度的失眠症状，建议咨询专业医生。', color: 'text-orange-600' };
      return { severity: '临床失眠（重度）', description: '您存在严重的失眠症状，强烈建议尽快就医。', color: 'text-red-600' };
    },
  },
  ais: {
    id: 'ais', category: 'insomnia', isImplemented: true, itemCount: '8项',
    title: '阿森斯失眠量表 (AIS)', shortTitle: 'AIS 失眠筛查',
    description: '筛查与评估失眠，基于ICSD标准',
    remarks: '操作简便，总分≥6提示存在失眠。',
    questions: [
      { id: 'q1', text: '1. 入睡时间（关灯后到刚睡着的时间）', options: [{label:'没问题', value:0}, {label:'轻微延迟', value:1}, {label:'显著延迟', value:2}, {label:'严重延迟或没睡', value:3}] },
      { id: 'q2', text: '2. 夜间苏醒', options: [{label:'没问题', value:0}, {label:'轻微影响', value:1}, {label:'显著影响', value:2}, {label:'严重影响或整夜没睡', value:3}] },
      { id: 'q3', text: '3. 比期望的时间早醒', options: [{label:'没问题', value:0}, {label:'轻微早醒', value:1}, {label:'显著早醒', value:2}, {label:'严重早醒或根本没睡', value:3}] },
      { id: 'q4', text: '4. 总睡眠时间', options: [{label:'足够', value:0}, {label:'轻微不足', value:1}, {label:'显著不足', value:2}, {label:'严重不足或根本没睡', value:3}] },
      { id: 'q5', text: '5. 总睡眠质量（无论睡多长）', options: [{label:'令人满意', value:0}, {label:'轻微不满意', value:1}, {label:'显著不满意', value:2}, {label:'极度不满意', value:3}] },
      { id: 'q6', text: '6. 白天情绪', options: [{label:'正常', value:0}, {label:'轻微低落', value:1}, {label:'显著低落', value:2}, {label:'严重低落', value:3}] },
      { id: 'q7', text: '7. 白天的身体功能（体力和精神受影响程度）', options: [{label:'足够', value:0}, {label:'轻微影响', value:1}, {label:'显著影响', value:2}, {label:'严重影响', value:3}] },
      { id: 'q8', text: '8. 白天思睡', options: [{label:'无思睡', value:0}, {label:'轻微思睡', value:1}, {label:'显著思睡', value:2}, {label:'严重思睡', value:3}] },
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score < 4) return { severity: '无睡眠障碍', description: '睡眠质量良好。', color: 'text-green-600' };
      if (score <= 5) return { severity: '可疑失眠', description: '可能有失眠倾向，需注意调节。', color: 'text-yellow-600' };
      return { severity: '失眠', description: '存在显著的失眠症状，建议就医。', color: 'text-red-600' };
    },
  },
  sds: {
    id: 'sds', category: 'insomnia', isImplemented: true, itemCount: '7项',
    title: '睡眠日记 (Sleep Diary)', shortTitle: '睡眠日记',
    description: '前瞻性记录睡眠-觉醒参数',
    remarks: '用于日常打卡的基础日记。',
    questions: [
      { id: 'q1', text: '1. 您昨晚几点上床？', options: [{label:'9点前', value:0}, {label:'9-10点', value:0}, {label:'10-11点', value:0}, {label:'11点后', value:1}] },
      { id: 'q2', text: '2. 您几点打算睡觉？', options: [{label:'9点前', value:0}, {label:'9-10点', value:0}, {label:'10-11点', value:0}, {label:'11点后', value:1}] },
      { id: 'q3', text: '3. 您入睡大概花了多久？', options: [{label:'小于15分', value:0}, {label:'15-30分', value:1}, {label:'30-60分', value:2}, {label:'大于60分', value:3}] },
      { id: 'q4', text: '4. 本次睡眠期间醒来几次？', options: [{label:'0次', value:0}, {label:'1次', value:1}, {label:'2次', value:2}, {label:'3次及以上', value:3}] },
      { id: 'q5', text: '5. 中途醒来总计多长时间？', options: [{label:'0分钟', value:0}, {label:'1-15分钟', value:1}, {label:'16-30分钟', value:2}, {label:'大于30分钟', value:3}] },
      { id: 'q6', text: '6. 早上几点醒来/起床？', options: [{label:'6点前', value:2}, {label:'6-7点', value:0}, {label:'7-8点', value:0}, {label:'8点后', value:1}] },
      { id: 'q7', text: '7. 昨晚睡眠质量如何？', options: [{label:'很好', value:0}, {label:'一般', value:1}, {label:'较差', value:2}, {label:'极差', value:3}] },
    ],
    calculateScore: sumScore,
    interpretScore: (s) => ({ severity: s > 5 ? '睡眠稍差' : '睡眠尚可', description: '日记主要用于跟踪，分数反映本次睡眠的主观困扰程度。', color: s > 5 ? 'text-yellow-600' : 'text-green-600' })
  }
};
