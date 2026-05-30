import { ScaleDefinition, sumScore } from './types';

export const osaScales: Record<string, ScaleDefinition> = {
  stopbang: {
    id: 'stopbang', category: 'osa', isImplemented: true, itemCount: '8项',
    title: 'STOP-Bang 问卷', shortTitle: 'STOP-Bang',
    description: '睡眠呼吸暂停 (OSA) 高危筛查',
    remarks: '评分≥3高度怀疑OSA，手术/麻醉前评估常用。',
    questions: [
      { id: 'q1', text: '1. S (Snoring) 鼾声: 您的打鼾声音大吗？（大到关上门也能听到）', options: [{label:'是', value:1}, {label:'否', value:0}] },
      { id: 'q2', text: '2. T (Tired) 疲劳: 白天您经常感到疲乏、困倦吗？', options: [{label:'是', value:1}, {label:'否', value:0}] },
      { id: 'q3', text: '3. O (Observed) 观察: 有人观察到您在睡眠中有呼吸暂停、憋气或窒息的现象吗？', options: [{label:'是', value:1}, {label:'否', value:0}] },
      { id: 'q4', text: '4. P (Pressure) 血压: 您患有高血压吗？或正在服用高血压药物？', options: [{label:'是', value:1}, {label:'否', value:0}] },
      { id: 'q5', text: '5. B (BMI) 体质指数: 您的BMI是否大于 35 kg/m²？', options: [{label:'是', value:1}, {label:'否', value:0}] },
      { id: 'q6', text: '6. A (Age) 年龄: 您的年龄是否大于 50 岁？', options: [{label:'是', value:1}, {label:'否', value:0}] },
      { id: 'q7', text: '7. N (Neck) 颈围: 您的颈围大吗？（男性>40cm，女性>38cm）', options: [{label:'是', value:1}, {label:'否', value:0}] },
      { id: 'q8', text: '8. G (Gender) 性别: 您是男性吗？', options: [{label:'是', value:1}, {label:'否', value:0}] },
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score < 3) return { severity: '低风险', description: '您患有睡眠呼吸暂停的风险较低。', color: 'text-green-600' };
      if (score <= 4) return { severity: '中风险', description: '您有一定风险存在睡眠呼吸暂停。', color: 'text-yellow-600' };
      return { severity: '高风险', description: '您极有可能患有睡眠呼吸暂停综合征 (OSA)，建议尽快进行睡眠监测 (PSG)。', color: 'text-red-600' };
    },
  },
  berlin: {
    id: 'berlin', category: 'osa', isImplemented: true, itemCount: '10项',
    title: 'Berlin 问卷', shortTitle: 'Berlin问卷',
    description: 'OSA风险分层',
    remarks: '分鼾症、日间嗜睡、肥胖/高血压三类，总分计算结合类别风险。为简化实施，此处转化为风险计分累加。',
    questions: [
      { id: 'q1', text: '1. 您打鼾吗？', options: [{label:'是', value:1}, {label:'否', value:0}, {label:'不知道', value:0}] },
      { id: 'q2', text: '2. 您打鼾的声音有多大？', options: [{label:'仅听到呼吸声', value:0}, {label:'同说话声差不多', value:0}, {label:'比说话大', value:1}, {label:'非常大，隔壁都能听到', value:1}] },
      { id: 'q3', text: '3. 您打鼾的频率？', options: [{label:'几乎每天', value:1}, {label:'每周3-4次', value:1}, {label:'每周1-2次', value:0}, {label:'从不', value:0}] },
      { id: 'q4', text: '4. 您的打鼾是否干扰到别人？', options: [{label:'是的', value:1}, {label:'没有', value:0}] },
      { id: 'q5', text: '5. 有人注意到您在睡觉时停止呼吸吗？', options: [{label:'几乎每天', value:1}, {label:'每周3-4次', value:1}, {label:'每周1-2次', value:0}, {label:'从不', value:0}] },
      { id: 'q6', text: '6. 您早上醒来后是否感到疲倦？', options: [{label:'几乎每天', value:1}, {label:'每周3-4次', value:1}, {label:'每周1-2次', value:0}, {label:'从不', value:0}] },
      { id: 'q7', text: '7. 白天醒着时您感到疲倦的频率？', options: [{label:'几乎每天', value:1}, {label:'每周3-4次', value:1}, {label:'每周1-2次', value:0}, {label:'从不', value:0}] },
      { id: 'q8', text: '8. 您在开车或休息时睡着过吗？', options: [{label:'是', value:1}, {label:'否', value:0}] },
      { id: 'q9', text: '9. 您有高血压吗？', options: [{label:'是', value:1}, {label:'否', value:0}, {label:'不知道', value:0}] },
      { id: 'q10', text: '10. 您的BMI（体重(kg)/身高(m)²）是否大于30？', options: [{label:'是', value:1}, {label:'否', value:0}] },
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score < 2) return { severity: '低风险', description: '睡眠呼吸暂停风险较低。', color: 'text-green-600' };
      if (score <= 4) return { severity: '中风险', description: '有一定风险，值得关注。', color: 'text-yellow-600' };
      return { severity: '高风险', description: '高度怀疑OSA，建议就诊。', color: 'text-red-600' };
    }
  },
  nosas: {
    id: 'nosas', category: 'osa', isImplemented: true, itemCount: '5项',
    title: 'NoSAS 问卷', shortTitle: 'NoSAS',
    description: 'OSA预测量表',
    remarks: '整合颈围、BMI、年龄、性别、鼾症，简洁有效。总分≥8分即为OSA高风险。',
    questions: [
      { id: 'q1', text: '1. Neck (颈围): 您的颈围是否大于 40 cm？', options: [{label:'是 (4分)', value:4}, {label:'否 (0分)', value:0}] },
      { id: 'q2', text: '2. Obesity (肥胖): 您的BMI指数处于哪个区间？', options: [{label:'< 25 kg/m² (0分)', value:0}, {label:'25 - 30 kg/m² (3分)', value:3}, {label:'> 30 kg/m² (5分)', value:5}] },
      { id: 'q3', text: '3. Snoring (打鼾): 您睡觉时是否经常打鼾？', options: [{label:'是 (2分)', value:2}, {label:'否 (0分)', value:0}] },
      { id: 'q4', text: '4. Age (年龄): 您的年龄是否大于 55 岁？', options: [{label:'是 (4分)', value:4}, {label:'否 (0分)', value:0}] },
      { id: 'q5', text: '5. Sex (性别): 您是男性吗？', options: [{label:'男性 (2分)', value:2}, {label:'女性 (0分)', value:0}] },
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score < 8) return { severity: '低风险', description: '总分低于8分，OSA概率较低。', color: 'text-green-600' };
      return { severity: '高风险', description: '总分≥8分，为睡眠呼吸暂停综合征的高危人群。', color: 'text-red-600' };
    }
  }
};
