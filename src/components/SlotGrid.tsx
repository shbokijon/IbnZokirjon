import { Pressable, View } from 'react-native';

import type { Slot } from '@/data/types';
import { useTheme } from '@/theme/ThemeProvider';

import { Text } from './ui';

export type SlotGridProps = {
  slots: Slot[];
  value: string | null;
  onChange: (time: string) => void;
};

export function SlotGrid({ slots, value, onChange }: SlotGridProps) {
  const theme = useTheme();

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
      {slots.map((slot) => {
        const selected = slot.time === value;
        return (
          <Pressable
            key={slot.time}
            accessibilityRole="button"
            accessibilityState={{ selected, disabled: !slot.available }}
            accessibilityLabel={slot.time}
            disabled={!slot.available}
            onPress={() => onChange(slot.time)}
            style={({ pressed }) => [
              {
                minWidth: 74,
                paddingVertical: theme.spacing.sm + 2,
                paddingHorizontal: theme.spacing.md,
                borderRadius: theme.radius.md,
                alignItems: 'center',
                backgroundColor: selected ? theme.colors.primary : theme.colors.surface,
                borderWidth: 1,
                borderColor: selected ? theme.colors.primary : theme.colors.border,
                opacity: slot.available ? (pressed ? 0.8 : 1) : 0.4,
              },
            ]}
          >
            <Text
              variant="label"
              style={{
                color: selected
                  ? theme.colors.onPrimary
                  : slot.available
                    ? theme.colors.text
                    : theme.colors.textFaint,
                textDecorationLine: slot.available ? 'none' : 'line-through',
              }}
            >
              {slot.time}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
