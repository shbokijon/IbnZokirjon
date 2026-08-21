import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, View } from 'react-native';

import { AppointmentCard } from '@/components/AppointmentCard';
import { EmptyState, Screen, Text } from '@/components/ui';
import { useI18n } from '@/i18n';
import { splitAppointments, useAppointments } from '@/store/appointments';
import { useTheme } from '@/theme/ThemeProvider';

type Tab = 'upcoming' | 'past';

export default function AppointmentsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t } = useI18n();

  const appointments = useAppointments((s) => s.appointments);
  const [tab, setTab] = useState<Tab>('upcoming');

  const { upcoming, past } = useMemo(() => splitAppointments(appointments), [appointments]);
  const list = tab === 'upcoming' ? upcoming : past;

  const tabs: { key: Tab; label: string; count: number }[] = [
    { key: 'upcoming', label: t.appointments.upcoming, count: upcoming.length },
    { key: 'past', label: t.appointments.past, count: past.length },
  ];

  return (
    <Screen>
      <View style={{ paddingHorizontal: theme.spacing.xl, paddingTop: theme.spacing.md }}>
        <Text variant="title">{t.appointments.title}</Text>
      </View>

      {/* Segmented control */}
      <View
        style={{
          flexDirection: 'row',
          gap: theme.spacing.xs,
          margin: theme.spacing.xl,
          padding: theme.spacing.xs,
          borderRadius: theme.radius.lg,
          backgroundColor: theme.colors.surfaceSunken,
        }}
      >
        {tabs.map((item) => {
          const active = item.key === tab;
          return (
            <Pressable
              key={item.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: active }}
              accessibilityLabel={item.label}
              onPress={() => setTab(item.key)}
              style={{
                flex: 1,
                paddingVertical: theme.spacing.sm + 2,
                borderRadius: theme.radius.md,
                alignItems: 'center',
                backgroundColor: active ? theme.colors.surface : 'transparent',
              }}
            >
              <Text variant="label" tone={active ? 'default' : 'muted'}>
                {item.label} ({item.count})
              </Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={list}
        keyExtractor={(appointment) => appointment.id}
        contentContainerStyle={{
          paddingHorizontal: theme.spacing.xl,
          paddingBottom: theme.spacing.xxxl,
          gap: theme.spacing.md,
          flexGrow: 1,
        }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          tab === 'upcoming' ? (
            <EmptyState
              icon="calendar-outline"
              title={t.appointments.emptyUpcoming}
              message={t.appointments.emptyUpcomingHint}
              actionLabel={t.home.bookNow}
              onAction={() => router.push('/(tabs)/doctors')}
            />
          ) : (
            <EmptyState
              icon="time-outline"
              title={t.appointments.emptyPast}
              message={t.appointments.emptyPastHint}
            />
          )
        }
        renderItem={({ item }) => (
          <AppointmentCard
            appointment={item}
            onPress={() => router.push(`/appointment/${item.id}`)}
          />
        )}
      />
    </Screen>
  );
}
