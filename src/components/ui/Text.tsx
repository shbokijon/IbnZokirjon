import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';

export type TextVariant =
  | 'display'
  | 'heading'
  | 'title'
  | 'callout'
  | 'body'
  | 'small'
  | 'caption'
  | 'label';

export type TextTone = 'default' | 'muted' | 'faint' | 'primary' | 'inverse' | 'danger' | 'success';

export type TextProps = RNTextProps & {
  variant?: TextVariant;
  tone?: TextTone;
  weight?: 'regular' | 'medium' | 'semibold' | 'bold';
  center?: boolean;
};

export function Text({
  variant = 'body',
  tone = 'default',
  weight,
  center,
  style,
  ...rest
}: TextProps) {
  const theme = useTheme();

  const variants: Record<TextVariant, TextStyle> = {
    display: { fontSize: theme.fontSize.display, lineHeight: 36, fontWeight: '700' },
    heading: { fontSize: theme.fontSize.heading, lineHeight: 30, fontWeight: '700' },
    title: { fontSize: theme.fontSize.title, lineHeight: 26, fontWeight: '600' },
    callout: { fontSize: theme.fontSize.callout, lineHeight: 23, fontWeight: '600' },
    body: { fontSize: theme.fontSize.body, lineHeight: 21, fontWeight: '400' },
    small: { fontSize: theme.fontSize.small, lineHeight: 18, fontWeight: '400' },
    caption: { fontSize: theme.fontSize.caption, lineHeight: 16, fontWeight: '500' },
    label: { fontSize: theme.fontSize.small, lineHeight: 18, fontWeight: '600' },
  };

  const tones: Record<TextTone, string> = {
    default: theme.colors.text,
    muted: theme.colors.textMuted,
    faint: theme.colors.textFaint,
    primary: theme.colors.primary,
    inverse: theme.colors.textInverse,
    danger: theme.colors.danger,
    success: theme.colors.success,
  };

  return (
    <RNText
      style={[
        variants[variant],
        { color: tones[tone] },
        weight ? { fontWeight: theme.fontWeight[weight] as TextStyle['fontWeight'] } : null,
        center ? { textAlign: 'center' } : null,
        style,
      ]}
      {...rest}
    />
  );
}
