import { useRouter } from 'expo-router';

import { EmptyState, Screen } from '@/components/ui';
import { useI18n } from '@/i18n';

export default function NotFound() {
  const router = useRouter();
  const { t } = useI18n();

  return (
    <Screen>
      <EmptyState
        icon="help-circle-outline"
        title={t.common.notFound}
        message={t.common.notFoundMessage}
        actionLabel={t.common.goHome}
        onAction={() => router.replace('/(tabs)')}
      />
    </Screen>
  );
}
