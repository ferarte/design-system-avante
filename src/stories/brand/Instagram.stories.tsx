import type { Meta, StoryObj } from '@storybook/react'

const meta: Meta = {
  title: 'Guia de Marca/Instagram',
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

function Tag({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '3px 8px',
      borderRadius: 99,
      background: '#fff',
      border: '1px solid #EDF2F7',
      fontFamily: 'monospace',
      fontSize: 10,
      color: '#4A5E6E',
    }}>
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, flexShrink: 0 }} />
      {children}
    </span>
  )
}

/* ─── Dados dos posts ──────────────────────────────────────────── */

type Post = {
  file: string
  title: string
  description: string
  tags: { label: string; color: string }[]
}

const POSTS: Post[] = [
  {
    file: '/instagram/post-8-facil-de-usar.png',
    title: 'Fácil de usar',
    description: 'Aplicação direta da promessa da marca como manchete. Tipografia em peso forte (700) sobre fundo azul, com a marca isolada (≡) compondo o palavra "Fácil".',
    tags: [
      { label: 'Promessa de marca', color: '#1D50DC' },
      { label: 'Wordmark', color: '#1B1B1C' },
    ],
  },
  {
    file: '/instagram/post-2-documentos-emitidos.png',
    title: 'Documentos emitidos',
    description: 'Comunicação de número vivo (29.322.930) usando tipografia em escala display sobre fundo branco. Hierarquia clara entre número (massa) e descrição (suporte).',
    tags: [
      { label: 'Branco + Azul', color: '#1D50DC' },
      { label: 'Dado vivo', color: '#3ECF8E' },
    ],
  },
  {
    file: '/instagram/post-3-stats.png',
    title: 'Estatísticas combinadas',
    description: 'Três métricas em destaque (+65k, +600, +50) usando combinações da paleta secundária. Mostra como múltiplas cores de produto podem coexistir em peças institucionais.',
    tags: [
      { label: 'Paleta secundária', color: '#149156' },
      { label: 'Institucional', color: '#1D50DC' },
    ],
  },
  {
    file: '/instagram/post-9-22m.png',
    title: '+22M documentos',
    description: 'Layout de impacto: número gigantesco no centro sobre azul, com legenda curta abaixo. Demonstra a força da combinação Azul + Branco em alta proporção.',
    tags: [
      { label: 'Azul + Branco', color: '#1D50DC' },
      { label: 'Display 700', color: '#1B1B1C' },
    ],
  },
  {
    file: '/instagram/post-7-growth-story.png',
    title: 'A growth story',
    description: 'Composição com gráficos circulares e percentuais (8%, 70%). A marca isolada (≡) aparece como elemento de assinatura no canto. Tipografia Neue Haas Grotesk em pesos variados.',
    tags: [
      { label: 'Dado visual', color: '#1D50DC' },
      { label: 'Marca isolada', color: '#1B1B1C' },
    ],
  },
  {
    file: '/instagram/post-1-unsplash.png',
    title: 'Mobile marketing',
    description: 'Headline em duas camadas com tracking apertado. Cards arredondados de cor secundária (rosa, lilás, ciano) como elementos gráficos de suporte sobre azul.',
    tags: [
      { label: 'Multi-cor secundária', color: '#FF7896' },
      { label: 'Headline tipográfica', color: '#1B1B1C' },
    ],
  },
  {
    file: '/instagram/post-4-white-label.png',
    title: 'White Label',
    description: 'Combinação Preto + Branco com elementos gráficos (linhas tracejadas, retângulos) que reforçam o lado técnico e analítico do produto. Demonstra uso da paleta neutra.',
    tags: [
      { label: 'Preto + Branco', color: '#1B1B1C' },
      { label: 'Técnico', color: '#95A7B5' },
    ],
  },
  {
    file: '/instagram/post-6-licencas.png',
    title: 'Licenças ativas',
    description: 'Headline percentual (30,75%) em escala display sobre fundo branco. Linhas tracejadas azuis como elemento gráfico secundário — leitura limpa e focada na métrica.',
    tags: [
      { label: 'Branco + Azul', color: '#1D50DC' },
      { label: 'Percentual', color: '#3ECF8E' },
    ],
  },
  {
    file: '/instagram/post-5.png',
    title: 'Imagem com marca',
    description: 'Aplicação da marca sobre fotografia. Demonstra integração da identidade Avante em peças que usam fotografia como elemento principal.',
    tags: [
      { label: 'Imagem + marca', color: '#1D50DC' },
    ],
  },
]

/* ─── Cards ────────────────────────────────────────────────────── */

function PostCard({ post }: { post: Post }) {
  return (
    <div style={{
      background: '#fff',
      border: '1.5px solid #EDF2F7',
      borderRadius: 8,
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
    }}>
      {/* Image preview — 4:5 aspect (Instagram feed format) */}
      <div style={{
        background: '#F4F6FA',
        aspectRatio: '4 / 5',
        overflow: 'hidden',
      }}>
        <img
          src={post.file}
          alt={post.title}
          loading="lazy"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
      {/* Info */}
      <div style={{ padding: '18px 20px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: '#282E3F', margin: 0 }}>
          {post.title}
        </h3>
        <p style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: '#4A5E6E', lineHeight: 1.55, margin: 0 }}>
          {post.description}
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 2 }}>
          {post.tags.map(t => (
            <Tag key={t.label} color={t.color}>{t.label}</Tag>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ─── Page ─────────────────────────────────────────────────────── */

function InstagramPage() {
  return (
    <div style={{ padding: '48px 64px', maxWidth: 1100, margin: '0 auto', fontFamily: 'var(--font-display)' }}>
      <div style={{ marginBottom: 56 }}>
        <h1 style={{ fontSize: 36, fontWeight: 700, color: '#282E3F', lineHeight: 1.15, margin: '0 0 12px' }}>
          Instagram
        </h1>
        <p style={{ fontFamily: 'var(--font-text)', fontSize: 15, color: '#95A7B5', maxWidth: 600, lineHeight: 1.6, margin: 0 }}>
          Exemplos de aplicação da identidade visual da Avante em divulgações para o feed do Instagram (formato 4:5).
          Cada post demonstra um uso específico da marca, paleta ou tipografia em comunicação social.
        </p>
      </div>

      <Section title="Princípios de aplicação" subtitle="Como adaptar a identidade Avante para o formato social.">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
          {[
            { num: '01', title: 'Cor predominante', desc: 'Use uma cor de fundo dominante por post — preferencialmente Azul Avante, Branco ou Preto.' },
            { num: '02', title: 'Hierarquia clara', desc: 'Um único elemento de destaque por peça: número, manchete ou imagem. Sem competição visual.' },
            { num: '03', title: 'Tipografia ampla', desc: 'Neue Haas Grotesk em pesos 500 e 700. Tamanhos generosos — o feed é consumido em mobile.' },
            { num: '04', title: 'Marca discreta', desc: 'Use a marca (≡) ou wordmark como assinatura, nunca como protagonista da peça.' },
          ].map(item => (
            <div key={item.num} style={{
              background: '#fff',
              border: '1.5px solid #EDF2F7',
              borderRadius: 8,
              padding: '20px 22px',
            }}>
              <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#1D50DC', margin: '0 0 8px', letterSpacing: '0.06em' }}>
                {item.num}
              </p>
              <p style={{ fontFamily: 'var(--font-display)', fontSize: 14, fontWeight: 700, color: '#282E3F', margin: '0 0 6px' }}>
                {item.title}
              </p>
              <p style={{ fontFamily: 'var(--font-text)', fontSize: 12, color: '#95A7B5', lineHeight: 1.55, margin: 0 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Posts de referência"
        subtitle={`${POSTS.length} exemplos reais aplicando a identidade visual em comunicações de feed.`}
      >
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 20,
        }}>
          {POSTS.map(post => <PostCard key={post.file} post={post} />)}
        </div>
        <InfoBox>
          Imagens extraídas do arquivo "Novo Feed Avante" no Figma. Clique direito em qualquer post para salvar a imagem em alta resolução (2160×2700).
        </InfoBox>
      </Section>

      <Section title="Especificações do formato" subtitle="Diretrizes técnicas para criar novas peças.">
        <div style={{ background: '#fff', border: '1.5px solid #EDF2F7', borderRadius: 8, overflow: 'hidden' }}>
          {[
            { label: 'Proporção', value: '4:5 (vertical)' },
            { label: 'Resolução recomendada', value: '1080 × 1350px (mínima) · 2160 × 2700px (alta)' },
            { label: 'Formato de exportação', value: 'PNG ou JPG' },
            { label: 'Tipografia', value: 'Neue Haas Grotesk Display Pro · pesos 500, 700' },
            { label: 'Margens internas', value: '~6% da altura — manter área segura para crop do feed' },
          ].map((item, i, arr) => (
            <div key={item.label} style={{
              display: 'flex',
              alignItems: 'baseline',
              padding: '14px 20px',
              borderBottom: i < arr.length - 1 ? '1px solid #EDF2F7' : 'none',
              gap: 24,
            }}>
              <span style={{ fontFamily: 'var(--font-text)', fontSize: 11, fontWeight: 600, color: '#95A7B5', textTransform: 'uppercase', letterSpacing: '0.06em', width: 200, flexShrink: 0 }}>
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
  render: () => <InstagramPage />,
  name: 'Posts de Feed',
}
