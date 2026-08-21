import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Dimensions,
  Pressable,
  ScrollView,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

import { Button, Screen, Text } from '@/components/ui';
import { useI18n } from '@/i18n';
import { usePreferences } from '@/store/preferences';
import { useTheme } from '@/theme/ThemeProvider';

const ILLUSTRATIONS: (keyof typeof Ionicons.glyphMap)[] = [
  'search-outline',
  'calendar-outline',
  'folder-open-outline',
];

export default function Onboarding() {
  const theme = useTheme();
  const router = useRouter();
  const { t } = useI18n();
  const completeOnboarding = usePreferences((s) => s.completeOnboarding);

  const [page, setPage] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const width = Dimensions.get('window').width;
  const slides = t.onboarding.slides;
  const isLast = page === slides.length - 1;

  function finish() {
    completeOnboarding();
    router.replace('/(auth)/phone');
  }

  function next() {
    if (isLast) {
      finish();
      return;
    }
    const target = page + 1;
    setPage(target);
    scrollRef.current?.scrollTo({ x: target * width, animated: true });
  }

  function onScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    if (index !== page) setPage(index);
  }

  return (
    <Screen>
      <View style={{ alignItems: 'flex-end', paddingHorizontal: theme.spacing.xl, height: 44, justifyContent: 'center' }}>
        {!isLast ? (
          <Pressable accessibilityRole="button" onPress={finish} hitSlop={10}>
            <Text variant="label" tone="muted">
              {t.onboarding.skip}
            </Text>
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={onScroll}
        style={{ flex: 1 }}
      >
        {slides.map((slide, index) => (
          <View
            key={slide.title}
            style={{
              width,
              alignItems: 'center',
              justifyContent: 'center',
              paddingHorizontal: theme.spacing.xxxl,
              gap: theme.spacing.xl,
            }}
          >
            <View
              style={{
                width: 148,
                height: 148,
                borderRadius: 74,
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: theme.colors.primarySoft,
              }}
            >
              <Ionicons name={ILLUSTRATIONS[index]} size={64} color={theme.colors.primary} />
            </View>

            <Text variant="heading" center>
              {slide.title}
            </Text>
            <Text variant="body" tone="muted" center>
              {slide.text}
            </Text>
          </View>
        ))}
      </ScrollView>

      <View style={{ padding: theme.spacing.xl, gap: theme.spacing.xl }}>
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: theme.spacing.sm }}>
          {slides.map((slide, index) => (
            <View
              key={slide.title}
              style={{
                width: index === page ? 22 : 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: index === page ? theme.colors.primary : theme.colors.borderStrong,
              }}
            />
          ))}
        </View>

        <Button
          label={isLast ? t.onboarding.start : t.common.next}
          onPress={next}
          size="lg"
          fullWidth
          icon="arrow-forward"
          iconPosition="right"
        />
      </View>
    </Screen>
  );
}
