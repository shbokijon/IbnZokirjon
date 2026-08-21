import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme } from 'react-native';

import { usePreferences } from '@/store/preferences';

import {
  darkColors,
  fontSize,
  fontWeight,
  lightColors,
  radius,
  shadow,
  spacing,
  type ThemeColors,
  type ThemeName,
} from './tokens';

export type Theme = {
  name: ThemeName;
  isDark: boolean;
  colors: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  fontSize: typeof fontSize;
  fontWeight: typeof fontWeight;
  shadow: typeof shadow;
};

const ThemeContext = createContext<Theme | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const system = useColorScheme();
  const preference = usePreferences((s) => s.themeMode);

  const name: ThemeName =
    preference === 'system' ? (system === 'dark' ? 'dark' : 'light') : preference;

  const theme = useMemo<Theme>(
    () => ({
      name,
      isDark: name === 'dark',
      colors: name === 'dark' ? darkColors : lightColors,
      spacing,
      radius,
      fontSize,
      fontWeight,
      shadow,
    }),
    [name],
  );

  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): Theme {
  const theme = useContext(ThemeContext);
  if (!theme) {
    throw new Error('useTheme must be used inside <ThemeProvider>');
  }
  return theme;
}

/**
 * Build a StyleSheet-shaped object from the active theme, memoised per theme.
 * Usage: `const s = useThemedStyles(makeStyles)` with `makeStyles` defined at
 * module scope so the factory identity is stable.
 */
export function useThemedStyles<T>(factory: (theme: Theme) => T): T {
  const theme = useTheme();
  return useMemo(() => factory(theme), [factory, theme]);
}
