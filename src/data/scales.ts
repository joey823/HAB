import { ScaleCategory, CATEGORY_LABELS, Option, Question, ScaleDefinition } from './scales/types';
import { insomniaScales } from './scales/insomnia';
import { sleepinessScales } from './scales/sleepiness';
import { osaScales } from './scales/osa';
import { rlsScales } from './scales/rls';
import { circadianScales } from './scales/circadian';
import { cognitionScales } from './scales/cognition';
import { specialScales } from './scales/special';

export type { ScaleCategory, Option, Question, ScaleDefinition };
export { CATEGORY_LABELS };

export const scales: Record<string, ScaleDefinition> = {
  ...insomniaScales,
  ...sleepinessScales,
  ...osaScales,
  ...rlsScales,
  ...circadianScales,
  ...cognitionScales,
  ...specialScales
};
