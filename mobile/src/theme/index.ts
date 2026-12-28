export const colors = {
  ink: '#1F2A6B',
  muted: '#4A5178',
  accent: '#FFC53D',
  paper: '#F3F6FF',
  surface: '#FFFFFF',
  success: '#DDF4E4',
  retry: '#FFF0C7',
} as const;

export const spacing = { sm: 8, md: 16, lg: 24 } as const;
export const radius = 14;
export const type = {
  title: { fontSize: 28, fontWeight: '700', color: colors.ink },
  body: { fontSize: 16, lineHeight: 24, color: colors.muted },
  button: { fontSize: 17, fontWeight: '600', color: colors.ink },
} as const;
