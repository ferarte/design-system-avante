import type { Meta, StoryObj } from '@storybook/react'
import { Checkbox } from './Checkbox'

const meta: Meta<typeof Checkbox> = {
  title: 'Components/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
    checked: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Checkbox>

export const Default: Story = {
  args: { label: 'Aceitar termos de uso' },
}

export const Checked: Story = {
  args: { label: 'Aceitar termos de uso', defaultChecked: true },
}

export const WithHint: Story = {
  args: { label: 'Receber notificações', hint: 'Você pode alterar isso nas configurações.' },
}

export const WithError: Story = {
  args: { label: 'Aceitar termos de uso', error: 'Você deve aceitar os termos para continuar.' },
}

export const Disabled: Story = {
  args: { label: 'Opção desabilitada', disabled: true },
}

export const DisabledChecked: Story = {
  args: { label: 'Opção desabilitada', disabled: true, defaultChecked: true },
}
