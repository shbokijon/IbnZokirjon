import type { Specialty } from './types';

export const specialties: Specialty[] = [
  {
    id: 'therapist',
    name: { uz: 'Terapevt', ru: 'Терапевт', en: 'Therapist' },
    icon: 'medkit-outline',
    tone: 'primary',
  },
  {
    id: 'cardiologist',
    name: { uz: 'Kardiolog', ru: 'Кардиолог', en: 'Cardiologist' },
    icon: 'heart-outline',
    tone: 'danger',
  },
  {
    id: 'pediatrician',
    name: { uz: 'Pediatr', ru: 'Педиатр', en: 'Pediatrician' },
    icon: 'happy-outline',
    tone: 'warning',
  },
  {
    id: 'neurologist',
    name: { uz: 'Nevropatolog', ru: 'Невролог', en: 'Neurologist' },
    icon: 'pulse-outline',
    tone: 'accent',
  },
  {
    id: 'dentist',
    name: { uz: 'Stomatolog', ru: 'Стоматолог', en: 'Dentist' },
    icon: 'sparkles-outline',
    tone: 'info',
  },
  {
    id: 'gynecologist',
    name: { uz: 'Ginekolog', ru: 'Гинеколог', en: 'Gynecologist' },
    icon: 'female-outline',
    tone: 'accent',
  },
  {
    id: 'dermatologist',
    name: { uz: 'Dermatolog', ru: 'Дерматолог', en: 'Dermatologist' },
    icon: 'hand-left-outline',
    tone: 'success',
  },
  {
    id: 'ophthalmologist',
    name: { uz: 'Oftalmolog', ru: 'Офтальмолог', en: 'Ophthalmologist' },
    icon: 'eye-outline',
    tone: 'info',
  },
  {
    id: 'ent',
    name: { uz: 'LOR', ru: 'ЛОР', en: 'ENT' },
    icon: 'ear-outline',
    tone: 'warning',
  },
  {
    id: 'orthopedist',
    name: { uz: 'Ortoped', ru: 'Ортопед', en: 'Orthopedist' },
    icon: 'body-outline',
    tone: 'primary',
  },
  {
    id: 'endocrinologist',
    name: { uz: 'Endokrinolog', ru: 'Эндокринолог', en: 'Endocrinologist' },
    icon: 'flask-outline',
    tone: 'success',
  },
  {
    id: 'psychologist',
    name: { uz: 'Psixolog', ru: 'Психолог', en: 'Psychologist' },
    icon: 'chatbubbles-outline',
    tone: 'accent',
  },
];

export const specialtyById = new Map(specialties.map((s) => [s.id, s]));
