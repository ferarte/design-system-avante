import type { Meta, StoryObj } from '@storybook/react'
import { fontFamily, fontSize, fontWeight } from '../tokens/typography'
import { useViewport, pagePad } from './_utils/useViewport'

function Swatch({ label, value, style, isMobile }: { label: string; value: string | number; style?: React.CSSProperties; isMobile: boolean }) {
  if (isMobile) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <code style={{ background: '#F1F3F5', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.72rem' }}>
            {label}
          </code>
          <span style={{ color: '#6C757D', fontSize: '0.72rem', wordBreak: 'break-word' }}>{value}</span>
        </div>
        <span style={style}>Avante Soluções Digitais</span>
      </div>
    )
  }
  return (
    <div style={{ display: 'flex', gap: '1rem', alignItems: 'baseline', marginBottom: '0.5rem' }}>
      <code style={{ background: '#F1F3F5', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.72rem', minWidth: '110px', flexShrink: 0 }}>
        {label}
      </code>
      <span
        style={{ color: '#6C757D', fontSize: '0.72rem', width: '260px', flexShrink: 0, wordBreak: 'break-word', lineHeight: 1.4 }}
        title={String(value)}
      >
        {value}
      </span>
      <span style={style}>Avante Soluções Digitais</span>
    </div>
  )
}

function TypographyTokens() {
  const v = useViewport()
  return (
    <div style={{ padding: pagePad(v), maxWidth: '760px' }}>
      <h2 style={{ fontFamily: "'NHaasGroteskDS'", fontWeight: 700, fontSize: '1.5rem', marginBottom: '2rem', letterSpacing: '-0.02em' }}>
        Tipografia — Avante DS
      </h2>

      <h3 style={{ fontFamily: "'NHaasGroteskDS'", fontWeight: 500, marginBottom: '1rem' }}>Font Families</h3>
      {Object.entries(fontFamily).map(([key, value]) => (
        <Swatch key={key} label={key} value={value} style={{ fontFamily: value, fontSize: '1.05rem' }} isMobile={v.isMobile} />
      ))}

      <h3 style={{ fontFamily: "'NHaasGroteskDS'", fontWeight: 500, margin: '2rem 0 1rem' }}>Font Sizes</h3>
      {Object.entries(fontSize).map(([key, value]) => (
        <Swatch key={key} label={key} value={value} style={{ fontFamily: "'NHaasGroteskDS'", fontSize: value }} isMobile={v.isMobile} />
      ))}

      <h3 style={{ fontFamily: "'NHaasGroteskDS'", fontWeight: 500, margin: '2rem 0 1rem' }}>Font Weights — NHaasGroteskDS</h3>
      {Object.entries(fontWeight).map(([key, value]) => (
        <Swatch
          key={key}
          label={key}
          value={value}
          style={{ fontFamily: "'NHaasGroteskDS'", fontWeight: value, fontSize: '1.125rem' }}
          isMobile={v.isMobile}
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
