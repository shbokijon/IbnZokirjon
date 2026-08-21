import type { LocalizedText } from '@/i18n';

/** Ionicons glyph name, kept loose so seed data stays plain JSON-ish. */
export type IconName = string;

export type SpecialtyId = string;

export type Specialty = {
  id: SpecialtyId;
  name: LocalizedText;
  icon: IconName;
  /** Key into the theme accent ramp used for the tile background. */
  tone: 'primary' | 'info' | 'accent' | 'success' | 'warning' | 'danger';
};

export type Doctor = {
  id: string;
  name: string;
  specialtyId: SpecialtyId;
  clinic: LocalizedText;
  city: LocalizedText;
  rating: number;
  reviewCount: number;
  experienceYears: number;
  patients: number;
  /** Consultation fee in UZS; 0 means free. */
  fee: number;
  about: LocalizedText;
  education: LocalizedText[];
  languages: string[];
  availableToday: boolean;
  supportsOnline: boolean;
  /** Half-open working window in 24h hours, e.g. [9, 18]. */
  workingHours: [number, number];
};

export type Review = {
  id: string;
  doctorId: string;
  author: string;
  rating: number;
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  text: LocalizedText;
};

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type VisitType = 'clinic' | 'online';

export type Appointment = {
  id: string;
  doctorId: string;
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  /** 24h time, `HH:mm`. */
  time: string;
  type: VisitType;
  status: AppointmentStatus;
  reason?: string;
  fee: number;
  createdAt: string;
};

export type RecordType = 'analysis' | 'prescription' | 'diagnosis';

export type MedicalRecord = {
  id: string;
  type: RecordType;
  title: LocalizedText;
  doctorId: string;
  date: string;
  summary: LocalizedText;
  flag?: 'normal' | 'attention';
  /**
   * Measured values, shown as a small table on the record card. `value` is a
   * plain string when it is locale-independent (a lab reading) and a
   * `LocalizedText` when it carries words (a duration, a dosage note).
   */
  values?: { label: LocalizedText; value: string | LocalizedText; reference?: string }[];
};

export type HealthTip = {
  id: string;
  title: LocalizedText;
  text: LocalizedText;
  icon: IconName;
  tone: Specialty['tone'];
};

export type UserProfile = {
  id: string;
  name: string;
  phone: string;
  birthYear?: number;
  bloodType?: string;
  heightCm?: number;
  weightKg?: number;
  allergies: string[];
};

/** A bookable slot produced by the schedule generator. */
export type Slot = {
  time: string;
  available: boolean;
};
