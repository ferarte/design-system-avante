import type { Meta, StoryObj } from '@storybook/react'
import { Typography } from './Typography'

const meta: Meta<typeof Typography> = {
  title: 'Components/Typography',
  component: Typography,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'display-lg', 'display-md', 'display-sm',
        'heading-xl', 'heading-lg', 'heading-md', 'heading-sm', 'heading-xs',
        'body-lg', 'body-md', 'body-sm',
        'label-lg', 'label-md', 'label-sm',
        'caption', 'overline',
      ],
    },
    color: { control: 'color' },
  },
}

export default meta
type Story = StoryObj<typeof Typography>

export const Default: Story = {
  args: {
    variant: 'body-md',
    children: 'Fácil de usar. Ótimo pra vender.',
  },
}

export const TypeScale: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <Typography variant="display-lg">Display LG — Avante</Typography>
      <Typography variant="display-md">Display MD — Soluções Digitais</Typography>
      <Typography variant="display-sm">Display SM — Design System</Typography>
      <hr style={{ borderColor: '#E9ECEF' }} />
      <Typography variant="heading-xl">Heading XL — Componentes</Typography>
      <Typography variant="heading-lg">Heading LG — Tokens</Typography>
      <Typography variant="heading-md">Heading MD — Cores</Typography>
      <Typography variant="heading-sm">Heading SM — Tipografia</Typography>
      <Typography variant="heading-xs">Heading XS — Espaçamento</Typography>
      <hr style={{ borderColor: '#E9ECEF' }} />
      <Typography variant="body-lg">Body LG — Nossa plataforma é fácil de usar e ótima pra vender.</Typography>
      <Typography variant="body-md">Body MD — Nossa plataforma é fácil de usar e ótima pra vender.</Typography>
      <Typography variant="body-sm">Body SM — Nossa plataforma é fácil de usar e ótima pra vender.</Typography>
      <hr style={{ borderColor: '#E9ECEF' }} />
      <Typography variant="label-lg">Label LG — Campo obrigatório</Typography>
      <Typography variant="label-md">Label MD — Campo obrigatório</Typography>
      <Typography variant="label-sm">Label SM — Campo obrigatório</Typography>
      <hr style={{ borderColor: '#E9ECEF' }} />
      <Typography variant="caption">Caption — Texto auxiliar ou nota de rodapé</Typography>
      <Typography variant="overline">Overline — Categoria</Typography>
    </div>
  ),
  parameters: { layout: 'padded' },
}
