import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';

import { Button, Input, Screen, Text } from '@/components/ui';
import { useI18n } from '@/i18n';
import { useAuth } from '@/store/auth';
import { useTheme } from '@/theme/ThemeProvider';
import { formatPhoneDigits } from '@/utils/format';

export default function PhoneScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t } = useI18n();
  const requestCode = useAuth((s) => s.requestCode);

  const [digits, setDigits] = useState('');
  const [error, setError] = useState<string | null>(null);

  const valid = digits.length === 9;

  function onChange(text: string) {
    setDigits(text.replace(/\D/g, '').slice(0, 9));
    if (error) setError(null);
  }

  function submit() {
    if (!valid) {
      setError(t.auth.invalidPhone);
      return;
    }
    requestCode(digits);
    router.push('/(auth)/otp');
  }

  return (
    <Screen>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1, padding: theme.spacing.xl, gap: theme.spacing.xxl }}
          keyboardShouldPersistTaps="handled"
        >
          <View style={{ gap: theme.spacing.sm, marginTop: theme.spacing.xxxl }}>
            <Text variant="heading">{t.auth.phoneTitle}</Text>
            <Text variant="body" tone="muted">
              {t.auth.phoneSubtitle}
            </Text>
          </View>

          <Input
            label={t.auth.phoneLabel}
            prefix="+998"
            value={formatPhoneDigits(digits)}
            onChangeText={onChange}
            keyboardType="number-pad"
            placeholder="90 123 45 67"
            maxLength={12}
            error={error}
            autoFocus
            textContentType="telephoneNumber"
            returnKeyType="done"
            onSubmitEditing={submit}
          />

          <View style={{ flex: 1 }} />

          <View style={{ gap: theme.spacing.lg }}>
            <Text variant="caption" tone="faint" center>
              {t.auth.terms}
            </Text>
            <Button
              label={t.auth.sendCode}
              onPress={submit}
              size="lg"
              fullWidth
              disabled={!valid}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}
