import type { Meta, StoryObj } from '@storybook/react'
import { useViewport, cols, pagePad } from '../_utils/useViewport'

const meta: Meta = {
  title: 'Guia de Marca/Tipografia',
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj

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

const weights = [
  { weight: 100, label: 'Ultra Thin',   file: 'DSPro-15UltTh',   recommended: false },
  { weight: 200, label: 'Thin',         file: 'DSPro-25Th',      recommended: false },
  { weight: 300, label: 'Extra Light',  file: 'DSPro-35XLt',     recommended: false },
  { weight: 350, label: 'Light',        file: 'DSPro-45Lt',      recommended: false },
  { weight: 400, label: 'Regular',      file: 'DSPro-55Rg',      recommended: true  },
  { weight: 500, label: 'Medium',       file: 'DSPro-65Md',      recommended: true  },
  { weight: 700, label: 'Bold',         file: 'DSPro-75Bd',      recommended: true  },
  { weight: 900, label: 'Black',        file: 'DSPro-95Blk',     recommended: false },
]

const scales = [
  { label: 'Display / Hero',     size: 48, weight: 700, sample: 'Fácil de usar.' },
  { label: 'H1 — Título grande', size: 36, weight: 700, sample: 'Ótimo pra vender.' },
  { label: 'H2 — Seção',         size: 24, weight: 700, sample: 'Nossos produtos' },
  { label: 'H3 — Subsseção',     size: 20, weight: 600, sample: 'Avante Web' },
  { label: 'Body grande',        size: 16, weight: 500, sample: 'Lorem ipsum é apenas um texto fictício.' },
  { label: 'Body padrão',        size: 14, weight: 500, sample: 'Lorem ipsum é apenas um texto fictício utilizado para preencher espaços.' },
  { label: 'Label / Caption',    size: 12, weight: 500, sample: 'Campos, labels e legendas de interface.' },
  { label: 'Micro',              size: 11, weight: 400, sample: 'Informações secundárias, hints e timestamps.' },
]

function TypoPage() {
  const v = useViewport()
  return (
    <div style={{ padding: pagePad(v), maxWidth: 960, margin: '0 auto' }}>
      <div style={{ marginBottom: v.isMobile ? 36 : 56 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: v.isSmallMobile ? 24 : v.isMobile ? 28 : 36, fontWeight: 700, color: '#282E3F', lineHeight: 1.15, margin: '0 0 12px' }}>
          Tipografia
        </h1>
        <p style={{ fontFamily: 'var(--font-text)', fontSize: 15, color: '#95A7B5', maxWidth: 540, lineHeight: 1.6, margin: 0 }}>
          Neue Haas Grotesk é a fonte principal da identidade Avante.
          Priorize os pesos Regular, Medium e Bold para garantir presença visual coesa.
        </p>
      </div>

      <Section title="Família tipográfica" subtitle="Neue Haas Grotesk — Display Pro e Text Pro">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 2), gap: 24, marginBottom: 24 }}>
          {/* Display */}
          <div style={{ background: '#fff', border: '1.5px solid #EDF2F7', borderRadius: 8, padding: '28px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <span style={{ fontFamily: 'var(--font-text)', fontSize: 11, fontWeight: 600, color: '#95A7B5', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Display Pro
              </span>
              <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#C5D4E5', background: '#EDF2F7', padding: '2px 8px', borderRadius: 4 }}>
                NHaasGroteskDS
              </span>
            </div>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 700, color: '#282E3F', lineHeight: 1.1, margin: '0 0 16px' }}>
              Aa
            </p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 500, color: '#4A5E6E', letterSpacing: '0.02em', margin: '0 0 8px' }}>
              abcdefghijklmnopqrstuvwxyz
            </p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 500, color: '#4A5E6E', letterSpacing: '0.02em', margin: '0 0 8px' }}>
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
            </p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 500, color: '#4A5E6E', margin: 0 }}>
              0123456789 !@#$%&*()
            </p>
            <p style={{ fontFamily: 'var(--font-text)', fontSize: 12, color: '#95A7B5', marginTop: 16 }}>
              Headings, títulos, logotipo, displays e comunicações de destaque.
            </p>
          </div>

          {/* Text */}
          <div style={{ background: '#fff', border: '1.5px solid #EDF2F7', borderRadius: 8, padding: '28px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
              <span style={{ fontFamily: 'var(--font-text)', fontSize: 11, fontWeight: 600, color: '#95A7B5', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Text Pro
              </span>
              <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#C5D4E5', background: '#EDF2F7', padding: '2px 8px', borderRadius: 4 }}>
                NHaasGroteskTX
              </span>
            </div>
            <p style={{ fontFamily: 'var(--font-text)', fontSize: 40, fontWeight: 700, color: '#282E3F', lineHeight: 1.1, margin: '0 0 16px' }}>
              Aa
            </p>
            <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, fontWeight: 500, color: '#4A5E6E', letterSpacing: '0.02em', margin: '0 0 8px' }}>
              abcdefghijklmnopqrstuvwxyz
            </p>
            <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, fontWeight: 500, color: '#4A5E6E', letterSpacing: '0.02em', margin: '0 0 8px' }}>
              ABCDEFGHIJKLMNOPQRSTUVWXYZ
            </p>
            <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, fontWeight: 500, color: '#4A5E6E', margin: 0 }}>
              0123456789 !@#$%&*()
            </p>
            <p style={{ fontFamily: 'var(--font-text)', fontSize: 12, color: '#95A7B5', marginTop: 16 }}>
              Corpo de texto, labels, hints, parágrafos e UI em geral.
            </p>
          </div>
        </div>
      </Section>

      <Section title="Pesos disponíveis" subtitle="5 pesos recomendados pelo guia de marca. Os marcados são prioritários.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {weights.map(({ weight, label, recommended }) => (
            <div
              key={weight}
              style={{
                display: 'flex',
                flexDirection: v.isSmallMobile ? 'column' : 'row',
                alignItems: v.isSmallMobile ? 'flex-start' : 'center',
                padding: v.isMobile ? '14px 16px' : '16px 20px',
                borderRadius: 8,
                background: recommended ? '#EEF3FC' : '#fff',
                border: `1.5px solid ${recommended ? '#1D50DC22' : '#EDF2F7'}`,
                gap: v.isMobile ? 12 : 20,
              }}
            >
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: weight, color: '#282E3F', lineHeight: 1, minWidth: 40 }}>
                Aa
              </span>
              <div style={{ flex: 1, display: 'flex', flexDirection: v.isMobile ? 'column' : 'row', gap: v.isMobile ? 2 : 12 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: weight, color: '#282E3F' }}>
                  {label}
                </span>
                {!v.isMobile && (
                  <span style={{ fontFamily: 'var(--font-text)', fontSize: 14, fontWeight: weight, color: '#4A5E6E' }}>
                    O produto ideal para o seu negócio.
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5' }}>{weight}</span>
                {recommended && (
                  <span style={{
                    fontFamily: 'var(--font-text)', fontSize: 10, fontWeight: 600,
                    color: '#1D50DC', background: '#D5E1F7', padding: '2px 8px',
                    borderRadius: 99, textTransform: 'uppercase', letterSpacing: '0.06em',
                  }}>
                    prioritário
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Escala tipográfica" subtitle="Tamanhos e pesos usados no Design System digital.">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1.5px solid #EDF2F7', borderRadius: 8, overflow: 'hidden' }}>
          {scales.map(({ label, size, weight, sample }, i) => (
            <div
              key={label}
              style={{
                display: 'grid',
                gridTemplateColumns: v.isMobile ? '1fr' : '180px 60px 60px 1fr',
                alignItems: v.isMobile ? 'flex-start' : 'center',
                gap: v.isMobile ? 6 : 16,
                padding: v.isMobile ? '14px 16px' : '16px 20px',
                borderBottom: i < scales.length - 1 ? '1px solid #EDF2F7' : 'none',
                background: '#fff',
              }}
            >
              <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontFamily: 'var(--font-text)', fontSize: 11, color: '#95A7B5', fontWeight: 500 }}>{label}</span>
                {v.isMobile && (
                  <>
                    <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#C5D4E5' }}>{size}px</span>
                    <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#C5D4E5' }}>{weight}</span>
                  </>
                )}
              </div>
              {!v.isMobile && <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#C5D4E5' }}>{size}px</span>}
              {!v.isMobile && <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#C5D4E5' }}>{weight}</span>}
              <span style={{ fontFamily: 'var(--font-display)', fontSize: v.isMobile ? Math.min(size, 22) : (size > 24 ? size * 0.6 : size), fontWeight: weight, color: '#282E3F', lineHeight: 1.3 }}>
                {sample}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Alinhamento e layout" subtitle="Diretrizes de composição tipográfica.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 2), gap: 24 }}>
          {/* Exemplo recomendado */}
          <div>
            <div style={{ border: '1.5px solid #EDF2F7', borderRadius: 8, padding: '32px', background: '#fff', position: 'relative' }}>
              <div style={{ position: 'absolute', top: 12, right: 12, background: '#3ECF8E', borderRadius: 99, width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M2 5l2.5 2.5 4-4.5" stroke="white" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: '#282E3F', margin: '0 0 12px', lineHeight: 1.2, textAlign: 'left' }}>
                Lorem Ipsum is simply dummy text.
              </p>
              <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, fontWeight: 400, color: '#4A5E6E', margin: '0 0 16px', lineHeight: 1.65, textAlign: 'left' }}>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
              </p>
              <div style={{ display: 'inline-flex', alignItems: 'center', padding: '8px 20px', background: '#1D50DC', borderRadius: 5, cursor: 'pointer' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 600, color: '#fff' }}>Saiba mais</span>
              </div>
            </div>
            <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5', margin: '8px 0 0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Correto — alinhado à esquerda, margem direita irregular
            </p>
          </div>

          {/* CTA */}
          <div>
            <div style={{ border: '1.5px solid #EDF2F7', borderRadius: 8, padding: '32px', background: '#fff' }}>
              <p style={{ fontFamily: 'var(--font-text)', fontSize: 11, fontWeight: 600, color: '#95A7B5', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '0 0 16px' }}>
                Botões (CTAs)
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', padding: '10px 24px', background: '#1D50DC', borderRadius: 5, width: 'fit-content' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600, color: '#fff' }}>Começar agora</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', padding: '10px 24px', background: 'transparent', border: '1.5px solid #1D50DC', borderRadius: 5, width: 'fit-content' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600, color: '#1D50DC' }}>Saiba mais</span>
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', padding: '10px 24px', background: '#1B1B1C', borderRadius: 5, width: 'fit-content' }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 600, color: '#fff' }}>Falar com vendas</span>
                </div>
              </div>
              <p style={{ fontFamily: 'var(--font-text)', fontSize: 12, color: '#95A7B5', marginTop: 16, lineHeight: 1.5 }}>
                Botões em retângulo com bordas arredondadas, fonte com maiúsculas e minúsculas (não usar caixa alta).
              </p>
            </div>
            <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5', margin: '8px 0 0', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              CTAs — mixed case, sem all-caps
            </p>
          </div>
        </div>
      </Section>

      {/* Variáveis CSS */}
      <Section title="Tokens de tipografia" subtitle="Variáveis CSS disponíveis no Design System.">
        <div style={{ background: '#1B1B1C', borderRadius: 8, padding: '24px 28px', overflowX: 'auto' }}>
          <pre style={{ fontFamily: 'monospace', fontSize: 12, color: '#88A9F2', margin: 0, lineHeight: 1.8 }}>{`/* Famílias */
--font-display:  'NHaasGroteskDS', sans-serif;   /* headings, logo */
--font-text:     'NHaasGroteskTX', sans-serif;   /* body, UI */

/* Tamanhos */
--text-xs:   0.75rem;   /* 12px */
--text-sm:   0.875rem;  /* 14px */
--text-md:   1rem;      /* 16px */
--text-lg:   1.125rem;  /* 18px */
--text-xl:   1.25rem;   /* 20px */
--text-2xl:  1.5rem;    /* 24px */
--text-3xl:  1.875rem;  /* 30px */
--text-4xl:  2.25rem;   /* 36px */
--text-5xl:  3rem;      /* 48px */`}
          </pre>
        </div>
      </Section>
    </div>
  )
}

export const Familia: Story = {
  render: () => <TypoPage />,
  name: 'Família Tipográfica',
}
