import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { useTheme } from '@/theme/ThemeProvider';

import { Text } from './Text';

export type InputProps = TextInputProps & {
  label?: string;
  error?: string | null;
  hint?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  /** Rendered inside the field, before the text (e.g. a `+998` prefix). */
  prefix?: string;
  containerStyle?: StyleProp<ViewStyle>;
};

export function Input({
  label,
  error,
  hint,
  icon,
  prefix,
  containerStyle,
  style,
  multiline,
  ...rest
}: InputProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? theme.colors.danger
    : focused
      ? theme.colors.primary
      : theme.colors.border;

  return (
    <View style={containerStyle}>
      {label ? (
        <Text variant="label" tone="muted" style={{ marginBottom: theme.spacing.sm }}>
          {label}
        </Text>
      ) : null}

      <View
        style={{
          flexDirection: 'row',
          alignItems: multiline ? 'flex-start' : 'center',
          gap: theme.spacing.sm,
          minHeight: multiline ? 96 : 52,
          paddingHorizontal: theme.spacing.lg,
          paddingVertical: multiline ? theme.spacing.md : 0,
          borderRadius: theme.radius.lg,
          borderWidth: 1,
          borderColor,
          backgroundColor: theme.colors.surface,
        }}
      >
        {icon ? (
          <Ionicons
            name={icon}
            size={18}
            color={focused ? theme.colors.primary : theme.colors.textFaint}
          />
        ) : null}

        {prefix ? (
          <Text variant="callout" tone="muted">
            {prefix}
          </Text>
        ) : null}

        <TextInput
          {...rest}
          multiline={multiline}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          placeholderTextColor={theme.colors.textFaint}
          style={[
            {
              flex: 1,
              color: theme.colors.text,
              fontSize: theme.fontSize.callout,
              paddingVertical: multiline ? 0 : theme.spacing.md,
              textAlignVertical: multiline ? 'top' : 'center',
            },
            style,
          ]}
        />
      </View>

      {error ? (
        <Text variant="small" tone="danger" style={{ marginTop: theme.spacing.xs + 2 }}>
          {error}
        </Text>
      ) : hint ? (
        <Text variant="small" tone="faint" style={{ marginTop: theme.spacing.xs + 2 }}>
          {hint}
        </Text>
      ) : null}
    </View>
  );
}
