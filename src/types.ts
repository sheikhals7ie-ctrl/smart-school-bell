export interface TimeSlot {
  id: string;
  name: string;
  start: string; // HH:mm format
  end: string;
}

export interface Schedule {
  weekdays: TimeSlot[];
  friday: TimeSlot[];
}

export type AppLanguage = 'ar' | 'en';

export interface AppState {
  language: AppLanguage;
  isActive: boolean;
  schedule: Schedule;
}
