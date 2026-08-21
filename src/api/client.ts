import { doctorById, doctors } from '@/data/doctors';
import { healthTips, medicalRecords } from '@/data/records';
import { reviewsForDoctor } from '@/data/reviews';
import { specialties } from '@/data/specialties';
import type {
  Doctor,
  HealthTip,
  MedicalRecord,
  RecordType,
  Review,
  Slot,
  Specialty,
} from '@/data/types';
import { hourOf, isPast, type ISODate } from '@/utils/date';
import { hashIndex } from '@/utils/format';

/**
 * In-memory stand-in for the 1Shifo backend. Every call is async and adds a
 * little latency so screens exercise their real loading states; swapping this
 * module for `fetch` calls is the only change a real API should require.
 */

const LATENCY_MS = 260;

function delay<T>(value: T, ms = LATENCY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export type DoctorSort = 'rating' | 'experience' | 'price';

export type DoctorQuery = {
  search?: string;
  specialtyId?: string | null;
  sort?: DoctorSort;
  onlineOnly?: boolean;
};

function matchesSearch(doctor: Doctor, search: string): boolean {
  const needle = search.trim().toLowerCase();
  if (!needle) return true;
  const specialty = specialties.find((s) => s.id === doctor.specialtyId);
  const haystack = [
    doctor.name,
    ...(specialty ? Object.values(specialty.name) : []),
    ...Object.values(doctor.clinic),
    ...Object.values(doctor.city),
  ]
    .join(' ')
    .toLowerCase();
  return haystack.includes(needle);
}

const sorters: Record<DoctorSort, (a: Doctor, b: Doctor) => number> = {
  rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
  experience: (a, b) => b.experienceYears - a.experienceYears,
  price: (a, b) => a.fee - b.fee,
};

export async function listSpecialties(): Promise<Specialty[]> {
  return delay(specialties, 120);
}

export async function listDoctors(query: DoctorQuery = {}): Promise<Doctor[]> {
  const { search = '', specialtyId = null, sort = 'rating', onlineOnly = false } = query;
  const result = doctors
    .filter((d) => (specialtyId ? d.specialtyId === specialtyId : true))
    .filter((d) => (onlineOnly ? d.supportsOnline : true))
    .filter((d) => matchesSearch(d, search))
    .sort(sorters[sort]);
  return delay(result);
}

export async function listTopDoctors(limit = 5): Promise<Doctor[]> {
  const result = [...doctors].sort(sorters.rating).slice(0, limit);
  return delay(result, 180);
}

export async function getDoctor(id: string): Promise<Doctor | null> {
  return delay(doctorById.get(id) ?? null, 160);
}

export async function getReviews(doctorId: string): Promise<Review[]> {
  return delay(reviewsForDoctor(doctorId), 200);
}

export async function listRecords(type: RecordType | 'all' = 'all'): Promise<MedicalRecord[]> {
  const list = type === 'all' ? medicalRecords : medicalRecords.filter((r) => r.type === type);
  return delay([...list].sort((a, b) => b.date.localeCompare(a.date)), 200);
}

export async function listHealthTips(): Promise<HealthTip[]> {
  return delay(healthTips, 120);
}

/**
 * Slots are derived rather than stored: the doctor's working window is cut into
 * 30-minute steps and a deterministic hash marks some as taken, so the same
 * doctor and day always render the same schedule.
 */
export function buildSlots(doctor: Doctor, date: ISODate): Slot[] {
  const [start, end] = doctor.workingHours;
  const slots: Slot[] = [];
  for (let hour = start; hour < end; hour += 1) {
    for (const minute of [0, 30]) {
      const time = `${String(hour).padStart(2, '0')}:${minute === 0 ? '00' : '30'}`;
      // Lunch break, and never offer a slot that has already passed today.
      const isBreak = hour === 13;
      const taken = hashIndex(`${doctor.id}${date}${time}`, 10) < 4;
      slots.push({ time, available: !isBreak && !taken && !isPast(date, time) });
    }
  }
  return slots;
}

export async function getSlots(doctorId: string, date: ISODate): Promise<Slot[]> {
  const doctor = doctorById.get(doctorId);
  if (!doctor) return delay([], 120);
  return delay(buildSlots(doctor, date), 220);
}

export type SlotGroup = { key: 'morning' | 'afternoon' | 'evening'; slots: Slot[] };

/** Splits a day's slots into the three buckets the booking screen renders. */
export function groupSlots(slots: Slot[]): SlotGroup[] {
  const groups: SlotGroup[] = [
    { key: 'morning', slots: [] },
    { key: 'afternoon', slots: [] },
    { key: 'evening', slots: [] },
  ];
  for (const slot of slots) {
    const hour = hourOf(slot.time);
    const bucket = hour < 12 ? 0 : hour < 17 ? 1 : 2;
    groups[bucket].slots.push(slot);
  }
  return groups.filter((group) => group.slots.length > 0);
}
