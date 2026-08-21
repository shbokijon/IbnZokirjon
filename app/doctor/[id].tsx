import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { getDoctor, getReviews } from '@/api/client';
import { ReviewItem } from '@/components/ReviewItem';
import {
  AppHeader,
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Rating,
  Screen,
  SectionHeader,
  SkeletonList,
  Text,
} from '@/components/ui';
import { specialtyById } from '@/data/specialties';
import { useAsync } from '@/hooks/useAsync';
import { LOCALES, useI18n } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';
import { compactCount, formatMoney } from '@/utils/format';

export default function DoctorScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t, locale, localize, format } = useI18n();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [expanded, setExpanded] = useState(false);
  const doctorState = useAsync(() => getDoctor(id), [id]);
  const reviewState = useAsync(() => getReviews(id), [id]);

  const doctor = doctorState.data;
  const specialty = doctor ? specialtyById.get(doctor.specialtyId) : undefined;

  if (doctorState.loading) {
    return (
      <Screen>
        <AppHeader title={t.doctors.title} />
        <View style={{ padding: theme.spacing.xl }}>
          <SkeletonList count={3} />
        </View>
      </Screen>
    );
  }

  if (!doctor) {
    return (
      <Screen>
        <AppHeader title={t.common.notFound} />
        <EmptyState icon="alert-circle-outline" title={t.common.notFound} message={t.common.notFoundMessage} />
      </Screen>
    );
  }

  const stats = [
    {
      icon: 'briefcase-outline' as const,
      label: t.doctor.experience,
      value: format(t.doctors.experienceShort, { years: doctor.experienceYears }),
    },
    {
      icon: 'people-outline' as const,
      label: t.doctor.patients,
      value: compactCount(doctor.patients),
    },
    {
      icon: 'star-outline' as const,
      label: t.doctor.rating,
      value: doctor.rating.toFixed(1),
    },
  ];

  const languageNames = doctor.languages
    .map((code) => LOCALES.find((l) => l.code === code)?.native ?? code)
    .join(', ');

  return (
    <Screen>
      <AppHeader title={doctor.name} subtitle={specialty ? localize(specialty.name) : undefined} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ padding: theme.spacing.xl, paddingBottom: theme.spacing.huge }}
      >
        <Card>
          <View style={{ flexDirection: 'row', gap: theme.spacing.lg }}>
            <Avatar name={doctor.name} size={72} />
            <View style={{ flex: 1, gap: theme.spacing.xs }}>
              <Text variant="callout">{doctor.name}</Text>
              <Text variant="small" tone="primary">
                {specialty ? localize(specialty.name) : ''}
              </Text>
              <Rating value={doctor.rating} count={doctor.reviewCount} />
              <View style={{ flexDirection: 'row', gap: theme.spacing.xs + 2, marginTop: 2 }}>
                {doctor.supportsOnline ? (
                  <Badge label={t.doctors.online} tone="info" icon="videocam-outline" />
                ) : null}
                {doctor.availableToday ? (
                  <Badge label={t.doctors.availableToday} tone="success" icon="time-outline" />
                ) : null}
              </View>
            </View>
          </View>

          <View
            style={{
              flexDirection: 'row',
              marginTop: theme.spacing.lg,
              paddingTop: theme.spacing.lg,
              borderTopWidth: 1,
              borderTopColor: theme.colors.border,
            }}
          >
            {stats.map((stat) => (
              <View key={stat.label} style={{ flex: 1, alignItems: 'center', gap: 2 }}>
                <Ionicons name={stat.icon} size={16} color={theme.colors.primary} />
                <Text variant="callout">{stat.value}</Text>
                <Text variant="caption" tone="faint">
                  {stat.label}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        <View style={{ marginTop: theme.spacing.xxl }}>
          <SectionHeader title={t.doctor.about} />
          <Card elevation="none">
            <Text variant="body" tone="muted" numberOfLines={expanded ? undefined : 3}>
              {localize(doctor.about)}
            </Text>
            <Text
              variant="label"
              tone="primary"
              onPress={() => setExpanded((v) => !v)}
              style={{ marginTop: theme.spacing.sm }}
            >
              {expanded ? t.doctor.readLess : t.doctor.readMore}
            </Text>
          </Card>
        </View>

        <View style={{ marginTop: theme.spacing.xxl }}>
          <SectionHeader title={t.doctor.workplace} />
          <Card elevation="none" style={{ gap: theme.spacing.md }}>
            <InfoRow icon="business-outline" text={localize(doctor.clinic)} />
            <InfoRow icon="location-outline" text={localize(doctor.city)} />
            <InfoRow
              icon="time-outline"
              text={`${String(doctor.workingHours[0]).padStart(2, '0')}:00 – ${String(doctor.workingHours[1]).padStart(2, '0')}:00`}
            />
            <InfoRow icon="language-outline" text={`${t.doctor.languages}: ${languageNames}`} />
          </Card>
        </View>

        <View style={{ marginTop: theme.spacing.xxl }}>
          <SectionHeader title={t.doctor.education} />
          <Card elevation="none" style={{ gap: theme.spacing.md }}>
            {doctor.education.map((entry) => (
              <InfoRow key={localize(entry)} icon="school-outline" text={localize(entry)} />
            ))}
          </Card>
        </View>

        <View style={{ marginTop: theme.spacing.xxl }}>
          <SectionHeader
            title={`${t.doctor.reviews} · ${format(t.doctor.reviewsCount, { count: doctor.reviewCount })}`}
          />
          <Card elevation="none">
            {reviewState.loading ? (
              <Text variant="small" tone="faint">
                {t.common.loading}
              </Text>
            ) : reviewState.data?.length ? (
              reviewState.data.map((review, index) => (
                <View
                  key={review.id}
                  style={
                    index > 0
                      ? { borderTopWidth: 1, borderTopColor: theme.colors.border }
                      : undefined
                  }
                >
                  <ReviewItem review={review} />
                </View>
              ))
            ) : (
              <Text variant="small" tone="faint">
                {t.doctor.noReviews}
              </Text>
            )}
          </Card>
        </View>
      </ScrollView>

      {/* Sticky booking bar */}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: theme.spacing.lg,
          padding: theme.spacing.xl,
          paddingBottom: theme.spacing.xxl,
          borderTopWidth: 1,
          borderTopColor: theme.colors.border,
          backgroundColor: theme.colors.surface,
        }}
      >
        <View>
          <Text variant="caption" tone="faint">
            {t.doctor.fee}
          </Text>
          <Text variant="callout" tone="primary">
            {formatMoney(doctor.fee, locale)}
          </Text>
        </View>

        <Button
          label={t.doctor.book}
          onPress={() => router.push(`/booking/${doctor.id}`)}
          size="lg"
          icon="calendar-outline"
          style={{ flex: 1 }}
        />
      </View>
    </Screen>
  );
}

function InfoRow({ icon, text }: { icon: keyof typeof Ionicons.glyphMap; text: string }) {
  const theme = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md }}>
      <Ionicons name={icon} size={16} color={theme.colors.textFaint} />
      <Text variant="small" tone="muted" style={{ flex: 1 }}>
        {text}
      </Text>
    </View>
  );
}
