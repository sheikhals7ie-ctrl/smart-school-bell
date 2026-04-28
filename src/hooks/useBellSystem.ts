import { useEffect, useRef, useState } from 'react';
import { useAppContext } from '../store';
import { playBellSound, playVoiceAnnouncement } from '../audio';
import { t } from '../i18n';

export const useBellSystem = () => {
  const { isActive, schedule, language } = useAppContext();
  const [currentTime, setCurrentTime] = useState(new Date());
  const lastTriggered = useRef<string | null>(null);

  useEffect(() => {
    // Check every second
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      if (!isActive) return;

      const isFriday = now.getDay() === 5;
      const todaySchedule = isFriday ? schedule.friday : schedule.weekdays;
      
      const hours = now.getHours().toString().padStart(2, '0');
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const timeString = `${hours}:${minutes}`;

      // Prevent triggering multiple times in the same minute
      if (lastTriggered.current === timeString) return;

      const startedClass = todaySchedule.find(c => c.start === timeString);
      const endedClass = todaySchedule.find(c => c.end === timeString);

      if (startedClass || endedClass) {
        lastTriggered.current = timeString;
        
        const triggerAlert = async () => {
          await playBellSound();
          if (startedClass) {
            await playVoiceAnnouncement(t('class_started', language), language);
          } else if (endedClass) {
            await playVoiceAnnouncement(t('class_ended', language), language);
          }
        };

        triggerAlert();
      }

    }, 1000);

    return () => clearInterval(interval);
  }, [isActive, schedule, language]);

  return { currentTime };
};
