import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';

import { Text } from './Text';

export type RatingProps = {
  value: number;
  /** Draws all five stars instead of a single star plus the number. */
  showStars?: boolean;
  count?: number;
  size?: number;
};

export function Rating({ value, showStars, count, size = 14 }: RatingProps) {
  const theme = useTheme();

  if (showStars) {
    return (
      <View style={{ flexDirection: 'row', gap: 2 }}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Ionicons
            key={star}
            name={star <= Math.round(value) ? 'star' : 'star-outline'}
            size={size}
            color={theme.colors.warning}
          />
        ))}
      </View>
    );
  }

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      <Ionicons name="star" size={size} color={theme.colors.warning} />
      <Text variant="label">{value.toFixed(1)}</Text>
      {count !== undefined ? (
        <Text variant="small" tone="faint">
          ({count})
        </Text>
      ) : null}
    </View>
  );
}
