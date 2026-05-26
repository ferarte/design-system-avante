import type { Meta, StoryObj } from '@storybook/react'
import { Logo } from '../../components/Logo'
import { useViewport, cols, pagePad } from '../_utils/useViewport'

const meta: Meta = {
  title: 'Guia de Marca/Logo',
  parameters: { layout: 'fullscreen', docs: { canvas: { sourceState: 'hidden' } } },
}
export default meta
type Story = StoryObj

/* ─── helpers ──────────────────────────────────────────────────── */

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 72 }}>
      <div style={{ marginBottom: 32, paddingBottom: 16, borderBottom: '1px solid #EDF2F7' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: '#282E3F', margin: 0 }}>{title}</h2>
        {subtitle && <p style={{ fontFamily: 'var(--font-text)', fontSize: 14, color: '#95A7B5', marginTop: 6 }}>{subtitle}</p>}
      </div>
      {children}
    </section>
  )
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontFamily: 'monospace', fontSize: 11, color: '#95A7B5', textTransform: 'uppercase', letterSpacing: '0.08em', margin: '8px 0 0' }}>
      {children}
    </p>
  )
}

function Card({ bg = '#fff', border = false, children, style }: { bg?: string; border?: boolean; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      background: bg,
      borderRadius: 8,
      padding: '28px 32px',
      border: border ? '1.5px solid #EDF2F7' : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      ...style,
    }}>
      {children}
    </div>
  )
}

function Pill({ color, label }: { color: string; label: string }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '3px 10px', borderRadius: 99,
      background: '#EDF2F7', fontFamily: 'monospace', fontSize: 11, color: '#282E3F',
    }}>
      <span style={{ width: 10, height: 10, borderRadius: '50%', background: color, flexShrink: 0 }} />
      {label}
    </span>
  )
}

/* ─── Usos incorretos ──────────────────────────────────────────── */

function WrongCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ position: 'relative', borderRadius: 8, overflow: 'hidden', border: '2px solid #F9755A' }}>
        <div style={{
          position: 'absolute', top: 8, right: 8,
          width: 22, height: 22, borderRadius: '50%',
          background: '#F9755A', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1,
        }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M2 2l6 6M8 2L2 8" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <div style={{ padding: '28px 24px', background: '#FFF5F3', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 80 }}>
          {children}
        </div>
      </div>
      <Label>{label}</Label>
    </div>
  )
}

/* ─── Story principal ──────────────────────────────────────────── */

function BrandLogoPage() {
  const v = useViewport()
  return (
    <div style={{ padding: pagePad(v), maxWidth: 960, margin: '0 auto', fontFamily: 'var(--font-display)' }}>
      {/* Header */}
      <div style={{ marginBottom: v.isMobile ? 40 : 64 }}>
        <Logo type="horizontal" variant="blue" height={v.isMobile ? 28 : 40} style={{ marginBottom: 24 }} />
        <h1 style={{ fontSize: v.isSmallMobile ? 24 : v.isMobile ? 28 : 36, fontWeight: 700, color: '#282E3F', lineHeight: 1.15, margin: '0 0 12px' }}>
          Guia de Marca
        </h1>
        <p style={{ fontFamily: 'var(--font-text)', fontSize: 16, color: '#95A7B5', maxWidth: 540, lineHeight: 1.6 }}>
          Diretrizes de uso da identidade visual da Avante — v2 2024.
          Seguir estas orientações garante consistência e reconhecimento da marca em todas as comunicações.
        </p>
      </div>

      {/* Promessa */}
      <Section title="Promessa" subtitle="Nossa declaração de posicionamento">
        <div style={{
          background: '#1D50DC', borderRadius: 12, padding: v.isMobile ? '32px 24px' : '48px 56px',
          display: 'flex', flexDirection: 'column', gap: 12,
        }}>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: v.isSmallMobile ? 22 : v.isMobile ? 26 : 32, fontWeight: 700, color: '#fff', lineHeight: 1.2, margin: 0 }}>
            Fácil de usar.
          </p>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: v.isSmallMobile ? 22 : v.isMobile ? 26 : 32, fontWeight: 700, color: 'rgba(255,255,255,0.6)', lineHeight: 1.2, margin: 0 }}>
            Ótimo pra vender.
          </p>
          <p style={{ fontFamily: 'var(--font-text)', fontSize: 15, color: 'rgba(255,255,255,0.75)', marginTop: 16, maxWidth: 440, lineHeight: 1.6 }}>
            Com produtos fáceis de usar, nossos clientes podem vender mais — e o mesmo se aplica
            aos nossos parceiros que revendem nossas soluções.
          </p>
        </div>
      </Section>

      {/* Wordmark */}
      <Section title="Logo — Wordmark" subtitle="Ativo principal da marca. Use sempre que possível.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 3), gap: 16, marginBottom: 16 }}>
          <div>
            <Card border>
              <Logo type="horizontal" variant="blue" height={36} />
            </Card>
            <Label>Azul Avante — preferencial</Label>
          </div>
          <div>
            <Card border>
              <Logo type="horizontal" variant="dark" height={36} />
            </Card>
            <Label>Preto</Label>
          </div>
          <div>
            <Card bg="#1D50DC">
              <Logo type="horizontal" variant="white" height={36} />
            </Card>
            <Label>Branco — sobre fundo escuro</Label>
          </div>
        </div>
      </Section>

      {/* Símbolo completo */}
      <Section title="Símbolo completo" subtitle="Versão compacta da marca nominativa. Legível na maioria dos tamanhos.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 4, { mobile: 2, smallMobile: 2 }), gap: 16, marginBottom: 16 }}>
          <div>
            <Card border>
              <Logo type="symbol" variant="blue" height={72} />
            </Card>
            <Label>Azul — preferencial</Label>
          </div>
          <div>
            <Card border>
              <Logo type="symbol" variant="dark" height={72} />
            </Card>
            <Label>Preto</Label>
          </div>
          <div>
            <Card bg="#1D50DC">
              <Logo type="symbol" variant="white" height={72} />
            </Card>
            <Label>Branco sobre azul</Label>
          </div>
          <div>
            <Card bg="#282E3F">
              <Logo type="symbol" variant="white" height={72} />
            </Card>
            <Label>Branco sobre escuro</Label>
          </div>
        </div>
        <div style={{ background: '#EDF2F7', borderRadius: 8, padding: '16px 20px', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ marginTop: 1, flexShrink: 0 }}>
            <circle cx="8" cy="8" r="7" stroke="#1D50DC" strokeWidth="1.5"/>
            <path d="M8 7v5" stroke="#1D50DC" strokeWidth="1.5" strokeLinecap="round"/>
            <circle cx="8" cy="4.5" r=".75" fill="#1D50DC"/>
          </svg>
          <p style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: '#4A5E6E', lineHeight: 1.5, margin: 0 }}>
            O símbolo é ideal para espaços limitados, como favicons, avatares e ícones de app.
            Não use símbolo e wordmark simultaneamente na mesma página ou capa.
          </p>
        </div>
      </Section>

      {/* Marca isolada */}
      <Section title="Marca isolada" subtitle="As três barras — use apenas quando o símbolo completo não couber.">
        <div style={{ display: 'flex', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
          {[
            { bg: '#fff', v: 'blue', border: true },
            { bg: '#EDF2F7', v: 'dark', border: false },
            { bg: '#1D50DC', v: 'white', border: false },
            { bg: '#282E3F', v: 'white', border: false },
          ].map(({ bg, v, border }) => (
            <div key={v + bg}>
              <Card bg={bg} border={border} style={{ width: 80, height: 80 }}>
                <Logo type="mark" variant={v as 'blue' | 'dark' | 'white'} height={40} />
              </Card>
            </div>
          ))}
        </div>
      </Section>

      {/* Clearspace */}
      <Section title="Espaço livre (Clearspace)" subtitle="Nunca deixe outros elementos invadirem a zona de proteção do logo.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 2), gap: 32 }}>
          <div>
            <div style={{ position: 'relative', border: '1.5px dashed #95A7B5', borderRadius: 8, padding: 32, display: 'inline-flex' }}>
              {/* Setas de clearspace */}
              <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', height: 32, display: 'flex', alignItems: 'center', gap: 2 }}>
                <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#95A7B5' }}>x</span>
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', height: 32, display: 'flex', alignItems: 'center' }}>
                <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#95A7B5' }}>x</span>
              </div>
              <div style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#95A7B5' }}>x</span>
              </div>
              <div style={{ position: 'absolute', right: 0, top: '50%', transform: 'translateY(-50%)', width: 32, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#95A7B5' }}>x</span>
              </div>
              <Logo type="horizontal" variant="blue" height={32} />
            </div>
            <Label>Wordmark — clearspace = 2× largura do bastão</Label>
          </div>
          <div style={{ fontFamily: 'var(--font-text)', fontSize: 14, color: '#4A5E6E', lineHeight: 1.7, display: 'flex', alignItems: 'center' }}>
            <div>
              <p style={{ margin: '0 0 12px', fontWeight: 600, color: '#282E3F' }}>Como calcular</p>
              <p style={{ margin: 0 }}>
                Use o dobro da largura de um bastão do símbolo como
                espaçamento mínimo em todos os quatro lados do logo.
                Nenhum elemento — texto, imagem ou borda — deve
                entrar nessa zona.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Usos incorretos */}
      <Section title="Usos incorretos" subtitle="Evite sempre estas situações para preservar a integridade da marca.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 3, { mobile: 2, smallMobile: 1 }), gap: 20 }}>
          <WrongCard label="Não deformar ou esticar">
            <Logo type="horizontal" variant="blue" height={24} style={{ transform: 'scaleX(1.4)' }} />
          </WrongCard>
          <WrongCard label="Não rotacionar">
            <Logo type="horizontal" variant="blue" height={28} style={{ transform: 'rotate(-20deg)' }} />
          </WrongCard>
          <WrongCard label="Não usar cores não aprovadas">
            <Logo type="horizontal" height={28} style={{ fill: '#FF6666' } as React.CSSProperties} />
          </WrongCard>
          <WrongCard label="Não usar sobre fundo complexo ou com baixo contraste">
            <div style={{
              background: 'linear-gradient(135deg, #7796EA, #88A9F2)',
              borderRadius: 6, padding: '12px 16px',
            }}>
              <Logo type="horizontal" variant="blue" height={24} />
            </div>
          </WrongCard>
          <WrongCard label="Não aplicar sombra ou efeitos">
            <Logo type="horizontal" variant="blue" height={28} style={{ filter: 'drop-shadow(4px 4px 8px rgba(0,0,0,0.5))' }} />
          </WrongCard>
          <WrongCard label="Não usar símbolo e wordmark juntos na mesma página">
            <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
              <Logo type="mark" variant="blue" height={28} />
              <Logo type="horizontal" variant="blue" height={20} />
            </div>
          </WrongCard>
        </div>
      </Section>

      {/* Contextos de uso */}
      <Section title="Contextos de uso" subtitle="Exemplos recomendados de aplicação.">
        <div style={{ display: 'grid', gridTemplateColumns: cols(v, 3, { mobile: 1, smallMobile: 1 }), gap: 16 }}>
          {/* Favicon */}
          <div>
            <div style={{ background: '#fff', border: '1.5px solid #EDF2F7', borderRadius: 8, padding: '28px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                {[16, 32, 48].map(s => (
                  <div key={s} style={{ background: '#fff', border: '1px solid #EDF2F7', borderRadius: 4, padding: 4, display: 'flex' }}>
                    <Logo type="mark" variant="blue" height={s} />
                  </div>
                ))}
              </div>
            </div>
            <Label>Favicon / ícone de app (16–48px) — usar a marca</Label>
          </div>

          {/* Avatar */}
          <div>
            <div style={{ background: '#fff', border: '1.5px solid #EDF2F7', borderRadius: 8, padding: '28px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
              <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                {[32, 48, 64].map(s => (
                  <div key={s} style={{ width: s, height: s, borderRadius: '50%', background: '#1D50DC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Logo type="mark" variant="white" height={Math.round(s * 0.5)} />
                  </div>
                ))}
              </div>
            </div>
            <Label>Avatares e perfil — usar símbolo sobre azul</Label>
          </div>

          {/* Header */}
          <div>
            <div style={{ background: '#fff', border: '1.5px solid #EDF2F7', borderRadius: 8, overflow: 'hidden' }}>
              <div style={{ background: '#fff', borderBottom: '1px solid #EDF2F7', padding: '12px 20px' }}>
                <Logo type="horizontal" variant="blue" height={24} />
              </div>
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[100, 75, 60].map((w) => (
                  <div key={w} style={{ height: 8, background: '#EDF2F7', borderRadius: 4, width: `${w}%` }} />
                ))}
              </div>
            </div>
            <Label>Header de sistema — usar wordmark à esquerda</Label>
          </div>
        </div>
      </Section>

      {/* Payoff */}
      <Section title="Tom de voz" subtitle="Explore a versatilidade do nome Avante — que significa «pra frente».">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          {['Avante do seu jeito.', 'Avante pra ganhar.', 'Avante juntos.', 'Pra frente. Pra mais.', 'É pra ser fácil.'].map((phrase) => (
            <div key={phrase} style={{
              padding: '10px 20px',
              border: '1.5px solid #1D50DC',
              borderRadius: 99,
              fontFamily: 'var(--font-display)',
              fontSize: 14,
              fontWeight: 600,
              color: '#1D50DC',
            }}>
              {phrase}
            </div>
          ))}
        </div>
      </Section>
    </div>
  )
}

export const Diretrizes: Story = {
  render: () => <BrandLogoPage />,
  name: 'Diretrizes do Logo',
}
