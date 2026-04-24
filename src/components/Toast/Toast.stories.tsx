import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Toast } from './Toast'
import { Button } from '../Button'

const meta: Meta<typeof Toast> = {
  title: 'Components/Toast',
  component: Toast,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

export default meta
type Story = StoryObj<typeof Toast>

export const Info: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Mostrar toast</Button>
        <Toast
          open={open}
          onClose={() => setOpen(false)}
          variant="info"
          title="Informação"
          description="Uma atualização está disponível para este sistema."
          duration={4000}
        />
      </>
    )
  },
}

export const Success: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Mostrar sucesso</Button>
        <Toast
          open={open}
          onClose={() => setOpen(false)}
          variant="success"
          title="Salvo com sucesso"
          description="As alterações foram salvas corretamente."
          duration={4000}
        />
      </>
    )
  },
}

export const Warning: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Mostrar aviso</Button>
        <Toast
          open={open}
          onClose={() => setOpen(false)}
          variant="warning"
          title="Atenção"
          description="Sua sessão expirará em 5 minutos."
          duration={4000}
        />
      </>
    )
  },
}

export const Error: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Mostrar erro</Button>
        <Toast
          open={open}
          onClose={() => setOpen(false)}
          variant="error"
          title="Erro"
          description="Não foi possível salvar as alterações. Tente novamente."
          duration={4000}
        />
      </>
    )
  },
}

export const Persistent: Story = {
  render: () => {
    const [open, setOpen] = useState(false)
    return (
      <>
        <Button onClick={() => setOpen(true)}>Toast persistente</Button>
        <Toast
          open={open}
          onClose={() => setOpen(false)}
          variant="info"
          title="Processando..."
          description="Esta notificação não desaparece automaticamente."
          duration={0}
        />
      </>
    )
  },
}
