import type { Specialty } from '@/data/types';

import type { Theme } from './ThemeProvider';

export type Tone = Specialty['tone'];

/** Maps a seed-data tone onto the active theme's foreground/background pair. */
export function toneColors(theme: Theme, tone: Tone): { bg: string; fg: string } {
  switch (tone) {
    case 'info':
      return { bg: theme.colors.infoSoft, fg: theme.colors.info };
    case 'accent':
      return { bg: theme.colors.accentSoft, fg: theme.colors.accent };
    case 'success':
      return { bg: theme.colors.successSoft, fg: theme.colors.success };
    case 'warning':
      return { bg: theme.colors.warningSoft, fg: theme.colors.warning };
    case 'danger':
      return { bg: theme.colors.dangerSoft, fg: theme.colors.danger };
    case 'primary':
    default:
      return { bg: theme.colors.primarySoft, fg: theme.colors.primary };
  }
}
