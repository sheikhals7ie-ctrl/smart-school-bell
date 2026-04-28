import React, { useState } from 'react';
import { useAppContext } from '../store';
import { t } from '../i18n';
import { Languages, Volume2, Info } from 'lucide-react';
import { playBellSound, playVoiceAnnouncement } from '../audio';
import { clsx } from 'clsx';

export const Settings: React.FC = () => {
  const { language, setLanguage } = useAppContext();
  const [isPlaying, setIsPlaying] = useState(false);

  const handleTestStart = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    await playBellSound();
    await playVoiceAnnouncement(t('class_started', language), language);
    setIsPlaying(false);
  };

  const handleTestEnd = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    await playBellSound();
    await playVoiceAnnouncement(t('class_ended', language), language);
    setIsPlaying(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4 md:p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Language Selection */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center space-x-3 rtl:space-x-reverse mb-6">
            <div className="h-10 w-10 bg-blue-50 rounded-lg flex items-center justify-center">
               <Languages className="w-5 h-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800">{t('language', language)}</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => setLanguage('ar')}
              className={clsx(
                "py-3 px-4 rounded-xl border flex items-center justify-center font-medium transition-all",
                language === 'ar' ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
              )}
            >
              العربية (Arabic)
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={clsx(
                "py-3 px-4 rounded-xl border flex items-center justify-center font-medium transition-all",
                language === 'en' ? "border-blue-500 bg-blue-50 text-blue-700" : "border-gray-200 hover:border-gray-300 text-gray-600 hover:bg-gray-50"
              )}
            >
              English
            </button>
          </div>
        </div>

        {/* Audio Testing */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-6">
             <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <div className="h-10 w-10 bg-indigo-50 rounded-lg flex items-center justify-center">
                   <Volume2 className="w-5 h-5 text-indigo-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-800">Test Audio System</h3>
             </div>
          </div>
          
          <div className="space-y-3">
             <button
               disabled={isPlaying}
               onClick={handleTestStart}
               className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
             >
                <span className="font-medium text-gray-700">{t('test_bell', language)}</span>
                <Volume2 className="w-5 h-5 text-gray-400" />
             </button>
             <button
               disabled={isPlaying}
               onClick={handleTestEnd}
               className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
             >
                <span className="font-medium text-gray-700">{t('test_bell_end', language)}</span>
                <Volume2 className="w-5 h-5 text-gray-400" />
             </button>
          </div>
        </div>

        {/* Information */}
         <div className="p-6 bg-blue-50/50">
          <div className="flex gap-3 text-blue-800">
             <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
             <div className="text-sm space-y-1">
                <p>This system operates offline and stores data locally in your browser.</p>
                <p>Keep this tab open and the system active to ensure bells ring on schedule.</p>
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};
