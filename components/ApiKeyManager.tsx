
import React, { useState, useEffect } from 'react';
import { UserSettings, StorageKey } from '../types';

interface ApiKeyManagerProps {
  onSettingsUpdate: (settings: UserSettings) => void;
  isOpen: boolean;
  onClose: () => void;
}

const ApiKeyManager: React.FC<ApiKeyManagerProps> = ({ onSettingsUpdate, isOpen, onClose }) => {
  const [settings, setSettings] = useState<UserSettings>({
    userName: '',
    localApiKey: '',
    theme: 'dark',
    savedAt: 0
  });
  const [showKey, setShowKey] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    const saved = localStorage.getItem(StorageKey.USER_SETTINGS);
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse settings");
      }
    }
  }, []);

  const handleSave = () => {
    setSaveStatus('saving');
    const updatedSettings = { ...settings, savedAt: Date.now() };
    localStorage.setItem(StorageKey.USER_SETTINGS, JSON.stringify(updatedSettings));
    onSettingsUpdate(updatedSettings);
    
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => {
        setSaveStatus('idle');
        onClose();
      }, 1000);
    }, 800);
  };

  const handleClear = () => {
    if (window.confirm("Bạn có chắc chắn muốn xóa toàn bộ cài đặt cục bộ?")) {
      localStorage.removeItem(StorageKey.USER_SETTINGS);
      setSettings({ userName: '', localApiKey: '', theme: 'dark', savedAt: 0 });
      onSettingsUpdate({ userName: '', localApiKey: '', theme: 'dark', savedAt: 0 });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md glass rounded-2xl p-6 shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <i className="fa-solid fa-user-gear text-blue-400"></i>
            Cài Đặt Cá Nhân
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Tên Người Dùng</label>
            <input
              type="text"
              value={settings.userName}
              onChange={(e) => setSettings({ ...settings, userName: e.target.value })}
              placeholder="Nhập tên của bạn..."
              className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-1">Gemini API Key (Lưu cục bộ)</label>
            <div className="relative">
              <input
                type={showKey ? "text" : "password"}
                value={settings.localApiKey}
                onChange={(e) => setSettings({ ...settings, localApiKey: e.target.value })}
                placeholder="Dán API Key tại đây..."
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 pr-10 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all font-mono text-sm"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                <i className={`fa-solid ${showKey ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-500 italic">
              <i className="fa-solid fa-shield-halved mr-1"></i>
              API Key của bạn được lưu trữ an toàn trong trình duyệt (localStorage) và không bao giờ được gửi đi bất cứ đâu ngoại trừ API chính thức của Google.
            </p>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <button
            onClick={handleSave}
            disabled={saveStatus !== 'idle'}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg font-semibold transition-all ${
              saveStatus === 'saved' 
                ? 'bg-green-500 text-white' 
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20'
            }`}
          >
            {saveStatus === 'saving' ? (
              <i className="fa-solid fa-spinner fa-spin"></i>
            ) : saveStatus === 'saved' ? (
              <><i className="fa-solid fa-check"></i> Đã Lưu</>
            ) : (
              'Lưu Cài Đặt'
            )}
          </button>
          <button
            onClick={handleClear}
            className="px-4 py-2 bg-slate-800 hover:bg-red-900/30 text-slate-400 hover:text-red-400 border border-slate-700 rounded-lg transition-all"
            title="Xóa cài đặt"
          >
            <i className="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ApiKeyManager;
