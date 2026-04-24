export const spacing = {
  0:    '0',
  1:    '0.25rem',  // 4px
  2:    '0.5rem',   // 8px
  3:    '0.75rem',  // 12px  ← padding horizontal de inputs
  4:    '1rem',     // 16px  ← padding horizontal de botões
  5:    '1.25rem',  // 20px
  6:    '1.5rem',   // 24px  ← padding interno de cards
  7:    '1.625rem', // 26px  ← padding card content
  8:    '2rem',     // 32px  ← padding de seções
  10:   '2.5rem',   // 40px
  12:   '3rem',     // 48px
  16:   '4rem',     // 64px
  20:   '5rem',     // 80px
} as const

export const borderRadius = {
  none: '0',
  xs:   '3px',   // badges
  sm:   '5px',   // botões, inputs, cards pequenos ← valor Figma
  md:   '8px',   // grupos de campos
  lg:   '12px',
  xl:   '16px',  // active indicator na sidebar
  full: '9999px',
} as const

export const shadow = {
  sm:   '0 1px 3px 0 rgba(40,46,63,0.08), 0 1px 2px -1px rgba(40,46,63,0.06)',
  md:   '0 4px 8px -2px rgba(40,46,63,0.10), 0 2px 4px -2px rgba(40,46,63,0.06)',
  lg:   '0 12px 24px -4px rgba(40,46,63,0.12), 0 4px 8px -2px rgba(40,46,63,0.06)',
  xl:   '0 24px 48px -8px rgba(40,46,63,0.14)',
  none: 'none',
} as const

export const strokeWidth = {
  thin:   '1px',
  normal: '1.5px',
  thick:  '2px',
} as const
