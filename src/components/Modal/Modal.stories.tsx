import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Modal } from './Modal'
import { Button } from '../Button'

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Modal>

export const Default: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir modal</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)} />
      </>
    )
  },
  args: {
    title: 'Título do modal',
    children: 'Conteúdo do modal. Aqui você pode exibir informações, formulários ou confirmações importantes.',
    footer: (
      <>
        <Button variant="outline">Cancelar</Button>
        <Button>Confirmar</Button>
      </>
    ),
  },
}

export const Success: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir modal de sucesso</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)} />
      </>
    )
  },
  args: {
    variant: 'success',
    title: 'Operação realizada com sucesso!',
    children: 'Sua solicitação foi processada e os dados foram salvos corretamente.',
    footer: <Button>Continuar</Button>,
  },
}

export const Info: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Abrir modal informativo</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)} />
      </>
    )
  },
  args: {
    variant: 'info',
    title: 'Informação importante',
    children: 'Esta ação não pode ser desfeita. Por favor, revise os dados antes de continuar.',
    footer: (
      <>
        <Button variant="outline">Cancelar</Button>
        <Button>Entendi</Button>
      </>
    ),
  },
}

export const Error: Story = {
  render: (args) => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>Abrir modal de erro</Button>
        <Modal {...args} open={open} onClose={() => setOpen(false)} />
      </>
    )
  },
  args: {
    variant: 'error',
    title: 'Erro ao processar',
    children: 'Não foi possível completar a operação. Tente novamente ou entre em contato com o suporte.',
    footer: (
      <>
        <Button variant="outline">Fechar</Button>
        <Button variant="danger">Tentar novamente</Button>
      </>
    ),
  },
}
