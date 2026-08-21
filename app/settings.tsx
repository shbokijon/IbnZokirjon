import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { Pressable, ScrollView, Switch, View } from 'react-native';

import { AppHeader, Card, Screen, SectionHeader, Text } from '@/components/ui';
import { LOCALES, useI18n, type Locale } from '@/i18n';
import { useAppointments } from '@/store/appointments';
import { usePreferences, type ThemeMode } from '@/store/preferences';
import { useTheme } from '@/theme/ThemeProvider';
import { confirmAction } from '@/utils/dialog';

export default function SettingsScreen() {
  const theme = useTheme();
  const { t, locale, setLocale } = useI18n();

  const themeMode = usePreferences((s) => s.themeMode);
  const setThemeMode = usePreferences((s) => s.setThemeMode);
  const remindersEnabled = usePreferences((s) => s.remindersEnabled);
  const setReminders = usePreferences((s) => s.setReminders);
  const newsEnabled = usePreferences((s) => s.newsEnabled);
  const setNews = usePreferences((s) => s.setNews);
  const resetPreferences = usePreferences((s) => s.reset);
  const resetAppointments = useAppointments((s) => s.reset);

  const themeOptions: { key: ThemeMode; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { key: 'light', label: t.settings.themeLight, icon: 'sunny-outline' },
    { key: 'dark', label: t.settings.themeDark, icon: 'moon-outline' },
    { key: 'system', label: t.settings.themeSystem, icon: 'phone-portrait-outline' },
  ];

  function confirmClear() {
    confirmAction({
      title: t.settings.clearDataTitle,
      message: t.settings.clearDataMessage,
      confirmLabel: t.settings.clearData,
      cancelLabel: t.common.cancel,
      destructive: true,
      onConfirm: () => {
        resetAppointments();
        resetPreferences();
      },
    });
  }

  return (
    <Screen>
      <AppHeader title={t.settings.title} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: theme.spacing.xl, paddingBottom: theme.spacing.huge }}
      >
        {/* Theme */}
        <SectionHeader title={t.settings.appearance} />
        <Card elevation="none" padded={false} style={{ overflow: 'hidden' }}>
          {themeOptions.map((option, index) => {
            const active = option.key === themeMode;
            return (
              <Pressable
                key={option.key}
                accessibilityRole="radio"
                accessibilityState={{ selected: active }}
                accessibilityLabel={option.label}
                onPress={() => setThemeMode(option.key)}
                style={({ pressed }) => [
                  {
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: theme.spacing.md,
                    padding: theme.spacing.lg,
                    borderTopWidth: index === 0 ? 0 : 1,
                    borderTopColor: theme.colors.border,
                    opacity: pressed ? 0.8 : 1,
                  },
                ]}
              >
                <Ionicons name={option.icon} size={18} color={theme.colors.textMuted} />
                <Text variant="body" style={{ flex: 1 }}>
                  {option.label}
                </Text>
                {active ? (
                  <Ionicons name="checkmark-circle" size={20} color={theme.colors.primary} />
                ) : null}
              </Pressable>
            );
          })}
        </Card>

        {/* Language */}
        <View style={{ marginTop: theme.spacing.xxl }}>
          <SectionHeader title={t.settings.language} />
          <Card elevation="none" padded={false} style={{ overflow: 'hidden' }}>
            {LOCALES.map((option, index) => {
              const active = option.code === locale;
              return (
                <Pressable
                  key={option.code}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: active }}
                  accessibilityLabel={option.native}
                  onPress={() => setLocale(option.code as Locale)}
                  style={({ pressed }) => [
                    {
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: theme.spacing.md,
                      padding: theme.spacing.lg,
                      borderTopWidth: index === 0 ? 0 : 1,
                      borderTopColor: theme.colors.border,
                      opacity: pressed ? 0.8 : 1,
                    },
                  ]}
                >
                  <Text variant="body" style={{ flex: 1 }}>
                    {option.native}
                  </Text>
                  {active ? (
                    <Ionicons name="checkmark-circle" size={20} color={theme.colors.primary} />
                  ) : null}
                </Pressable>
              );
            })}
          </Card>
        </View>

        {/* Notifications */}
        <View style={{ marginTop: theme.spacing.xxl }}>
          <SectionHeader title={t.settings.notifications} />
          <Card elevation="none" style={{ gap: theme.spacing.lg }}>
            <ToggleRow
              label={t.settings.notificationsReminder}
              value={remindersEnabled}
              onChange={setReminders}
            />
            <ToggleRow label={t.settings.notificationsNews} value={newsEnabled} onChange={setNews} />
          </Card>
        </View>

        {/* Data */}
        <View style={{ marginTop: theme.spacing.xxl }}>
          <SectionHeader title={t.settings.data} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.settings.clearData}
            onPress={confirmClear}
            style={({ pressed }) => [
              {
                flexDirection: 'row',
                alignItems: 'center',
                gap: theme.spacing.md,
                padding: theme.spacing.lg,
                borderRadius: theme.radius.xl,
                backgroundColor: theme.colors.dangerSoft,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Ionicons name="trash-outline" size={18} color={theme.colors.danger} />
            <Text variant="body" tone="danger">
              {t.settings.clearData}
            </Text>
          </Pressable>
        </View>

        {/* About */}
        <View style={{ marginTop: theme.spacing.xxl }}>
          <SectionHeader title={t.settings.about} />
          <Card elevation="none" style={{ alignItems: 'center', gap: theme.spacing.xs }}>
            <Text variant="callout" tone="primary">
              1Shifo
            </Text>
            <Text variant="small" tone="faint">
              {t.settings.version} {Constants.expoConfig?.version ?? '1.0.0'}
            </Text>
          </Card>
        </View>
      </ScrollView>
    </Screen>
  );
}

function ToggleRow({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (next: boolean) => void;
}) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md }}>
      <Text variant="body" style={{ flex: 1 }}>
        {label}
      </Text>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ true: theme.colors.primary, false: theme.colors.borderStrong }}
        thumbColor={theme.colors.surface}
        accessibilityLabel={label}
      />
    </View>
  );
}
