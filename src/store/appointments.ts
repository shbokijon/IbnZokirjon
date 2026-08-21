import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Appointment, VisitType } from '@/data/types';
import { addDays, isPast, todayISO } from '@/utils/date';

export type BookingDraft = {
  doctorId: string;
  date: string;
  time: string;
  type: VisitType;
  reason?: string;
  fee: number;
};

type AppointmentsState = {
  appointments: Appointment[];
  seeded: boolean;
  hydrated: boolean;
  book: (draft: BookingDraft) => Appointment;
  cancel: (id: string) => void;
  reset: () => void;
};

let counter = 0;

function newId(): string {
  counter += 1;
  return `a-${Date.now().toString(36)}-${counter}`;
}

/** Demo history so a fresh install has something to show on first launch. */
function seedAppointments(): Appointment[] {
  const today = todayISO();
  return [
    {
      id: 'a-seed-1',
      doctorId: 'd2',
      date: addDays(today, 3),
      time: '11:30',
      type: 'clinic',
      status: 'confirmed',
      reason: 'Bosim koʻtarilishi, nazorat koʻrigi',
      fee: 250000,
      createdAt: addDays(today, -2),
    },
    {
      id: 'a-seed-2',
      doctorId: 'd1',
      date: addDays(today, -12),
      time: '09:30',
      type: 'clinic',
      status: 'completed',
      reason: 'Yillik profilaktik koʻrik',
      fee: 120000,
      createdAt: addDays(today, -20),
    },
    {
      id: 'a-seed-3',
      doctorId: 'd10',
      date: addDays(today, -30),
      time: '15:00',
      type: 'online',
      status: 'completed',
      reason: 'Tahlil natijalarini muhokama qilish',
      fee: 170000,
      createdAt: addDays(today, -34),
    },
  ];
}

export const useAppointments = create<AppointmentsState>()(
  persist(
    (set, get) => ({
      appointments: [],
      seeded: false,
      hydrated: false,

      book: (draft) => {
        const appointment: Appointment = {
          id: newId(),
          doctorId: draft.doctorId,
          date: draft.date,
          time: draft.time,
          type: draft.type,
          status: 'confirmed',
          reason: draft.reason?.trim() || undefined,
          fee: draft.fee,
          createdAt: todayISO(),
        };
        set({ appointments: [...get().appointments, appointment] });
        return appointment;
      },

      cancel: (id) =>
        set({
          appointments: get().appointments.map((a) =>
            a.id === id ? { ...a, status: 'cancelled' } : a,
          ),
        }),

      reset: () => set({ appointments: seedAppointments(), seeded: true }),
    }),
    {
      name: 'shifo.appointments',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ appointments, seeded }) => ({ appointments, seeded }),
      onRehydrateStorage: () => (state) => {
        if (!state?.seeded) {
          useAppointments.setState({ appointments: seedAppointments(), seeded: true });
        }
        useAppointments.setState({ hydrated: true });
      },
    },
  ),
);

/** Newest first for past visits, soonest first for upcoming ones. */
export function splitAppointments(appointments: Appointment[]) {
  const upcoming: Appointment[] = [];
  const past: Appointment[] = [];

  for (const appointment of appointments) {
    const done =
      appointment.status === 'completed' ||
      appointment.status === 'cancelled' ||
      isPast(appointment.date, appointment.time);
    (done ? past : upcoming).push(appointment);
  }

  upcoming.sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  past.sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`));
  return { upcoming, past };
}

/** The single card the home screen highlights, if any. */
export function nextAppointment(appointments: Appointment[]): Appointment | null {
  return splitAppointments(appointments).upcoming[0] ?? null;
}
