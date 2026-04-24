export const colors = {
  primary: {
    50:  '#EAF0FB',
    100: '#D5E1F7',
    200: '#ABBEF0',
    300: '#809AE8',
    400: '#4F72E2',
    500: '#1D50DC', // Avante Blue — cor principal de ação
    600: '#1844C4', // Hover / Active
    700: '#1337A0',
    800: '#0E2A7C',
    900: '#091D58',
  },
  neutral: {
    0:    '#FFFFFF',  // Surface — cards, header, sidebar
    50:   '#EDF2F7',  // Background — app bg, input bg, bg de cards
    100:  '#DCE6F1',  // Selection highlight, hover leve
    200:  '#C5D4E5',
    300:  '#95A7B5',  // Placeholder, ícones inativos, bordas
    400:  '#6B8091',
    500:  '#4A5E6E',
    600:  '#35434F',
    700:  '#282E3F',  // Text — cor principal de texto e headings
    800:  '#1E2330',
    900:  '#131820',
  },
  success: {
    light: '#74E4A2',
    base:  '#3ECF8E',
    dark:  '#1E8A5A',
  },
  warning: {
    light: '#FDD76A',
    base:  '#F4C641',
    dark:  '#B8900A',
  },
  error: {
    light: '#FBBDAD',
    base:  '#F9755A',
    dark:  '#C43B20',
  },
  info: {
    light: '#D6E4FF',
    base:  '#2C6EFF',
    dark:  '#1244A0',
  },
} as const

export type ColorToken = typeof colors
