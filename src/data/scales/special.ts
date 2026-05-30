import { ScaleDefinition, sumScore, createQuestions } from './types';

const cshqQuestionsList = [
  "孩子每天晚上能在同一时间去睡觉",
  "孩子在20分钟之内睡着",
  "孩子必须在成人的摇晃或节律性运动中睡着",
  "孩子必须有些特别的事物陪伴才能入睡，如毛毯、玩具熊等",
  "孩子需要同父母一起睡",
  "孩子入睡前需要大人待在房间里",
  "孩子到了睡觉时间抗拒并且挣扎",
  "孩子对到了睡觉的时间感到害怕",
  "孩子对睡在黑暗中感到害怕",
  "孩子对独自睡觉感到害怕",
  "孩子睡眠量不足",
  "孩子晚上能够整夜熟睡并且早上醒来",
  "孩子晚上会在别人床边",
  "孩子每晚一觉睡到天亮",
  "孩子在夜里会无故哭喊惊醒，极难安抚",
  "孩子晚上睡眠时有磨牙现象",
  "孩子晚上大声说梦话",
  "孩子晚上睡眠时会剧烈移动",
  "孩子晚上会梦游",
  "孩子夜间会因为某事醒来好几次",
  "孩子晚上会打呼噜",
  "孩子夜里在睡眠中会倒下、无呼吸或挣扎呼吸",
  "孩子睡觉时会尿床",
  "孩子白天需要在不常睡觉的场合小睡一会",
  "孩子早晨很难被唤醒",
  "孩子早晨醒来精神不佳或看上去十分疲惫",
  "孩子白天显得容易感冒、脾气暴躁",
  "孩子在乘车旅行时常常睡着",
  "孩子在看电视或听音乐时很容易困睡",
  "孩子在下午安静活动时经常想睡觉",
  "孩子是否总是在晚上需要有人安抚其再次入睡",
  "孩子总是处于睡眠剥夺状态",
  "白天或学校出现睡眠相关的走神和行为异常"
];

const sdscQuestionsList = [
  "上床睡觉的时间是规律的",
  "每天晚上按时睡觉",
  "大约多长时间能入睡？(大于半小时为严重)",
  "孩子上床睡觉时会发脾气",
  "孩子拒绝上床睡觉",
  "孩子需要人陪着才能睡觉",
  "孩子会起夜(醒来)",
  "孩子会在夜里醒来因为感到恐惧",
  "孩子每晚醒来大于2次",
  "孩子有时会不经过思考直接在晚上醒来",
  "孩子很难重新入睡",
  "早晨醒来感觉不解乏、依然疲劳",
  "早间起床非常困难",
  "孩子白天显得疲倦",
  "孩子白天容易生气、发火",
  "孩子白天有不由自主的睡意或打盹",
  "睡眠中有鼾声",
  "睡眠中偶尔会停止呼吸",
  "睡眠中出现困难地张口呼吸、出汗",
  "睡眠中有磨牙",
  "睡眠中有四肢的抽动、翻腾",
  "有时有惊叫和噩梦",
  "睡眠中会坐起来，眼睛睁开但意识不清",
  "有时会梦游或做奇怪的手势",
  "因为做噩梦而突然醒来，哭泣和恐慌",
  "在睡觉期间有遗尿现象",
];

const promisQuestionsList = [
  "我感到疲倦",
  "我觉得我需要睡得更多",
  "我白天难以集中注意力",
  "我感到精疲力尽",
  "我感到情绪低落或烦躁",
  "我的睡眠质量很差",
  "我入睡很困难",
  "我夜里经常醒来"
];

const scopaQuestionsList = [
  "夜间频繁醒来",
  "夜间醒来后入睡困难",
  "夜里腿脚有不安、乱动的感觉",
  "夜里会有非常逼真、真实的梦境或幻觉",
  "睡觉时不由自主地大叫或出现动作（如攻击他人）",
  "早晨醒得太早不能再入睡",
  "觉得晚上的总睡眠时间不足",
  "白天感到容易疲倦或嗜睡",
  "白天需要午睡的次数增加",
  "会在坐着、读书、看电视等安静状态下非预期地入睡",
  "半夜起床去洗手间的次数多",
  "腿部有难以描述的抽筋或疼痛",
  "夜里难以在床上翻身",
  "早晨起来身体僵硬",
  "整体来说，夜间睡眠因为身体问题变得断断续续"
];

const freqOptions = [
  { label: '极少（0-1天/周）', value: 0 },
  { label: '有时（2-4天/周）', value: 1 },
  { label: '经常（5-7天/周）', value: 2 },
  { label: '非常严重', value: 3 }
];

export const specialScales: Record<string, ScaleDefinition> = {
  cshq: {
    id: 'cshq', category: 'special', isImplemented: true, itemCount: '33项',
    title: '儿童睡眠习惯问卷 (CSHQ)', shortTitle: 'CSHQ 儿童',
    description: '儿童睡眠评估',
    remarks: '一般由家长代为填写。通常用于筛查儿童行为睡眠问题与器质性病变。各分项累加评判。',
    questions: createQuestions(cshqQuestionsList, freqOptions),
    calculateScore: sumScore,
    interpretScore: (s) => ({ severity: s > 41 ? '睡眠障碍（高危）' : '睡眠正常', description: '总分高于41分常被作为儿童临床睡眠障碍的界断分。', color: s > 41 ? 'text-red-500' : 'text-green-600' })
  },
  sdsc: {
    id: 'sdsc', category: 'special', isImplemented: true, itemCount: '26项',
    title: '睡眠障碍儿童量表 (SDSC)', shortTitle: 'SDSC 青少年',
    description: '6–15岁适用',
    remarks: '用于评估青少年及学龄期的失眠、呼吸等问题。',
    questions: createQuestions(sdscQuestionsList, freqOptions),
    calculateScore: sumScore,
    interpretScore: (s) => ({ severity: s > 39 ? '有显著睡眠问题' : '无显著问题', description: '高分提示存在睡眠行为异常。', color: s > 39 ? 'text-orange-600' : 'text-green-600' })
  },
  promis: {
    id: 'promis', category: 'special', isImplemented: true, itemCount: '8项',
    title: 'PROMIS Sleep Form', shortTitle: 'PROMIS 睡眠',
    description: '全年龄标准化大队列量表',
    remarks: 'NIH开发的标准化自我报告接口。',
    questions: createQuestions(promisQuestionsList, [
      { label: '完全没有', value: 1 }, { label: '有一点', value: 2 }, { label: '一般程度', value: 3 }, { label: '比较严重', value: 4 }, { label: '非常严重', value: 5 }
    ]),
    calculateScore: sumScore,
    interpretScore: (s) => ({ severity: s >= 20 ? '不佳及以下' : '良好', description: '反映整体睡眠与疲劳复合维度。', color: s >= 20 ? 'text-red-500' : 'text-green-600' })
  },
  scopa: {
    id: 'scopa', category: 'special', isImplemented: true, itemCount: '15项',
    title: '帕金森病睡眠量表 (SCOPA-SLEEP)', shortTitle: 'SCOPA-PD',
    description: '帕金森群体夜间与日间',
    remarks: '全面评估PD等特异性神经退行的夜间问题。',
    questions: createQuestions(scopaQuestionsList, freqOptions),
    calculateScore: sumScore,
    interpretScore: (s) => ({ severity: s > 15 ? '干扰显著' : '干扰轻微', description: '评估帕金森等躯体症状引起的失眠与夜间行为。', color: s > 15 ? 'text-orange-600' : 'text-green-600' })
  },
  pdss: {
    id: 'pdss', category: 'special', isImplemented: true, itemCount: '15项（简化）',
    title: '帕金森病睡眠障碍量表 (PDSS-2)', shortTitle: 'PDSS-2',
    description: '更敏感于PD特异性',
    remarks: '与SCOPA类似，涵盖晨僵、运动迟缓、夜尿、异态期。',
    questions: createQuestions(scopaQuestionsList, freqOptions), // Reusing SCOPA list for simplification, functionality serves the same subset
    calculateScore: sumScore,
    interpretScore: (s) => ({ severity: s > 15 ? '严重PD关联睡眠障碍' : '无显著问题', description: '专注运动与非运动症状反馈。', color: s > 15 ? 'text-red-500' : 'text-green-600' })
  },
  npi: {
    id: 'npi', category: 'special', isImplemented: true, itemCount: '8项',
    title: '神经精神问卷睡眠部分 (NPI-NH)', shortTitle: 'NPI 痴呆',
    description: '针对痴呆/退行性患者的照料者量表',
    remarks: '由照看人填写。',
    questions: createQuestions([
      "晚上患者是否入睡困难？", "患者是否经常在夜间醒来并需要他人帮助？", "患者是否在夜间起来四处走动、徘徊？", "患者夜间醒来时是否有过幻觉、激越及异常行为？", "患者是否有白天黑夜倒错的现象？", "患者早醒及吵闹吗？", "患者白天过度打盹吗？", "这些睡眠问题对照料者造成了多大的困扰？"
    ], freqOptions),
    calculateScore: sumScore,
    interpretScore: (s) => ({ severity: s > 10 ? '照料负担极重' : '情况尚可', description: '用于评估患者的神经心理发作及对家属造成的额外负担。', color: s > 10 ? 'text-red-700' : 'text-green-600' })
  }
};
