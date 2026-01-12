
export interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface UserSettings {
  userName: string;
  localApiKey: string;
  theme: 'dark' | 'light';
  savedAt: number;
}

export enum StorageKey {
  USER_SETTINGS = 'gemini_hub_user_settings',
  CHAT_HISTORY = 'gemini_hub_chat_history'
}
