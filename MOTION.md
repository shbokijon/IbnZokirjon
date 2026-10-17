# KompasLab — motion tizimi

Barcha qiymatlar `index.html` dagi `:root` tokenlarida.

## Tokenlar

| Token | Qiymat | Qayerda |
|---|---|---|
| `--t-1` | 160ms | hover, fokus, bosish (`scale .97`) |
| `--t-2` | 320ms | chip holati, panel almashinuvi, nav chizigʻi |
| `--t-3` | 640ms | blok kirib kelishi, sarlavha qatorlari |
| `--t-4` | 1200ms | kompas halqasi chizilishi |
| `--stagger` | 80ms | ketma-ket elementlar orasidagi kechikish |
| `--ease-out` | `cubic-bezier(.22,1,.36,1)` | kirish va javob harakatlari |
| `--ease-io` | `cubic-bezier(.65,0,.35,1)` | chizish, chiqish, xato silkinishi |

## Yuklanish ketma-ketligi

| Vaqt | Hodisa |
|---|---|
| 0ms | header yuqoridan tushadi |
| 120ms | eyebrow paydo boʻladi |
| 200 / 280ms | H1 qatorlari niqob ichidan koʻtariladi |
| 350ms | kompas halqasi chiziladi (1200ms) |
| 600ms | shkala −40° dan aylanib joyiga keladi |
| 800ms | igna 215° dan prujina bilan tanlangan azimutga aylanadi |
| 1000ms+ | yoʻnalish tugmalari 80ms oraliq bilan chiqadi |
| 1200ms | kurs paneli |

## Interaktiv harakatlar

- **Igna** — prujina fizikasi: `K = 55`, `C = 7.5` (kam soʻnadigan, 1–2 marta tebranadi). Doim eng qisqa yoʻl bilan aylanadi. Tinch holatda ±1.2° magnit tebranishi.
- **Azimut raqami** ignaning joriy burchagini har kadrda koʻrsatadi.
- **Kurs almashuvi** — eski panel 180ms da yuqoriga chiqadi, yangisi 320ms da 50ms oraliq bilan kiradi. Halqadagi oltin uchburchak `--t-3` da yangi azimutga suriladi.
- **3D egilish** — kompas sichqonchaga qarab ±8° egiladi (faqat `pointer: fine`).
- **Oʻqish yoʻli** — punktir chiziq scroll bilan chiziladi; chiziq yetgan qadam belgisi oltin rangga kiradi.
- **Raqamlar** — 900ms da cubic ease-out bilan sanaydi.
- **Scroll reveal** — faqat birinchi ekrandan pastdagi bloklar; `opacity .35 → 1`, `translateY 18px → 0`. Hech narsa 0 shaffoflikda qolmaydi.
- **Forma** — xatoda maydon 360ms silkinadi; muvaffaqiyatda tugma oltin rangga oʻtadi, belgi chiziladi.

## Accessibility

`prefers-reduced-motion: reduce` da barcha animatsiyalar oʻchadi, igna darhol azimutga oʻrnatiladi, egilish va tebranish ishlamaydi. Kurs tanlovi `radiogroup` sifatida strelka tugmalari bilan boshqariladi.
