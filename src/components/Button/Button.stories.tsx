import type { Meta, StoryObj } from '@storybook/react'
import { Button } from './Button'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'dark', 'outline', 'ghost', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    loading: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: { variant: 'primary', children: 'Salvar' },
}

export const Dark: Story = {
  args: { variant: 'dark', children: 'Salvar e permanecer' },
}

export const Outline: Story = {
  args: { variant: 'outline', children: 'Cancelar' },
}

export const Ghost: Story = {
  args: { variant: 'ghost', children: 'Ver detalhes' },
}

export const Danger: Story = {
  args: { variant: 'danger', children: 'Excluir' },
}

export const Loading: Story = {
  args: { variant: 'primary', children: 'Salvando...', loading: true },
}

export const Disabled: Story = {
  args: { variant: 'primary', children: 'Salvar', disabled: true },
}

export const FullWidth: Story = {
  args: { variant: 'primary', children: 'Entrar', fullWidth: true },
  parameters: { layout: 'padded' },
}

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center', padding: '1.5rem', background: '#EDF2F7', borderRadius: '8px' }}>
      <Button variant="primary">Salvar</Button>
      <Button variant="dark">Salvar e permanecer</Button>
      <Button variant="outline">Cancelar</Button>
      <Button variant="ghost">Ver detalhes</Button>
      <Button variant="danger">Excluir</Button>
    </div>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '1.5rem', background: '#EDF2F7', borderRadius: '8px' }}>
      <Button size="sm">Pequeno</Button>
      <Button size="md">Médio</Button>
      <Button size="lg">Grande</Button>
    </div>
  ),
}

export const HoverStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', padding: '1.5rem', background: '#EDF2F7', borderRadius: '8px' }}>
      <p style={{ fontFamily: 'NHaasGroteskDS', fontSize: '0.75rem', color: '#95A7B5', marginBottom: '0.5rem' }}>
        Normal → Hover: Primary #2C6EFF → #226EE0 | Dark #282E3F → #2C6EFF
      </p>
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <Button variant="primary">Primary</Button>
        <Button variant="dark">Dark</Button>
      </div>
    </div>
  ),
}
