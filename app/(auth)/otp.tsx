import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, TextInput, View } from 'react-native';

import { Button, Screen, Text } from '@/components/ui';
import { useI18n } from '@/i18n';
import { useAuth } from '@/store/auth';
import { useTheme } from '@/theme/ThemeProvider';
import { fullPhone } from '@/utils/format';

const CODE_LENGTH = 4;
const RESEND_SECONDS = 30;

export default function OtpScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t, format } = useI18n();

  const pendingPhone = useAuth((s) => s.pendingPhone);
  const pendingCode = useAuth((s) => s.pendingCode);
  const requestCode = useAuth((s) => s.requestCode);
  const verifyCode = useAuth((s) => s.verifyCode);

  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  // A wrong number in the store means the phone step was skipped; send it back.
  useEffect(() => {
    if (!pendingPhone) router.replace('/(auth)/phone');
  }, [pendingPhone, router]);

  function onChange(text: string) {
    const digits = text.replace(/\D/g, '').slice(0, CODE_LENGTH);
    setCode(digits);
    if (error) setError(null);
    if (digits.length === CODE_LENGTH) submit(digits);
  }

  function submit(value = code) {
    if (value.length !== CODE_LENGTH) return;
    if (verifyCode(value)) {
      router.replace('/(auth)/name');
    } else {
      setError(t.auth.invalidCode);
      setCode('');
    }
  }

  function resend() {
    if (!pendingPhone) return;
    requestCode(pendingPhone);
    setSeconds(RESEND_SECONDS);
    setCode('');
    setError(null);
  }

  return (
    <Screen>
      <KeyboardAvoidingView
        style={{ flex: 1, padding: theme.spacing.xl, gap: theme.spacing.xxl }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={{ gap: theme.spacing.sm, marginTop: theme.spacing.xxxl }}>
          <Text variant="heading">{t.auth.otpTitle}</Text>
          <Text variant="body" tone="muted">
            {format(t.auth.otpSubtitle, { phone: fullPhone(pendingPhone ?? '') })}
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.auth.otpTitle}
          onPress={() => inputRef.current?.focus()}
          style={{ flexDirection: 'row', gap: theme.spacing.md, justifyContent: 'center' }}
        >
          {Array.from({ length: CODE_LENGTH }, (_, index) => {
            const filled = index < code.length;
            const active = index === code.length;
            return (
              <View
                key={index}
                style={{
                  width: 60,
                  height: 68,
                  borderRadius: theme.radius.lg,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: theme.colors.surface,
                  borderWidth: active || error ? 2 : 1,
                  borderColor: error
                    ? theme.colors.danger
                    : active
                      ? theme.colors.primary
                      : theme.colors.border,
                }}
              >
                <Text variant="heading">{filled ? code[index] : ''}</Text>
              </View>
            );
          })}
        </Pressable>

        <TextInput
          ref={inputRef}
          value={code}
          onChangeText={onChange}
          keyboardType="number-pad"
          maxLength={CODE_LENGTH}
          autoFocus
          textContentType="oneTimeCode"
          // Kept off-screen: the boxes above are the visible field.
          style={{ position: 'absolute', opacity: 0, height: 1, width: 1 }}
        />

        {error ? (
          <Text variant="small" tone="danger" center>
            {error}
          </Text>
        ) : pendingCode ? (
          <Text variant="small" tone="faint" center>
            {format(t.auth.otpHint, { code: pendingCode })}
          </Text>
        ) : null}

        <View style={{ alignItems: 'center' }}>
          {seconds > 0 ? (
            <Text variant="small" tone="faint">
              {format(t.auth.resendIn, { seconds })}
            </Text>
          ) : (
            <Pressable accessibilityRole="button" onPress={resend} hitSlop={8}>
              <Text variant="label" tone="primary">
                {t.auth.resend}
              </Text>
            </Pressable>
          )}
        </View>

        <View style={{ flex: 1 }} />

        <View style={{ gap: theme.spacing.md }}>
          <Button
            label={t.auth.verify}
            onPress={() => submit()}
            size="lg"
            fullWidth
            disabled={code.length !== CODE_LENGTH}
          />
          <Button
            label={t.auth.changeNumber}
            onPress={() => router.replace('/(auth)/phone')}
            variant="ghost"
            fullWidth
            haptic={false}
          />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}
