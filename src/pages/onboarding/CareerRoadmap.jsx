import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getPredefinedCareerById } from '../../data/careerCatalog';
import { getRoadmapDataByCareerId } from '../../data/roadmaps/index.js';
import Roadmap from '../../components/roadmap/Roadmap';

const CareerRoadmap = () => {
  const { careerId } = useParams();
  const { user, toggleRoadmapTask, setRoadmapTasks } = useAuth();

  const roadmap = getRoadmapDataByCareerId(careerId);
  const career = getPredefinedCareerById(careerId);

  // Guest fallback state if previewed before signing in; signed-in users persist in AuthContext (careerpilot_user)
  const [guestProgress, setGuestProgress] = useState({});

  const completedItemIds = useMemo(() => {
    if (user) {
      return user.roadmapProgress?.[careerId] || [];
    }
    return guestProgress[careerId] || [];
  }, [user, careerId, guestProgress]);

  const handleToggleItem = (itemId) => {
    if (user) {
      toggleRoadmapTask(careerId, itemId);
      return;
    }
    setGuestProgress((prev) => {
      const current = prev[careerId] || [];
      const next = current.includes(itemId)
        ? current.filter((id) => id !== itemId)
        : [...current, itemId];
      return { ...prev, [careerId]: next };
    });
  };

  const handleSetMultipleItems = (itemIds, shouldComplete) => {
    if (user) {
      setRoadmapTasks(careerId, itemIds, shouldComplete);
      return;
    }
    setGuestProgress((prev) => {
      const nextSet = new Set(prev[careerId] || []);
      itemIds.forEach((id) => {
        if (shouldComplete) nextSet.add(id);
        else nextSet.delete(id);
      });
      return { ...prev, [careerId]: Array.from(nextSet) };
    });
  };

  return (
    <Roadmap
      roadmap={roadmap}
      career={career}
      completedItemIds={completedItemIds}
      onToggleItem={handleToggleItem}
      onSetMultipleItems={handleSetMultipleItems}
    />
  );
};

export default CareerRoadmap;
