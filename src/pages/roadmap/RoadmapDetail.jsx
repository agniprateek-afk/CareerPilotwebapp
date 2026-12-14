import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getCareerById } from '../../data/careers';
import { getPredefinedCareerById } from '../../data/careerCatalog';
import { learningRoadmaps } from '../../data/roadmaps';
import {
  getRoadmapDataByCareerId,
  resolveRoadmapCareerId,
} from '../../data/roadmaps/index.js';
import Roadmap from '../../components/roadmap/Roadmap';

const normalizeLegacyRoadmap = (legacyRoadmap) => {
  if (!legacyRoadmap) return null;
  return {
    careerId: legacyRoadmap.careerId,
    title: legacyRoadmap.title,
    summary: legacyRoadmap.description,
    estimatedDuration: legacyRoadmap.estimatedDuration,
    flowchart: legacyRoadmap.phases.map((phase, idx) => ({
      id: `${legacyRoadmap.careerId}-node-${idx + 1}`,
      title: phase.title.replace(/^Phase \d+:\s*/i, ''),
      phaseId: phase.id,
      subtitle: phase.description || phase.milestones?.join(' · ') || '',
    })),
    phases: legacyRoadmap.phases.map((phase, idx) => ({
      id: phase.id,
      order: phase.order || idx + 1,
      title: phase.title,
      description: phase.description || '',
      estimatedDuration: phase.duration || '',
      topics: (phase.skills || []).map((skill, sIdx) => ({
        id: `${phase.id}-topic-${sIdx + 1}`,
        title: skill.name,
      })),
      technologies: [],
      tasks: (phase.projects || []).map((proj, pIdx) => ({
        id: `${phase.id}-task-${pIdx + 1}`,
        title: `Build project: ${proj.name}`,
        type: 'assignment',
      })),
      projects: (phase.projects || []).map((proj, pIdx) => ({
        id: `${phase.id}-proj-${pIdx + 1}`,
        title: proj.name,
        level: idx === legacyRoadmap.phases.length - 1 ? 'major' : 'mini',
        description: proj.description || '',
      })),
      milestone: Array.isArray(phase.milestones) ? phase.milestones.join(' • ') : '',
      resources: [],
    })),
  };
};

const RoadmapDetail = () => {
  const { id } = useParams();
  const { user, toggleRoadmapTask, setRoadmapTasks } = useAuth();
  const [guestProgress, setGuestProgress] = useState({});

  const legacyCareer = getCareerById(id);
  const resolvedId = resolveRoadmapCareerId(id);
  const predefinedCareer = getPredefinedCareerById(resolvedId);
  const career = predefinedCareer || legacyCareer;

  const roadmap = useMemo(() => {
    const jsonRoadmap = getRoadmapDataByCareerId(id);
    if (jsonRoadmap) return jsonRoadmap;
    if (legacyCareer?.roadmapId && learningRoadmaps[legacyCareer.roadmapId]) {
      return normalizeLegacyRoadmap(learningRoadmaps[legacyCareer.roadmapId]);
    }
    return null;
  }, [id, legacyCareer]);

  const progressKey = roadmap?.careerId || resolvedId || id;

  const completedItemIds = useMemo(() => {
    if (user) {
      return user.roadmapProgress?.[progressKey] || [];
    }
    return guestProgress[progressKey] || [];
  }, [user, progressKey, guestProgress]);

  const handleToggleItem = (itemId) => {
    if (user) {
      toggleRoadmapTask(progressKey, itemId);
      return;
    }
    setGuestProgress((prev) => {
      const current = prev[progressKey] || [];
      const next = current.includes(itemId)
        ? current.filter((item) => item !== itemId)
        : [...current, itemId];
      return { ...prev, [progressKey]: next };
    });
  };

  const handleSetMultipleItems = (itemIds, shouldComplete) => {
    if (user) {
      setRoadmapTasks(progressKey, itemIds, shouldComplete);
      return;
    }
    setGuestProgress((prev) => {
      const nextSet = new Set(prev[progressKey] || []);
      itemIds.forEach((itemId) => {
        if (shouldComplete) nextSet.add(itemId);
        else nextSet.delete(itemId);
      });
      return { ...prev, [progressKey]: Array.from(nextSet) };
    });
  };

  return (
    <Roadmap
      roadmap={roadmap}
      career={career}
      completedItemIds={completedItemIds}
      onToggleItem={handleToggleItem}
      onSetMultipleItems={handleSetMultipleItems}
      backLink={{
        to: legacyCareer ? `/recommendations/${id}` : '/roadmap',
        label: career?.title ? `Back to ${career.title}` : 'Back to Roadmaps',
      }}
    />
  );
};

export default RoadmapDetail;
