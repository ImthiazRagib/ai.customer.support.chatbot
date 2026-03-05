export const PRIMARY_COLORS = {
  light: {
    primary: '#354AC0',
    secondary: '#64748B',
    background: '#FFFFFF',
    text: '#0F172A',
    accent: '#111827',
    muted: '#475569',
    success: '#22C55E',
    error: '#DC2626',
    warning: '#D97706',
    info: '#0284C7',
    border: 'rgba(15, 23, 42, 0.12)',
  },
  dark: {
    background: '#020617',
    primary: '#354AC0',
    secondary: '#64748B',
    text: '#e5e7eb',
    accent: '#111827',
    muted: '#475569',
    success: '#22C55E',
    error: '#DC2626',
    warning: '#D97706',
    info: '#0284C7',
    border: 'rgba(148, 163, 184, 0.35)',
  },
} as const

export type ThemeName = keyof typeof PRIMARY_COLORS

