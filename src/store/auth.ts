import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { UserProfile } from '@/data/types';

/**
 * Demo authentication: the "SMS" code is generated locally and surfaced in the
 * UI. A real build replaces `requestCode`/`verifyCode` with API calls and keeps
 * the same store shape.
 */

type AuthState = {
  user: UserProfile | null;
  /** Digits only, without the +998 prefix. */
  pendingPhone: string | null;
  pendingCode: string | null;
  hydrated: boolean;
  requestCode: (phoneDigits: string) => string;
  verifyCode: (code: string) => boolean;
  completeSignUp: (name: string) => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  logout: () => void;
};

/** Fixed demo code, so the flow works offline and in screenshots. */
const DEMO_CODE = '1111';

const demoMedicalCard = {
  bloodType: 'O(I) Rh+',
  heightCm: 168,
  weightKg: 62,
  allergies: ['Penitsillin'],
};

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      pendingPhone: null,
      pendingCode: null,
      hydrated: false,

      requestCode: (phoneDigits) => {
        set({ pendingPhone: phoneDigits, pendingCode: DEMO_CODE });
        return DEMO_CODE;
      },

      verifyCode: (code) => code === get().pendingCode,

      completeSignUp: (name) => {
        const phone = get().pendingPhone ?? '';
        set({
          user: {
            id: `u-${phone || Date.now()}`,
            name: name.trim(),
            phone,
            birthYear: 1994,
            ...demoMedicalCard,
          },
          pendingPhone: null,
          pendingCode: null,
        });
      },

      updateProfile: (patch) => {
        const current = get().user;
        if (!current) return;
        set({ user: { ...current, ...patch } });
      },

      logout: () => set({ user: null, pendingPhone: null, pendingCode: null }),
    }),
    {
      name: 'shifo.auth',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ user }) => ({ user }),
      onRehydrateStorage: () => () => {
        useAuth.setState({ hydrated: true });
      },
    },
  ),
);
