import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { FlatList, ScrollView, View } from 'react-native';

import { listDoctors, type DoctorSort } from '@/api/client';
import { DoctorCard } from '@/components/DoctorCard';
import { Chip, EmptyState, Input, Screen, SkeletonList, Text } from '@/components/ui';
import { specialties } from '@/data/specialties';
import { useAsync } from '@/hooks/useAsync';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';

export default function DoctorsScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { t, localize, format } = useI18n();
  const params = useLocalSearchParams<{ specialty?: string; online?: string }>();

  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<DoctorSort>('rating');
  const onlineOnly = params.online === '1';

  // The route param is the source of truth for the speciality filter, so a
  // deep link from the home screen and a chip tap end up in the same place.
  const specialtyId = params.specialty || null;
  const selectSpecialty = (id: string | null) => router.setParams({ specialty: id ?? '' });

  const { data, loading } = useAsync(
    () => listDoctors({ search, specialtyId, sort, onlineOnly }),
    [search, specialtyId, sort, onlineOnly],
  );

  // Arriving from a home-screen tile can select a chip that sits off-screen, so
  // the row is scrolled to it once its position is known.
  const chipRow = useRef<ScrollView>(null);
  const chipOffsets = useRef<Record<string, number>>({});
  useEffect(() => {
    const offset = specialtyId ? chipOffsets.current[specialtyId] : 0;
    if (offset === undefined) return;
    chipRow.current?.scrollTo({ x: Math.max(0, offset - theme.spacing.xl), animated: true });
  }, [specialtyId, theme.spacing.xl]);

  const sorts: { key: DoctorSort; label: string }[] = [
    { key: 'rating', label: t.doctors.sortRating },
    { key: 'experience', label: t.doctors.sortExperience },
    { key: 'price', label: t.doctors.sortPrice },
  ];

  return (
    <Screen>
      <View style={{ paddingHorizontal: theme.spacing.xl, paddingTop: theme.spacing.md, gap: theme.spacing.lg }}>
        <Text variant="title">{t.doctors.title}</Text>

        <Input
          value={search}
          onChangeText={setSearch}
          placeholder={t.doctors.searchPlaceholder}
          icon="search"
          returnKeyType="search"
          autoCorrect={false}
        />
      </View>

      <View style={{ marginTop: theme.spacing.lg, gap: theme.spacing.md }}>
        <ScrollView
          ref={chipRow}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: theme.spacing.sm, paddingHorizontal: theme.spacing.xl }}
        >
          <Chip
            label={t.doctors.all}
            selected={specialtyId === null}
            onPress={() => selectSpecialty(null)}
          />
          {specialties.map((specialty) => (
            <View
              key={specialty.id}
              onLayout={(event) => {
                const { x } = event.nativeEvent.layout;
                chipOffsets.current[specialty.id] = x;
                // On a deep link the effect above runs before layout, so the
                // first scroll has to happen here, once the position is known.
                if (specialty.id === specialtyId) {
                  chipRow.current?.scrollTo({
                    x: Math.max(0, x - theme.spacing.xl),
                    animated: false,
                  });
                }
              }}
            >
              <Chip
                label={localize(specialty.name)}
                selected={specialtyId === specialty.id}
                onPress={() => selectSpecialty(specialty.id === specialtyId ? null : specialty.id)}
              />
            </View>
          ))}
        </ScrollView>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: theme.spacing.sm,
            paddingHorizontal: theme.spacing.xl,
          }}
        >
          {sorts.map((option) => (
            <Chip
              key={option.key}
              label={option.label}
              icon={option.key === sort ? 'checkmark' : undefined}
              selected={option.key === sort}
              onPress={() => setSort(option.key)}
            />
          ))}
        </View>
      </View>

      {loading ? (
        <View style={{ padding: theme.spacing.xl, gap: theme.spacing.md }}>
          <SkeletonList count={4} />
        </View>
      ) : (
        <FlatList
          data={data ?? []}
          keyExtractor={(doctor) => doctor.id}
          contentContainerStyle={{
            padding: theme.spacing.xl,
            gap: theme.spacing.md,
            flexGrow: 1,
          }}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            data?.length ? (
              <Text variant="small" tone="faint">
                {format(t.doctors.results, { count: data.length })}
              </Text>
            ) : null
          }
          ListEmptyComponent={
            <EmptyState icon="search-outline" title={t.doctors.empty} message={t.doctors.emptyHint} />
          }
          renderItem={({ item }) => (
            <DoctorCard doctor={item} onPress={() => router.push(`/doctor/${item.id}`)} />
          )}
        />
      )}
    </Screen>
  );
}
