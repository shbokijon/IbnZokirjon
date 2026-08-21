import { Redirect } from 'expo-router';

import { useAuth } from '@/store/auth';
import { usePreferences } from '@/store/preferences';

/**
 * Entry gate. Stores are already hydrated by the time this renders (see the
 * root layout), so a single redirect decides where the session starts.
 */
export default function Index() {
  const onboardingSeen = usePreferences((s) => s.onboardingSeen);
  const user = useAuth((s) => s.user);

  if (!onboardingSeen) return <Redirect href="/onboarding" />;
  if (!user) return <Redirect href="/(auth)/phone" />;
  return <Redirect href="/(tabs)" />;
}
