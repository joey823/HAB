import { ScaleDefinition, sumScore } from './types';

const timePreference = [
  { label: '极度偏好早上', value: 4 },
  { label: '比较偏好早上', value: 3 },
  { label: '比较偏好晚上', value: 2 },
  { label: '极度偏好晚上', value: 1 }
];

export const circadianScales: Record<string, ScaleDefinition> = {
  meq: {
    id: 'meq', category: 'circadian', isImplemented: true, itemCount: '19项',
    title: '晨型-夜型问卷 (MEQ)', shortTitle: 'MEQ 节律',
    description: '评估个人的昼夜节律类型',
    remarks: '分为晨型、中间型、夜型。下面为MEQ的经典浓缩主观评估版（题意同原版，转化为4-5级单选）。',
    questions: [
      { id: 'q1', text: '1. 如果完全由您自己安排时间，您偏好几点起床？', options: [{label:'5:00-6:30',value:5}, {label:'6:30-7:45',value:4}, {label:'7:45-9:45',value:3}, {label:'9:45-11:00',value:2}, {label:'11:00以后',value:1}] },
      { id: 'q2', text: '2. 如果完全由您自己安排时间，您偏好几点睡觉？', options: [{label:'20:00-21:00',value:5}, {label:'21:00-22:15',value:4}, {label:'22:15-0:30',value:3}, {label:'0:30-1:45',value:2}, {label:'1:45以后',value:1}] },
      { id: 'q3', text: '3. 早上您对闹钟有多依赖？', options: [{label:'基本不需要',value:4}, {label:'轻微依赖',value:3}, {label:'比较依赖',value:2}, {label:'极度依赖',value:1}] },
      { id: 'q4', text: '4. 早上起床时您觉得清醒难度如何？', options: [{label:'一点也不难',value:4}, {label:'有点难',value:3}, {label:'相当难',value:2}, {label:'非常难',value:1}] },
      { id: 'q5', text: '5. 起床后半小时内，您感觉有多清醒？', options: [{label:'非常清醒',value:4}, {label:'比较清醒',value:3}, {label:'稍微清醒',value:2}, {label:'一点也不清醒',value:1}] },
      { id: 'q6', text: '6. 起床后半小时内，您的食欲好吗？', options: [{label:'非常好',value:4}, {label:'比较好',value:3}, {label:'不太好',value:2}, {label:'一点也不好',value:1}] },
      { id: 'q7', text: '7. 起床后的前半个小时里，您有多疲倦？', options: [{label:'完全不倦',value:4}, {label:'有点倦',value:3}, {label:'相当倦',value:2}, {label:'极度疲倦',value:1}] },
      { id: 'q8', text: '8. 如果明天您不用上班/上学，您今晚上床睡觉的时间会比平时晚吗？', options: [{label:'不会晚',value:4}, {label:'大概晚不到1小时',value:3}, {label:'晚1-2小时',value:2}, {label:'晚2小时以上',value:1}] },
      { id: 'q9', text: '9. 您通常觉得一天中您的状态达最高峰是什么时候？', options: timePreference },
      { id: 'q10', text: '10. 工作需要您在凌晨4-6点保持完全清醒的体力活，您感觉？', options: [{label:'状态正好',value:4}, {label:'勉强能做',value:3}, {label:'比较难熬',value:2}, {label:'根本受不了',value:1}] },
      { id: 'q11', text: '11. 您晚上大概在什么时间开始觉得累、想睡觉？', options: [{label:'20:00-21:00',value:5}, {label:'21:00-22:15',value:4}, {label:'22:15-0:45',value:3}, {label:'0:45-2:00',value:2}, {label:'2:00以后',value:1}] },
      { id: 'q12', text: '12. 当您去上夜班（如23点到次日7点）时，您的耐受度如何？', options: [{label:'非常吃力',value:4}, {label:'比较吃力',value:3}, {label:'能够适应',value:2}, {label:'非常适应，完全没问题',value:1}] },
      { id: 'q13', text: '13. 对您自己而言，您认为您是哪种类型的人？', options: [{label:'绝对的晨型人（早起鸟）',value:4}, {label:'主要偏晨型',value:3}, {label:'主要偏夜型',value:2}, {label:'绝对的夜型人（猫头鹰）',value:1}] },
      { id: 'q14', text: '14. 如果需要您早上7-8点参加重要考试或体力测试，您的表现会？', options: [{label:'处于最佳状态',value:4}, {label:'表现不错',value:3}, {label:'表现不佳',value:2}, {label:'状态最差',value:1}] },
      { id: 'q15', text: '15. 对朋友晚上11点后的晚会邀请，如果您次日无需早起，您觉得精神状态？', options: [{label:'早困了',value:4}, {label:'能撑一会',value:3}, {label:'状态还不错',value:2}, {label:'精神焕发',value:1}] },
      { id: 'q16', text: '16. 对刚进入晚间时间（如晚上8-9点），您的清醒程度是？', options: [{label:'已经感到很困倦',value:4}, {label:'有些困倦了',value:3}, {label:'仍然很清醒',value:2}, {label:'非常清醒',value:1}] },
      { id: 'q17', text: '17. 必须在晚上11-凌晨1点保持数小时极度专注，您感觉？', options: [{label:'不可能做到',value:4}, {label:'很难做到',value:3}, {label:'还能应付',value:2}, {label:'毫无压力',value:1}] },
      { id: 'q18', text: '18. 您的体温峰值（自我感觉最热/最有能量）大概在什么时段？', options: [{label:'早晨',value:4}, {label:'下午前期',value:3}, {label:'傍晚',value:2}, {label:'深夜',value:1}] },
      { id: 'q19', text: '19. 如果您上床时间自由，上床后能否立刻入睡？', options: [{label:'总是立刻入睡',value:4}, {label:'大多数时候能',value:3}, {label:'有时能',value:2}, {label:'很难立刻入睡',value:1}] }
    ],
    calculateScore: sumScore,
    interpretScore: (score) => {
      if (score >= 59) return { severity: '晨型 (Morning type)', description: '即"早起鸟"，偏好早睡早起。', color: 'text-amber-600' };
      if (score >= 42) return { severity: '中间型 (Intermediate)', description: '作息较为折中，大部分人的类型。', color: 'text-green-600' };
      return { severity: '夜型 (Evening type)', description: '即"猫头鹰"，偏好晚睡晚起，晚上精力更好。', color: 'text-indigo-600' };
    }
  },
  mctq: {
    id: 'mctq', category: 'circadian', isImplemented: true, itemCount: '10项',
    title: '慕尼黑时间型问卷 (MCTQ)', shortTitle: 'MCTQ 时差',
    description: '评估社会性时差与作息偏移',
    remarks: '用于评估工作日与休息日之间的作息鸿沟（社会时差）。为便于打分展现设定的简易版。',
    questions: [
      { id: 'q1', text: '1. 工作日晚上，您上床睡觉的时间大约是？', options: [{label:'22点前',value:0},{label:'22点-0点',value:1},{label:'0点-2点',value:2},{label:'2点后',value:3}] },
      { id: 'q2', text: '2. 工作日早上，您不得不起床的时间是？', options: [{label:'6点前',value:3},{label:'6点-7点',value:2},{label:'7点-8点',value:1},{label:'8点后',value:0}] },
      { id: 'q3', text: '3. 休息日晚上，您上床睡觉的时间（遵循自然作息）是？', options: [{label:'22点前',value:0},{label:'22-0点',value:1},{label:'0点-2点',value:2},{label:'2点后',value:3}] },
      { id: 'q4', text: '4. 休息日早上，您自然醒来的时间是？', options: [{label:'7点前',value:0},{label:'7点-9点',value:1},{label:'9点-11点',value:2},{label:'11点后',value:3}] },
      { id: 'q5', text: '5. 休息日的睡眠总长度比工作日长多少？', options: [{label:'差不多长',value:0},{label:'长1-2小时',value:1},{label:'长2-3小时',value:2},{label:'长3小时以上(疯狂补觉)',value:3}] },
      { id: 'q6', text: '6. 工作日白天，您需要使用闹钟强制唤醒的频率？', options: [{label:'从不',value:0},{label:'偶尔',value:1},{label:'经常',value:2},{label:'每天必须闹钟',value:3}] },
      { id: 'q7', text: '7. 您工作日早上醒来是否感觉未恢复体能？', options: [{label:'不觉得',value:0},{label:'轻微',value:1},{label:'明显',value:2},{label:'极度疲乏',value:3}] },
      { id: 'q8', text: '8. 休息日，您的入睡时间比工作日晚多少？', options: [{label:'不晚',value:0},{label:'晚1小时内',value:1},{label:'晚1-2小时',value:2},{label:'晚2小时以上',value:3}] },
      { id: 'q9', text: '9. 休息日，您的起床时间比工作日晚多少？', options: [{label:'不晚',value:0},{label:'晚1-2小时',value:1},{label:'晚2-3小时',value:2},{label:'晚3小时以上',value:3}] },
      { id: 'q10', text: '10. 整体而言，您觉得工作严重干预了您的自然生物钟吗？', options: [{label:'没有影响',value:0},{label:'轻微影响',value:1},{label:'明显错位',value:2},{label:'完全颠倒',value:3}] },
    ],
    calculateScore: sumScore,
    interpretScore: (s) => {
      if (s < 5) return { severity: '无明显社会时差', description: '您的自然作息与工作安排基本吻合。', color: 'text-green-600' };
      if (s < 15) return { severity: '中度社会时差', description: '存在一定的作息剥夺和周末补觉现象。', color: 'text-yellow-600' };
      return { severity: '重度社会时差', description: '工作日与您的生物钟严重错位，导致明显的睡眠剥夺。', color: 'text-red-600' };
    }
  }
};
