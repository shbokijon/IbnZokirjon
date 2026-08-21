import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';

import { Avatar, Card, Screen, SectionHeader, Text } from '@/components/ui';
import { useI18n } from '@/i18n';
import { useAppointments } from '@/store/appointments';
import { useAuth } from '@/store/auth';
import { useTheme } from '@/theme/ThemeProvider';
import { confirmAction, notify } from '@/utils/dialog';
import { fullPhone } from '@/utils/format';

export default function ProfileScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t } = useI18n();

  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);
  const appointments = useAppointments((s) => s.appointments);

  function confirmLogout() {
    confirmAction({
      title: t.profile.logoutTitle,
      message: t.profile.logoutMessage,
      confirmLabel: t.profile.logout,
      cancelLabel: t.common.cancel,
      destructive: true,
      onConfirm: () => {
        logout();
        router.replace('/(auth)/phone');
      },
    });
  }

  const stats = [
    { label: t.tabs.appointments, value: String(appointments.length), icon: 'calendar-outline' as const },
    { label: t.profile.bloodType, value: user?.bloodType ?? '—', icon: 'water-outline' as const },
    {
      label: t.profile.height,
      value: user?.heightCm ? `${user.heightCm} ${t.units.cm}` : '—',
      icon: 'resize-outline' as const,
    },
    {
      label: t.profile.weight,
      value: user?.weightKg ? `${user.weightKg} ${t.units.kg}` : '—',
      icon: 'barbell-outline' as const,
    },
  ];

  const menu = [
    {
      key: 'records',
      label: t.profile.menuRecords,
      icon: 'folder-open-outline' as const,
      onPress: () => router.push('/records'),
    },
    {
      key: 'appointments',
      label: t.profile.menuAppointments,
      icon: 'time-outline' as const,
      onPress: () => router.push('/(tabs)/appointments'),
    },
    {
      key: 'settings',
      label: t.profile.menuSettings,
      icon: 'settings-outline' as const,
      onPress: () => router.push('/settings'),
    },
    {
      key: 'help',
      label: t.profile.menuHelp,
      icon: 'help-circle-outline' as const,
      onPress: () => notify(t.common.comingSoon, t.common.comingSoonMessage),
    },
  ];

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: theme.spacing.xl, paddingBottom: theme.spacing.xxxl }}
      >
        <Text variant="title" style={{ marginBottom: theme.spacing.lg }}>
          {t.profile.title}
        </Text>

        <Card>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.lg }}>
            <Avatar name={user?.name ?? '?'} size={64} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text variant="callout" numberOfLines={1}>
                {user?.name ?? ''}
              </Text>
              <Text variant="small" tone="muted">
                {fullPhone(user?.phone ?? '')}
              </Text>
              {user?.birthYear ? (
                <Text variant="small" tone="faint">
                  {t.profile.birthLabel}: {user.birthYear}
                </Text>
              ) : null}
            </View>
          </View>
        </Card>

        <View style={{ marginTop: theme.spacing.xxl }}>
          <SectionHeader title={t.profile.medicalCard} />
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.md }}>
            {stats.map((stat) => (
              <Card
                key={stat.label}
                elevation="none"
                style={{ flexGrow: 1, flexBasis: '45%', gap: theme.spacing.sm }}
              >
                <Ionicons name={stat.icon} size={18} color={theme.colors.primary} />
                <Text variant="title">{stat.value}</Text>
                <Text variant="caption" tone="muted">
                  {stat.label}
                </Text>
              </Card>
            ))}
          </View>

          <Card elevation="none" style={{ marginTop: theme.spacing.md }}>
            <Text variant="caption" tone="muted">
              {t.profile.allergies}
            </Text>
            <Text variant="body" style={{ marginTop: 2 }}>
              {user?.allergies?.length ? user.allergies.join(', ') : t.profile.noAllergies}
            </Text>
          </Card>
        </View>

        <View style={{ marginTop: theme.spacing.xxl, gap: theme.spacing.sm }}>
          {menu.map((item) => (
            <Pressable
              key={item.key}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              onPress={item.onPress}
              style={({ pressed }) => [
                {
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: theme.spacing.md,
                  padding: theme.spacing.lg,
                  borderRadius: theme.radius.lg,
                  backgroundColor: theme.colors.surface,
                  borderWidth: theme.isDark ? 1 : 0,
                  borderColor: theme.colors.border,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}
            >
              <View
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: theme.radius.md,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: theme.colors.primarySoft,
                }}
              >
                <Ionicons name={item.icon} size={18} color={theme.colors.primary} />
              </View>
              <Text variant="body" style={{ flex: 1 }}>
                {item.label}
              </Text>
              <Ionicons name="chevron-forward" size={18} color={theme.colors.textFaint} />
            </Pressable>
          ))}

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.profile.logout}
            onPress={confirmLogout}
            style={({ pressed }) => [
              {
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: theme.spacing.sm,
                padding: theme.spacing.lg,
                marginTop: theme.spacing.md,
                borderRadius: theme.radius.lg,
                backgroundColor: theme.colors.dangerSoft,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
          >
            <Ionicons name="log-out-outline" size={18} color={theme.colors.danger} />
            <Text variant="label" tone="danger">
              {t.profile.logout}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </Screen>
  );
}
