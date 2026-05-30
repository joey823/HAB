export type ScaleCategory = 'insomnia' | 'sleepiness' | 'osa' | 'rls' | 'circadian' | 'cognition' | 'special';

export const CATEGORY_LABELS: Record<ScaleCategory, { title: string; desc: string }> = {
  insomnia: { title: '一、睡眠质量与失眠评估', desc: '综合评估睡眠质量，测定失眠严重度' },
  sleepiness: { title: '二、日间嗜睡与警觉功能', desc: '评估日常情境中的入睡倾向与警觉度' },
  osa: { title: '三、睡眠呼吸障碍筛查', desc: '睡眠呼吸暂停综合征（OSA）高危筛查' },
  rls: { title: '四、不宁腿综合征 (RLS) / 周期性肢体运动', desc: '评估RLS严重程度及对生活的影响' },
  circadian: { title: '五、昼夜节律与睡眠偏好', desc: '评估昼夜节律类型、社会性时差' },
  cognition: { title: '六、睡眠认知、情绪与疲劳', desc: '评估错误睡眠认知、疲劳、焦虑抑郁' },
  special: { title: '七、特定人群量表', desc: '针对儿童、青少年、帕金森病、痴呆等群体' },
};

export interface Option {
  label: string;
  value: number;
}

export interface Question {
  id: string;
  text: string;
  options: Option[];
}

export interface ScaleDefinition {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  remarks?: string;
  category: ScaleCategory;
  isImplemented: boolean;
  itemCount: number | string;
  questions: Question[];
  calculateScore: (answers: Record<string, number>) => number;
  interpretScore: (score: number) => { severity: string; description: string; color: string };
}

export const sumScore = (answers: Record<string, number>) => Object.values(answers).reduce((sum, val) => sum + val, 0);

export const createQuestions = (texts: string[], options: Option[]): Question[] => {
  return texts.map((text, i) => ({
    id: `q${i + 1}`,
    text: `${i + 1}. ${text}`,
    options: options
  }));
};
