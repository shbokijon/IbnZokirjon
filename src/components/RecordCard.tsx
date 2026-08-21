import { Ionicons } from '@expo/vector-icons';
import { View } from 'react-native';

import { doctorById } from '@/data/doctors';
import type { MedicalRecord } from '@/data/types';
import { useI18n } from '@/i18n';
import { useTheme } from '@/theme/ThemeProvider';
import { toneColors } from '@/theme/tones';
import { formatDate } from '@/utils/date';

import { Badge, Card, Text } from './ui';

const ICONS: Record<MedicalRecord['type'], keyof typeof Ionicons.glyphMap> = {
  analysis: 'flask-outline',
  prescription: 'document-text-outline',
  diagnosis: 'clipboard-outline',
};

const TONES: Record<MedicalRecord['type'], 'info' | 'accent' | 'primary'> = {
  analysis: 'info',
  prescription: 'accent',
  diagnosis: 'primary',
};

export function RecordCard({ record }: { record: MedicalRecord }) {
  const theme = useTheme();
  const { t, locale, localize } = useI18n();
  const { bg, fg } = toneColors(theme, TONES[record.type]);
  const doctor = doctorById.get(record.doctorId);

  const typeLabel = {
    analysis: t.records.typeAnalysis,
    prescription: t.records.typePrescription,
    diagnosis: t.records.typeDiagnosis,
  }[record.type];

  return (
    <Card>
      <View style={{ flexDirection: 'row', gap: theme.spacing.md }}>
        <View
          style={{
            width: 44,
            height: 44,
            borderRadius: theme.radius.md,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: bg,
          }}
        >
          <Ionicons name={ICONS[record.type]} size={20} color={fg} />
        </View>

        <View style={{ flex: 1, gap: 3 }}>
          <Text variant="callout" numberOfLines={2}>
            {localize(record.title)}
          </Text>
          <Text variant="small" tone="faint">
            {typeLabel} · {formatDate(record.date, locale)}
          </Text>
        </View>

        {record.flag ? (
          <Badge
            label={record.flag === 'normal' ? t.records.normal : t.records.attention}
            tone={record.flag === 'normal' ? 'success' : 'warning'}
          />
        ) : null}
      </View>

      <Text variant="small" tone="muted" style={{ marginTop: theme.spacing.md }}>
        {localize(record.summary)}
      </Text>

      {record.values?.length ? (
        <View
          style={{
            marginTop: theme.spacing.md,
            padding: theme.spacing.md,
            borderRadius: theme.radius.md,
            backgroundColor: theme.colors.surfaceSunken,
            gap: theme.spacing.sm,
          }}
        >
          {record.values.map((row) => (
            <View
              key={localize(row.label)}
              style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm }}
            >
              <Text variant="small" tone="muted" style={{ flex: 1 }} numberOfLines={1}>
                {localize(row.label)}
              </Text>
              <Text variant="label">
                {typeof row.value === 'string' ? row.value : localize(row.value)}
              </Text>
              {row.reference ? (
                <Text variant="caption" tone="faint">
                  ({row.reference})
                </Text>
              ) : null}
            </View>
          ))}
        </View>
      ) : null}

      {doctor ? (
        <Text variant="caption" tone="faint" style={{ marginTop: theme.spacing.md }}>
          {t.records.issuedBy}: {doctor.name}
        </Text>
      ) : null}
    </Card>
  );
}
