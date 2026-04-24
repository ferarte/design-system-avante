import type { Meta, StoryObj } from '@storybook/react'
import { Tabs } from './Tabs'

const meta: Meta<typeof Tabs> = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Tabs>

const items = [
  { key: 'overview', label: 'Visão geral', content: <p style={{ fontFamily: 'sans-serif', fontSize: 14 }}>Conteúdo da aba Visão geral.</p> },
  { key: 'details', label: 'Detalhes', content: <p style={{ fontFamily: 'sans-serif', fontSize: 14 }}>Conteúdo da aba Detalhes.</p> },
  { key: 'history', label: 'Histórico', content: <p style={{ fontFamily: 'sans-serif', fontSize: 14 }}>Conteúdo da aba Histórico.</p> },
]

export const Default: Story = {
  args: { items, defaultActiveKey: 'overview' },
}

export const WithDisabled: Story = {
  args: {
    items: [
      ...items,
      { key: 'settings', label: 'Configurações', disabled: true },
    ],
    defaultActiveKey: 'overview',
  },
}

export const NoContent: Story = {
  args: {
    items: [
      { key: 'a', label: 'Todos' },
      { key: 'b', label: 'Ativos' },
      { key: 'c', label: 'Inativos' },
    ],
    defaultActiveKey: 'a',
  },
}
