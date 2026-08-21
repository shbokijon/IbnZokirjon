import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { useTheme } from '@/theme/ThemeProvider';

export type ScreenProps = {
  children: ReactNode;
  /** Which safe-area insets to apply; screens under a header usually skip 'top'. */
  edges?: readonly Edge[];
  padded?: boolean;
  tone?: 'background' | 'surface';
  style?: StyleProp<ViewStyle>;
};

export function Screen({
  children,
  edges = ['top', 'left', 'right'],
  padded = false,
  tone = 'background',
  style,
}: ScreenProps) {
  const theme = useTheme();
  const backgroundColor =
    tone === 'surface' ? theme.colors.surface : theme.colors.background;

  return (
    <SafeAreaView edges={edges} style={{ flex: 1, backgroundColor }}>
      <View style={[{ flex: 1, paddingHorizontal: padded ? theme.spacing.xl : 0 }, style]}>
        {children}
      </View>
    </SafeAreaView>
  );
}
