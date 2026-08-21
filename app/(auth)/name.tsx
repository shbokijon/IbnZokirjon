import { useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, View } from 'react-native';

import { Button, Input, Screen, Text } from '@/components/ui';
import { useI18n } from '@/i18n';
import { useAuth } from '@/store/auth';
import { useTheme } from '@/theme/ThemeProvider';

export default function NameScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t } = useI18n();
  const completeSignUp = useAuth((s) => s.completeSignUp);

  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);

  function submit() {
    if (name.trim().length < 2) {
      setError(t.auth.nameRequired);
      return;
    }
    completeSignUp(name);
    router.replace('/(tabs)');
  }

  return (
    <Screen>
      <KeyboardAvoidingView
        style={{ flex: 1, padding: theme.spacing.xl, gap: theme.spacing.xxl }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={{ gap: theme.spacing.sm, marginTop: theme.spacing.xxxl }}>
          <Text variant="heading">{t.auth.namePrompt}</Text>
        </View>

        <Input
          value={name}
          onChangeText={(text) => {
            setName(text);
            if (error) setError(null);
          }}
          placeholder={t.auth.namePlaceholder}
          icon="person-outline"
          error={error}
          autoFocus
          autoCapitalize="words"
          returnKeyType="done"
          onSubmitEditing={submit}
        />

        <View style={{ flex: 1 }} />

        <Button
          label={t.auth.finish}
          onPress={submit}
          size="lg"
          fullWidth
          disabled={name.trim().length < 2}
        />
      </KeyboardAvoidingView>
    </Screen>
  );
}
