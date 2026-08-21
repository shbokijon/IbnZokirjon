import { View } from 'react-native';

import type { Review } from '@/data/types';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';
import { formatDate } from '@/utils/date';

import { Avatar, Rating, Text } from './ui';

export function ReviewItem({ review }: { review: Review }) {
  const theme = useTheme();
  const { locale, localize } = useI18n();

  return (
    <View style={{ flexDirection: 'row', gap: theme.spacing.md, paddingVertical: theme.spacing.md }}>
      <Avatar name={review.author} size={40} />

      <View style={{ flex: 1, gap: theme.spacing.xs }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text variant="label">{review.author}</Text>
          <Text variant="caption" tone="faint">
            {formatDate(review.date, locale)}
          </Text>
        </View>

        <Rating value={review.rating} showStars size={13} />

        <Text variant="small" tone="muted">
          {localize(review.text)}
        </Text>
      </View>
    </View>
  );
}
