import type { Meta, StoryObj } from '@storybook/react'
import { Radio } from './Radio'

const meta: Meta<typeof Radio> = {
  title: 'Components/Radio',
  component: Radio,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Radio>

export const Default: Story = {
  args: { label: 'Opção A', name: 'example' },
}

export const Checked: Story = {
  args: { label: 'Opção A', name: 'example', defaultChecked: true },
}

export const WithHint: Story = {
  args: { label: 'Plano básico', hint: 'R$ 29,90/mês', name: 'plan' },
}

export const WithError: Story = {
  args: { label: 'Opção A', error: 'Selecione uma opção.', name: 'example' },
}

export const Disabled: Story = {
  args: { label: 'Opção desabilitada', disabled: true, name: 'example' },
}

export const Group: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <Radio label="Opção A" name="group" defaultChecked />
      <Radio label="Opção B" name="group" />
      <Radio label="Opção C" name="group" />
    </div>
  ),
}
