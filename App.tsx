
import React, { useState, useEffect } from 'react';
import ChatWindow from './components/ChatWindow';
import ApiKeyManager from './components/ApiKeyManager';
import { UserSettings, StorageKey } from './types';

const App: React.FC = () => {
  const [userSettings, setUserSettings] = useState<UserSettings>({
    userName: '',
    localApiKey: '',
    theme: 'dark',
    savedAt: 0
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(StorageKey.USER_SETTINGS);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setUserSettings(parsed);
      } catch (e) {
        console.error("Failed to restore settings");
      }
    }
  }, []);

  const handleSettingsUpdate = (newSettings: UserSettings) => {
    setUserSettings(newSettings);
  };

  return (
    <div className="flex flex-col h-screen max-h-screen overflow-hidden bg-slate-950 font-sans">
      {/* Header */}
      <header className="flex-shrink-0 glass border-b border-white/5 px-6 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg shadow-blue-900/20">
            <i className="fa-solid fa-wand-magic-sparkles text-white text-xl"></i>
          </div>
          <div>
            <h1 className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-300">
              Gemini AI Hub
            </h1>
            <p className="text-[10px] text-slate-500 tracking-wider uppercase font-semibold">Pro Intelligence v3.0</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-sm font-medium text-slate-300">
              Chào, {userSettings.userName || 'Khách'}
            </span>
            <span className="text-[10px] text-green-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              Sẵn sàng
            </span>
          </div>
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="w-10 h-10 rounded-full bg-slate-800/50 border border-slate-700 flex items-center justify-center hover:bg-slate-700 transition-all active:scale-95 group"
            title="Cài đặt API & Cá nhân"
          >
            <i className="fa-solid fa-gear text-slate-400 group-hover:rotate-90 transition-transform duration-500"></i>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden p-4 sm:p-6 lg:p-8 flex justify-center">
        <div className="w-full max-w-4xl h-full flex flex-col">
          <ChatWindow userSettings={userSettings} />
          
          <div className="mt-4 flex justify-between items-center text-[11px] text-slate-600">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1"><i className="fa-solid fa-lock text-[10px]"></i> Mã hóa đầu cuối</span>
              <span className="flex items-center gap-1"><i className="fa-solid fa-database text-[10px]"></i> Lưu trữ cục bộ</span>
            </div>
            <p>Powered by Google Gemini 3 Flash</p>
          </div>
        </div>
      </main>

      {/* Settings Modal */}
      <ApiKeyManager
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSettingsUpdate={handleSettingsUpdate}
      />

      {/* Background Decorative Elements */}
      <div className="fixed -bottom-32 -left-32 w-96 h-96 bg-blue-900/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="fixed -top-32 -right-32 w-96 h-96 bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none"></div>
    </div>
  );
};

export default App;
