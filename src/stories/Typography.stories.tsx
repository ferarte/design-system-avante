import type { Meta, StoryObj } from '@storybook/react'
import { fontFamily, fontSize, fontWeight } from '../tokens/typography'

function Swatch({ label, value, style }: { label: string; value: string | number; style?: React.CSSProperties }) {
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline', marginBottom: '0.5rem' }}>
      <code style={{ background: '#F1F3F5', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.72rem', minWidth: '110px', flexShrink: 0 }}>
        {label}
      </code>
      <span style={{ color: '#6C757D', fontSize: '0.72rem', minWidth: '56px', flexShrink: 0 }}>{value}</span>
      <span style={style}>Avante Soluções Digitais</span>
    </div>
  )
}

function TypographyTokens() {
  return (
    <div style={{ padding: '2rem', maxWidth: '760px' }}>
      <h2 style={{ fontFamily: "'NHaasGroteskDS'", fontWeight: 700, fontSize: '1.5rem', marginBottom: '2rem', letterSpacing: '-0.02em' }}>
        Tipografia — Avante DS
      </h2>

      <h3 style={{ fontFamily: "'NHaasGroteskDS'", fontWeight: 500, marginBottom: '1rem' }}>Font Families</h3>
      {Object.entries(fontFamily).map(([key, value]) => (
        <Swatch key={key} label={key} value={value} style={{ fontFamily: value, fontSize: '1.05rem' }} />
      ))}

      <h3 style={{ fontFamily: "'NHaasGroteskDS'", fontWeight: 500, margin: '2rem 0 1rem' }}>Font Sizes</h3>
      {Object.entries(fontSize).map(([key, value]) => (
        <Swatch key={key} label={key} value={value} style={{ fontFamily: "'NHaasGroteskDS'", fontSize: value }} />
      ))}

      <h3 style={{ fontFamily: "'NHaasGroteskDS'", fontWeight: 500, margin: '2rem 0 1rem' }}>Font Weights — NHaasGroteskDS</h3>
      {Object.entries(fontWeight).map(([key, value]) => (
        <Swatch
          key={key}
          label={key}
          value={value}
          style={{ fontFamily: "'NHaasGroteskDS'", fontWeight: value, fontSize: '1.125rem' }}
        />
      ))}
    </div>
  )
}

const meta: Meta = {
  title: 'Design Tokens/Typography',
  component: TypographyTokens,
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj

export const Tokens: Story = {}
