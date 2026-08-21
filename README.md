# 1Shifo

Oʻzbekiston uchun tibbiy qabullarni onlayn band qilish mobil ilovasi. Shifokorni
qidirish, navbatga yozilish, qabullar tarixi va tibbiy karta — bitta ilovada.

Expo (React Native) + TypeScript asosida qurilgan; iOS, Android va web'da ishlaydi.

## Nimalar bor

| Boʻlim | Tavsif |
| --- | --- |
| Onboarding | 3 ekranli tanishtiruv, bir marta koʻrsatiladi |
| Kirish | `+998` telefon raqami va 4 xonali SMS kodi (demo rejimda kod `1111`) |
| Asosiy | Salomlashish, tezkor amallar, yaqin qabul, mutaxassisliklar, top shifokorlar, sogʻliq maslahatlari |
| Shifokorlar | Qidiruv, mutaxassislik boʻyicha filtr, reyting / tajriba / narx boʻyicha saralash |
| Shifokor profili | Statistika, taʼlim, ish joyi, sharhlar va navbat olish tugmasi |
| Navbat olish | Qabul turi (klinika / onlayn), 14 kunlik sana tasmasi, 30 daqiqalik vaqt oraliqlari, shikoyat matni |
| Qabullar | Rejadagi va oʻtgan qabullar, tafsilotlar, bekor qilish |
| Tibbiy karta | Tahlillar, retseptlar va tashxislar |
| Profil / Sozlamalar | Mavzu (yorugʻ / qorongʻi / tizim), til (oʻzbek / rus / ingliz), bildirishnomalar |

Ilova toʻliq uch tilda: **oʻzbekcha** (asosiy), **ruscha**, **inglizcha**.

## Ishga tushirish

```bash
npm install
npm start          # Expo dev server; QR kodni Expo Go bilan skanerlang
npm run android    # Android emulyator
npm run ios        # iOS simulyator (macOS)
npm run web        # brauzerda
```

Tekshiruvlar:

```bash
npm run typecheck  # tsc --noEmit
npm run lint       # eslint
```

Brend ikonkalarini qayta generatsiya qilish (PNG'lar `assets/` ichida saqlanadi):

```bash
python3 scripts/generate_assets.py
```

## Loyiha tuzilishi

```
app/                    expo-router marshrutlari (fayl = ekran)
  _layout.tsx           providerlar, splash, root stack
  index.tsx             kirish darvozasi: onboarding / auth / tabs
  onboarding.tsx
  (auth)/               phone → otp → name
  (tabs)/               index (asosiy), doctors, appointments, profile
  doctor/[id].tsx       shifokor profili
  booking/[doctorId].tsx
  appointment/[id].tsx
  records.tsx, settings.tsx, +not-found.tsx

src/
  api/client.ts         mock backend (async, sunʼiy kechikish bilan)
  data/                 turlar va seed maʼlumotlar (shifokorlar, sharhlar, yozuvlar)
  store/                zustand + AsyncStorage: auth, appointments, preferences
  theme/                rang tokenlari, ThemeProvider, tone helper
  i18n/                 uz / ru / en lugʻatlari, `useI18n()`
  components/ui/        Button, Card, Input, Chip, Badge, Avatar, Screen, ...
  components/           DoctorCard, AppointmentCard, DateStrip, SlotGrid, ...
  hooks/useAsync.ts     loading / error holatlari bilan async yuklovchi
  utils/                sana, format, dialog yordamchilar
```

## Maʼlumotlar qatlami

Backend hozircha yoʻq: `src/api/client.ts` seed maʼlumotlar ustida ishlaydigan
async funksiyalarni eksport qiladi va har bir chaqiruvga kichik kechikish
qoʻshadi — shu sababli ekranlar oʻzining haqiqiy yuklanish holatlarini
koʻrsatadi. Haqiqiy API'ga oʻtish uchun shu modul ichidagi funksiyalarni `fetch`
chaqiruvlariga almashtirish kifoya; ekranlar oʻzgarmaydi.

Boʻsh vaqtlar saqlanmaydi, balki hisoblanadi: shifokorning ish vaqti 30
daqiqalik qadamlarga boʻlinadi va determinantik hash qaysi vaqt band ekanini
belgilaydi — bir xil shifokor va sana har doim bir xil jadvalni beradi.

Foydalanuvchi sessiyasi, qabullar va sozlamalar AsyncStorage'da saqlanadi.
Sozlamalardagi «Demo maʼlumotlarni tozalash» hammasini boshlangʻich holatga
qaytaradi.

## Eslatma

Bu demo ilova: autentifikatsiya kodi qurilmaning oʻzida generatsiya qilinadi,
shifokorlar va tibbiy yozuvlar esa oʻylab topilgan. Haqiqiy tibbiy maslahat
oʻrnini bosmaydi.

## Litsenziya

MIT — [LICENSE](LICENSE) faylini koʻring.
