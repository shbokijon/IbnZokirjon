import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';

import { getDoctor, getSlots, groupSlots } from '@/api/client';
import { DateStrip } from '@/components/DateStrip';
import { SlotGrid } from '@/components/SlotGrid';
import {
  AppHeader,
  Avatar,
  Button,
  Card,
  Chip,
  EmptyState,
  Input,
  Screen,
  SectionHeader,
  Skeleton,
  Text,
} from '@/components/ui';
import { specialtyById } from '@/data/specialties';
import type { VisitType } from '@/data/types';
import { useAsync } from '@/hooks/useAsync';
import { useI18n } from '@/i18n';
import { useAppointments } from '@/store/appointments';
import { useTheme } from '@/theme/ThemeProvider';
import { formatDateLong, todayISO } from '@/utils/date';
import { formatMoney } from '@/utils/format';

export default function BookingScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t, locale, localize } = useI18n();
  const { doctorId } = useLocalSearchParams<{ doctorId: string }>();

  const book = useAppointments((s) => s.book);

  const [date, setDate] = useState(todayISO());
  const [time, setTime] = useState<string | null>(null);
  const [visitType, setVisitType] = useState<VisitType>('clinic');
  const [reason, setReason] = useState('');

  const doctorState = useAsync(() => getDoctor(doctorId), [doctorId]);
  const slotState = useAsync(() => getSlots(doctorId, date), [doctorId, date]);

  const doctor = doctorState.data;
  const specialty = doctor ? specialtyById.get(doctor.specialtyId) : undefined;
  const groups = groupSlots(slotState.data ?? []);
  const hasFreeSlot = (slotState.data ?? []).some((slot) => slot.available);

  const groupLabels = {
    morning: t.booking.morning,
    afternoon: t.booking.afternoon,
    evening: t.booking.evening,
  };

  function changeDate(next: string) {
    setDate(next);
    setTime(null);
  }

  function confirm() {
    if (!doctor || !time) return;
    const appointment = book({
      doctorId: doctor.id,
      date,
      time,
      type: visitType,
      reason,
      fee: doctor.fee,
    });

    // The detail screen shows the confirmation banner; going straight there
    // keeps the flow identical on native and web (where `Alert` is a no-op).
    router.replace(`/appointment/${appointment.id}?booked=1`);
  }

  if (!doctorState.loading && !doctor) {
    return (
      <Screen>
        <AppHeader title={t.common.notFound} />
        <EmptyState icon="alert-circle-outline" title={t.common.notFound} message={t.common.notFoundMessage} />
      </Screen>
    );
  }

  return (
    <Screen>
      <AppHeader title={t.booking.title} subtitle={doctor?.name} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: theme.spacing.xxxl }}
        >
          {/* Doctor summary */}
          <View style={{ paddingHorizontal: theme.spacing.xl }}>
            <Card elevation="none" tone="alt">
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md }}>
                <Avatar name={doctor?.name ?? '?'} size={48} />
                <View style={{ flex: 1 }}>
                  <Text variant="callout" numberOfLines={1}>
                    {doctor?.name ?? ''}
                  </Text>
                  <Text variant="small" tone="muted">
                    {specialty ? localize(specialty.name) : ''}
                  </Text>
                </View>
                <Text variant="label" tone="primary">
                  {doctor ? formatMoney(doctor.fee, locale) : ''}
                </Text>
              </View>
            </Card>
          </View>

          {/* Visit type */}
          <View style={{ paddingHorizontal: theme.spacing.xl, marginTop: theme.spacing.xxl }}>
            <SectionHeader title={t.booking.visitType} />
            <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
              <Chip
                label={t.booking.inPerson}
                icon="business-outline"
                selected={visitType === 'clinic'}
                onPress={() => setVisitType('clinic')}
              />
              {doctor?.supportsOnline ? (
                <Chip
                  label={t.booking.onlineVisit}
                  icon="videocam-outline"
                  selected={visitType === 'online'}
                  onPress={() => setVisitType('online')}
                />
              ) : null}
            </View>
          </View>

          {/* Date */}
          <View style={{ marginTop: theme.spacing.xxl }}>
            <View style={{ paddingHorizontal: theme.spacing.xl }}>
              <SectionHeader title={t.booking.selectDate} />
            </View>
            <DateStrip value={date} onChange={changeDate} />
          </View>

          {/* Time */}
          <View style={{ paddingHorizontal: theme.spacing.xl, marginTop: theme.spacing.xxl }}>
            <SectionHeader title={t.booking.selectTime} />

            {slotState.loading ? (
              <View style={{ gap: theme.spacing.sm }}>
                <Skeleton height={40} />
                <Skeleton height={40} />
              </View>
            ) : !hasFreeSlot ? (
              <Card elevation="none" tone="sunken">
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}>
                  <Ionicons name="calendar-clear-outline" size={18} color={theme.colors.textFaint} />
                  <Text variant="small" tone="muted">
                    {t.booking.noSlots}
                  </Text>
                </View>
              </Card>
            ) : (
              <View style={{ gap: theme.spacing.lg }}>
                {groups.map((group) => (
                  <View key={group.key} style={{ gap: theme.spacing.sm }}>
                    <Text variant="caption" tone="faint">
                      {groupLabels[group.key]}
                    </Text>
                    <SlotGrid slots={group.slots} value={time} onChange={setTime} />
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Reason */}
          <View style={{ paddingHorizontal: theme.spacing.xl, marginTop: theme.spacing.xxl }}>
            <SectionHeader title={`${t.booking.reason} (${t.common.optional})`} />
            <Input
              value={reason}
              onChangeText={setReason}
              placeholder={t.booking.reasonPlaceholder}
              multiline
              maxLength={280}
            />
          </View>

          {/* Summary */}
          {time ? (
            <View style={{ paddingHorizontal: theme.spacing.xl, marginTop: theme.spacing.xxl }}>
              <SectionHeader title={t.booking.summary} />
              <Card elevation="none" style={{ gap: theme.spacing.sm }}>
                <SummaryRow label={t.booking.doctorLabel} value={doctor?.name ?? ''} />
                <SummaryRow label={t.booking.dateLabel} value={formatDateLong(date, locale)} />
                <SummaryRow label={t.booking.timeLabel} value={time} />
                <SummaryRow
                  label={t.booking.visitType}
                  value={visitType === 'online' ? t.booking.onlineVisit : t.booking.inPerson}
                />
                <View
                  style={{
                    marginTop: theme.spacing.sm,
                    paddingTop: theme.spacing.sm,
                    borderTopWidth: 1,
                    borderTopColor: theme.colors.border,
                  }}
                >
                  <SummaryRow
                    label={t.booking.feeLabel}
                    value={doctor ? formatMoney(doctor.fee, locale) : ''}
                    emphasis
                  />
                </View>
              </Card>
            </View>
          ) : null}
        </ScrollView>

        <View
          style={{
            padding: theme.spacing.xl,
            paddingBottom: theme.spacing.xxl,
            borderTopWidth: 1,
            borderTopColor: theme.colors.border,
            backgroundColor: theme.colors.surface,
          }}
        >
          <Button
            label={time ? t.booking.confirm : t.booking.selectTimeFirst}
            onPress={confirm}
            size="lg"
            fullWidth
            disabled={!time || !doctor}
          />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

function SummaryRow({
  label,
  value,
  emphasis,
}: {
  label: string;
  value: string;
  emphasis?: boolean;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <Text variant="small" tone="muted">
        {label}
      </Text>
      <Text variant={emphasis ? 'callout' : 'label'} tone={emphasis ? 'primary' : 'default'} numberOfLines={1}>
        {value}
      </Text>
    </View>
  );
}
