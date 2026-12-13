import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { mockUser } from '../data/user';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('careerpilot_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('careerpilot_user');
      }
    }
    setLoading(false);
  }, []);

  const persistUser = useCallback((nextUser) => {
    setUser(nextUser);
    if (nextUser) {
      localStorage.setItem('careerpilot_user', JSON.stringify(nextUser));
    } else {
      localStorage.removeItem('careerpilot_user');
    }
  }, []);

  const login = useCallback((userData) => {
    const { password: _password, confirmPassword: _confirmPassword, ...safeUserData } = userData || {};
    const userWithDefaults = {
      ...mockUser,
      ...safeUserData,
      onboardingComplete: true,
      assessmentComplete: false,
    };
    persistUser(userWithDefaults);
    return Promise.resolve(userWithDefaults);
  }, [persistUser]);

  const signup = useCallback((userData) => {
    const { password: _password, confirmPassword: _confirmPassword, ...safeUserData } = userData || {};
    const newUser = {
      ...mockUser,
      ...safeUserData,
      id: `user_${Date.now()}`,
      createdAt: new Date().toISOString(),
      onboardingComplete: false,
      onboardingStep: 0,
      onboardingData: {
        academic: {
          fullName: safeUserData.name || '',
        },
      },
      selectedCareerId: null,
      assessmentComplete: false,
    };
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
      localStorage.setItem('careerpilot_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const saveOnboardingProgress = useCallback((onboardingData, onboardingStep) => {
    setUser((prev) => {
      if (!prev) return null;
      const updated = {
        ...prev,
        name: onboardingData?.academic?.fullName?.trim() || prev.name,
        onboardingData,
        onboardingStep,
      };
      localStorage.setItem('careerpilot_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const completeOnboarding = useCallback((onboardingData) => {
    setUser((prev) => {
      const base = prev || { ...mockUser, id: `user_${Date.now()}` };
      const updated = {
        ...base,
        name: onboardingData?.academic?.fullName?.trim() || base.name,
        university: onboardingData?.academic?.college?.trim() || base.university,
        onboardingComplete: true,
        onboardingStep: 3,
        onboardingData,
      };
      localStorage.setItem('careerpilot_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const selectCareer = useCallback((careerId) => {
    setUser((prev) => {
      const base = prev || { ...mockUser, id: `user_${Date.now()}`, onboardingComplete: true };
      const updated = {
        ...base,
        selectedCareerId: careerId,
      };
      localStorage.setItem('careerpilot_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const toggleRoadmapTask = useCallback((careerId, taskId) => {
    setUser((prev) => {
      if (!prev) return null;
      const existingProgress = prev.roadmapProgress || {};
      const currentTasks = existingProgress[careerId] || [];
      const nextTasks = currentTasks.includes(taskId)
        ? currentTasks.filter((id) => id !== taskId)
        : [...currentTasks, taskId];
      const updated = {
        ...prev,
        roadmapProgress: {
          ...existingProgress,
          [careerId]: nextTasks,
        },
      };
      localStorage.setItem('careerpilot_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const setRoadmapTasks = useCallback((careerId, taskIds, shouldComplete) => {
    setUser((prev) => {
      if (!prev) return null;
      const existingProgress = prev.roadmapProgress || {};
      const currentSet = new Set(existingProgress[careerId] || []);
      taskIds.forEach((id) => {
        if (shouldComplete) currentSet.add(id);
        else currentSet.delete(id);
      });
      const updated = {
        ...prev,
        roadmapProgress: {
          ...existingProgress,
          [careerId]: Array.from(currentSet),
        },
      };
      localStorage.setItem('careerpilot_user', JSON.stringify(updated));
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
