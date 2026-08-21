# 1Shifo — working notes

Expo (SDK 57) + expo-router + TypeScript. Uzbek-first medical appointment app.
Runs on iOS, Android and web from one codebase.

## Commands

```bash
npm start                    # dev server
npm run typecheck            # tsc --noEmit — must stay clean
npm run lint                 # eslint — must stay clean
npx expo export --platform web --output-dir <dir>   # fastest full-bundle check
python3 scripts/generate_assets.py                  # regenerate brand PNGs
```

`npx expo install` does not work in the sandbox: `api.expo.dev` is blocked by the
network policy. Look versions up in `node_modules/expo/bundledNativeModules.json`
and install them with plain `npm install <pkg>@<version>` instead.

## Conventions

- **Imports** use the `@/*` alias for everything under `src/`. Routes live in
  `app/` and are not imported from `src/`.
- **Styling** is inline `style={{ ... }}` driven by `useTheme()`. There is no
  hard-coded colour anywhere outside `src/theme/tokens.ts` — add a token instead.
  Both light and dark palettes must define every key in `ThemeColors`.
- **Copy** never appears literally in a component. Add the key to
  `src/i18n/uz.ts` (the source of truth — the other locales are typed against
  it, so a missing key is a compile error) and read it through `useI18n()`.
  Seed data carries its own translations as `LocalizedText` and is read through
  `localize()`.
- **Data** flows through `src/api/client.ts` only. Screens call it with
  `useAsync()` and render its `loading` / `error` states; nothing imports
  `src/data/*` for lists (direct `doctorById` lookups for a single record are
  fine).
- **Dialogs** go through `src/utils/dialog.ts`. React Native's `Alert` is a
  no-op on web, so calling it directly would leave web users with a dead button.
- **Dates** move around as `YYYY-MM-DD` strings; only `src/utils/date.ts`
  touches `Date`, and it parses to local midnight so nothing shifts by timezone.

## Where things live

- Auth gate: `app/index.tsx` redirects once the stores have hydrated. The root
  layout holds the splash screen until `usePreferences`, `useAuth` and
  `useAppointments` all report `hydrated`.
- The demo SMS code is fixed at `1111` (`src/store/auth.ts`) and is shown on the
  OTP screen.
- Booking writes through `useAppointments.book()` and then routes to
  `/appointment/<id>?booked=1`, which renders the success banner. There is no
  confirmation alert, so the flow is identical on native and web.
- The doctors screen keeps its speciality filter in the route param, not in
  state, so a home-screen tile deep link and a chip tap converge.

## Verifying UI changes

The container has Chromium at `/opt/pw-browsers/chromium-1194/chrome-linux/chrome`.
Export the web build, serve it with `python3 -m http.server`, and drive it with
Playwright to screenshot real screens. Note that inactive tab screens stay
mounted, so `body.innerText()` includes hidden screens — assert on screenshots
or scoped locators rather than whole-page text.
