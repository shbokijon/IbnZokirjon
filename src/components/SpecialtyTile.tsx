import { Ionicons } from '@expo/vector-icons';
import { Pressable, View } from 'react-native';

import type { Specialty } from '@/data/types';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';
import { toneColors } from '@/theme/tones';

import { Text } from './ui';

export type SpecialtyTileProps = {
  specialty: Specialty;
  onPress?: () => void;
  width?: number;
};

export function SpecialtyTile({ specialty, onPress, width = 84 }: SpecialtyTileProps) {
  const theme = useTheme();
  const { localize } = useI18n();
  const { bg, fg } = toneColors(theme, specialty.tone);
  const label = localize(specialty.name);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [{ width, alignItems: 'center', gap: theme.spacing.sm }, pressed ? { opacity: 0.7 } : null]}
    >
      <View
        style={{
          width: 58,
          height: 58,
          borderRadius: theme.radius.lg,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: bg,
        }}
      >
        <Ionicons name={specialty.icon as keyof typeof Ionicons.glyphMap} size={26} color={fg} />
      </View>
      <Text variant="caption" tone="muted" center numberOfLines={2}>
        {label}
      </Text>
    </Pressable>
  );
}
