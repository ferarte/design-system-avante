import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta = {
  title: 'Guia de Marca/Criativos de Campanha',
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
        {subtitle && <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, color: '#95A7B5', margin: '6px 0 0' }}>{subtitle}</p>}
      </div>
      {children}
    </section>
  )
}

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

function Tab({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        fontFamily: 'var(--font-display)',
        fontSize: 13,
        fontWeight: 600,
        padding: '8px 16px',
        borderRadius: 5,
        cursor: 'pointer',
        border: '1.5px solid ' + (active ? '#1D50DC' : '#EDF2F7'),
        background: active ? '#1D50DC' : '#fff',
        color: active ? '#fff' : '#4A5E6E',
        transition: 'all 0.15s',
      }}
    >
      {children}
    </button>
  )
}

function CreativeCard({
  src, label, aspectRatio = '1 / 1', accentColor,
}: { src: string; label: string; aspectRatio?: string; accentColor?: string }) {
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
        background: '#F4F6FA',
        aspectRatio,
        overflow: 'hidden',
      }}>
        <a href={src} target="_blank" rel="noreferrer" style={{ display: 'block', width: '100%', height: '100%' }}>
          <img
            src={src}
            alt={label}
            loading="lazy"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </a>
      </div>
      <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {accentColor && (
            <span style={{ width: 10, height: 10, borderRadius: '50%', background: accentColor, flexShrink: 0 }} />
          )}
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 600, color: '#282E3F' }}>
            {label}
          </span>
        </div>
        <a
          href={src}
          download
          style={{
            fontFamily: 'monospace',
            fontSize: 10,
            color: '#1D50DC',
            textDecoration: 'none',
            padding: '4px 8px',
            border: '1px solid #EDF2F7',
            borderRadius: 4,
          }}
        >
          PNG ↓
        </a>
      </div>
    </div>
  )
}

/* ─── Dados ────────────────────────────────────────────────────── */

const WL_FEED = [1, 2, 3, 4, 5, 6].map(n => ({
  src: `/criativos/wl/wl-feed-${n}.png`,
  label: `Criativo ${n} — Feed`,
}))

const WL_STORY = [1, 2, 3, 4, 5, 6].map(n => ({
  src: `/criativos/wl/wl-story-${n}.png`,
  label: `Criativo ${n} — Story`,
}))

const PRODUTOS = [
  { name: 'Avante Web',      slug: 'web',      color: '#1D50DC' },
  { name: 'Avante Agenda',   slug: 'agenda',   color: '#1B1B1C' },
  { name: 'Avante Agro',     slug: 'agro',     color: '#149156' },
  { name: 'Avante Clínicas', slug: 'clinica',  color: '#00B0F8' },
  { name: 'Avante Food',     slug: 'food',     color: '#FF6666' },
  { name: 'Avante Pet',      slug: 'pet',      color: '#FFD45C' },
]

/* ─── Page ─────────────────────────────────────────────────────── */

function CriativosPage() {
  const [wlTab, setWlTab] = useState<'feed' | 'story'>('feed')

  return (
    <div style={{ padding: '48px 64px', maxWidth: 1100, margin: '0 auto', fontFamily: 'var(--font-display)' }}>
      <div style={{ marginBottom: 56 }}>
        <h1 style={{ fontSize: 36, fontWeight: 700, color: '#282E3F', lineHeight: 1.15, margin: '0 0 12px' }}>
          Criativos de Campanha
        </h1>
        <p style={{ fontFamily: 'var(--font-text)', fontSize: 15, color: '#95A7B5', maxWidth: 600, lineHeight: 1.6, margin: 0 }}>
          Peças prontas para uso em campanhas de marketing — divididas em duas audiências:
          parceiros White Label (revenda) e cliente final por produto.
        </p>
      </div>

      {/* ── White Label ──────────────────────────────────── */}
      <Section
        title="Parceria White Label"
        subtitle="Criativos para divulgação da oferta de revenda Avante. Use para captação de novos parceiros."
      >
        <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
          <Tab active={wlTab === 'feed'} onClick={() => setWlTab('feed')}>
            Feed · 1:1 ({WL_FEED.length})
          </Tab>
          <Tab active={wlTab === 'story'} onClick={() => setWlTab('story')}>
            Story · 9:16 ({WL_STORY.length})
          </Tab>
        </div>

        {wlTab === 'feed' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 16,
          }}>
            {WL_FEED.map(c => (
              <CreativeCard
                key={c.src}
                src={c.src}
                label={c.label}
                aspectRatio="1 / 1"
                accentColor="#1D50DC"
              />
            ))}
          </div>
        )}

        {wlTab === 'story' && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: 16,
          }}>
            {WL_STORY.map(c => (
              <CreativeCard
                key={c.src}
                src={c.src}
                label={c.label}
                aspectRatio="9 / 16"
                accentColor="#1D50DC"
              />
            ))}
          </div>
        )}

        <InfoBox>
          Material de campanha B2B — direcionado a empresas interessadas em revender produtos Avante sob sua própria marca.
          Mantenha a identidade visual Azul Avante como predominante em qualquer adaptação.
        </InfoBox>
      </Section>

      {/* ── Produtos / Cliente final ──────────────────────── */}
      <Section
        title="Produtos — Cliente final"
        subtitle="Criativos para divulgação dos produtos Avante diretamente ao usuário final. Organizados por produto."
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {PRODUTOS.map(p => (
            <div key={p.slug}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span style={{
                  width: 14, height: 14, borderRadius: '50%', background: p.color, flexShrink: 0,
                  boxShadow: `0 0 0 3px ${p.color}28`,
                }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: '#282E3F', margin: 0 }}>
                  {p.name}
                </h3>
                <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5' }}>{p.color}</span>
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: 16,
              }}>
                <CreativeCard
                  src={`/criativos/produtos/${p.slug}-2.png`}
                  label={`${p.name} — variante 2`}
                  accentColor={p.color}
                />
                <CreativeCard
                  src={`/criativos/produtos/${p.slug}-3.png`}
                  label={`${p.name} — variante 3`}
                  accentColor={p.color}
                />
              </div>
            </div>
          ))}
        </div>
        <InfoBox>
          Material B2C — cada produto Avante tem 2 variantes prontas. A cor primária do produto deve ser sempre o destaque,
          combinada com a marca Avante como assinatura institucional.
        </InfoBox>
      </Section>

      {/* ── Especificações ────────────────────────────────── */}
      <Section title="Especificações dos criativos" subtitle="Formatos e diretrizes técnicas.">
        <div style={{ background: '#fff', border: '1.5px solid #EDF2F7', borderRadius: 8, overflow: 'hidden' }}>
          {[
            { label: 'Feed Instagram / quadrado', value: '1:1 · 1080×1080px' },
            { label: 'Story Instagram', value: '9:16 · 1080×1920px' },
            { label: 'Tipografia', value: 'Neue Haas Grotesk Display Pro · pesos 500, 700' },
            { label: 'White Label', value: 'Sempre Azul Avante como predominante (#1D50DC)' },
            { label: 'Produto', value: 'Cor primária do produto como predominante + marca Avante de assinatura' },
            { label: 'Formato de exportação', value: 'PNG · 1.5x ou 2x' },
          ].map((item, i, arr) => (
            <div key={item.label} style={{
              display: 'flex',
              alignItems: 'baseline',
              padding: '14px 20px',
              borderBottom: i < arr.length - 1 ? '1px solid #EDF2F7' : 'none',
              gap: 24,
            }}>
              <span style={{ fontFamily: 'var(--font-text)', fontSize: 11, fontWeight: 600, color: '#95A7B5', textTransform: 'uppercase', letterSpacing: '0.06em', width: 220, flexShrink: 0 }}>
                {item.label}
              </span>
              <span style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: '#282E3F', fontWeight: 500 }}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

export const Default: Story = {
  render: () => <CriativosPage />,
  name: 'Campanhas',
}
