import type { Meta, StoryObj } from '@storybook/react'
import { useViewport, cols, pagePad } from '../_utils/useViewport'

const meta: Meta = {
  title: 'Guia de Marca/Downloads',
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj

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

function DownloadIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M8 2v8m0 0l-3-3m3 3l3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M2.5 12v1.5A1.5 1.5 0 004 15h8a1.5 1.5 0 001.5-1.5V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

function DownloadButton({ href, children, variant = 'primary' }: { href: string; children: React.ReactNode; variant?: 'primary' | 'outline' }) {
  const primary = variant === 'primary'
  return (
    <a
      href={href}
      download
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        fontFamily: 'var(--font-display)',
        fontSize: 12,
        fontWeight: 600,
        textDecoration: 'none',
        padding: '10px 16px',
        borderRadius: 5,
        background: primary ? '#1D50DC' : 'transparent',
        color: primary ? '#fff' : '#1D50DC',
        border: primary ? '1.5px solid #1D50DC' : '1.5px solid #1D50DC',
        transition: 'background .15s',
      }}
    >
      <DownloadIcon /> {children}
    </a>
  )
}

// ─── Cards ────────────────────────────────────────────────────────────────────

function AssetCard({
  preview, title, description, fileInfo, downloads,
}: {
  preview: React.ReactNode
  title: string
  description: string
  fileInfo: string
  downloads: { label: string; href: string; variant?: 'primary' | 'outline' }[]
}) {
  return (
    <div style={{
      background: '#fff',
      border: '1.5px solid #EDF2F7',
      borderRadius: 8,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{
        background: '#EDF2F7',
        height: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}>
        {preview}
      </div>
      <div style={{ padding: '20px 24px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: '#282E3F', margin: '0 0 4px' }}>
            {title}
          </h3>
          <p style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: '#95A7B5', lineHeight: 1.5, margin: 0 }}>
            {description}
          </p>
        </div>
        <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#C5D4E5', margin: 0 }}>{fileInfo}</p>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {downloads.map(d => (
            <DownloadButton key={d.href} href={d.href} variant={d.variant}>
              {d.label}
            </DownloadButton>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

function DownloadsPage() {
  const v = useViewport()
  return (
    <div style={{ padding: pagePad(v), maxWidth: 1020, margin: '0 auto', fontFamily: 'var(--font-display)' }}>
      <div style={{ marginBottom: v.isMobile ? 36 : 56 }}>
        <h1 style={{ fontSize: v.isSmallMobile ? 24 : v.isMobile ? 28 : 36, fontWeight: 700, color: '#282E3F', lineHeight: 1.15, margin: '0 0 12px' }}>
          Downloads
        </h1>
        <p style={{ fontFamily: 'var(--font-text)', fontSize: 15, color: '#95A7B5', maxWidth: 560, lineHeight: 1.6, margin: 0 }}>
          Assets oficiais da marca Avante — logos, ilustrações e fontes para uso em peças, comunicações e produtos.
        </p>
      </div>

      <Section title="Wordmark" subtitle="Logo principal da marca — use sempre que possível.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 2), gap: 16 }}>
          <AssetCard
            title="Wordmark Azul"
            description="Versão principal — uso preferencial em todas as comunicações."
            fileInfo="SVG · vetorial · escalável"
            preview={
              <img src="/logo_avante_azul.svg" alt="Logo Avante azul" style={{ maxWidth: '60%', maxHeight: 100 }} />
            }
            downloads={[{ label: 'SVG', href: '/logo_avante_azul.svg' }]}
          />
          <AssetCard
            title="Wordmark Preto"
            description="Versão alternativa — uso quando o azul não for viável."
            fileInfo="SVG · vetorial · escalável"
            preview={
              <img src="/logo_avante_preta.svg" alt="Logo Avante preto" style={{ maxWidth: '60%', maxHeight: 100 }} />
            }
            downloads={[{ label: 'SVG', href: '/logo_avante_preta.svg' }]}
          />
        </div>
      </Section>

      <Section title="Símbolo" subtitle="Versão compacta da marca (≡a) — para favicons, avatares e ícones de app.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 2), gap: 16 }}>
          <AssetCard
            title="Símbolo Azul"
            description="Versão preferencial do símbolo completo."
            fileInfo="SVG · vetorial · escalável"
            preview={
              <img src="/simbolo_avante_azul.svg" alt="Símbolo Avante azul" style={{ maxHeight: 110 }} />
            }
            downloads={[{ label: 'SVG', href: '/simbolo_avante_azul.svg' }]}
          />
          <AssetCard
            title="Símbolo Preto"
            description="Versão alternativa quando o azul não for viável."
            fileInfo="SVG · vetorial · escalável"
            preview={
              <img src="/simbolo_avante_preto.svg" alt="Símbolo Avante preto" style={{ maxHeight: 110 }} />
            }
            downloads={[{ label: 'SVG', href: '/simbolo_avante_preto.svg' }]}
          />
        </div>
      </Section>

      <Section title="Marca isolada" subtitle="Apenas as três barras — use quando o símbolo completo não couber.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 2), gap: 16 }}>
          <AssetCard
            title="Marca Azul"
            description="Versão preferencial da marca isolada."
            fileInfo="SVG · vetorial · escalável"
            preview={
              <img src="/marca_avante_azul.svg" alt="Marca Avante azul" style={{ maxHeight: 110 }} />
            }
            downloads={[{ label: 'SVG', href: '/marca_avante_azul.svg' }]}
          />
          <AssetCard
            title="Marca Preta"
            description="Versão alternativa quando o azul não for viável."
            fileInfo="SVG · vetorial · escalável"
            preview={
              <img src="/marca_avante_preta.svg" alt="Marca Avante preta" style={{ maxHeight: 110 }} />
            }
            downloads={[{ label: 'SVG', href: '/marca_avante_preta.svg' }]}
          />
        </div>
        <div style={{ marginTop: 16 }}>
          <DownloadButton href="/downloads/avante-logos.zip" variant="primary">
            Baixar todos os logos, símbolos e marcas (.zip)
          </DownloadButton>
        </div>
      </Section>

      <Section title="Ilustrações" subtitle="Uma ilustração única para cada produto Avante — use sobre o fundo da cor primária do produto.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 3, { mobile: 2, smallMobile: 1 }), gap: 16 }}>
          {[
            { name: 'Avante Web',      file: 'web',      color: '#1D50DC' },
            { name: 'Avante Agenda',   file: 'agenda',   color: '#1B1B1C' },
            { name: 'Avante Agro',     file: 'agro',     color: '#149156' },
            { name: 'Avante Clínicas', file: 'clinicas', color: '#00B0F8' },
            { name: 'Avante Food',     file: 'food',     color: '#FF6666' },
            { name: 'Avante Pet',      file: 'pet',      color: '#FFD45C' },
            { name: 'Avante Salões',   file: 'saloes',   color: '#FF7896' },
            { name: 'Avante Shop',     file: 'shop',     color: '#865DFB' },
          ].map(({ name, file, color }) => (
            <div key={file} style={{
              background: '#fff',
              border: '1.5px solid #EDF2F7',
              borderRadius: 8,
              overflow: 'hidden',
            }}>
              <div style={{
                background: color,
                height: 140,
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: '0 12px',
              }}>
                <img
                  src={`/ilustracao-avante-${file}.svg`}
                  alt={name}
                  style={{ width: '85%', display: 'block' }}
                />
              </div>
              <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, color: '#282E3F', margin: '0 0 2px' }}>{name}</p>
                  <p style={{ fontFamily: 'monospace', fontSize: 10, color: '#C5D4E5', margin: 0 }}>SVG</p>
                </div>
                <DownloadButton href={`/ilustracao-avante-${file}.svg`} variant="outline">SVG</DownloadButton>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16 }}>
          <DownloadButton href="/downloads/avante-ilustracoes.zip" variant="primary">
            Baixar todas as ilustrações (.zip)
          </DownloadButton>
        </div>
      </Section>

      <Section title="Fontes" subtitle="Neue Haas Grotesk Display Pro + Text Pro — fontes oficiais da marca.">
        <div style={{
          background: '#fff',
          border: '1.5px solid #EDF2F7',
          borderRadius: 8,
          padding: v.isMobile ? '24px 20px' : '32px 40px',
          display: 'flex',
          flexDirection: v.isMobile ? 'column' : 'row',
          alignItems: v.isMobile ? 'flex-start' : 'center',
          gap: v.isMobile ? 16 : 32,
        }}>
          <div style={{ flexShrink: 0 }}>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 72, fontWeight: 700, color: '#1D50DC', lineHeight: 1, margin: 0 }}>Aa</p>
            <p style={{ fontFamily: 'var(--font-display)', fontSize: 11, fontWeight: 500, color: '#95A7B5', margin: '6px 0 0', textAlign: 'center' }}>NHaasGrotesk</p>
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: '#282E3F', margin: '0 0 6px' }}>
              Neue Haas Grotesk Pro
            </h3>
            <p style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: '#95A7B5', lineHeight: 1.5, margin: '0 0 12px' }}>
              23 arquivos · Display Pro (8 pesos + itálicos) e Text Pro (Regular, Medium, Bold). Formatos OTF e TTF.
            </p>
            <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#C5D4E5', margin: '0 0 16px' }}>
              ZIP · ~1.3 MB
            </p>
            <DownloadButton href="/downloads/avante-fonts-neue-haas-grotesk.zip" variant="primary">
              Baixar pacote de fontes (.zip)
            </DownloadButton>
          </div>
        </div>
        <div style={{ background: '#EDF2F7', borderRadius: 8, padding: '16px 20px', marginTop: 16, display: 'flex', gap: 10 }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ marginTop: 1, flexShrink: 0 }}>
            <circle cx="8" cy="8" r="7" stroke="#F4C641" strokeWidth="1.5"/>
            <path d="M8 5v3.5" stroke="#F4C641" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="8" cy="11" r=".75" fill="#F4C641"/>
          </svg>
          <p style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: '#4A5E6E', lineHeight: 1.5, margin: 0 }}>
            Neue Haas Grotesk é uma fonte comercial. Os arquivos aqui disponibilizados são para uso interno
            nos produtos e comunicações Avante. Não redistribua publicamente.
          </p>
        </div>
      </Section>
    </div>
  )
}

export const Default: Story = {
  render: () => <DownloadsPage />,
  name: 'Assets',
}
