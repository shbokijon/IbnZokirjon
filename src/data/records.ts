import type { HealthTip, MedicalRecord } from './types';

/** Demo medical card contents. Dates are relative-free so the seed stays stable. */
export const medicalRecords: MedicalRecord[] = [
  {
    id: 'm1',
    type: 'analysis',
    title: { uz: 'Umumiy qon tahlili', ru: 'Общий анализ крови', en: 'Complete blood count' },
    doctorId: 'd1',
    date: '2026-08-05',
    flag: 'normal',
    summary: {
      uz: 'Koʻrsatkichlar meʼyorda. Gemoglobin va leykotsitlar normal chegarada.',
      ru: 'Показатели в норме. Гемоглобин и лейкоциты в пределах нормы.',
      en: 'All values within range. Haemoglobin and white cells are normal.',
    },
    values: [
      { label: { uz: 'Gemoglobin', ru: 'Гемоглобин', en: 'Haemoglobin' }, value: '134 g/L', reference: '120–150' },
      { label: { uz: 'Leykotsitlar', ru: 'Лейкоциты', en: 'White cells' }, value: '6.2 ×10⁹/L', reference: '4.0–9.0' },
      { label: { uz: 'Trombotsitlar', ru: 'Тромбоциты', en: 'Platelets' }, value: '265 ×10⁹/L', reference: '180–320' },
    ],
  },
  {
    id: 'm2',
    type: 'analysis',
    title: { uz: 'Qandli diabet paneli', ru: 'Панель на диабет', en: 'Diabetes panel' },
    doctorId: 'd10',
    date: '2026-07-22',
    flag: 'attention',
    summary: {
      uz: 'Ochlik qondagi glyukoza biroz yuqori. Ovqatlanishni tartibga solish va 3 oydan soʻng qayta tahlil tavsiya etiladi.',
      ru: 'Глюкоза натощак слегка повышена. Рекомендована коррекция питания и повтор через 3 месяца.',
      en: 'Fasting glucose is slightly elevated. Diet adjustment and a repeat test in three months are advised.',
    },
    values: [
      { label: { uz: 'Glyukoza (ochlikda)', ru: 'Глюкоза натощак', en: 'Fasting glucose' }, value: '6.4 mmol/L', reference: '3.9–6.1' },
      { label: { uz: 'HbA1c', ru: 'HbA1c', en: 'HbA1c' }, value: '5.9 %', reference: '< 5.7' },
    ],
  },
  {
    id: 'm3',
    type: 'prescription',
    title: { uz: 'Gipertoniya uchun retsept', ru: 'Рецепт при гипертонии', en: 'Hypertension prescription' },
    doctorId: 'd2',
    date: '2026-07-10',
    summary: {
      uz: 'Kuniga 1 marta ertalab, ovqatdan soʻng. Bosimni har kuni bir vaqtda oʻlchab boring.',
      ru: 'Один раз в день утром после еды. Измеряйте давление ежедневно в одно и то же время.',
      en: 'Once daily in the morning after food. Measure blood pressure at the same time each day.',
    },
    values: [
      { label: { uz: 'Preparat', ru: 'Препарат', en: 'Medication' }, value: 'Lisinopril 10 mg' },
      {
        label: { uz: 'Muddat', ru: 'Длительность', en: 'Duration' },
        value: { uz: '30 kun', ru: '30 дней', en: '30 days' },
      },
    ],
  },
  {
    id: 'm4',
    type: 'diagnosis',
    title: { uz: 'Oʻtkir respirator infeksiya', ru: 'ОРВИ', en: 'Acute respiratory infection' },
    doctorId: 'd13',
    date: '2026-06-14',
    summary: {
      uz: 'Yengil kechish. Koʻp suyuqlik, dam olish va simptomatik davolash tayinlandi. 5 kunda tuzaldi.',
      ru: 'Лёгкое течение. Назначено обильное питьё, отдых и симптоматическое лечение. Выздоровление за 5 дней.',
      en: 'Mild course. Fluids, rest and symptomatic treatment prescribed. Resolved in five days.',
    },
  },
  {
    id: 'm5',
    type: 'analysis',
    title: { uz: 'Qalqonsimon bez gormonlari', ru: 'Гормоны щитовидной железы', en: 'Thyroid hormones' },
    doctorId: 'd10',
    date: '2026-05-30',
    flag: 'normal',
    summary: {
      uz: 'TTG va T4 meʼyorda, qoʻshimcha tekshiruv talab etilmaydi.',
      ru: 'ТТГ и Т4 в норме, дополнительное обследование не требуется.',
      en: 'TSH and free T4 are normal; no further testing needed.',
    },
    values: [
      { label: { uz: 'TTG', ru: 'ТТГ', en: 'TSH' }, value: '2.1 mIU/L', reference: '0.4–4.0' },
      { label: { uz: 'T4 erkin', ru: 'Т4 свободный', en: 'Free T4' }, value: '15.8 pmol/L', reference: '12–22' },
    ],
  },
  {
    id: 'm6',
    type: 'prescription',
    title: { uz: 'D vitamini kursi', ru: 'Курс витамина D', en: 'Vitamin D course' },
    doctorId: 'd1',
    date: '2026-05-12',
    summary: {
      uz: 'Kuz-qish mavsumida profilaktika uchun. Ovqat bilan birga qabul qiling.',
      ru: 'Для профилактики в осенне-зимний период. Принимать вместе с едой.',
      en: 'Preventive course for the autumn-winter season. Take with a meal.',
    },
    values: [
      { label: { uz: 'Preparat', ru: 'Препарат', en: 'Medication' }, value: 'Vitamin D3 2000 IU' },
      {
        label: { uz: 'Muddat', ru: 'Длительность', en: 'Duration' },
        value: { uz: '60 kun', ru: '60 дней', en: '60 days' },
      },
    ],
  },
];

export const healthTips: HealthTip[] = [
  {
    id: 't1',
    icon: 'water-outline',
    tone: 'info',
    title: { uz: 'Kuniga 1.5–2 litr suv', ru: '1.5–2 литра воды в день', en: '1.5–2 litres of water a day' },
    text: {
      uz: 'Issiq kunlarda suv miqdorini oshiring — bosh ogʻrigʻi va charchoqning tez-tez uchraydigan sababi suvsizlanishdir.',
      ru: 'В жару увеличьте объём воды — обезвоживание частая причина головной боли и усталости.',
      en: 'Drink more on hot days — dehydration is a common cause of headaches and fatigue.',
    },
  },
  {
    id: 't2',
    icon: 'walk-outline',
    tone: 'success',
    title: { uz: 'Kuniga 30 daqiqa yurish', ru: '30 минут ходьбы в день', en: '30 minutes of walking a day' },
    text: {
      uz: 'Tez yurish yurak-qon tomir kasalliklari xavfini sezilarli kamaytiradi va uyquni yaxshilaydi.',
      ru: 'Быстрая ходьба заметно снижает риск сердечно-сосудистых заболеваний и улучшает сон.',
      en: 'Brisk walking meaningfully lowers cardiovascular risk and improves sleep.',
    },
  },
  {
    id: 't3',
    icon: 'moon-outline',
    tone: 'accent',
    title: { uz: '7–8 soat uyqu', ru: '7–8 часов сна', en: '7–8 hours of sleep' },
    text: {
      uz: 'Yotishdan bir soat oldin ekranlarni yigʻishtiring — uyquga ketish vaqti qisqaradi.',
      ru: 'Уберите экраны за час до сна — засыпание станет быстрее.',
      en: 'Put screens away an hour before bed to fall asleep faster.',
    },
  },
  {
    id: 't4',
    icon: 'thermometer-outline',
    tone: 'warning',
    title: { uz: 'Bosimni nazorat qiling', ru: 'Контролируйте давление', en: 'Track your blood pressure' },
    text: {
      uz: '40 yoshdan soʻng arterial bosimni haftasiga kamida bir marta oʻlchash tavsiya etiladi.',
      ru: 'После 40 лет измеряйте артериальное давление минимум раз в неделю.',
      en: 'After 40, measure your blood pressure at least once a week.',
    },
  },
];

export function recordsForType(type: MedicalRecord['type'] | 'all'): MedicalRecord[] {
  const list = type === 'all' ? medicalRecords : medicalRecords.filter((r) => r.type === type);
  return [...list].sort((a, b) => b.date.localeCompare(a.date));
}
