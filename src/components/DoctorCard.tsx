import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { specialtyById } from '@/data/specialties';
import type { Doctor } from '@/data/types';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';
import { formatMoney } from '@/utils/format';

import { Avatar, Badge, Card, Rating, Text } from './ui';

export type DoctorCardProps = {
  doctor: Doctor;
  onPress?: () => void;
  /** Compact cards drop the clinic line; used in horizontal carousels. */
  compact?: boolean;
};

export function DoctorCard({ doctor, onPress, compact }: DoctorCardProps) {
  const theme = useTheme();
  const { t, locale, localize, format } = useI18n();
  const specialty = specialtyById.get(doctor.specialtyId);

  return (
    <Card onPress={onPress} accessibilityLabel={doctor.name} style={compact ? { width: 252 } : undefined}>
      <View style={{ flexDirection: 'row', gap: theme.spacing.md }}>
        <Avatar name={doctor.name} size={compact ? 44 : 56} />

        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="callout" numberOfLines={1}>
            {doctor.name}
          </Text>
          <Text variant="small" tone="primary" numberOfLines={1}>
            {specialty ? localize(specialty.name) : ''}
          </Text>
          {!compact ? (
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              <Ionicons name="business-outline" size={12} color={theme.colors.textFaint} />
              <Text variant="small" tone="faint" numberOfLines={1} style={{ flex: 1 }}>
                {localize(doctor.clinic)}
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: theme.spacing.md,
        }}
      >
        <Rating value={doctor.rating} count={doctor.reviewCount} />
        <Text variant="label" tone="muted">
          {format(t.doctors.experienceShort, { years: doctor.experienceYears })}
        </Text>
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: theme.spacing.sm,
          marginTop: theme.spacing.md,
          paddingTop: theme.spacing.md,
          borderTopWidth: 1,
          borderTopColor: theme.colors.border,
        }}
      >
        <Text variant="label" tone="primary" numberOfLines={1}>
          {formatMoney(doctor.fee, locale)}
        </Text>

        <View style={{ flexDirection: 'row', gap: theme.spacing.xs + 2, flexShrink: 1 }}>
          {doctor.supportsOnline ? (
            <Badge label={t.doctors.online} tone="info" icon="videocam-outline" />
          ) : null}
          {/* The full card has room for both badges; the carousel card does not. */}
          {doctor.availableToday && !compact ? (
            <Badge label={t.doctors.availableToday} tone="success" icon="time-outline" />
          ) : null}
        </View>
      </View>
    </Card>
  );
}
