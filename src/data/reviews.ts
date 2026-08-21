import type { Review } from './types';

export const reviews: Review[] = [
  {
    id: 'r1',
    doctorId: 'd1',
    author: 'Aziza N.',
    rating: 5,
    date: '2026-07-28',
    text: {
      uz: 'Juda eʼtiborli shifokor. Barcha savollarimga sabr bilan javob berdi, tahlillarni tushunarli tushuntirdi.',
      ru: 'Очень внимательный врач. Терпеливо ответила на все вопросы, понятно объяснила анализы.',
      en: 'A very attentive doctor. She answered every question patiently and explained my results clearly.',
    },
  },
  {
    id: 'r2',
    doctorId: 'd1',
    author: 'Bahodir T.',
    rating: 5,
    date: '2026-07-11',
    text: {
      uz: 'Navbat vaqtida boshlandi, kutishga toʻgʻri kelmadi. Tavsiyalar aniq va amaliy edi.',
      ru: 'Приём начался вовремя, ждать не пришлось. Рекомендации чёткие и практичные.',
      en: 'The appointment started on time. The advice was specific and practical.',
    },
  },
  {
    id: 'r3',
    doctorId: 'd1',
    author: 'Malika S.',
    rating: 4,
    date: '2026-06-30',
    text: {
      uz: 'Yaxshi mutaxassis, lekin kabinet oldida biroz gavjum edi.',
      ru: 'Хороший специалист, но у кабинета было немного людно.',
      en: 'Good specialist, though the waiting area was a bit crowded.',
    },
  },
  {
    id: 'r4',
    doctorId: 'd2',
    author: 'Nodir X.',
    rating: 5,
    date: '2026-08-02',
    text: {
      uz: 'EKG natijalarini batafsil tushuntirdi va dori rejasini soddalashtirdi. Bosim barqarorlashdi.',
      ru: 'Подробно разобрал ЭКГ и упростил схему приёма лекарств. Давление стабилизировалось.',
      en: 'He walked me through the ECG and simplified my medication plan. My blood pressure is stable now.',
    },
  },
  {
    id: 'r5',
    doctorId: 'd2',
    author: 'Zuhra R.',
    rating: 5,
    date: '2026-06-18',
    text: {
      uz: 'Onlayn qabul juda qulay boʻldi, Samarqanddan turib maslahat oldim.',
      ru: 'Онлайн-приём оказался очень удобным, консультировалась прямо из Самарканда.',
      en: 'The online visit was very convenient — I consulted him from Samarkand.',
    },
  },
  {
    id: 'r6',
    doctorId: 'd3',
    author: 'Umida K.',
    rating: 5,
    date: '2026-08-09',
    text: {
      uz: 'Bolam qoʻrqmadi, shifokor u bilan oʻyin orqali muloqot qildi. Emlash jadvalini yozib berdi.',
      ru: 'Ребёнок не испугался, врач общалась с ним через игру. Расписала календарь прививок.',
      en: 'My child was not scared at all — she engaged him through play and wrote out the vaccination schedule.',
    },
  },
  {
    id: 'r7',
    doctorId: 'd3',
    author: 'Sanjar B.',
    rating: 4,
    date: '2026-05-21',
    text: {
      uz: 'Qabul sifatli, ammo band vaqtga yozilish qiyinroq.',
      ru: 'Приём качественный, но записаться на удобное время сложновато.',
      en: 'Great care, but popular time slots fill up fast.',
    },
  },
  {
    id: 'r8',
    doctorId: 'd6',
    author: 'Nilufar A.',
    rating: 5,
    date: '2026-07-15',
    text: {
      uz: 'Homiladorlik davomida doim aloqada boʻldi. UZI natijalarini xotirjam tushuntirdi.',
      ru: 'Была на связи всю беременность. Спокойно объяснила результаты УЗИ.',
      en: 'She stayed in touch throughout my pregnancy and calmly explained every ultrasound.',
    },
  },
  {
    id: 'r9',
    doctorId: 'd10',
    author: 'Ravshan M.',
    rating: 5,
    date: '2026-08-04',
    text: {
      uz: 'Diabet boʻyicha ovqatlanish rejasini tuzib berdi. Uch oyda koʻrsatkichlar yaxshilandi.',
      ru: 'Составила план питания при диабете. За три месяца показатели улучшились.',
      en: 'She built me a diabetes meal plan; my numbers improved within three months.',
    },
  },
  {
    id: 'r10',
    doctorId: 'd12',
    author: 'Kamila D.',
    rating: 5,
    date: '2026-07-02',
    text: {
      uz: 'Birinchi seansdanoq yengil tortdim. Uy vazifalari amalda ishlaydi.',
      ru: 'Стало легче уже после первой сессии. Домашние задания реально работают.',
      en: 'I felt lighter after the very first session. The between-session exercises genuinely help.',
    },
  },
  {
    id: 'r11',
    doctorId: 'd5',
    author: 'Islom G.',
    rating: 5,
    date: '2026-06-27',
    text: {
      uz: 'Ogʻriqsiz davoladi, plomba tabiiy koʻrinadi.',
      ru: 'Лечение прошло безболезненно, пломба выглядит естественно.',
      en: 'Painless treatment and the filling looks completely natural.',
    },
  },
  {
    id: 'r12',
    doctorId: 'd4',
    author: 'Shahnoza I.',
    rating: 4,
    date: '2026-07-19',
    text: {
      uz: 'Migren sababini topdi va profilaktika rejasini berdi. Xurujlar kamaydi.',
      ru: 'Нашёл причину мигрени и дал план профилактики. Приступов стало меньше.',
      en: 'He identified the migraine trigger and gave me a prevention plan. Attacks are less frequent.',
    },
  },
];

export function reviewsForDoctor(doctorId: string): Review[] {
  return reviews
    .filter((r) => r.doctorId === doctorId)
    .sort((a, b) => b.date.localeCompare(a.date));
}
