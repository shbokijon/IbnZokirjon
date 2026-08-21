import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';

import { listHealthTips, listSpecialties, listTopDoctors } from '@/api/client';
import { AppointmentCard } from '@/components/AppointmentCard';
import { DoctorCard } from '@/components/DoctorCard';
import { SpecialtyTile } from '@/components/SpecialtyTile';
import { Avatar, Button, Card, Screen, SectionHeader, Skeleton, Text } from '@/components/ui';
import { useAsync } from '@/hooks/useAsync';
import { useI18n } from '@/i18n';
import { nextAppointment, useAppointments } from '@/store/appointments';
import { useAuth } from '@/store/auth';
import { useTheme } from '@/theme/ThemeProvider';
import { toneColors } from '@/theme/tones';
import { notify } from '@/utils/dialog';

type QuickAction = {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  tone: 'primary' | 'info' | 'accent' | 'warning';
  onPress: () => void;
};

export default function HomeScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t, localize } = useI18n();

  const user = useAuth((s) => s.user);
  const appointments = useAppointments((s) => s.appointments);
  const upcoming = nextAppointment(appointments);

  const specialties = useAsync(() => listSpecialties(), []);
  const topDoctors = useAsync(() => listTopDoctors(6), []);
  const tips = useAsync(() => listHealthTips(), []);

  const hour = new Date().getHours();
  const greeting =
    hour < 6
      ? t.home.greetingNight
      : hour < 12
        ? t.home.greetingMorning
        : hour < 18
          ? t.home.greetingDay
          : t.home.greetingEvening;

  function comingSoon() {
    notify(t.common.comingSoon, t.common.comingSoonMessage);
  }

  const actions: QuickAction[] = [
    {
      key: 'book',
      label: t.home.actionBook,
      icon: 'calendar-outline',
      tone: 'primary',
      onPress: () => router.push('/(tabs)/doctors'),
    },
    {
      key: 'online',
      label: t.home.actionOnline,
      icon: 'videocam-outline',
      tone: 'info',
      onPress: () => router.push('/(tabs)/doctors?online=1'),
    },
    {
      key: 'records',
      label: t.home.actionRecords,
      icon: 'folder-open-outline',
      tone: 'accent',
      onPress: () => router.push('/records'),
    },
    {
      key: 'pharmacy',
      label: t.home.actionPharmacy,
      icon: 'medical-outline',
      tone: 'warning',
      onPress: comingSoon,
    },
  ];

  return (
    <Screen>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: theme.spacing.xxxl }}
      >
        {/* Greeting */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: theme.spacing.md,
            paddingHorizontal: theme.spacing.xl,
            paddingTop: theme.spacing.md,
            paddingBottom: theme.spacing.xl,
          }}
        >
          <View style={{ flex: 1 }}>
            <Text variant="small" tone="muted">
              {greeting},
            </Text>
            <Text variant="title" numberOfLines={1}>
              {user?.name ?? ''}
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t.profile.title}
            onPress={() => router.push('/(tabs)/profile')}
            style={({ pressed }) => (pressed ? { opacity: 0.8 } : null)}
          >
            <Avatar name={user?.name ?? '1Shifo'} size={44} />
          </Pressable>
        </View>

        {/* Search entry point */}
        <Pressable
          accessibilityRole="search"
          accessibilityLabel={t.home.searchPlaceholder}
          onPress={() => router.push('/(tabs)/doctors')}
          style={({ pressed }) => [
            {
              flexDirection: 'row',
              alignItems: 'center',
              gap: theme.spacing.md,
              marginHorizontal: theme.spacing.xl,
              paddingHorizontal: theme.spacing.lg,
              height: 50,
              borderRadius: theme.radius.lg,
              backgroundColor: theme.colors.surface,
              borderWidth: 1,
              borderColor: theme.colors.border,
              opacity: pressed ? 0.85 : 1,
            },
            theme.shadow.sm,
          ]}
        >
          <Ionicons name="search" size={18} color={theme.colors.textFaint} />
          <Text variant="body" tone="faint">
            {t.home.searchPlaceholder}
          </Text>
        </Pressable>

        {/* Quick actions */}
        <View
          style={{
            flexDirection: 'row',
            gap: theme.spacing.md,
            paddingHorizontal: theme.spacing.xl,
            marginTop: theme.spacing.xl,
          }}
        >
          {actions.map((action) => {
            const { bg, fg } = toneColors(theme, action.tone);
            return (
              <Pressable
                key={action.key}
                accessibilityRole="button"
                accessibilityLabel={action.label}
                onPress={action.onPress}
                style={({ pressed }) => [{ flex: 1, alignItems: 'center', gap: 6 }, pressed ? { opacity: 0.75 } : null]}
              >
                <View
                  style={{
                    width: '100%',
                    aspectRatio: 1,
                    maxHeight: 64,
                    borderRadius: theme.radius.lg,
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: bg,
                  }}
                >
                  <Ionicons name={action.icon} size={24} color={fg} />
                </View>
                <Text variant="caption" tone="muted" center numberOfLines={2}>
                  {action.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Next appointment */}
        <View style={{ paddingHorizontal: theme.spacing.xl, marginTop: theme.spacing.xxl }}>
          <SectionHeader
            title={t.home.upcoming}
            actionLabel={upcoming ? t.common.seeAll : undefined}
            onAction={upcoming ? () => router.push('/(tabs)/appointments') : undefined}
          />

          {upcoming ? (
            <AppointmentCard
              appointment={upcoming}
              onPress={() => router.push(`/appointment/${upcoming.id}`)}
            />
          ) : (
            <Card tone="alt" elevation="none">
              <Text variant="callout">{t.home.upcomingEmpty}</Text>
              <Text variant="small" tone="muted" style={{ marginTop: 4 }}>
                {t.home.upcomingEmptyHint}
              </Text>
              <Button
                label={t.home.bookNow}
                onPress={() => router.push('/(tabs)/doctors')}
                size="sm"
                icon="add"
                style={{ alignSelf: 'flex-start', marginTop: theme.spacing.md }}
              />
            </Card>
          )}
        </View>

        {/* Specialties */}
        <View style={{ marginTop: theme.spacing.xxl }}>
          <View style={{ paddingHorizontal: theme.spacing.xl }}>
            <SectionHeader
              title={t.home.specialties}
              actionLabel={t.common.seeAll}
              onAction={() => router.push('/(tabs)/doctors')}
            />
          </View>

          {specialties.loading ? (
            <View style={{ flexDirection: 'row', gap: theme.spacing.lg, paddingHorizontal: theme.spacing.xl }}>
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} width={58} height={58} radius={theme.radius.lg} />
              ))}
            </View>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: theme.spacing.md, paddingHorizontal: theme.spacing.xl }}
            >
              {(specialties.data ?? []).map((specialty) => (
                <SpecialtyTile
                  key={specialty.id}
                  specialty={specialty}
                  onPress={() => router.push(`/(tabs)/doctors?specialty=${specialty.id}`)}
                />
              ))}
            </ScrollView>
          )}
        </View>

        {/* Top doctors */}
        <View style={{ marginTop: theme.spacing.xxl }}>
          <View style={{ paddingHorizontal: theme.spacing.xl }}>
            <SectionHeader
              title={t.home.topDoctors}
              actionLabel={t.common.seeAll}
              onAction={() => router.push('/(tabs)/doctors')}
            />
          </View>

          {topDoctors.loading ? (
            <View style={{ paddingHorizontal: theme.spacing.xl }}>
              <Skeleton height={140} radius={theme.radius.xl} />
            </View>
          ) : (
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: theme.spacing.md, paddingHorizontal: theme.spacing.xl }}
            >
              {(topDoctors.data ?? []).map((doctor) => (
                <DoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  compact
                  onPress={() => router.push(`/doctor/${doctor.id}`)}
                />
              ))}
            </ScrollView>
          )}
        </View>

        {/* Health tips */}
        <View style={{ paddingHorizontal: theme.spacing.xl, marginTop: theme.spacing.xxl }}>
          <SectionHeader title={t.home.tips} />
          <View style={{ gap: theme.spacing.md }}>
            {(tips.data ?? []).map((tip) => {
              const { bg, fg } = toneColors(theme, tip.tone);
              return (
                <Card key={tip.id} elevation="none" tone="surface">
                  <View style={{ flexDirection: 'row', gap: theme.spacing.md }}>
                    <View
                      style={{
                        width: 40,
                        height: 40,
                        borderRadius: theme.radius.md,
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: bg,
                      }}
                    >
                      <Ionicons
                        name={tip.icon as keyof typeof Ionicons.glyphMap}
                        size={20}
                        color={fg}
                      />
                    </View>
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text variant="label">{localize(tip.title)}</Text>
                      <Text variant="small" tone="muted">
                        {localize(tip.text)}
                      </Text>
                    </View>
                  </View>
                </Card>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
