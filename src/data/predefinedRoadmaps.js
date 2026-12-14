import {
  ROADMAPS_BY_CAREER_ID,
  getRoadmapDataByCareerId,
} from './roadmaps/index.js';

export const PREDEFINED_ROADMAPS = ROADMAPS_BY_CAREER_ID;

export const getPredefinedRoadmapByCareerId = (careerId) =>
  getRoadmapDataByCareerId(careerId);
