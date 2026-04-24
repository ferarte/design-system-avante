export const fontFamily = {
  display: "'NHaasGroteskDS', -apple-system, BlinkMacSystemFont, sans-serif",
  text:    "'NHaasGroteskTX', 'NHaasGroteskDS', -apple-system, BlinkMacSystemFont, sans-serif",
  mono:    "'JetBrains Mono', 'Fira Code', monospace",
} as const

export const fontSize = {
  xs:    '0.75rem',   // 12px
  sm:    '0.875rem',  // 14px
  md:    '1rem',      // 16px
  lg:    '1.125rem',  // 18px
  xl:    '1.25rem',   // 20px
  '2xl': '1.5rem',    // 24px
  '3xl': '1.875rem',  // 30px
  '4xl': '2.25rem',   // 36px
  '5xl': '3rem',      // 48px
  '6xl': '3.75rem',   // 60px
} as const

export const fontWeight = {
  ultraThin: 100,
  thin:      200,
  extraLight: 300,
  light:     350,
  regular:   400,
  medium:    500,
  bold:      700,
  black:     900,
} as const

export const lineHeight = {
  tight:   1.1,
  snug:    1.25,
  normal:  1.5,
  relaxed: 1.625,
} as const

export const letterSpacing = {
  tighter: '-0.03em',
  tight:   '-0.015em',
  normal:  '0em',
  wide:    '0.025em',
  wider:   '0.05em',
  widest:  '0.1em',
} as const
