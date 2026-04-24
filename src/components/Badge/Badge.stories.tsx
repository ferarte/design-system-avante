import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from './Badge'

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'success', 'warning', 'error', 'neutral'],
    },
    dot: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Primary: Story = {
  args: { variant: 'primary', children: 'Finalizado' },
}

export const Success: Story = {
  args: { variant: 'success', children: 'Aprovado' },
}

export const Warning: Story = {
  args: { variant: 'warning', children: 'Pendente' },
}

export const Error: Story = {
  args: { variant: 'error', children: 'Cancelado' },
}

export const Neutral: Story = {
  args: { variant: 'neutral', children: 'Rascunho' },
}

export const WithDot: Story = {
  args: { variant: 'success', children: 'Aprovado', dot: true },
}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', padding: '1.5rem', background: '#EDF2F7', borderRadius: '8px' }}>
      <Badge variant="primary">Finalizado</Badge>
      <Badge variant="success">Aprovado</Badge>
      <Badge variant="warning">Pendente</Badge>
      <Badge variant="error">Cancelado</Badge>
      <Badge variant="neutral">Rascunho</Badge>
    </div>
  ),
}

export const WithDots: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', padding: '1.5rem', background: '#EDF2F7', borderRadius: '8px' }}>
      <Badge variant="primary" dot>Finalizado</Badge>
      <Badge variant="success" dot>Aprovado</Badge>
      <Badge variant="warning" dot>Pendente</Badge>
      <Badge variant="error" dot>Cancelado</Badge>
    </div>
  ),
}
