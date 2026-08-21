import { Pressable, ScrollView, View } from 'react-native';

import { useI18n } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';
import { addDays, dayOfMonth, daysFromToday, todayISO, weekdayShort, type ISODate } from '@/utils/date';

import { Text } from './ui';

export type DateStripProps = {
  value: ISODate;
  onChange: (date: ISODate) => void;
  /** How many days forward the strip offers, starting today. */
  days?: number;
};

/** Horizontal day picker used by the booking screen. */
export function DateStrip({ value, onChange, days = 14 }: DateStripProps) {
  const theme = useTheme();
  const { t, locale } = useI18n();
  const start = todayISO();

  const dates = Array.from({ length: days }, (_, i) => addDays(start, i));

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: theme.spacing.sm, paddingHorizontal: theme.spacing.xl }}
    >
      {dates.map((date) => {
        const selected = date === value;
        const offset = daysFromToday(date);
        const caption =
          offset === 0 ? t.common.today : offset === 1 ? t.common.tomorrow : weekdayShort(date, locale);

        return (
          <Pressable
            key={date}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={`${caption} ${dayOfMonth(date)}`}
            onPress={() => onChange(date)}
            style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}
          >
            <View
              style={{
                width: 62,
                paddingVertical: theme.spacing.md,
                borderRadius: theme.radius.lg,
                alignItems: 'center',
                gap: 2,
                backgroundColor: selected ? theme.colors.primary : theme.colors.surface,
                borderWidth: 1,
                borderColor: selected ? theme.colors.primary : theme.colors.border,
              }}
            >
              <Text
                variant="caption"
                style={{ color: selected ? theme.colors.onPrimary : theme.colors.textMuted }}
                numberOfLines={1}
              >
                {caption}
              </Text>
              <Text
                variant="title"
                style={{ color: selected ? theme.colors.onPrimary : theme.colors.text }}
              >
                {dayOfMonth(date)}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
