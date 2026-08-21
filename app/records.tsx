import { useState } from 'react';
import { FlatList, ScrollView, View } from 'react-native';

import { listRecords } from '@/api/client';
import { RecordCard } from '@/components/RecordCard';
import { AppHeader, Chip, EmptyState, Screen, SkeletonList } from '@/components/ui';
import type { RecordType } from '@/data/types';
import { useAsync } from '@/hooks/useAsync';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';

type Filter = RecordType | 'all';

export default function RecordsScreen() {
  const theme = useTheme();
  const { t } = useI18n();
  const [filter, setFilter] = useState<Filter>('all');

  const { data, loading } = useAsync(() => listRecords(filter), [filter]);

  const filters: { key: Filter; label: string }[] = [
    { key: 'all', label: t.records.tabAll },
    { key: 'analysis', label: t.records.tabAnalysis },
    { key: 'prescription', label: t.records.tabPrescription },
    { key: 'diagnosis', label: t.records.tabDiagnosis },
  ];

  return (
    <Screen>
      <AppHeader title={t.records.title} />

      {/* Wrapped in a plain View so the row keeps its intrinsic height inside
          the screen's flex column instead of collapsing. */}
      <View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: theme.spacing.sm, paddingHorizontal: theme.spacing.xl }}
        >
          {filters.map((item) => (
            <Chip
              key={item.key}
              label={item.label}
              selected={filter === item.key}
              onPress={() => setFilter(item.key)}
            />
          ))}
        </ScrollView>
      </View>

      {loading ? (
        <View style={{ padding: theme.spacing.xl }}>
          <SkeletonList count={3} />
        </View>
      ) : (
        <FlatList
          data={data ?? []}
          keyExtractor={(record) => record.id}
          contentContainerStyle={{
            padding: theme.spacing.xl,
            gap: theme.spacing.md,
            flexGrow: 1,
          }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState
              icon="folder-open-outline"
              title={t.records.empty}
              message={t.records.emptyHint}
            />
          }
          renderItem={({ item }) => <RecordCard record={item} />}
        />
      )}
    </Screen>
  );
}
