import React, { createContext, useContext, useEffect, useState } from 'react';
import { AppState, AppLanguage, Schedule, TimeSlot } from './types';
import { initAudioContext } from './audio';

const DEFAULT_SCHEDULE: Schedule = {
  weekdays: [
    { id: '1', name: 'الحصة الأولى', start: '08:00', end: '08:45' },
    { id: '2', name: 'الحصة الثانية', start: '08:45', end: '09:30' },
    { id: '3', name: 'الفسحة', start: '09:30', end: '10:00' },
    { id: '4', name: 'الحصة الثالثة', start: '10:00', end: '10:45' },
    { id: '5', name: 'الحصة الرابعة', start: '10:45', end: '11:30' },
  ],
  friday: [
    { id: 'f1', name: 'الحصة الأولى', start: '08:00', end: '08:40' },
    { id: 'f2', name: 'الحصة الثانية', start: '08:40', end: '09:20' },
    { id: 'f3', name: 'الفسحة', start: '09:20', end: '09:50' },
    { id: 'f4', name: 'الحصة الثالثة', start: '09:50', end: '10:30' },
  ]
};

const STORAGE_KEY = 'school_bell_state';

interface AppContextType extends AppState {
  setLanguage: (lang: AppLanguage) => void;
  setIsActive: (active: boolean) => void;
  updateSchedule: (schedule: Schedule) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error('Failed to load state from local storage', e);
    }
    return {
      language: 'ar',
      isActive: false,
      schedule: DEFAULT_SCHEDULE,
    };
  });

  // Keep localStorage in sync and update document directory (RTL)
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    document.documentElement.dir = state.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = state.language;
  }, [state]);

  const setLanguage = (language: AppLanguage) => setState(s => ({ ...s, language }));
  
  const setIsActive = (isActive: boolean) => {
    if (isActive) {
      initAudioContext(); // Unlock audio context on user action
    }
    setState(s => ({ ...s, isActive }));
  };
  
  const updateSchedule = (schedule: Schedule) => setState(s => ({ ...s, schedule }));

  return (
    <AppContext.Provider value={{ ...state, setLanguage, setIsActive, updateSchedule }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
