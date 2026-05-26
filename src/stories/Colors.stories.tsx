import type { Meta, StoryObj } from '@storybook/react'
import { colors } from '../tokens/colors'
import { useViewport, pagePad } from './_utils/useViewport'

function Swatch({ name, value, textColor = '#282E3F' }: { name: string; value: string; textColor?: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.375rem' }}>
      <div style={{
        width: '2.75rem',
        height: '2.75rem',
        borderRadius: '5px',
        background: value,
        border: '1px solid rgba(40,46,63,0.10)',
        flexShrink: 0,
      }} />
      <div>
        <div style={{ fontFamily: 'NHaasGroteskDS, sans-serif', fontWeight: 600, fontSize: '0.75rem', color: '#282E3F' }}>{name}</div>
        <div style={{ fontFamily: 'monospace', color: '#95A7B5', fontSize: '0.7rem' }}>{value}</div>
      </div>
    </div>
  )
}

function PaletteGroup({ title, palette }: { title: string; palette: Record<string | number, string> }) {
  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3 style={{ fontFamily: 'NHaasGroteskDS, sans-serif', fontWeight: 600, fontSize: '0.875rem', marginBottom: '0.75rem', color: '#282E3F' }}>{title}</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.125rem' }}>
        {Object.entries(palette).map(([key, value]) => (
          <Swatch key={key} name={`${title.toLowerCase()}-${key}`} value={value} />
        ))}
      </div>
    </div>
  )
}

function StatusGroup({ title, palette }: { title: string; palette: Record<string, string> }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <h4 style={{ fontFamily: 'NHaasGroteskDS, sans-serif', fontWeight: 500, fontSize: '0.75rem', marginBottom: '0.5rem', color: '#95A7B5', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{title}</h4>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        {Object.entries(palette).map(([key, value]) => (
          <Swatch key={key} name={key} value={value} />
        ))}
      </div>
    </div>
  )
}

function ColorPalette() {
  const v = useViewport()
  return (
    <div style={{ padding: pagePad(v), fontFamily: 'NHaasGroteskDS, sans-serif', background: '#EDF2F7', minHeight: '100vh' }}>
      <div style={{ background: '#FFFFFF', borderRadius: '8px', padding: v.isMobile ? '20px' : '2rem', marginBottom: '1.5rem' }}>
        <h1 style={{ fontWeight: 700, fontSize: '1.25rem', marginBottom: '0.25rem', color: '#282E3F' }}>Paleta de Cores</h1>
        <p style={{ fontWeight: 500, fontSize: '0.75rem', color: '#95A7B5', marginBottom: '2rem' }}>
          Extraída diretamente do Figma — Avante Web UI/UX v2
        </p>
        <PaletteGroup title="Primary" palette={colors.primary} />
        <PaletteGroup title="Neutral" palette={colors.neutral} />
      </div>

      <div style={{ background: '#FFFFFF', borderRadius: '8px', padding: v.isMobile ? '20px' : '2rem' }}>
        <h2 style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: '1.5rem', color: '#282E3F' }}>Cores Semânticas (Status)</h2>
        <StatusGroup title="Success — Aprovado" palette={colors.success} />
        <StatusGroup title="Warning — Pendente" palette={colors.warning} />
        <StatusGroup title="Error — Cancelado" palette={colors.error} />
        <StatusGroup title="Info" palette={colors.info} />
      </div>
    </div>
  )
}

const meta: Meta = {
  title: 'Design Tokens/Colors',
  component: ColorPalette,
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj

export const Palette: Story = {}
