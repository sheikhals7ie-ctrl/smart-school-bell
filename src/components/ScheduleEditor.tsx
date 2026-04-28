import React, { useState } from 'react';
import { useAppContext } from '../store';
import { t } from '../i18n';
import { TimeSlot } from '../types';
import { Plus, Trash2, Clock, Check } from 'lucide-react';
import { clsx } from 'clsx';

export const ScheduleEditor: React.FC = () => {
  const { schedule, updateSchedule, language } = useAppContext();
  const [activeTab, setActiveTab] = useState<'weekdays' | 'friday'>('weekdays');

  const activeArray = schedule[activeTab];

  const handleAddClass = () => {
    const newSlot: TimeSlot = {
      id: Math.random().toString(36).substring(7),
      name: '',
      start: '08:00',
      end: '08:45'
    };
    const newArray = [...activeArray, newSlot];
    updateSchedule({ ...schedule, [activeTab]: newArray });
  };

  const handleUpdateClass = (id: string, updates: Partial<TimeSlot>) => {
    const newArray = activeArray.map(slot => slot.id === id ? { ...slot, ...updates } : slot);
    updateSchedule({ ...schedule, [activeTab]: newArray });
  };

  const handleDeleteClass = (id: string) => {
    const newArray = activeArray.filter(slot => slot.id !== id);
    updateSchedule({ ...schedule, [activeTab]: newArray });
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Tabs */}
      <div className="flex space-x-2 rtl:space-x-reverse mb-6 p-1 bg-gray-100 rounded-xl">
        <button
          onClick={() => setActiveTab('weekdays')}
          className={clsx(
            "flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
            activeTab === 'weekdays' ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
          )}
        >
          {t('weekdays_schedule', language)}
        </button>
        <button
          onClick={() => setActiveTab('friday')}
          className={clsx(
            "flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
            activeTab === 'friday' ? "bg-white text-blue-600 shadow-sm" : "text-gray-500 hover:text-gray-700"
          )}
        >
          {t('friday_schedule', language)}
        </button>
      </div>

      <div className="space-y-4">
        {activeArray.map((slot) => (
          <div key={slot.id} className="group flex flex-col md:flex-row md:items-center gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100 transition-all hover:border-blue-200">
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1">{t('class_name', language)}</label>
              <input
                type="text"
                value={slot.name}
                onChange={(e) => handleUpdateClass(slot.id, { name: e.target.value })}
                className="w-full px-3 py-2 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                placeholder={t('class_name', language)}
              />
            </div>
            
            <div className="flex items-center gap-2 sm:gap-3 w-full md:w-auto">
              <div className="flex-1">
                 <label className="block text-xs font-medium text-gray-500 mb-1">{t('start_time', language)}</label>
                 <input
                   type="time"
                   dir="ltr"
                   value={slot.start}
                   onChange={(e) => handleUpdateClass(slot.id, { start: e.target.value })}
                   className="w-full px-1 sm:px-2 py-2 bg-gray-50 text-center border border-gray-100 rounded-lg focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-mono text-sm"
                 />
              </div>
              <div className="flex-1">
                 <label className="block text-xs font-medium text-gray-500 mb-1">{t('end_time', language)}</label>
                 <input
                   type="time"
                   dir="ltr"
                   value={slot.end}
                   onChange={(e) => handleUpdateClass(slot.id, { end: e.target.value })}
                   className="w-full px-1 sm:px-2 py-2 bg-gray-50 text-center border border-gray-100 rounded-lg focus:bg-white focus:border-blue-300 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-mono text-sm"
                 />
              </div>
              <div className="pt-5 flex-shrink-0">
                 <button
                   onClick={() => handleDeleteClass(slot.id)}
                   className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                   title={t('delete', language)}
                 >
                   <Trash2 className="w-5 h-5" />
                 </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={handleAddClass}
        className="mt-6 flex items-center justify-center w-full py-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-blue-600 hover:border-blue-300 transition-all font-medium"
      >
        <Plus className="w-5 h-5 mr-2 rtl:ml-2 rtl:mr-0" />
        {t('add_class', language)}
      </button>

    </div>
  );
};
