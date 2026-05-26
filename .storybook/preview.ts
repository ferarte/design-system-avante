import type { Preview } from '@storybook/react'
import '../src/index.css'

const preview: Preview = {
  parameters: {
    options: {
      storySort: {
        order: ['Início', 'Guia de Marca', 'Design Tokens', 'Páginas'],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'white',
      values: [
        { name: 'white',   value: '#FFFFFF' },
        { name: 'light',   value: '#F8F9FA' },
        { name: 'dark',    value: '#212529' },
        { name: 'primary', value: '#0057FF' },
      ],
    },
  },
}

export default preview
