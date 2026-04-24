import type { Meta, StoryObj } from '@storybook/react'
import { Input } from './Input'

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  argTypes: {
    size: { control: 'select', options: ['sm', 'md'] },
    disabled: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {
  args: { label: 'Nome do produto', placeholder: 'Digite o nome...' },
}

export const WithValue: Story = {
  args: { label: 'Nome do produto', defaultValue: 'Arroz Branco 5kg' },
}

export const WithHint: Story = {
  args: {
    label: 'CNPJ',
    placeholder: '00.000.000/0000-00',
    hint: 'Apenas números, sem pontuação',
  },
}

export const WithError: Story = {
  args: {
    label: 'E-mail',
    defaultValue: 'email-invalido',
    error: 'Informe um e-mail válido',
  },
}

export const Disabled: Story = {
  args: { label: 'Campo desabilitado', defaultValue: 'Valor fixo', disabled: true },
}

export const Small: Story = {
  args: { label: 'Busca rápida', placeholder: 'Pesquisar...', size: 'sm' },
}

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '360px' }}>
      <Input label="Padrão" placeholder="Placeholder" />
      <Input label="Com valor" defaultValue="Valor preenchido" />
      <Input label="Com dica" placeholder="00.000.000/0000-00" hint="Apenas números" />
      <Input label="Com erro" defaultValue="valor inválido" error="Campo obrigatório" />
      <Input label="Desabilitado" defaultValue="Só leitura" disabled />
    </div>
  ),
}
