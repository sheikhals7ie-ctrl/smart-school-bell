import React, { useMemo } from 'react';
import { useAppContext } from '../store';
import { useBellSystem } from '../hooks/useBellSystem';
import { t } from '../i18n';
import { format } from 'date-fns';
import { arSA, enUS } from 'date-fns/locale';
import { Bell, BellOff, Clock, CalendarDays } from 'lucide-react';
import { clsx } from 'clsx';

export const Dashboard: React.FC = () => {
  const { isActive, setIsActive, schedule, language } = useAppContext();
  const { currentTime } = useBellSystem();

  const isFriday = currentTime.getDay() === 5;
  const todaySchedule = isFriday ? schedule.friday : schedule.weekdays;

  const nextClassEvent = useMemo(() => {
    const now = currentTime;
    const currentMins = now.getHours() * 60 + now.getMinutes();

    let nextEvent = null;
    let nextEventMins = Infinity;

    todaySchedule.forEach(c => {
      const [startH, startM] = c.start.split(':').map(Number);
      const startTotal = startH * 60 + startM;
      if (startTotal > currentMins && startTotal < nextEventMins) {
        nextEventMins = startTotal;
        nextEvent = { type: 'start', time: c.start, name: c.name };
      }

      const [endH, endM] = c.end.split(':').map(Number);
      const endTotal = endH * 60 + endM;
      if (endTotal > currentMins && endTotal < nextEventMins) {
        nextEventMins = endTotal;
        nextEvent = { type: 'end', time: c.end, name: c.name };
      }
    });

    return nextEvent;
  }, [currentTime, todaySchedule]);

  const dateLocale = language === 'ar' ? arSA : enUS;

  return (
    <div className="flex flex-col items-center justify-center p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Current Time Section */}
      <div className="text-center space-y-2">
        <h2 className="text-xl font-medium text-gray-500">{format(currentTime, 'EEEE, d MMMM yyyy', { locale: dateLocale })}</h2>
        <div className="text-6xl sm:text-8xl font-bold text-gray-800 tracking-tight font-mono">
          {format(currentTime, 'HH:mm:ss')}
        </div>
      </div>

      {/* Main Toggle */}
      <div className="flex flex-col items-center">
        <button
          onClick={() => setIsActive(!isActive)}
          className={clsx(
            "relative overflow-hidden group flex items-center justify-center w-32 h-32 rounded-full shadow-lg transition-all duration-300 md:hover:scale-105 active:scale-95 focus:outline-none focus:ring-4 focus:ring-opacity-50",
            isActive ? "bg-green-500 focus:ring-green-600 shadow-green-500/40" : "bg-red-500 focus:ring-red-600 shadow-red-500/40"
          )}
        >
          {isActive ? (
            <Bell className="w-16 h-16 text-white drop-shadow-md animate-pulse" />
          ) : (
            <BellOff className="w-16 h-16 text-white drop-shadow-md opacity-80" />
          )}
        </button>
        <p className={clsx("mt-6 text-xl font-semibold", isActive ? "text-green-600" : "text-red-500")}>
          {isActive ? t('system_active', language) : t('system_inactive', language)}
        </p>
        {!isActive && (
          <p className="mt-2 text-sm text-gray-500 text-center max-w-xs">{t('activate_to_start', language)}</p>
        )}
      </div>

      {/* Next Bell Info */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
          <Clock className="w-6 h-6 text-blue-500" />
          <h3 className="text-lg font-semibold text-gray-800">{t('next_bell', language)}</h3>
        </div>
        
        {nextClassEvent ? (
          <div className="flex justify-between items-center bg-blue-50/50 p-4 rounded-xl border border-blue-100/50">
            <div>
              <p className="font-medium text-gray-900 border-b border-gray-200 pb-1 mb-1">
                {(nextClassEvent as any).name} 
              </p>
              <p className="text-sm text-gray-500">
                {(nextClassEvent as any).type === 'start' ? t('start_time', language) : t('end_time', language)}
              </p>
            </div>
            <div className="text-2xl font-bold text-blue-600 font-mono">
              {(nextClassEvent as any).time}
            </div>
          </div>
        ) : (
          <p className="text-gray-500 text-center py-4 bg-gray-50 rounded-xl">{t('no_upcoming_bells', language)}</p>
        )}
      </div>

      {/* Today's Schedule Preview */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-gray-100 p-6 pb-2">
        <div className="flex items-center space-x-3 rtl:space-x-reverse mb-4">
          <CalendarDays className="w-6 h-6 text-indigo-500" />
          <h3 className="text-lg font-semibold text-gray-800">{t('classes_today', language)} ({isFriday ? t('friday_schedule', language) : t('weekdays_schedule', language)})</h3>
        </div>
        <div className="space-y-3 max-h-48 overflow-y-auto pr-2 pb-4">
          {todaySchedule.length > 0 ? (
            todaySchedule.map((c, i) => (
              <div key={i} className="flex justify-between items-center text-sm py-2 border-b border-gray-50 last:border-0 hover:bg-gray-50 px-2 rounded transition-colors">
                <span className="font-medium text-gray-700 truncate w-32">{c.name}</span>
                <span className="text-gray-500 font-mono">{c.start} - {c.end}</span>
              </div>
            ))
          ) : (
             <p className="text-gray-500 text-center py-2">{t('no_classes_today', language)}</p>
          )}
        </div>
      </div>
    </div>
  );
};
