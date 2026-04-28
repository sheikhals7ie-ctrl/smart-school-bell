import React, { useState } from 'react';
import { AppProvider, useAppContext } from './store';
import { t } from './i18n';
import { Dashboard } from './components/Dashboard';
import { ScheduleEditor } from './components/ScheduleEditor';
import { Settings } from './components/Settings';
import { LayoutDashboard, Calendar, Settings as SettingsIcon } from 'lucide-react';
import { clsx } from 'clsx';

const AppContent = () => {
  const { language } = useAppContext();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'schedule' | 'settings'>('dashboard');

  return (
    <div className="flex flex-col h-full bg-gray-50/50">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-center shadow-sm z-10 sticky top-0">
        <div className="flex items-center space-x-3 rtl:space-x-reverse">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-inner shadow-blue-700/50">
            <span className="text-xl">🔔</span>
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-blue-500">
            {t('app_title', language)}
          </h1>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto w-full">
        <div className="container mx-auto px-4 py-8 pb-24">
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'schedule' && <ScheduleEditor />}
          {activeTab === 'settings' && <Settings />}
        </div>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-200 safe-area-bottom z-20 px-2 sm:px-6">
        <div className="flex justify-around items-center max-w-md mx-auto py-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={clsx(
              "flex flex-col items-center justify-center w-20 py-2 rounded-xl transition-colors duration-200",
              activeTab === 'dashboard' ? "text-blue-600 bg-blue-50" : "text-gray-500 hover:text-gray-900"
            )}
          >
            <LayoutDashboard className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">{t('dashboard', language)}</span>
          </button>
          
          <button
            onClick={() => setActiveTab('schedule')}
            className={clsx(
              "flex flex-col items-center justify-center w-20 py-2 rounded-xl transition-colors duration-200",
              activeTab === 'schedule' ? "text-blue-600 bg-blue-50" : "text-gray-500 hover:text-gray-900"
            )}
          >
            <Calendar className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">{t('schedule', language)}</span>
          </button>
          
          <button
            onClick={() => setActiveTab('settings')}
            className={clsx(
              "flex flex-col items-center justify-center w-20 py-2 rounded-xl transition-colors duration-200",
              activeTab === 'settings' ? "text-blue-600 bg-blue-50" : "text-gray-500 hover:text-gray-900"
            )}
          >
            <SettingsIcon className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">{t('settings', language)}</span>
          </button>
        </div>
      </nav>

    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
