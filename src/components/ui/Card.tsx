import type { ReactNode } from 'react';
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';

export type CardProps = {
  children: ReactNode;
  onPress?: () => void;
  padded?: boolean;
  elevation?: 'none' | 'sm' | 'md';
  tone?: 'surface' | 'alt' | 'sunken';
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
};

export function Card({
  children,
  onPress,
  padded = true,
  elevation = 'sm',
  tone = 'surface',
  style,
  accessibilityLabel,
}: CardProps) {
  const theme = useTheme();

  const backgrounds = {
    surface: theme.colors.surface,
    alt: theme.colors.surfaceAlt,
    sunken: theme.colors.surfaceSunken,
  };

  const base: StyleProp<ViewStyle> = [
    {
      backgroundColor: backgrounds[tone],
      borderRadius: theme.radius.xl,
      borderWidth: theme.isDark ? 1 : 0,
      borderColor: theme.colors.border,
      padding: padded ? theme.spacing.lg : 0,
    },
    elevation === 'none' ? null : theme.shadow[elevation],
    style,
  ];

  if (!onPress) {
    return <View style={base}>{children}</View>;
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={({ pressed }) => [base, pressed ? { opacity: 0.9, transform: [{ scale: 0.995 }] } : null]}
    >
      {children}
    </Pressable>
  );
}
