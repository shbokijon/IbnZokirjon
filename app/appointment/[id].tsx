import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { STATUS_TONES, useCountdownLabel, useStatusLabel } from '@/components/AppointmentCard';
import {
  AppHeader,
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Screen,
  SectionHeader,
  Text,
} from '@/components/ui';
import { doctorById } from '@/data/doctors';
import { specialtyById } from '@/data/specialties';
import { useI18n } from '@/i18n';
import { useAppointments } from '@/store/appointments';
import { useTheme } from '@/theme/ThemeProvider';
import { formatDateLong, isPast } from '@/utils/date';
import { confirmAction, notify } from '@/utils/dialog';
import { formatMoney } from '@/utils/format';

export default function AppointmentScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t, locale, localize, format } = useI18n();
  const { id, booked } = useLocalSearchParams<{ id: string; booked?: string }>();

  const appointment = useAppointments((s) => s.appointments.find((a) => a.id === id));
  const cancel = useAppointments((s) => s.cancel);
  const statusLabel = useStatusLabel();
  const countdown = useCountdownLabel();

  if (!appointment) {
    return (
      <Screen>
        <AppHeader title={t.appointments.detailsTitle} />
        <EmptyState
          icon="alert-circle-outline"
          title={t.common.notFound}
          message={t.common.notFoundMessage}
          actionLabel={t.common.goHome}
          onAction={() => router.replace('/(tabs)')}
        />
      </Screen>
    );
  }

  // Bound after the guard so the alert callback below keeps the narrowed type.
  const visit = appointment;
  const doctor = doctorById.get(appointment.doctorId);
  const specialty = doctor ? specialtyById.get(doctor.specialtyId) : undefined;
  const remaining = countdown(appointment);
  const active =
    appointment.status !== 'cancelled' &&
    appointment.status !== 'completed' &&
    !isPast(appointment.date, appointment.time);

  function confirmCancel() {
    confirmAction({
      title: t.appointments.cancelTitle,
      message: t.appointments.cancelMessage,
      confirmLabel: t.appointments.cancelConfirm,
      cancelLabel: t.common.cancel,
      destructive: true,
      onConfirm: () => cancel(visit.id),
    });
  }

  return (
    <Screen>
      <AppHeader title={t.appointments.detailsTitle} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: theme.spacing.xl, paddingBottom: theme.spacing.huge }}
      >
        {booked === '1' && appointment.status !== 'cancelled' ? (
          <Card
            tone="alt"
            elevation="none"
            style={{ marginBottom: theme.spacing.lg, flexDirection: 'row', gap: theme.spacing.md }}
          >
            <Ionicons name="checkmark-circle" size={22} color={theme.colors.success} />
            <View style={{ flex: 1 }}>
              <Text variant="label" tone="success">
                {t.booking.successTitle}
              </Text>
              <Text variant="small" tone="muted" style={{ marginTop: 2 }}>
                {format(t.booking.successMessage, {
                  doctor: doctor?.name ?? '',
                  date: formatDateLong(appointment.date, locale),
                  time: appointment.time,
                })}
              </Text>
            </View>
          </Card>
        ) : null}

        {/* Status header */}
        <Card style={{ alignItems: 'center', gap: theme.spacing.sm }}>
          <Badge label={statusLabel(appointment.status)} tone={STATUS_TONES[appointment.status]} />
          <Text variant="heading" center>
            {formatDateLong(appointment.date, locale)}
          </Text>
          <Text variant="title" tone="primary">
            {appointment.time}
          </Text>
          {remaining ? (
            <Text variant="small" tone="muted">
              {remaining}
            </Text>
          ) : null}
        </Card>

        {/* Doctor */}
        <View style={{ marginTop: theme.spacing.xxl }}>
          <SectionHeader title={t.booking.doctorLabel} />
          <Card
            onPress={doctor ? () => router.push(`/doctor/${doctor.id}`) : undefined}
            accessibilityLabel={doctor?.name}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md }}>
              <Avatar name={doctor?.name ?? '?'} size={52} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text variant="callout" numberOfLines={1}>
                  {doctor?.name ?? '—'}
                </Text>
                <Text variant="small" tone="muted">
                  {specialty ? localize(specialty.name) : ''}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={theme.colors.textFaint} />
            </View>
          </Card>
        </View>

        {/* Details */}
        <View style={{ marginTop: theme.spacing.xxl }}>
          <SectionHeader title={t.booking.summary} />
          <Card elevation="none" style={{ gap: theme.spacing.md }}>
            <DetailRow
              icon={appointment.type === 'online' ? 'videocam-outline' : 'business-outline'}
              label={t.booking.visitType}
              value={appointment.type === 'online' ? t.booking.onlineVisit : t.booking.inPerson}
            />
            {doctor ? (
              <DetailRow
                icon="location-outline"
                label={t.appointments.clinic}
                value={`${localize(doctor.clinic)}, ${localize(doctor.city)}`}
              />
            ) : null}
            <DetailRow
              icon="cash-outline"
              label={t.booking.feeLabel}
              value={formatMoney(appointment.fee, locale)}
            />
            {appointment.reason ? (
              <DetailRow
                icon="document-text-outline"
                label={t.appointments.reason}
                value={appointment.reason}
              />
            ) : null}
          </Card>
        </View>

        {/* Actions */}
        <View style={{ marginTop: theme.spacing.xxl, gap: theme.spacing.md }}>
          {active && appointment.type === 'online' ? (
            <Button
              label={t.appointments.joinCall}
              icon="videocam-outline"
              onPress={() => notify(t.common.comingSoon, t.common.comingSoonMessage)}
              size="lg"
              fullWidth
            />
          ) : null}

          {active ? (
            <Button
              label={t.appointments.cancel}
              icon="close-circle-outline"
              variant="danger"
              onPress={confirmCancel}
              size="lg"
              fullWidth
            />
          ) : doctor ? (
            <Button
              label={t.appointments.bookAgain}
              icon="refresh-outline"
              onPress={() => router.push(`/booking/${doctor.id}`)}
              size="lg"
              fullWidth
            />
          ) : null}
        </View>
      </ScrollView>
    </Screen>
  );
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: string;
}) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: theme.spacing.md }}>
      <Ionicons name={icon} size={18} color={theme.colors.textFaint} style={{ marginTop: 2 }} />
      <View style={{ flex: 1 }}>
        <Text variant="caption" tone="faint">
          {label}
        </Text>
        <Text variant="body">{value}</Text>
      </View>
    </View>
  );
}
