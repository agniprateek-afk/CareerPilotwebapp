import fullStackDeveloper from './full-stack-developer.json';
import frontendDeveloper from './frontend-developer.json';
import backendDeveloper from './backend-developer.json';
import machineLearningEngineer from './machine-learning-engineer.json';
import dataScientist from './data-scientist.json';
import aiEngineer from './ai-engineer.json';
import cybersecurityAnalyst from './cybersecurity-analyst.json';
import cloudEngineer from './cloud-engineer.json';

/**
 * Structured predefined roadmaps keyed by career ID.
 * Each JSON file follows a common schema so Gemini-generated roadmaps
 * can replace or augment these static definitions without UI changes.
 */
export const ROADMAPS_BY_CAREER_ID = {
  'full-stack-developer': fullStackDeveloper,
  'frontend-developer': frontendDeveloper,
  'backend-developer': backendDeveloper,
  'machine-learning-engineer': machineLearningEngineer,
  'data-scientist': dataScientist,
  'ai-engineer': aiEngineer,
  'cybersecurity-analyst': cybersecurityAnalyst,
  'cloud-engineer': cloudEngineer,
};

export const LEGACY_CAREER_ID_ALIASES = {
  ml_engineer: 'machine-learning-engineer',
  fullstack_engineer: 'full-stack-developer',
  data_scientist: 'data-scientist',
  devops_engineer: 'cloud-engineer',
  ux_engineer: 'frontend-developer',
};

export const resolveRoadmapCareerId = (careerId) => {
  if (!careerId || typeof careerId !== 'string') return '';
  return LEGACY_CAREER_ID_ALIASES[careerId] || careerId;
};

export const getRoadmapDataByCareerId = (careerId) => {
  const resolvedId = resolveRoadmapCareerId(careerId);
  if (!resolvedId) return null;
  return ROADMAPS_BY_CAREER_ID[resolvedId] || null;
};

export default ROADMAPS_BY_CAREER_ID;
