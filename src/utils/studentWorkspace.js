import { PREDEFINED_CAREERS, getPredefinedCareerById } from '../data/careerCatalog';
import { getRoadmapDataByCareerId, resolveRoadmapCareerId } from '../data/roadmaps/index.js';

export const getLocalDateKey = (input = new Date()) => {
  const d = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(d.getTime())) return '';
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const shiftDateKey = (dateKey, deltaDays) => {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(y, m - 1, d + deltaDays);
  return getLocalDateKey(dt);
};

const getStartOfLocalWeekKey = (now = new Date()) => {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const day = d.getDay(); // 0 = Sun, 1 = Mon ...
  const diffToMonday = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diffToMonday);
  return getLocalDateKey(d);
};

export const formatActivityTimestamp = (isoString) => {
  if (!isoString) return 'No activity yet';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'No activity yet';

  const todayKey = getLocalDateKey(new Date());
  const yesterdayKey = shiftDateKey(todayKey, -1);
  const targetKey = getLocalDateKey(date);

  const timeStr = date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  if (targetKey === todayKey) return `Today at ${timeStr}`;
  if (targetKey === yesterdayKey) return `Yesterday at ${timeStr}`;
  return date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
};

const extractCheckableItems = (roadmap) => {
  if (!roadmap) return [];
  const orderedPhases = [...(roadmap.phases || [])].sort((a, b) => (a.order || 0) - (b.order || 0));
  const items = [];

  orderedPhases.forEach((phase, pIdx) => {
    const phaseOrder = phase.order || pIdx + 1;
    const shortPhaseTitle = phase.title.replace(/^Phase \d+:\s*/i, '');

    (phase.topics || []).forEach((t, idx) => {
      const id = typeof t === 'string' ? `${phase.id}-topic-${idx}` : t.id;
      const title = typeof t === 'string' ? t : t.title;
      items.push({
        id,
        title,
        kind: 'Topic',
        phaseId: phase.id,
        phaseOrder,
        phaseTitle: phase.title,
        shortPhaseTitle,
        phaseDescription: phase.description || '',
      });
    });

    (phase.tasks || []).forEach((t, idx) => {
      const id = typeof t === 'string' ? `${phase.id}-task-${idx}` : t.id;
      const title = typeof t === 'string' ? t : t.title;
      items.push({
        id,
        title,
        kind: t?.type === 'assignment' ? 'Assignment' : 'Checklist',
        phaseId: phase.id,
        phaseOrder,
        phaseTitle: phase.title,
        shortPhaseTitle,
        phaseDescription: phase.description || '',
      });
    });
  });

  return items;
};

export const getRoadmapSnapshot = (careerId, roadmapProgress = {}, roadmapTaskTimestamps = {}) => {
  const resolvedId = resolveRoadmapCareerId(careerId);
  const roadmap = getRoadmapDataByCareerId(resolvedId);
  const career = getPredefinedCareerById(resolvedId);
  if (!roadmap || !career) return null;

  const completedIds = roadmapProgress?.[resolvedId] || [];
  const completedSet = new Set(completedIds);
  const careerTimestamps = roadmapTaskTimestamps?.[resolvedId] || {};

  const orderedPhases = [...(roadmap.phases || [])].sort((a, b) => (a.order || 0) - (b.order || 0));
  const allItems = extractCheckableItems(roadmap);
  const totalTasks = allItems.length;
  const completedTasks = allItems.filter((item) => completedSet.has(item.id)).length;
  const overallPercent = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const phases = orderedPhases.map((phase, index) => {
    const phaseItems = allItems.filter((item) => item.phaseId === phase.id);
    const done = phaseItems.filter((item) => completedSet.has(item.id)).length;
    const total = phaseItems.length;
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    return {
      id: phase.id,
      order: phase.order || index + 1,
      title: phase.title,
      shortTitle: phase.title.replace(/^Phase \d+:\s*/i, ''),
      description: phase.description || '',
      estimatedDuration: phase.estimatedDuration || '',
      done,
      total,
      percent,
      completed: total > 0 && done === total,
      inProgress: done > 0 && done < total,
      technologies: phase.technologies || [],
    };
  });

  const nextIncompleteItem = allItems.find((item) => !completedSet.has(item.id)) || null;
  const currentPhase =
    phases.find((p) => !p.completed) ||
    phases[phases.length - 1] ||
    null;

  let lastActivityTimestamp = null;
  Object.entries(careerTimestamps).forEach(([itemId, ts]) => {
    if (completedSet.has(itemId) && ts) {
      if (!lastActivityTimestamp || new Date(ts) > new Date(lastActivityTimestamp)) {
        lastActivityTimestamp = ts;
      }
    }
  });

  return {
    careerId: resolvedId,
    careerTitle: career.title,
    category: career.category,
    roadmapTitle: roadmap.title,
    estimatedDuration: roadmap.estimatedDuration,
    totalTasks,
    completedTasks,
    overallPercent,
    completedPhases: phases.filter((p) => p.completed).length,
    totalPhases: phases.length,
    currentPhase,
    nextIncompleteItem,
    lastActivityTimestamp,
    phases,
  };
};

export const getStudentActiveRoadmaps = (user) => {
  const progressMap = user?.roadmapProgress || {};
  const timestampsMap = user?.roadmapTaskTimestamps || {};
  const selectedId = resolveRoadmapCareerId(user?.selectedCareerId);

  const ids = new Set();
  if (selectedId && getRoadmapDataByCareerId(selectedId)) {
    ids.add(selectedId);
  }
  Object.entries(progressMap).forEach(([cid, items]) => {
    const resolved = resolveRoadmapCareerId(cid);
    if (Array.isArray(items) && items.length > 0 && getRoadmapDataByCareerId(resolved)) {
      ids.add(resolved);
    }
  });

  const snapshots = Array.from(ids)
    .map((id) => getRoadmapSnapshot(id, progressMap, timestampsMap))
    .filter(Boolean);

  snapshots.sort((a, b) => {
    if (a.careerId === selectedId) return -1;
    if (b.careerId === selectedId) return 1;
    return b.overallPercent - a.overallPercent;
  });

  return snapshots;
};

export const computeStudentActivityMetrics = (user) => {
  const progressMap = user?.roadmapProgress || {};
  const timestampsMap = user?.roadmapTaskTimestamps || {};

  const todayKey = getLocalDateKey(new Date());
  const yesterdayKey = shiftDateKey(todayKey, -1);
  const weekStartKey = getStartOfLocalWeekKey(new Date());

  const activeDateKeys = new Set();
  const completionRecords = [];

  Object.entries(timestampsMap).forEach(([rawCareerId, itemsObj]) => {
    const careerId = resolveRoadmapCareerId(rawCareerId);
    const roadmap = getRoadmapDataByCareerId(careerId);
    const career = getPredefinedCareerById(careerId);
    const completedSet = new Set(progressMap[careerId] || progressMap[rawCareerId] || []);
    const allItems = extractCheckableItems(roadmap);
    const itemLookup = Object.fromEntries(allItems.map((it) => [it.id, it]));

    Object.entries(itemsObj || {}).forEach(([itemId, ts]) => {
      if (!ts || !completedSet.has(itemId)) return;
      const dateKey = getLocalDateKey(ts);
      if (!dateKey) return;

      activeDateKeys.add(dateKey);
      const itemMeta = itemLookup[itemId];
      completionRecords.push({
        careerId,
        careerTitle: career?.title || careerId,
        itemId,
        title: itemMeta?.title || 'Roadmap item',
        phaseTitle: itemMeta?.shortPhaseTitle || '',
        completedAt: ts,
        dateKey,
      });
    });
  });

  completionRecords.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));

  const tasksCompletedToday = completionRecords.filter((r) => r.dateKey === todayKey).length;
  const tasksCompletedThisWeek = completionRecords.filter(
    (r) => r.dateKey >= weekStartKey && r.dateKey <= todayKey
  ).length;

  // Calculate current learning streak in local timezone
  let currentStreak = 0;
  let cursor = activeDateKeys.has(todayKey)
    ? todayKey
    : activeDateKeys.has(yesterdayKey)
      ? yesterdayKey
      : null;

  while (cursor && activeDateKeys.has(cursor)) {
    currentStreak += 1;
    cursor = shiftDateKey(cursor, -1);
  }

  // Longest streak across all recorded dates
  const sortedDates = Array.from(activeDateKeys).sort();
  let longestStreak = 0;
  let running = 0;
  let prev = null;
  sortedDates.forEach((dateKey) => {
    if (prev && shiftDateKey(prev, 1) === dateKey) {
      running += 1;
    } else {
      running = 1;
    }
    if (running > longestStreak) longestStreak = running;
    prev = dateKey;
  });

  const lastCompletedItem = completionRecords[0] || null;
  const lastActivityTimestamp = lastCompletedItem?.completedAt || null;

  // Completed projects count from projectProgress
  const projectProgressMap = user?.projectProgress || {};
  let completedProjectsCount = 0;
  Object.values(projectProgressMap).forEach((careerProjects) => {
    Object.values(careerProjects || {}).forEach((proj) => {
      if (proj?.status === 'completed') completedProjectsCount += 1;
    });
  });

  return {
    currentStreak,
    longestStreak,
    tasksCompletedToday,
    tasksCompletedThisWeek,
    totalTasksCompleted: completionRecords.length,
    completedProjectsCount,
    lastCompletedItem,
    lastActivityTimestamp,
    activeDates: sortedDates,
    recentHistory: completionRecords.slice(0, 10),
  };
};

export const getProjectsForCareer = (careerId, projectProgress = {}) => {
  const resolvedId = resolveRoadmapCareerId(careerId);
  const roadmap = getRoadmapDataByCareerId(resolvedId);
  if (!roadmap) return [];

  const savedProjects = projectProgress?.[resolvedId] || {};

  return (roadmap.phases || []).flatMap((phase) =>
    (phase.projects || []).map((project) => {
      const saved = savedProjects[project.id] || {};
      const isMajor = project.level === 'major';
      return {
        id: project.id,
        careerId: resolvedId,
        title: project.title,
        description: project.description,
        level: project.level || 'mini',
        difficulty: isMajor ? 'Intermediate / Advanced' : 'Beginner / Intermediate',
        estimatedDuration: phase.estimatedDuration || (isMajor ? '2–3 weeks' : '1 week'),
        requiredSkills: (phase.technologies || []).slice(0, 5),
        phaseTitle: phase.title,
        phaseOrder: phase.order,
        status: saved.status || 'not_started',
        repoUrl: saved.repoUrl || '',
        updatedAt: saved.updatedAt || null,
      };
    })
  );
};

export const searchCareersAndTopics = (query) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results = [];
  PREDEFINED_CAREERS.forEach((career) => {
    const roadmap = getRoadmapDataByCareerId(career.id);
    if (
      career.title.toLowerCase().includes(q) ||
      career.category.toLowerCase().includes(q) ||
      career.technologies.some((t) => t.toLowerCase().includes(q))
    ) {
      results.push({
        type: 'career',
        careerId: career.id,
        title: career.title,
        subtitle: career.category,
        href: `/explore-career/${career.id}`,
      });
    }

    (roadmap?.phases || []).forEach((phase) => {
      const matchedTopic = (phase.topics || []).find((t) => {
        const title = typeof t === 'string' ? t : t.title;
        return title.toLowerCase().includes(q);
      });
      const matchedTech = (phase.technologies || []).find((t) =>
        t.toLowerCase().includes(q)
      );
      if (matchedTopic || matchedTech || phase.title.toLowerCase().includes(q)) {
        const topicTitle =
          typeof matchedTopic === 'string'
            ? matchedTopic
            : matchedTopic?.title || matchedTech || phase.title;
        results.push({
          type: 'topic',
          careerId: career.id,
          phaseId: phase.id,
          title: topicTitle,
          subtitle: `${career.title} · ${phase.title}`,
          href: `/career-roadmap/${career.id}?phase=${encodeURIComponent(phase.id)}`,
        });
      }
    });
  });

  return results.slice(0, 6);
};
