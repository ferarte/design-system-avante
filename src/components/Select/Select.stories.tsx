import type { Meta, StoryObj } from '@storybook/react'
import { Select } from './Select'

const options = [
  { value: 'sp', label: 'São Paulo' },
  { value: 'rj', label: 'Rio de Janeiro' },
  { value: 'mg', label: 'Minas Gerais' },
  { value: 'rs', label: 'Rio Grande do Sul' },
]

const meta: Meta<typeof Select> = {
  title: 'Components/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    placeholder: { control: 'text' },
    size: { control: 'radio', options: ['sm', 'md'] },
    disabled: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Select>

export const Default: Story = {
  args: {
    label: 'Estado',
    placeholder: 'Selecione um estado',
    options,
  },
}

export const Small: Story = {
  args: {
    label: 'Estado',
    placeholder: 'Selecione',
    options,
    size: 'sm',
  },
}

export const WithHint: Story = {
  args: {
    label: 'Estado',
    placeholder: 'Selecione um estado',
    options,
    hint: 'Selecione o estado de residência.',
  },
}

export const WithError: Story = {
  args: {
    label: 'Estado',
    placeholder: 'Selecione um estado',
    options,
    error: 'Selecione um estado para continuar.',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Estado',
    options,
    disabled: true,
  },
}
