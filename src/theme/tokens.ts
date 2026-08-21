/** Design tokens for 1Shifo. Everything visual resolves back to this file. */

export const palette = {
  teal900: '#062E2A',
  teal800: '#07423C',
  teal700: '#056B61',
  teal600: '#057A6E',
  teal500: '#0E9F8E',
  teal400: '#2DC7B0',
  teal300: '#6FDCC9',
  teal200: '#A8ECDD',
  teal100: '#DCF7F1',
  teal50: '#EFFBF8',

  ink900: '#0B1B23',
  ink800: '#12262F',
  ink700: '#1D3843',
  ink600: '#2F505E',
  ink500: '#496A78',
  ink400: '#6B8794',
  ink300: '#94A9B3',
  ink200: '#C3D1D8',
  ink100: '#E2EAEE',
  ink50: '#F2F6F8',

  white: '#FFFFFF',
  black: '#000000',

  amber500: '#E8A317',
  amber100: '#FDF1D8',
  red500: '#D9534F',
  red100: '#FBE4E3',
  green500: '#2E9E5B',
  green100: '#DFF3E7',
  blue500: '#3A78D8',
  blue100: '#E1ECFB',
  violet500: '#7A5AD8',
  violet100: '#EBE5FB',
} as const;

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  pill: 999,
} as const;

export const fontSize = {
  caption: 12,
  small: 13,
  body: 15,
  callout: 17,
  title: 20,
  heading: 24,
  display: 30,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export type ThemeName = 'light' | 'dark';

export type ThemeColors = {
  background: string;
  surface: string;
  surfaceAlt: string;
  surfaceSunken: string;
  border: string;
  borderStrong: string;
  text: string;
  textMuted: string;
  textFaint: string;
  textInverse: string;
  primary: string;
  primaryPressed: string;
  primarySoft: string;
  onPrimary: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  info: string;
  infoSoft: string;
  accent: string;
  accentSoft: string;
  overlay: string;
  skeleton: string;
  tabBar: string;
  tabInactive: string;
};

export const lightColors: ThemeColors = {
  background: palette.ink50,
  surface: palette.white,
  surfaceAlt: palette.teal50,
  surfaceSunken: '#E9F0F3',
  border: palette.ink100,
  borderStrong: palette.ink200,
  text: palette.ink900,
  textMuted: palette.ink500,
  textFaint: palette.ink400,
  textInverse: palette.white,
  primary: palette.teal500,
  primaryPressed: palette.teal600,
  primarySoft: palette.teal100,
  onPrimary: palette.white,
  success: palette.green500,
  successSoft: palette.green100,
  warning: palette.amber500,
  warningSoft: palette.amber100,
  danger: palette.red500,
  dangerSoft: palette.red100,
  info: palette.blue500,
  infoSoft: palette.blue100,
  accent: palette.violet500,
  accentSoft: palette.violet100,
  overlay: 'rgba(11, 27, 35, 0.45)',
  skeleton: palette.ink100,
  tabBar: palette.white,
  tabInactive: palette.ink400,
};

export const darkColors: ThemeColors = {
  background: '#07161B',
  surface: '#0E242C',
  surfaceAlt: '#123039',
  surfaceSunken: '#0A1D23',
  border: '#1C3A45',
  borderStrong: '#27505E',
  text: '#EAF3F6',
  textMuted: '#9DB4BF',
  textFaint: '#7A929E',
  textInverse: palette.ink900,
  primary: palette.teal400,
  primaryPressed: palette.teal300,
  primarySoft: '#123A38',
  onPrimary: '#04211E',
  success: '#4FBE7C',
  successSoft: '#14342270',
  warning: '#F0B84A',
  warningSoft: '#3A2E1070',
  danger: '#E8756F',
  dangerSoft: '#3A1C1B70',
  info: '#6C9CE8',
  infoSoft: '#16294570',
  accent: '#9C82E6',
  accentSoft: '#241C4270',
  overlay: 'rgba(0, 0, 0, 0.6)',
  skeleton: '#16323B',
  tabBar: '#0B1F26',
  tabInactive: '#6F8894',
};

/** Elevation presets. iOS gets shadows, Android gets elevation. */
export const shadow = {
  none: {},
  sm: {
    shadowColor: '#0B1B23',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  md: {
    shadowColor: '#0B1B23',
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
  lg: {
    shadowColor: '#0B1B23',
    shadowOpacity: 0.14,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 12 },
    elevation: 10,
  },
} as const;
