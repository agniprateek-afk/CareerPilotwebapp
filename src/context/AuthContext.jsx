import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { resolveRoadmapCareerId } from '../data/roadmaps/index.js';
import { buildInterestList } from '../services/recommendationEngine';

const AuthContext = createContext(null);

const SESSION_KEY = 'careerpilot_user';
const EMAIL_INDEX_KEY = 'careerpilot_users_index';
const STUDENT_RECORD_PREFIX = 'careerpilot_student_';

const readJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const writeStudentRecord = (student) => {
  if (!student || !student.id) return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(student));
  localStorage.setItem(`${STUDENT_RECORD_PREFIX}${student.id}`, JSON.stringify(student));

  if (student.email) {
    const index = readJson(EMAIL_INDEX_KEY, {});
    index[student.email.trim().toLowerCase()] = student.id;
    localStorage.setItem(EMAIL_INDEX_KEY, JSON.stringify(index));
  }
};

const createEmptyStudent = ({ id, name, email, onboardingComplete = false }) => ({
  id: id || `user_${Date.now()}`,
  name: name || '',
  email: email || '',
  avatar: null,
  university: '',
  onboardingComplete,
  onboardingStep: 0,
  onboardingData: {
    academic: {
      fullName: name || '',
    },
    interests: {
      selectedInterests: [],
      otherInterest: '',
      interestList: [],
    },
  },
  interestList: [],
  selectedCareerId: null,
  roadmapProgress: {},
  roadmapTaskTimestamps: {},
  projectProgress: {},
  createdAt: new Date().toISOString(),
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = readJson(SESSION_KEY, null);
    if (storedUser && storedUser.id) {
      const isolatedRecord = readJson(`${STUDENT_RECORD_PREFIX}${storedUser.id}`, null);
      const activeUser = isolatedRecord || storedUser;
      const normalizedInterests = buildInterestList(activeUser.onboardingData);
      setUser({
        ...activeUser,
        interestList:
          Array.isArray(activeUser.interestList) && activeUser.interestList.length > 0
            ? activeUser.interestList
            : normalizedInterests,
      });
    }
    setLoading(false);
  }, []);

  const persistUser = useCallback((nextUser) => {
    setUser(nextUser);
    if (nextUser) {
      writeStudentRecord(nextUser);
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }, []);

  const login = useCallback((userData) => {
    const { password: _password, confirmPassword: _confirmPassword, ...safeUserData } = userData || {};
    const emailKey = (safeUserData.email || '').trim().toLowerCase();
    const index = readJson(EMAIL_INDEX_KEY, {});
    const existingId = emailKey ? index[emailKey] : null;
    const existingRecord = existingId ? readJson(`${STUDENT_RECORD_PREFIX}${existingId}`, null) : null;

    if (existingRecord) {
      const restored = {
        ...existingRecord,
        name: existingRecord.name || safeUserData.name || '',
      };
      persistUser(restored);
      return Promise.resolve(restored);
    }

    const newReturningUser = createEmptyStudent({
      id: `user_${Date.now()}`,
      name: safeUserData.name || 'Student',
      email: safeUserData.email || '',
      onboardingComplete: true,
    });
    persistUser(newReturningUser);
    return Promise.resolve(newReturningUser);
  }, [persistUser]);

  const signup = useCallback((userData) => {
    const { password: _password, confirmPassword: _confirmPassword, ...safeUserData } = userData || {};
    const newUser = createEmptyStudent({
      id: `user_${Date.now()}`,
      name: safeUserData.name || '',
      email: safeUserData.email || '',
      onboardingComplete: false,
    });
    persistUser(newUser);
    return Promise.resolve(newUser);
  }, [persistUser]);

  const logout = useCallback(() => {
    persistUser(null);
  }, [persistUser]);

  const updateUser = useCallback((updates) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      writeStudentRecord(updated);
      return updated;
    });
  }, []);

  const saveOnboardingProgress = useCallback((onboardingData, onboardingStep) => {
    const interestList = buildInterestList(onboardingData);
    const normalizedOnboardingData = {
      ...onboardingData,
      interests: {
        ...(onboardingData?.interests || {}),
        interestList,
      },
    };
    setUser((prev) => {
      if (!prev) return null;
      const updated = {
        ...prev,
        name: normalizedOnboardingData?.academic?.fullName?.trim() || prev.name,
        onboardingData: normalizedOnboardingData,
        interestList,
        onboardingStep,
      };
      writeStudentRecord(updated);
      return updated;
    });
  }, []);

  const completeOnboarding = useCallback((onboardingData) => {
    const interestList = buildInterestList(onboardingData);
    const normalizedOnboardingData = {
      ...onboardingData,
      interests: {
        ...(onboardingData?.interests || {}),
        interestList,
      },
    };
    setUser((prev) => {
      const base = prev || createEmptyStudent({
        name: normalizedOnboardingData?.academic?.fullName?.trim() || 'Student',
        onboardingComplete: true,
      });
      const updated = {
        ...base,
        name: normalizedOnboardingData?.academic?.fullName?.trim() || base.name,
        university: normalizedOnboardingData?.academic?.college?.trim() || base.university,
        onboardingComplete: true,
        onboardingStep: 3,
        onboardingData: normalizedOnboardingData,
        interestList,
      };
      writeStudentRecord(updated);
      return updated;
    });
  }, []);

  const selectCareer = useCallback((careerId) => {
    const resolvedId = resolveRoadmapCareerId(careerId);
    setUser((prev) => {
      if (!prev) return null;
      const updated = {
        ...prev,
        selectedCareerId: resolvedId,
      };
      writeStudentRecord(updated);
      return updated;
    });
  }, []);

  const toggleRoadmapTask = useCallback((careerId, taskId) => {
    const resolvedId = resolveRoadmapCareerId(careerId);
    setUser((prev) => {
      if (!prev) return null;
      const existingProgress = prev.roadmapProgress || {};
      const existingTimestamps = prev.roadmapTaskTimestamps || {};
      const currentTasks = existingProgress[resolvedId] || [];
      const currentCareerTimestamps = { ...(existingTimestamps[resolvedId] || {}) };
      const isAlreadyDone = currentTasks.includes(taskId);

      let nextTasks;
      if (isAlreadyDone) {
        nextTasks = currentTasks.filter((id) => id !== taskId);
        delete currentCareerTimestamps[taskId];
      } else {
        nextTasks = [...currentTasks, taskId];
        currentCareerTimestamps[taskId] = new Date().toISOString();
      }

      const updated = {
        ...prev,
        roadmapProgress: {
          ...existingProgress,
          [resolvedId]: nextTasks,
        },
        roadmapTaskTimestamps: {
          ...existingTimestamps,
          [resolvedId]: currentCareerTimestamps,
        },
      };
      writeStudentRecord(updated);
      return updated;
    });
  }, []);

  const setRoadmapTasks = useCallback((careerId, taskIds, shouldComplete) => {
    const resolvedId = resolveRoadmapCareerId(careerId);
    const nowIso = new Date().toISOString();

    setUser((prev) => {
      if (!prev) return null;
      const existingProgress = prev.roadmapProgress || {};
      const existingTimestamps = prev.roadmapTaskTimestamps || {};
      const currentSet = new Set(existingProgress[resolvedId] || []);
      const currentCareerTimestamps = { ...(existingTimestamps[resolvedId] || {}) };

      taskIds.forEach((id) => {
        if (shouldComplete) {
          if (!currentSet.has(id)) {
            currentCareerTimestamps[id] = nowIso;
          }
          currentSet.add(id);
        } else {
          currentSet.delete(id);
          delete currentCareerTimestamps[id];
        }
      });

      const updated = {
        ...prev,
        roadmapProgress: {
          ...existingProgress,
          [resolvedId]: Array.from(currentSet),
        },
        roadmapTaskTimestamps: {
          ...existingTimestamps,
          [resolvedId]: currentCareerTimestamps,
        },
      };
      writeStudentRecord(updated);
      return updated;
    });
  }, []);

  const updateProjectProgress = useCallback((careerId, projectId, updates) => {
    const resolvedId = resolveRoadmapCareerId(careerId);
    setUser((prev) => {
      if (!prev) return null;
      const existingProjects = prev.projectProgress || {};
      const careerProjects = existingProjects[resolvedId] || {};
      const currentProject = careerProjects[projectId] || { status: 'not_started', repoUrl: '' };

      const updated = {
        ...prev,
        projectProgress: {
          ...existingProjects,
          [resolvedId]: {
            ...careerProjects,
            [projectId]: {
              ...currentProject,
              ...updates,
              updatedAt: new Date().toISOString(),
            },
          },
        },
      };
      writeStudentRecord(updated);
      return updated;
    });
  }, []);

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    updateUser,
    saveOnboardingProgress,
    completeOnboarding,
    selectCareer,
    toggleRoadmapTask,
    setRoadmapTasks,
    updateProjectProgress,
    isAuthenticated: !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
