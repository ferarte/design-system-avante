import { create } from '@storybook/theming/create'

/**
 * Tema visual da interface do Storybook — identidade Avante.
 * Cores derivadas de src/tokens/colors.ts (Avante Blue #1D50DC).
 */
export default create({
  base: 'light',

  // Marca
  brandTitle: 'Avante Design System',
  brandUrl: 'https://design.avantetools.com.br',
  brandImage: './logo_avante_azul.svg',
  brandTarget: '_self',

  // Cores principais
  colorPrimary: '#1D50DC',
  colorSecondary: '#1D50DC',

  // Interface
  appBg: '#EDF2F7',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#DCE6F1',
  appBorderRadius: 8,

  // Texto
  textColor: '#282E3F',
  textInverseColor: '#FFFFFF',
  textMutedColor: '#6B8091',

  // Barra de ferramentas
  barBg: '#FFFFFF',
  barTextColor: '#6B8091',
  barSelectedColor: '#1D50DC',
  barHoverColor: '#1844C4',

  // Formulários
  inputBg: '#FFFFFF',
  inputBorder: '#C5D4E5',
  inputTextColor: '#282E3F',
  inputBorderRadius: 6,

  // Tipografia da marca
  fontBase: "'NHaasGroteskTX', 'NHaasGroteskDS', -apple-system, BlinkMacSystemFont, sans-serif",
  fontCode: "'JetBrains Mono', 'Fira Code', monospace",
})
