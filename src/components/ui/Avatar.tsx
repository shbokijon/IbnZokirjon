import { View, type StyleProp, type ViewStyle } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';
import { palette } from '@/theme/tokens';
import { hashIndex, initials } from '@/utils/format';

import { Text } from './Text';

/** Photo-free avatars: initials on a deterministic colour drawn from the name. */
const TONES = [
  { bg: palette.teal100, fg: palette.teal700 },
  { bg: palette.blue100, fg: '#2C5AA8' },
  { bg: palette.violet100, fg: '#5B3FB0' },
  { bg: palette.amber100, fg: '#9A6B08' },
  { bg: palette.green100, fg: '#1F7343' },
  { bg: palette.red100, fg: '#A93F3B' },
];

export type AvatarProps = {
  name: string;
  size?: number;
  style?: StyleProp<ViewStyle>;
};

export function Avatar({ name, size = 48, style }: AvatarProps) {
  const theme = useTheme();
  const tone = TONES[hashIndex(name, TONES.length)];

  return (
    <View
      accessibilityRole="image"
      accessibilityLabel={name}
      style={[
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: tone.bg,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: theme.isDark ? 1 : 0,
          borderColor: theme.colors.border,
        },
        style,
      ]}
    >
      <Text style={{ color: tone.fg, fontSize: size * 0.36, fontWeight: '700' }}>
        {initials(name)}
      </Text>
    </View>
  );
}
