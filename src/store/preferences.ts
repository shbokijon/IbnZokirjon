import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Locale } from '@/i18n';
import type { ThemeName } from '@/theme/tokens';

export type ThemeMode = ThemeName | 'system';

type PreferencesState = {
  locale: Locale;
  themeMode: ThemeMode;
  onboardingSeen: boolean;
  remindersEnabled: boolean;
  newsEnabled: boolean;
  /** False until AsyncStorage has been read, so the splash can wait it out. */
  hydrated: boolean;
  setLocale: (locale: Locale) => void;
  setThemeMode: (mode: ThemeMode) => void;
  completeOnboarding: () => void;
  setReminders: (enabled: boolean) => void;
  setNews: (enabled: boolean) => void;
  reset: () => void;
};

const defaults = {
  locale: 'uz' as Locale,
  themeMode: 'system' as ThemeMode,
  onboardingSeen: false,
  remindersEnabled: true,
  newsEnabled: false,
};

export const usePreferences = create<PreferencesState>()(
  persist(
    (set) => ({
      ...defaults,
      hydrated: false,
      setLocale: (locale) => set({ locale }),
      setThemeMode: (themeMode) => set({ themeMode }),
      completeOnboarding: () => set({ onboardingSeen: true }),
      setReminders: (remindersEnabled) => set({ remindersEnabled }),
      setNews: (newsEnabled) => set({ newsEnabled }),
      reset: () => set({ ...defaults }),
    }),
    {
      name: 'shifo.preferences',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ locale, themeMode, onboardingSeen, remindersEnabled, newsEnabled }) => ({
        locale,
        themeMode,
        onboardingSeen,
        remindersEnabled,
        newsEnabled,
      }),
      onRehydrateStorage: () => () => {
        usePreferences.setState({ hydrated: true });
      },
    },
  ),
);
