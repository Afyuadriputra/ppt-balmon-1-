import { PRAKOM_ACTIVITIES } from './activities';
import { PRAKOM_COMPETENCIES } from './competencies';
import { EVIDENCE_ITEMS, EVIDENCE_MAP } from './evidence';
import { MAPPING_DISCLAIMER, REGULATIONS } from './regulations';
import type { ActivityCategory, PrakomActivity, PrakomSummary } from './types';

export * from './types';
export {
  PRAKOM_ACTIVITIES,
  PRAKOM_COMPETENCIES,
  EVIDENCE_ITEMS,
  EVIDENCE_MAP,
  MAPPING_DISCLAIMER,
  REGULATIONS,
};

export const ACTIVITY_CATEGORIES: ActivityCategory[] = [
  'Manajemen Layanan TI',
  'Pengelolaan Data',
  'Audit TI',
  'Jaringan dan Infrastruktur TI',
  'Sistem Informasi',
  'Pengolahan Data dan Spasial',
  'Multimedia',
];

export function getPrakomSummary(
  activities: PrakomActivity[] = PRAKOM_ACTIVITIES,
  customLearningTargets?: Set<number>
): PrakomSummary {
  const isTarget = (a: PrakomActivity) =>
    customLearningTargets ? customLearningTargets.has(a.id) : a.learningTarget;

  const documented = activities.filter((a) => a.status === 'documented').length;
  const partial = activities.filter((a) => a.status === 'partial').length;
  const notEvidenced = activities.filter((a) => a.status === 'not_evidenced').length;
  const learningTargets = activities.filter(isTarget).length;
  const pendingAttribution = activities.filter(
    (a) => a.attribution !== 'confirmed_personal_contribution'
  ).length;

  const byCategory = ACTIVITY_CATEGORIES.map((category) => {
    const items = activities.filter((a) => a.category === category);
    return {
      category,
      total: items.length,
      documented: items.filter((a) => a.status === 'documented').length,
      partial: items.filter((a) => a.status === 'partial').length,
      notEvidenced: items.filter((a) => a.status === 'not_evidenced').length,
      learningTargets: items.filter(isTarget).length,
    };
  });

  return {
    total: activities.length,
    documented,
    partial,
    notEvidenced,
    learningTargets,
    pendingAttribution,
    byCategory,
  };
}

export function getActivitiesByIds(ids: number[]): PrakomActivity[] {
  const map = new Map(PRAKOM_ACTIVITIES.map((a) => [a.id, a]));
  return ids.map((id) => map.get(id)).filter((a): a is PrakomActivity => Boolean(a));
}

export function getActivitiesBySlide(slideNumber: number): PrakomActivity[] {
  return PRAKOM_ACTIVITIES.filter((a) => a.relevantSlides?.includes(slideNumber));
}
