import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { clearAvatarPhoto, loadAvatarPhoto, saveAvatarPhoto } from './avatar';
import { normalizeSettings } from './appearance';
import type {
  AppState,
  AssessmentRecord,
  CustomTrainingScene,
  DailyAnswer,
  PaperRecord,
  Profile,
  QuizDraft,
  Settings,
  PracticeRecord,
} from './types';

const STORAGE_KEY = 'zihua-web-state-v1';
const DRAFTS_KEY = 'zihua-web-drafts-v1';

export const DEFAULT_STATE: AppState = {
  profile: {
    name: '小满',
    bio: '不急着成为谁，先好好认识自己。',
    color: '#2a8a63',
  },
  records: [],
  practice: [],
  papers: [],
  daily: {},
  customScenes: {},
  settings: {
    fontScale: 'standard',
    theme: 'light',
    style: 'journal',
    background: '',
    bgTone: 'light',
    bgOpacity: 100,
    ink: '',
    frame: '',
    accent: '',
  },
};

function loadState(): AppState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
      records: Array.isArray(parsed.records) ? parsed.records : [],
      practice: Array.isArray(parsed.practice) ? parsed.practice : [],
      papers: Array.isArray(parsed.papers) ? parsed.papers : [],
      daily: parsed.daily && typeof parsed.daily === 'object' ? parsed.daily : {},
      customScenes: parsed.customScenes && typeof parsed.customScenes === 'object' ? parsed.customScenes : {},
      settings: normalizeSettings(parsed.settings),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

interface AppContextValue {
  state: AppState;
  avatarPhoto: string | null;
  setAvatarPhoto: (dataUrl: string | null) => boolean;
  addAssessment: (record: AssessmentRecord) => void;
  updateNote: (recordId: string, note: string) => void;
  saveAiInsight: (recordId: string, text: string) => void;
  addPractice: (record: PracticeRecord) => void;
  addPaper: (record: PaperRecord) => void;
  saveDaily: (date: string, answer: DailyAnswer) => void;
  updateProfile: (patch: Partial<Profile>) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  addTrainScene: (dim: string, name: string, hint?: string) => { ok: true; scene: CustomTrainingScene } | { ok: false; message: string };
  removeTrainScene: (dim: string, key: string) => void;
  deleteRecord: (recordId: string) => void;
  clearRecords: () => void;
  resetAll: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);
  const [avatarPhoto, setAvatarPhotoState] = useState<string | null>(loadAvatarPhoto);

  const setAvatarPhoto = useCallback((dataUrl: string | null) => {
    if (dataUrl) {
      if (!saveAvatarPhoto(dataUrl)) return false;
    } else {
      clearAvatarPhoto();
    }
    setAvatarPhotoState(dataUrl);
    return true;
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 本机存储不可用时，页面仍可在内存中继续使用。
    }
  }, [state]);

  const addAssessment = useCallback((record: AssessmentRecord) => {
    setState((prev) => ({
      ...prev,
      records: [record, ...prev.records].slice(0, 120),
    }));
  }, []);

  const updateNote = useCallback((recordId: string, note: string) => {
    setState((prev) => ({
      ...prev,
      records: prev.records.map((r) => (r.id === recordId ? { ...r, note } : r)),
    }));
  }, []);

  const saveAiInsight = useCallback((recordId: string, text: string) => {
    setState((prev) => ({
      ...prev,
      records: prev.records.map((r) => (r.id === recordId ? { ...r, aiInsight: text } : r)),
      practice: prev.practice.map((r) => (r.id === recordId ? { ...r, aiReview: text } : r)),
    }));
  }, []);

  const addPractice = useCallback((record: PracticeRecord) => {
    setState((prev) => ({ ...prev, practice: [record, ...prev.practice].slice(0, 120) }));
  }, []);

  const addPaper = useCallback((record: PaperRecord) => {
    setState((prev) => ({ ...prev, papers: [record, ...prev.papers].slice(0, 80) }));
  }, []);

  const saveDaily = useCallback((date: string, answer: DailyAnswer) => {
    setState((prev) => ({ ...prev, daily: { ...prev.daily, [date]: answer } }));
  }, []);

  const updateProfile = useCallback((patch: Partial<Profile>) => {
    setState((prev) => ({ ...prev, profile: { ...prev.profile, ...patch } }));
  }, []);

  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  }, []);

  const addTrainScene = useCallback((dim: string, name: string, hint?: string) => {
    const clean = String(name || '').trim().slice(0, 16);
    if (!dim || !clean) return { ok: false as const, message: '先写一个情境名。' };
    const list = state.customScenes?.[dim] || [];
    if (list.some((s) => s.name === clean)) return { ok: false as const, message: '这个名字已经有了。' };
    if (list.length >= 12) return { ok: false as const, message: '每个训练项最多保存 12 个自定义情境。' };
    const record: CustomTrainingScene = {
      key: `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`,
      name: clean,
      hint: String(hint || '').trim().slice(0, 40) || '我自己加的情境',
      ts: Date.now(),
    };
    setState((prev) => {
      const prevList = prev.customScenes?.[dim] || [];
      if (prevList.some((s) => s.name === clean) || prevList.length >= 12) return prev;
      return { ...prev, customScenes: { ...prev.customScenes, [dim]: [record, ...prevList].slice(0, 12) } };
    });
    return { ok: true as const, scene: record };
  }, [state.customScenes]);

  const removeTrainScene = useCallback((dim: string, key: string) => {
    setState((prev) => ({
      ...prev,
      customScenes: { ...prev.customScenes, [dim]: (prev.customScenes?.[dim] || []).filter((s) => s.key !== key) },
    }));
  }, []);

  const deleteRecord = useCallback((recordId: string) => {
    setState((prev) => ({
      ...prev,
      records: prev.records.filter((r) => r.id !== recordId),
      practice: prev.practice.filter((r) => r.id !== recordId),
      papers: prev.papers.filter((r) => r.id !== recordId),
    }));
  }, []);

  const clearRecords = useCallback(() => {
    setState((prev) => ({ ...prev, records: [], practice: [], papers: [], daily: {}, customScenes: {} }));
  }, []);

  const resetAll = useCallback(() => {
    setState(() => ({ ...DEFAULT_STATE, profile: { ...DEFAULT_STATE.profile }, settings: { ...DEFAULT_STATE.settings } }));
    clearAvatarPhoto();
    setAvatarPhotoState(null);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(DRAFTS_KEY);
    }
  }, []);

  const value = useMemo(
    () => ({
      state,
      avatarPhoto,
      setAvatarPhoto,
      addAssessment,
      updateNote,
      saveAiInsight,
      addPractice,
      addPaper,
      saveDaily,
      updateProfile,
      updateSettings,
      addTrainScene,
      removeTrainScene,
      deleteRecord,
      clearRecords,
      resetAll,
    }),
    [state, avatarPhoto, setAvatarPhoto, addAssessment, updateNote, saveAiInsight, addPractice, addPaper, saveDaily, updateProfile, updateSettings, addTrainScene, removeTrainScene, deleteRecord, clearRecords, resetAll]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp 必须在 AppProvider 内使用');
  return value;
}

export function readDrafts(): Record<string, QuizDraft> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(DRAFTS_KEY);
    return raw ? (JSON.parse(raw) as Record<string, QuizDraft>) : {};
  } catch {
    return {};
  }
}

export function getDraft(key: string): QuizDraft | null {
  return readDrafts()[key] || null;
}

export function saveDraft(draft: QuizDraft): void {
  try {
    const all = readDrafts();
    all[draft.key] = draft;
    window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(all));
  } catch {
    // 保持内存状态可用
  }
}

export function clearDraft(key: string): void {
  try {
    const all = readDrafts();
    delete all[key];
    window.localStorage.setItem(DRAFTS_KEY, JSON.stringify(all));
  } catch {
    // ignore
  }
}
