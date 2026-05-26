import type { Meta, StoryObj } from '@storybook/react'
import { useViewport, cols, pagePad } from './_utils/useViewport'

const meta: Meta = {
  title: 'Início',
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj

// ─── Section (same pattern as all brand guide pages) ──────────────────────────
function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 64 }}>
      <div style={{ marginBottom: 28, paddingBottom: 16, borderBottom: '1px solid #EDF2F7' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: '#282E3F', margin: 0 }}>{title}</h2>
        {subtitle && <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, color: '#95A7B5', margin: '6px 0 0' }}>{subtitle}</p>}
      </div>
      {children}
    </section>
  )
}

// ─── InfoBox ──────────────────────────────────────────────────────────────────
function InfoBox({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: '#EDF2F7', borderRadius: 8, padding: '16px 20px', display: 'flex', gap: 10, marginTop: 16 }}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ marginTop: 1, flexShrink: 0 }}>
        <circle cx="8" cy="8" r="7" stroke="#1D50DC" strokeWidth="1.5" />
        <path d="M8 7v5" stroke="#1D50DC" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="8" cy="4.5" r=".75" fill="#1D50DC" />
      </svg>
      <p style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: '#4A5E6E', lineHeight: 1.5, margin: 0 }}>
        {children}
      </p>
    </div>
  )
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SECTIONS = [
  {
    title: 'Guia de Marca',
    desc: 'Logo, tipografia, paletas de cor e ilustrações que definem a identidade visual da Avante.',
    links: [
      { label: 'Logo',        href: '/?path=/story/guia-de-marca-logo--diretrizes' },
      { label: 'Tipografia',  href: '/?path=/story/guia-de-marca-tipografia--familia' },
      { label: 'Cores',       href: '/?path=/story/guia-de-marca-cores--paletas' },
      { label: 'Ilustrações', href: '/?path=/story/guia-de-marca-ilustrações--default' },
      { label: 'Instagram',   href: '/?path=/story/guia-de-marca-instagram--default' },
      { label: 'Criativos',   href: '/?path=/story/guia-de-marca-criativos-de-campanha--default' },
      { label: 'Downloads',   href: '/?path=/story/guia-de-marca-downloads--default' },
    ],
  },
  {
    title: 'Design Tokens',
    desc: 'Variáveis de cor e tipografia que garantem consistência visual em toda a aplicação.',
    links: [
      { label: 'Cores',      href: '/?path=/story/design-tokens-colors--palette' },
      { label: 'Tipografia', href: '/?path=/story/design-tokens-typography--tokens' },
    ],
  },
  {
    title: 'Páginas',
    desc: 'Telas completas do sistema, fiéis ao produto real, prontas para referência e prototipação.',
    links: [
      { label: 'Login',                href: '/?path=/story/páginas-login--default' },
      { label: 'Listagem de Produtos', href: '/?path=/story/páginas-listagem-de-produtos--default' },
      { label: 'Cadastro de Produto',  href: '/?path=/story/páginas-cadastro-de-produto--default' },
    ],
  },
]

const CORES_PRIMARIAS = [
  { name: 'Azul Avante',  hex: '#1D50DC' },
  { name: 'Preto',        hex: '#1B1B1C' },
  { name: 'Cinza Médio',  hex: '#BCBCBC' },
  { name: 'Cinza Claro',  hex: '#EFEFEF' },
]

const PRODUTOS = [
  { name: 'Avante Web',      color: '#1D50DC' },
  { name: 'Avante Agenda',   color: '#1B1B1C' },
  { name: 'Avante Agro',     color: '#149156' },
  { name: 'Avante Clínicas', color: '#00B0F8' },
  { name: 'Avante Food',     color: '#FF6666' },
  { name: 'Avante Pet',      color: '#FFD45C' },
  { name: 'Avante Salões',   color: '#FF7896' },
  { name: 'Avante Shop',     color: '#865DFB' },
]

const TYPO_SCALE = [
  { label: 'Display / Hero',  size: 48, weight: 700, sample: 'Fácil de usar.' },
  { label: 'H1',              size: 36, weight: 700, sample: 'Tudo em um só lugar.' },
  { label: 'H2',              size: 24, weight: 700, sample: 'Nossos produtos' },
  { label: 'Body padrão',     size: 14, weight: 500, sample: 'Lorem ipsum é apenas um texto fictício utilizado para preencher espaços.' },
  { label: 'Label / Caption', size: 12, weight: 500, sample: 'Campos, labels e legendas de interface.' },
]

function isLight(hex: string) {
  const c = hex.replace('#', '')
  const r = parseInt(c.slice(0, 2), 16)
  const g = parseInt(c.slice(2, 4), 16)
  const b = parseInt(c.slice(4, 6), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 160
}

// ─── Page ─────────────────────────────────────────────────────────────────────
function HomePage() {
  const v = useViewport()
  return (
    <div style={{ padding: pagePad(v), maxWidth: 1020, margin: '0 auto' }}>

      {/* Page header */}
      <div style={{ marginBottom: v.isMobile ? 36 : 56 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: v.isSmallMobile ? 24 : v.isMobile ? 28 : 36, fontWeight: 700, color: '#282E3F', lineHeight: 1.15, margin: '0 0 12px' }}>
          Design System Avante
        </h1>
        <p style={{ fontFamily: 'var(--font-text)', fontSize: 15, color: '#95A7B5', maxWidth: 560, lineHeight: 1.6, margin: 0 }}>
          Biblioteca de componentes, tokens e diretrizes de marca que garantem consistência visual em todos os produtos Avante.
        </p>
      </div>

      {/* Seções */}
      <Section title="Seções" subtitle="Navegue pelas principais áreas deste design system.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 3), gap: 16 }}>
          {SECTIONS.map(s => (
            <div key={s.title} style={{
              background: '#fff',
              border: '1.5px solid #EDF2F7',
              borderRadius: 8,
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}>
              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: '#282E3F', margin: '0 0 6px' }}>
                  {s.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: '#95A7B5', lineHeight: 1.5, margin: 0 }}>
                  {s.desc}
                </p>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2, borderTop: '1px solid #EDF2F7', paddingTop: 12 }}>
                {s.links.map(l => (
                  <a
                    key={l.label}
                    href={l.href}
                    style={{
                      fontFamily: 'var(--font-text)',
                      fontSize: 13,
                      fontWeight: 500,
                      color: '#1D50DC',
                      textDecoration: 'none',
                      padding: '5px 0',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                    }}
                  >
                    <span style={{ fontSize: 10, opacity: 0.6 }}>→</span>
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Cores */}
      <Section title="Paleta de cores" subtitle="Clique em qualquer cor para copiar o hex.">
        {/* Primárias */}
        <p style={{ fontFamily: 'var(--font-text)', fontSize: 11, fontWeight: 600, color: '#95A7B5', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10, marginTop: 0 }}>
          Primárias
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 4), gap: 12, marginBottom: 24 }}>
          {CORES_PRIMARIAS.map(c => (
            <div
              key={c.hex}
              title={`Copiar ${c.hex}`}
              onClick={() => navigator.clipboard?.writeText(c.hex).catch(() => {})}
              style={{ cursor: 'pointer', borderRadius: 8, overflow: 'hidden', boxShadow: '0 1px 4px rgba(40,46,63,.08)' }}
            >
              <div style={{ background: c.hex, height: 72, border: c.hex === '#EFEFEF' ? '1px solid #e4e4e4' : 'none' }} />
              <div style={{ background: '#fff', padding: '10px 12px' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontWeight: 600, color: '#282E3F', margin: '0 0 2px' }}>{c.name}</p>
                <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5', margin: 0 }}>{c.hex}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Produtos */}
        <p style={{ fontFamily: 'var(--font-text)', fontSize: 11, fontWeight: 600, color: '#95A7B5', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10, marginTop: 0 }}>
          Cores dos produtos
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {PRODUTOS.map(({ name, color }) => (
            <div key={name} style={{ display: 'flex', alignItems: 'center', borderRadius: 8, overflow: 'hidden', border: '1.5px solid #EDF2F7' }}>
              <div style={{ width: v.isMobile ? 120 : 180, background: color, padding: v.isSmallMobile ? '8px 12px' : '10px 20px', flexShrink: 0 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: v.isSmallMobile ? 11 : 13, fontWeight: 700, color: isLight(color) ? '#282E3F' : '#fff' }}>
                  {name}
                </span>
              </div>
              {!v.isSmallMobile && (
                <div style={{ flex: 1, background: '#1B1B1C', padding: '10px 20px', display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <div style={{ width: '50%', height: 8, background: '#fff', borderRadius: 3, opacity: 0.9 }} />
                  <div style={{ width: '30%', height: 6, background: '#fff', borderRadius: 3, opacity: 0.35 }} />
                </div>
              )}
              <div style={{ width: v.isMobile ? 'auto' : 80, flex: v.isSmallMobile ? 1 : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fff', padding: '10px 12px' }}>
                <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5' }}>{color}</span>
              </div>
            </div>
          ))}
        </div>
        <InfoBox>
          Azul Avante (#1D50DC) é a cor primária usada em todos os produtos. Cada vertical tem sua cor identitária que não deve ultrapassar 10% da área em comunicações institucionais.
        </InfoBox>
      </Section>

      {/* Tipografia */}
      <Section title="Tipografia" subtitle="Neue Haas Grotesk Display Pro — fonte principal de todos os produtos Avante.">
        <div style={{ background: '#fff', border: '1.5px solid #EDF2F7', borderRadius: 8, overflow: 'hidden' }}>
          {TYPO_SCALE.map((t, i) => {
            const renderedSize = v.isMobile ? Math.min(t.size, 24) : t.size
            return (
            <div key={t.label} style={{
              display: 'flex',
              flexDirection: v.isMobile ? 'column' : 'row',
              alignItems: v.isMobile ? 'flex-start' : 'baseline',
              gap: v.isMobile ? 8 : 24,
              padding: v.isMobile ? '14px 16px' : '18px 24px',
              borderBottom: i < TYPO_SCALE.length - 1 ? '1px solid #EDF2F7' : 'none',
            }}>
              <div style={{ width: v.isMobile ? '100%' : 120, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'var(--font-text)', fontSize: 11, fontWeight: 600, color: '#95A7B5', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {t.label}
                </span>
                {v.isMobile && (
                  <div style={{ display: 'flex', gap: 6 }}>
                    <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#C5D4E5', background: '#EDF2F7', padding: '2px 7px', borderRadius: 4 }}>{t.size}px</span>
                    <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#C5D4E5', background: '#EDF2F7', padding: '2px 7px', borderRadius: 4 }}>{t.weight}</span>
                  </div>
                )}
              </div>
              <div style={{ flex: 1, fontFamily: 'var(--font-display)', fontSize: renderedSize, fontWeight: t.weight, color: '#282E3F', lineHeight: 1.2, overflow: 'hidden', whiteSpace: v.isMobile ? 'normal' : 'nowrap', textOverflow: 'ellipsis', width: '100%' }}>
                {t.sample}
              </div>
              {!v.isMobile && (
                <div style={{ flexShrink: 0, display: 'flex', gap: 8 }}>
                  <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#C5D4E5', background: '#EDF2F7', padding: '2px 7px', borderRadius: 4 }}>{t.size}px</span>
                  <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#C5D4E5', background: '#EDF2F7', padding: '2px 7px', borderRadius: 4 }}>{t.weight}</span>
                </div>
              )}
            </div>
          )})}
        </div>
        <InfoBox>
          Priorize os pesos Regular (400), Medium (500) e Bold (700). Evite pesos extremos (Ultra Thin, Black) em interfaces de sistema.
        </InfoBox>
      </Section>

      {/* Ilustrações */}
      <Section title="Ilustrações" subtitle="Cada produto Avante possui uma ilustração única — use sobre o fundo da cor primária do produto.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 4, { mobile: 2, smallMobile: 1 }), gap: 8 }}>
          {PRODUTOS.map(({ name, color }) => (
            <div key={name} style={{ borderRadius: 8, overflow: 'hidden', border: '1.5px solid #EDF2F7' }}>
              <div style={{
                background: color,
                height: 100,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: '0 8px',
              }}>
                <img
                  src={`/ilustracao-avante-${name.toLowerCase().replace('avante ', '').normalize('NFD').replace(/[̀-ͯ]/g, '')}.svg`}
                  alt={name}
                  style={{ width: '100%', display: 'block' }}
                />
              </div>
              <div style={{ background: '#fff', padding: '8px 10px' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 600, color: '#282E3F', margin: 0 }}>
                  {name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

    </div>
  )
}

export const Default: Story = {
  render: () => <HomePage />,
  name: 'Início',
}
