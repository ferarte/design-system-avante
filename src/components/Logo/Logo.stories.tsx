import type { Meta, StoryObj } from '@storybook/react'
import { Logo } from './Logo'

const meta: Meta<typeof Logo> = {
  title: 'Identidade/Logo',
  component: Logo,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'radio',
      options: ['horizontal', 'symbol', 'mark'],
      description: '`horizontal` — logotipo completo · `symbol` — símbolo completo (marca + A) · `mark` — só a marca (3 barras)',
    },
    variant: {
      control: 'radio',
      options: ['blue', 'dark', 'white'],
      description: 'Cor do logo',
    },
    height: {
      control: { type: 'range', min: 16, max: 120, step: 4 },
      description: 'Altura em px (largura calculada automaticamente)',
    },
  },
  args: {
    type: 'horizontal',
    variant: 'blue',
    height: 40,
  },
}

export default meta
type Story = StoryObj<typeof Logo>

/* ─── Variantes de cor ──────────────────────────────────────── */

export const Azul: Story = {
  args: { variant: 'blue', height: 40 },
}

export const Escuro: Story = {
  args: { variant: 'dark', height: 40 },
}

export const Branco: Story = {
  args: { variant: 'white', height: 40 },
  parameters: { backgrounds: { default: 'primary' } },
}

/* ─── Formas ────────────────────────────────────────────────── */

export const TodasAsFormas: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40, alignItems: 'flex-start' }}>
      {/* Horizontal */}
      <div>
        <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          type="horizontal" — Logotipo completo
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Logo type="horizontal" variant="blue"  height={36} />
          <Logo type="horizontal" variant="dark"  height={36} />
        </div>
      </div>

      {/* Símbolo completo */}
      <div>
        <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          type="symbol" — Símbolo completo (marca + A)
        </p>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <Logo type="symbol" variant="blue" height={64} />
          <Logo type="symbol" variant="dark" height={64} />
        </div>
      </div>

      {/* Marca isolada */}
      <div>
        <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          type="mark" — Marca isolada (3 barras)
        </p>
        <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
          <Logo type="mark" variant="blue" height={48} />
          <Logo type="mark" variant="dark" height={48} />
        </div>
      </div>
    </div>
  ),
  name: 'Todas as formas',
}

/* ─── Sobre fundos ──────────────────────────────────────────── */

export const SobreFundos: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 0, overflow: 'hidden', borderRadius: 8, width: '100%' }}>
      {/* Fundo branco */}
      <div style={{ background: '#FFFFFF', padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 48 }}>
        <Logo type="horizontal" variant="blue"  height={32} />
        <Logo type="symbol"     variant="blue"  height={48} />
        <Logo type="mark"       variant="blue"  height={40} />
      </div>

      {/* Fundo neutro claro */}
      <div style={{ background: '#EDF2F7', padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 48 }}>
        <Logo type="horizontal" variant="dark"  height={32} />
        <Logo type="symbol"     variant="dark"  height={48} />
        <Logo type="mark"       variant="dark"  height={40} />
      </div>

      {/* Fundo azul primário */}
      <div style={{ background: '#1D50DC', padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 48 }}>
        <Logo type="horizontal" variant="white" height={32} />
        <Logo type="symbol"     variant="white" height={48} />
        <Logo type="mark"       variant="white" height={40} />
      </div>

      {/* Fundo escuro */}
      <div style={{ background: '#282E3F', padding: '28px 32px', display: 'flex', alignItems: 'center', gap: 48 }}>
        <Logo type="horizontal" variant="white" height={32} />
        <Logo type="symbol"     variant="white" height={48} />
        <Logo type="mark"       variant="white" height={40} />
      </div>
    </div>
  ),
  parameters: { backgrounds: { default: 'light' } },
  name: 'Sobre diferentes fundos',
}

/* ─── Tamanhos ──────────────────────────────────────────────── */

export const Tamanhos: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32, alignItems: 'flex-start' }}>
      {([16, 24, 32, 40, 56, 80] as const).map((h) => (
        <div key={h} style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <Logo type="horizontal" height={h} variant="blue" />
          <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5' }}>{h}px</span>
        </div>
      ))}
    </div>
  ),
}

/* ─── Símbolo completo — destaque ───────────────────────────── */

export const SimboloCompleto: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' }}>
      <div style={{ padding: 28, borderRadius: 12, background: '#FFFFFF', border: '1.5px solid #EDF2F7', display: 'inline-flex' }}>
        <Logo type="symbol" variant="blue" height={80} />
      </div>
      <div style={{ padding: 28, borderRadius: 12, background: '#EDF2F7', display: 'inline-flex' }}>
        <Logo type="symbol" variant="dark" height={80} />
      </div>
      <div style={{ padding: 28, borderRadius: 12, background: '#1D50DC', display: 'inline-flex' }}>
        <Logo type="symbol" variant="white" height={80} />
      </div>
      <div style={{ padding: 28, borderRadius: 12, background: '#282E3F', display: 'inline-flex' }}>
        <Logo type="symbol" variant="white" height={80} />
      </div>
    </div>
  ),
  name: 'Símbolo completo',
}
