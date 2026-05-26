import type { Meta, StoryObj } from '@storybook/react'
import { useViewport, cols, pagePad } from '../_utils/useViewport'

const meta: Meta = {
  title: 'Guia de Marca/Cores',
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj

/* ─── helpers ──────────────────────────────────────────────────── */

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 64 }}>
      <div style={{ marginBottom: 28, paddingBottom: 16, borderBottom: '1px solid #EDF2F7' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: '#282E3F', margin: 0 }}>{title}</h2>
        {subtitle && <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, color: '#95A7B5', marginTop: 6, margin: '6px 0 0' }}>{subtitle}</p>}
      </div>
      {children}
    </section>
  )
}

function copyToClipboard(text: string) {
  navigator.clipboard?.writeText(text).catch(() => {})
}

function Swatch({
  color, name, hex, pms, large = false,
}: {
  color: string; name: string; hex: string; pms?: string; large?: boolean
}) {
  const isLight = isLightColor(hex)
  return (
    <div
      style={{ cursor: 'pointer', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 4px rgba(40,46,63,.08)' }}
      title={`Copiar ${hex}`}
      onClick={() => copyToClipboard(hex)}
    >
      <div style={{
        background: color,
        height: large ? 120 : 72,
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        padding: '8px 12px',
      }}>
        {large && (
          <span style={{
            fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700,
            color: isLight ? '#282E3F' : '#fff', lineHeight: 1.3,
          }}>{name}</span>
        )}
      </div>
      <div style={{ background: '#fff', padding: '10px 12px' }}>
        {!large && <p style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 600, color: '#282E3F', margin: '0 0 2px' }}>{name}</p>}
        <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5', margin: 0 }}>{hex}</p>
        {pms && <p style={{ fontFamily: 'monospace', fontSize: 10, color: '#C5D4E5', margin: '2px 0 0' }}>{pms}</p>}
      </div>
    </div>
  )
}

function isLightColor(hex: string): boolean {
  const c = hex.replace('#', '')
  const r = parseInt(c.substring(0, 2), 16)
  const g = parseInt(c.substring(2, 4), 16)
  const b = parseInt(c.substring(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 160
}

function ScaleRow({ name, shades, isMobile }: { name: string; shades: string[]; isMobile: boolean }) {
  return (
    <div>
      <p style={{ fontFamily: 'var(--font-text)', fontSize: 11, fontWeight: 600, color: '#95A7B5', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{name}</p>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${isMobile ? 5 : 10}, 1fr)`, gap: 4 }}>
        {shades.map((hex) => (
          <div
            key={hex}
            title={hex}
            onClick={() => copyToClipboard(hex)}
            style={{ cursor: 'pointer', borderRadius: 4, overflow: 'hidden' }}
          >
            <div style={{ background: hex, height: 36 }} />
            <p style={{ fontFamily: 'monospace', fontSize: 9, color: '#95A7B5', margin: '4px 0 0', textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {hex}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── Dados das cores ──────────────────────────────────────────── */

const PRIMARIAS = [
  { color: '#1D50DC', name: 'Azul Avante', hex: '#1D50DC', pms: 'PMS 2132' },
  { color: '#1B1B1C', name: 'Preto',       hex: '#1B1B1C', pms: 'PMS Black 6' },
  { color: '#BCBCBC', name: 'Cinza Médio', hex: '#BCBCBC', pms: 'PMS Cool Gray 4' },
  { color: '#EFEFEF', name: 'Cinza Claro', hex: '#EFEFEF', pms: 'PMS Cool Gray 1' },
]

const SECUNDARIAS = [
  { color: '#149156', name: 'Verde',    hex: '#149156', pms: 'PMS 2416',  product: 'Avante Agro' },
  { color: '#FF6666', name: 'Vermelho', hex: '#FF6666', pms: 'PMS 171',   product: 'Avante Food' },
  { color: '#00B0F8', name: 'Ciano',    hex: '#00B0F8', pms: 'PMS 298',   product: 'Avante Clínicas' },
  { color: '#FFD45C', name: 'Amarelo',  hex: '#FFD45C', pms: 'PMS 1215',  product: 'Avante Pet' },
  { color: '#FF7896', name: 'Rosa',     hex: '#FF7896', pms: 'PMS 708',   product: 'Avante Salões' },
  { color: '#865DFB', name: 'Lilás',    hex: '#865DFB', pms: 'PMS 2655',  product: 'Avante Shop' },
]

const ESCALA = [
  { name: 'Cinza',    shades: ['#EFEFEF','#BCBCBC','#A8ABAF','#939599','#848689','#727477','#636466','#4E4F51','#3B3C3D','#1B1B1C'] },
  { name: 'Azul',     shades: ['#E7EEFC','#CFDDFA','#88A9F2','#7796EA','#4A73E3','#1D50DC','#163CA5','#0F286E','#071437','#030E28'] },
  { name: 'Verde',    shades: ['#DAFBE6','#99F0BB','#47DE92','#1EC97D','#00B468','#149156','#007642','#00592E','#004120','#051F17'] },
  { name: 'Vermelho', shades: ['#FFE8ED','#FED1DB','#FFAAAD','#FF8485','#FF6666','#EA433C','#BC342F','#8C221E','#6D1512','#380E0D'] },
  { name: 'Ciano',    shades: ['#CCEFFE','#99DFFC','#66D0FB','#00B0F8','#05AADD','#0C95BF','#09708F','#00587C','#002C3E','#00212B'] },
  { name: 'Rosa',     shades: ['#FFE4EA','#FFC9D5','#FFAEC0','#FF93AB','#FF7896','#FF6990','#BF5A71','#803C4B','#401E26','#19090D'] },
  { name: 'Amarelo',  shades: ['#FFF6C0','#FFEA92','#FFE576','#FFD45C','#FFCA4B','#F9BD3F','#E7A419','#B2730F','#773D04','#3F1F01'] },
  { name: 'Lilás',    shades: ['#E7DFFE','#CFBEFD','#B69EFD','#9E7DFC','#865DFB','#7B58F9','#6546BC','#432F7E','#21173F','#0C081E'] },
]

const PRODUTOS = [
  { name: 'Avante Web',      color: '#1D50DC' },
  { name: 'Avante Agenda',   color: '#1B1B1C' },
  { name: 'Avante Agro',     color: '#149156' },
  { name: 'Avante Food',     color: '#FF6666' },
  { name: 'Avante Clínicas', color: '#00B0F8' },
  { name: 'Avante Pet',      color: '#FFD45C' },
  { name: 'Avante Salões',   color: '#FF7896' },
  { name: 'Avante Shop',     color: '#865DFB' },
]

/* ─── Story ───────────────────────────────────────────────────── */

function CoresPage() {
  const v = useViewport()
  return (
    <div style={{ padding: pagePad(v), maxWidth: 1020, margin: '0 auto', fontFamily: 'var(--font-display)' }}>
      <div style={{ marginBottom: v.isMobile ? 36 : 56 }}>
        <h1 style={{ fontSize: v.isSmallMobile ? 24 : v.isMobile ? 28 : 36, fontWeight: 700, color: '#282E3F', lineHeight: 1.15, margin: '0 0 12px' }}>Cores</h1>
        <p style={{ fontFamily: 'var(--font-text)', fontSize: 15, color: '#95A7B5', maxWidth: 540, lineHeight: 1.6, margin: 0 }}>
          Clique em qualquer cor para copiar o hex. As cores com PMS são os valores para uso em impressão.
        </p>
      </div>

      <Section title="Paleta principal" subtitle="Azul Avante é a cor primária — use em todas as comunicações essenciais.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 4, { mobile: 2, smallMobile: 2 }), gap: 16 }}>
          {PRIMARIAS.map((s) => <Swatch key={s.hex} {...s} large />)}
        </div>
        <div style={{ marginTop: 20, background: '#EDF2F7', borderRadius: 8, padding: '16px 20px', display: 'flex', gap: 8 }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ marginTop: 1, flexShrink: 0 }}>
            <circle cx="8" cy="8" r="7" stroke="#1D50DC" strokeWidth="1.5"/>
            <path d="M8 7v5" stroke="#1D50DC" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="8" cy="4.5" r=".75" fill="#1D50DC"/>
          </svg>
          <p style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: '#4A5E6E', lineHeight: 1.5, margin: 0 }}>
            Incorpore as cores neutras (preto, branco, cinza) de forma generosa em combinação com o Azul Avante
            para otimizar a presença visual e a elegância da identidade.
          </p>
        </div>
      </Section>

      <Section title="Paleta secundária" subtitle="Use com moderação. Cada cor representa um produto da linha Avante.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 6, { mobile: 3, smallMobile: 2 }), gap: 16, marginBottom: 20 }}>
          {SECUNDARIAS.map((s) => (
            <div key={s.hex}>
              <Swatch {...s} />
              <p style={{ fontFamily: 'var(--font-text)', fontSize: 11, color: '#C5D4E5', margin: '4px 0 0', textAlign: 'center' }}>{s.product}</p>
            </div>
          ))}
        </div>
        <div style={{ background: '#EDF2F7', borderRadius: 8, padding: '16px 20px', display: 'flex', gap: 8 }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ marginTop: 1, flexShrink: 0 }}>
            <circle cx="8" cy="8" r="7" stroke="#F4C641" strokeWidth="1.5"/>
            <path d="M8 5v3.5" stroke="#F4C641" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="8" cy="11" r=".75" fill="#F4C641"/>
          </svg>
          <p style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: '#4A5E6E', lineHeight: 1.5, margin: 0 }}>
            Nunca use a paleta secundária como fonte principal de fundo ou tipografia em comunicações primárias.
            Não misture cores de diferentes produtos na mesma peça.
          </p>
        </div>
      </Section>

      <Section title="Cores dos produtos" subtitle="Arquitetura monolítica — cada produto Avante tem sua cor identitária.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {PRODUTOS.map(({ name, color }) => {
            const isLight = isLightColor(color)
            return (
              <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 0, borderRadius: 8, overflow: 'hidden', border: '1.5px solid #EDF2F7' }}>
                <div style={{ width: v.isMobile ? 120 : 180, background: color, padding: v.isSmallMobile ? '10px 12px' : '12px 20px', display: 'flex', alignItems: 'center', flexShrink: 0 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: v.isSmallMobile ? 11 : 13, fontWeight: 700, color: isLight ? '#282E3F' : '#fff' }}>
                    {name}
                  </span>
                </div>
                {!v.isSmallMobile && (
                  <div style={{ flex: 1, background: '#1B1B1C', padding: '12px 20px' }}>
                    <div style={{ width: '55%', height: 10, background: '#fff', borderRadius: 3, opacity: 0.9 }} />
                    <div style={{ width: '35%', height: 8, background: '#fff', borderRadius: 3, opacity: 0.4, marginTop: 6 }} />
                  </div>
                )}
                <div style={{ width: v.isMobile ? 'auto' : 80, flex: v.isSmallMobile ? 1 : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', padding: '12px' }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5' }}>{color}</span>
                </div>
              </div>
            )
          })}
        </div>
        <p style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: '#95A7B5', marginTop: 12 }}>
          Destaque exclusivo: a cor do produto não deve ultrapassar 10% da área do design.
          Uso amplo: pode ocupar até metade da superfície total.
        </p>
      </Section>

      <Section title="Paleta expandida" subtitle="10 tons por cor — para ilustrações, interfaces abstratas e sistemas complexos. Use com equilíbrio.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {ESCALA.map((row) => <ScaleRow key={row.name} {...row} isMobile={v.isMobile} />)}
        </div>
      </Section>

      {/* Combinações recomendadas */}
      <Section title="Combinações recomendadas" subtitle="Exemplos de alto contraste e legibilidade.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 4, { mobile: 2, smallMobile: 2 }), gap: 16 }}>
          {[
            { bg: '#1D50DC', text: '#ffffff', label: 'Azul + Branco', ok: true },
            { bg: '#ffffff', text: '#1D50DC', label: 'Branco + Azul', ok: true },
            { bg: '#1B1B1C', text: '#ffffff', label: 'Preto + Branco', ok: true },
            { bg: '#ffffff', text: '#1B1B1C', label: 'Branco + Preto', ok: true },
            { bg: '#149156', text: '#ffffff', label: 'Verde + Branco',    ok: true },
            { bg: '#FF6666', text: '#ffffff', label: 'Vermelho + Branco', ok: true },
            { bg: '#00B0F8', text: '#282E3F', label: 'Ciano + Preto',     ok: true },
            { bg: '#FFD45C', text: '#282E3F', label: 'Amarelo + Preto',   ok: true },
            { bg: '#FF7896', text: '#282E3F', label: 'Rosa + Preto',      ok: true },
            { bg: '#865DFB', text: '#ffffff', label: 'Lilás + Branco',    ok: true },
          ].map(({ bg, text, label, ok }) => (
            <div key={label}>
              <div style={{ background: bg, borderRadius: 8, padding: '24px 20px', border: `1.5px solid ${bg === '#ffffff' ? '#EDF2F7' : 'transparent'}` }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: text, margin: '0 0 4px' }}>Aa</p>
                <p style={{ fontFamily: 'var(--font-text)', fontSize: 12, color: text, opacity: 0.75, margin: 0 }}>Texto de exemplo</p>
                <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6" fill={ok ? '#3ECF8E' : '#F9755A'}/>
                    <path d="M4.5 7l2 2 3-3" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span style={{ fontFamily: 'monospace', fontSize: 10, color: text, opacity: 0.6 }}>aprovado</span>
                </div>
              </div>
              <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5', margin: '6px 0 0' }}>{label}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

export const Paletas: Story = {
  render: () => <CoresPage />,
  name: 'Paletas de Cor',
}
