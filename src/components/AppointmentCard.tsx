import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { doctorById } from '@/data/doctors';
import { specialtyById } from '@/data/specialties';
import type { Appointment, AppointmentStatus } from '@/data/types';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';
import { daysFromToday, formatDate, minutesUntil } from '@/utils/date';

import { Avatar, Badge, Card, Text } from './ui';
import type { BadgeTone } from './ui/Badge';

export const STATUS_TONES: Record<AppointmentStatus, BadgeTone> = {
  confirmed: 'success',
  pending: 'warning',
  completed: 'neutral',
  cancelled: 'danger',
};

export function useStatusLabel() {
  const { t } = useI18n();
  return (status: AppointmentStatus) =>
    ({
      confirmed: t.appointments.statusConfirmed,
      pending: t.appointments.statusPending,
      completed: t.appointments.statusCompleted,
      cancelled: t.appointments.statusCancelled,
    })[status];
}

/** "in 2 h" / "in 3 d" — only for appointments that are still ahead. */
export function useCountdownLabel() {
  const { t, format } = useI18n();
  return (appointment: Appointment): string | null => {
    if (appointment.status === 'cancelled' || appointment.status === 'completed') return null;
    const minutes = minutesUntil(appointment.date, appointment.time);
    if (minutes < 0) return null;
    if (minutes < 60) return format(t.appointments.inMinutes, { count: minutes });
    const days = daysFromToday(appointment.date);
    if (days >= 1) return format(t.appointments.inDays, { count: days });
    return format(t.appointments.inHours, { count: Math.round(minutes / 60) });
  };
}

export type AppointmentCardProps = {
  appointment: Appointment;
  onPress?: () => void;
};

export function AppointmentCard({ appointment, onPress }: AppointmentCardProps) {
  const theme = useTheme();
  const { t, locale, localize } = useI18n();
  const statusLabel = useStatusLabel();
  const countdown = useCountdownLabel();

  const doctor = doctorById.get(appointment.doctorId);
  const specialty = doctor ? specialtyById.get(doctor.specialtyId) : undefined;
  const remaining = countdown(appointment);
  const dimmed = appointment.status === 'cancelled';

  return (
    <Card onPress={onPress} accessibilityLabel={doctor?.name} style={dimmed ? { opacity: 0.7 } : undefined}>
      <View style={{ flexDirection: 'row', gap: theme.spacing.md, alignItems: 'center' }}>
        <Avatar name={doctor?.name ?? '?'} size={48} />

        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="callout" numberOfLines={1}>
            {doctor?.name ?? '—'}
          </Text>
          <Text variant="small" tone="muted" numberOfLines={1}>
            {specialty ? localize(specialty.name) : ''}
          </Text>
        </View>

        <Badge label={statusLabel(appointment.status)} tone={STATUS_TONES[appointment.status]} />
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          flexWrap: 'wrap',
          columnGap: theme.spacing.lg,
          rowGap: theme.spacing.sm,
          marginTop: theme.spacing.md,
          paddingTop: theme.spacing.md,
          borderTopWidth: 1,
          borderTopColor: theme.colors.border,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Ionicons name="calendar-outline" size={14} color={theme.colors.textMuted} />
          <Text variant="small" tone="muted">
            {formatDate(appointment.date, locale)}
          </Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Ionicons name="time-outline" size={14} color={theme.colors.textMuted} />
          <Text variant="small" tone="muted">
            {appointment.time}
          </Text>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Ionicons
            name={appointment.type === 'online' ? 'videocam-outline' : 'business-outline'}
            size={14}
            color={theme.colors.textMuted}
          />
          <Text variant="small" tone="muted">
            {appointment.type === 'online' ? t.booking.onlineVisit : t.booking.inPerson}
          </Text>
        </View>

        {remaining ? (
          <Text variant="caption" tone="primary" numberOfLines={1} style={{ marginLeft: 'auto' }}>
            {remaining}
          </Text>
        ) : null}
      </View>
    </Card>
  );
}
