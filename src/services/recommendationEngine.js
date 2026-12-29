import careerDomainsData from '../data/careerDomains.json' with { type: 'json' };

export const RECOMMENDATION_THRESHOLD = 50;

const normalizeToken = (value) =>
  typeof value === 'string' ? value.trim().toLowerCase() : '';

const dedupeStrings = (items = []) => {
  const seen = new Set();
  const result = [];

  items.forEach((item) => {
    if (typeof item !== 'string') return;
    const trimmed = item.trim();
    const key = trimmed.toLowerCase();
    if (!trimmed || seen.has(key)) return;
    seen.add(key);
    result.push(trimmed);
  });

  return result;
};

/**
 * Returns the local structured career-domain dataset.
 * Mirrors the future PostgreSQL / FastAPI response shape.
 */
export const getLocalCareerDomains = () => careerDomainsData;

/**
 * Async-ready loader for career domains. Uses the FastAPI endpoint when
 * configured, falling back cleanly to the local JSON dataset.
 */
export const fetchCareerDomains = async (apiBaseUrl = '') => {
  if (!apiBaseUrl) {
    return getLocalCareerDomains();
  }

  const endpoint = `${apiBaseUrl.replace(/\/$/, '')}/api/career-domains`;
  const response = await fetch(endpoint);
  if (!response.ok) {
    throw new Error(`Failed to load career domains (${response.status})`);
  }
  return response.json();
};

/**
 * Builds a deduplicated `interestList` array from student onboarding data,
 * combining selected domain interests, custom "Other" entries, and selected skills.
 */
export const buildInterestList = (onboardingData) => {
  if (!onboardingData) return [];

  const explicitList = Array.isArray(onboardingData?.interests?.interestList)
    ? onboardingData.interests.interestList
    : [];

  const selectedInterests = (onboardingData?.interests?.selectedInterests || []).filter(
    (item) => item && item !== 'Other'
  );

  const otherInterestRaw = onboardingData?.interests?.otherInterest || '';
  const otherTokens = otherInterestRaw
    .split(/[,/;]+/)
    .map((part) => part.trim())
    .filter(Boolean);

  const skillsBlock = onboardingData?.skills || {};
  const selectedSkills = [
    ...(skillsBlock.programmingLanguages || []),
    ...(skillsBlock.technicalSkills || []),
    ...(skillsBlock.frameworksAndTools || []),
  ];

  const derived = dedupeStrings([
    ...selectedInterests,
    ...otherTokens,
    ...selectedSkills,
  ]);

  // Fall back to an explicitly provided interestList if raw onboarding fields are absent.
  return derived.length > 0 ? derived : dedupeStrings(explicitList);
};

export const extractUserInterestList = (user) => {
  if (Array.isArray(user?.interestList) && user.interestList.length > 0) {
    return dedupeStrings(user.interestList);
  }
  return buildInterestList(user?.onboardingData);
};

/**
 * Compares a student's `interestList` against a career domain's `requiredSkills`,
 * incrementing points for every positive match and computing a percentage match score.
 */
export const scoreCareerDomain = (interestList = [], domain) => {
  const requiredSkills = Array.isArray(domain?.requiredSkills) ? domain.requiredSkills : [];
  const normalizedInterests = new Set(
    (Array.isArray(interestList) ? interestList : [])
      .map(normalizeToken)
      .filter(Boolean)
  );

  let points = 0;
  const matchedSkills = [];
  const missingSkills = [];

  requiredSkills.forEach((skill) => {
    const normalizedSkill = normalizeToken(skill);
    if (normalizedSkill && normalizedInterests.has(normalizedSkill)) {
      points += 1;
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  });

  const totalRequiredSkills = requiredSkills.length;
  const matchScore =
    totalRequiredSkills > 0 ? Math.round((points / totalRequiredSkills) * 100) : 0;

  return {
    id: domain.id,
    domainName: domain.domainName,
    requiredSkills,
    points,
    totalRequiredSkills,
    matchScore,
    matchedSkills,
    missingSkills,
    isRecommended: matchScore > RECOMMENDATION_THRESHOLD,
  };
};

/**
 * Evaluates all career domains against `interestList` and sorts descending by matchScore.
 */
export const evaluateAllCareerDomains = (
  interestList = [],
  domains = getLocalCareerDomains()
) => {
  return domains
    .map((domain, index) => ({
      ...scoreCareerDomain(interestList, domain),
      _catalogIndex: index,
    }))
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
      if (b.points !== a.points) return b.points - a.points;
      return a._catalogIndex - b._catalogIndex;
    })
    .map(({ _catalogIndex, ...rest }) => rest);
};

/**
 * Returns only career domains scoring strictly above 50%, sorted by matchScore descending.
 */
export const getRecommendedCareerDomains = (
  interestList = [],
  domains = getLocalCareerDomains()
) => {
  return evaluateAllCareerDomains(interestList, domains).filter(
    (domain) => domain.matchScore > RECOMMENDATION_THRESHOLD
  );
};
