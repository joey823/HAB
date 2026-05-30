import { ScaleDefinition, sumScore } from './types';

const rlsOptions = [
  { label: '没有', value: 0 },
  { label: '轻度', value: 1 },
  { label: '中度', value: 2 },
  { label: '重度', value: 3 },
  { label: '极重度', value: 4 }
];

export const rlsScales: Record<string, ScaleDefinition> = {
  irls: {
    id: 'irls', category: 'rls', isImplemented: true, itemCount: '10项',
    title: '国际不宁腿综合征量表 (IRLS)', shortTitle: 'IRLS',
    description: '评估RLS严重程度',
    remarks: '科研金标准，总分0–40分。过去一两周的情况评估。',
    questions: [
      { id: 'q1', text: '1. 您觉得您的手臂或腿不舒服的程度如何？', options: rlsOptions },
      { id: 'q2', text: '2. 您需要四处走动的心情/冲动有多强烈？', options: rlsOptions },
      { id: 'q3', text: '3. 这种走动的冲动是否因为手臂或腿的不舒服引起的？', options: rlsOptions },
      { id: 'q4', text: '4. 走动对缓解手臂或腿的不适感有多大帮助？', options: rlsOptions },
      { id: 'q5', text: '5. 您的症状严重程度如何？', options: rlsOptions },
      { id: 'q6', text: '6. 这种不宁腿症状影响您的睡眠的程度如何？', options: rlsOptions },
      { id: 'q7', text: '7. 不宁腿症状让您白天感到疲劳、想睡觉的程度？', options: rlsOptions },
      { id: 'q8', text: '8. 这种症状对整体日常工作、家庭、社会活动的影响？', options: rlsOptions },
      { id: 'q9', text: '9. 这种症状给您带来的情绪困扰（焦虑/抑郁）程度？', options: rlsOptions },
      { id: 'q10', text: '10. 总体而言，您的不宁腿症状严重程度如何？', options: rlsOptions }
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score <= 10) return { severity: '轻度影响', description: '轻度RLS症状。', color: 'text-yellow-600' };
      if (score <= 20) return { severity: '中度影响', description: '中度RLS症状，会对生活质量造成一定影响。', color: 'text-orange-600' };
      if (score <= 30) return { severity: '重度影响', description: '重度RLS症状，建议干预。', color: 'text-red-500' };
      return { severity: '极重度', description: '极重度RLS，严重影响生活。', color: 'text-red-700' };
    }
  },
  rlsqol: {
    id: 'rlsqol', category: 'rls', isImplemented: true, itemCount: '12项',
    title: 'RLS生活质量问卷 (RLS-QoL)', shortTitle: 'RLS-QoL',
    description: '评估RLS对生活的影响',
    remarks: '常用于次要终点。此处包含经典的困扰评价条目。',
    questions: [
      { id: 'q1', text: '1. RLS是否影响您的情绪？', options: rlsOptions },
      { id: 'q2', text: '2. RLS是否使您更难集中注意力？', options: rlsOptions },
      { id: 'q3', text: '3. RLS是否影响您的工作或日常任务表现？', options: rlsOptions },
      { id: 'q4', text: '4. RLS是否影响您的社交生活？', options: rlsOptions },
      { id: 'q5', text: '5. RLS是否让您感到焦虑或沮丧？', options: rlsOptions },
      { id: 'q6', text: '6. RLS是否影响了您的夫妻/伴侣关系？', options: rlsOptions },
      { id: 'q7', text: '7. RLS是否限制了您长途旅行的能力？', options: rlsOptions },
      { id: 'q8', text: '8. RLS是否让您避免看电影或参加会议（需要久坐不起的场合）？', options: rlsOptions },
      { id: 'q9', text: '9. 您是否为自己的RLS症状感到尴尬？', options: rlsOptions },
      { id: 'q10', text: '10. RLS对您整体生活质量的负面影响程度？', options: rlsOptions },
      { id: 'q11', text: '11. 您是否担心RLS在未来会恶化？', options: rlsOptions },
      { id: 'q12', text: '12. 总体上，因为RLS您觉得您的生活有多沮丧？', options: rlsOptions }
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score < 12) return { severity: '轻微影响', description: 'RLS对生活质量影响较小。', color: 'text-green-600' };
      if (score < 24) return { severity: '中度影响', description: 'RLS已开始影响生活质量。', color: 'text-orange-600' };
      return { severity: '重度影响', description: '严重削弱了生活质量。', color: 'text-red-600' };
    }
  },
  plms: {
    id: 'plms', category: 'rls', isImplemented: true, itemCount: '5项',
    title: 'PLMS主观评估', shortTitle: 'PLMS评估',
    description: '周期性肢体运动的主观记录',
    remarks: '主观量表较少，本量表为通过患者及伴侣主观回忆的简易筛查。确诊需PSG。',
    questions: [
      { id: 'q1', text: '1. 您是否经常在半夜因为腿部不由自主抽动而醒来？', options: [{label:'从不',value:0},{label:'偶尔',value:1},{label:'经常',value:2},{label:'每晚',value:3}] },
      { id: 'q2', text: '2. 您的床伴是否抱怨您睡着时腿或手臂会踢打、抽动？', options: [{label:'从不',value:0},{label:'偶尔',value:1},{label:'经常',value:2},{label:'每晚',value:3}] },
      { id: 'q3', text: '3. 早上醒来时，您的床单、被子是否经常被踢得非常凌乱？', options: [{label:'从不',value:0},{label:'偶尔',value:1},{label:'经常',value:2},{label:'每晚',value:3}] },
      { id: 'q4', text: '4. 早晨醒来时，您的腿部肌肉是否感到酸痛或疲劳？', options: [{label:'从不',value:0},{label:'偶尔',value:1},{label:'经常',value:2},{label:'每天',value:3}] },
      { id: 'q5', text: '5. 白天您是否感到未预期的极度嗜睡或疲劳？', options: [{label:'没有',value:0},{label:'轻度',value:1},{label:'中度',value:2},{label:'严重',value:3}] }
    ],
    calculateScore: sumScore,
    interpretScore: (s) => {
      if (s < 3) return { severity: '低怀疑', description: '腿动相关症状较轻微。', color: 'text-green-600' };
      if (s < 7) return { severity: '可疑PLMS', description: '可能存在睡眠中的周期性肢体运动。', color: 'text-yellow-600' };
      return { severity: '高度怀疑PLMS', description: '较高概率存在频繁的睡眠肢体抽动，建议进行PSG检测验证。', color: 'text-red-600' };
    }
  }
};
