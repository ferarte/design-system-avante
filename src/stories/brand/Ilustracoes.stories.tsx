import type { Meta, StoryObj } from '@storybook/react'
import { useViewport, pagePad } from '../_utils/useViewport'

const meta: Meta = {
  title: 'Guia de Marca/Ilustrações',
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj

const FONT = '"Neue Haas Grotesk Display Pro", "Inter", sans-serif'

const PRODUTOS = [
  {
    name: 'Avante Web',
    color: '#1D50DC',
    textColor: '#fff',
    file: '/ilustracao-avante-web.svg',
    desc: 'ERP completo para gestão empresarial',
  },
  {
    name: 'Avante Agenda',
    color: '#1B1B1C',
    textColor: '#fff',
    file: '/ilustracao-avante-agenda.svg',
    desc: 'Agendamento de serviços e compromissos',
  },
  {
    name: 'Avante Agro',
    color: '#149156',
    textColor: '#fff',
    file: '/ilustracao-avante-agro.svg',
    desc: 'Gestão para o agronegócio',
  },
  {
    name: 'Avante Clínicas',
    color: '#00B0F8',
    textColor: '#fff',
    file: '/ilustracao-avante-clinicas.svg',
    desc: 'Gestão de clínicas e consultórios',
  },
  {
    name: 'Avante Food',
    color: '#FF6666',
    textColor: '#fff',
    file: '/ilustracao-avante-food.svg',
    desc: 'Gestão para bares e restaurantes',
  },
  {
    name: 'Avante Pet',
    color: '#FFD45C',
    textColor: '#282e3f',
    file: '/ilustracao-avante-pet.svg',
    desc: 'Gestão para pet shops e clínicas veterinárias',
  },
  {
    name: 'Avante Salões',
    color: '#FF7896',
    textColor: '#fff',
    file: '/ilustracao-avante-saloes.svg',
    desc: 'Gestão para salões de beleza e estética',
    cardMaxWidth: 240,
    detailMaxWidth: 340,
  },
  {
    name: 'Avante Shop',
    color: '#865DFB',
    textColor: '#fff',
    file: '/ilustracao-avante-shop.svg',
    desc: 'E-commerce e loja virtual',
    cardMaxWidth: 240,
    detailMaxWidth: 340,
  },
]

function IlustracaoCard({ name, color, file, desc, cardMaxWidth }: typeof PRODUTOS[0] & { cardMaxWidth?: number }) {
  return (
    <div style={{
      borderRadius: 16,
      overflow: 'hidden',
      boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
      display: 'flex',
      flexDirection: 'column',
      background: '#fff',
    }}>
      {/* Preview area */}
      <div style={{
        background: color,
        padding: '32px 24px 0',
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'center',
        minHeight: 220,
        position: 'relative',
        overflow: 'hidden',
      }}>
        <img
          src={file}
          alt={name}
          style={{
            width: '100%',
            maxWidth: cardMaxWidth ?? 340,
            display: 'block',
            filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.18))',
          }}
        />
      </div>

      {/* Info */}
      <div style={{ padding: '20px 24px 24px', background: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <span style={{
            width: 10, height: 10, borderRadius: '50%',
            background: color, flexShrink: 0,
            boxShadow: `0 0 0 3px ${color}28`,
          }} />
          <span style={{
            fontFamily: FONT, fontSize: 15, fontWeight: 700,
            color: '#282e3f',
          }}>
            {name}
          </span>
        </div>
        <p style={{
          fontFamily: FONT, fontSize: 12, fontWeight: 400,
          color: '#95a7b5', margin: 0, lineHeight: 1.5,
        }}>
          {desc}
        </p>
      </div>
    </div>
  )
}

function IlustracoesPage() {
  const v = useViewport()
  return (
    <div style={{ minHeight: '100vh', background: '#f4f7f9', fontFamily: FONT, padding: pagePad(v) }}>
      {/* Header */}
      <div style={{ marginBottom: 40, maxWidth: 680 }}>
        <h1 style={{
          fontFamily: FONT, fontSize: v.isSmallMobile ? 24 : v.isMobile ? 26 : 32, fontWeight: 700,
          color: '#282e3f', margin: '0 0 12px',
        }}>
          Ilustrações dos Produtos
        </h1>
        <p style={{
          fontFamily: FONT, fontSize: 15, fontWeight: 400,
          color: '#95a7b5', margin: 0, lineHeight: 1.6,
        }}>
          Cada produto Avante possui uma ilustração única que representa a interface e o universo visual da solução.
          Utilize-as em telas de login, materiais de marketing e apresentações institucionais.
        </p>
      </div>

      {/* Usage guidelines */}
      <div style={{
        background: '#EDF2F7',
        borderRadius: 8,
        padding: '16px 20px',
        marginBottom: 40,
        display: 'flex',
        gap: 10,
        alignItems: 'flex-start',
      }}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ marginTop: 3, flexShrink: 0 }}>
          <circle cx="8" cy="8" r="7" stroke="#1D50DC" strokeWidth="1.5"/>
          <path d="M8 7v5" stroke="#1D50DC" strokeWidth="1.5" strokeLinecap="round"/>
          <circle cx="8" cy="4.5" r=".75" fill="#1D50DC"/>
        </svg>
        <div>
        <p style={{
          fontFamily: FONT, fontSize: 13, fontWeight: 600,
          color: '#282E3F', margin: '0 0 6px',
        }}>
          Diretrizes de uso
        </p>
        <ul style={{ margin: 0, padding: '0 0 0 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          {[
            'Use sempre sobre o fundo da cor primária do produto correspondente.',
            'Mantenha a proporção original — nunca distorça a ilustração.',
            'Não sobreponha textos ou elementos sobre as ilustrações.',
            'Use com drop-shadow suave para destacar em fundos coloridos.',
          ].map((item, i) => (
            <li key={i} style={{ fontFamily: FONT, fontSize: 12, color: '#4e4f51', lineHeight: 1.6 }}>
              {item}
            </li>
          ))}
        </ul>
        </div>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: 24,
      }}>
        {PRODUTOS.map(p => (
          <IlustracaoCard key={p.name} {...p} />
        ))}
      </div>

      {/* Individual view section */}
      <h2 style={{
        fontFamily: FONT, fontSize: 22, fontWeight: 700,
        color: '#282e3f', margin: '64px 0 24px',
      }}>
        Visualização individual
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
        {PRODUTOS.map(p => (
          <div key={p.name} style={{
            background: p.color,
            borderRadius: 20,
            padding: v.isMobile ? '32px 24px' : '56px 48px',
            display: 'flex',
            flexDirection: v.isMobile ? 'column' : 'row',
            alignItems: v.isMobile ? 'flex-start' : 'center',
            gap: v.isMobile ? 24 : 56,
            overflow: 'hidden',
            position: 'relative',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          }}>
            {/* Text */}
            <div style={{ flexShrink: 0, maxWidth: 240, position: 'relative', zIndex: 1 }}>
              <div style={{
                fontFamily: FONT, fontSize: 11, fontWeight: 700,
                color: 'rgba(255,255,255,0.6)',
                textTransform: 'uppercase', letterSpacing: '0.08em',
                marginBottom: 8,
              }}>
                Ilustração
              </div>
              <h3 style={{
                fontFamily: FONT, fontSize: 28, fontWeight: 700,
                color: '#fff', margin: '0 0 12px', lineHeight: 1.1,
              }}>
                {p.name}
              </h3>
              <p style={{
                fontFamily: FONT, fontSize: 14, fontWeight: 400,
                color: 'rgba(255,255,255,0.75)', margin: 0, lineHeight: 1.6,
              }}>
                {p.desc}
              </p>
            </div>

            {/* Illustration */}
            <div style={{ flex: 1, display: 'flex', justifyContent: v.isMobile ? 'center' : 'flex-end', position: 'relative', zIndex: 1, width: '100%' }}>
              <img
                src={p.file}
                alt={p.name}
                style={{
                  width: '100%',
                  maxWidth: p.detailMaxWidth ?? 480,
                  filter: 'drop-shadow(0 16px 40px rgba(0,0,0,0.22))',
                  borderRadius: 10,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export const Default: Story = {
  render: () => <IlustracoesPage />,
  name: 'Ilustrações dos Produtos',
}
