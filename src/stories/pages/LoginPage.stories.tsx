import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Toast } from '../../components/Toast'
import { Logo } from '../../components/Logo'
import { useViewport } from '../_utils/useViewport'

const meta: Meta = {
  title: 'Páginas/Login',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { story: 'Tela de login do sistema Avante Web.' } },
  },
}

export default meta
type Story = StoryObj

// ─── Design tokens ────────────────────────────────────────────────────────────
const AZUL   = '#1D50DC'
const DARK   = '#282e3f'
const GREY4  = '#4e4f51'   // --cool-grey-4
const GREY3  = '#a3a3a3'
const FONT   = '"Neue Haas Grotesk Display Pro", "Inter", sans-serif'
const WHITE  = '#ffffff'

// ─── Floating-label input (72px, border-radius 10, fiel ao original) ──────────
interface FloatingInputProps {
  label: string
  type?: string
  placeholder?: string
  value: string
  onChange: (v: string) => void
  error?: string
  suffix?: React.ReactNode
}

function FloatingInput({ label, type = 'text', placeholder, value, onChange, error, suffix }: FloatingInputProps) {
  const [focused, setFocused] = useState(false)
  const floating = focused || value.length > 0

  return (
    <div style={{ position: 'relative', marginBottom: 16 }}>
      {/* The tall input */}
      <div style={{ position: 'relative' }}>
        <input
          type={type}
          value={value}
          placeholder={focused ? placeholder : ''}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoComplete={type === 'password' ? 'current-password' : 'email'}
          style={{
            width: '100%',
            height: 72,
            border: `1px solid ${error ? '#fc2d2d' : focused ? AZUL : GREY3}`,
            borderRadius: 10,
            padding: '24px 20px 0',
            fontFamily: FONT,
            fontSize: 15,
            fontWeight: 500,
            color: '#000',
            background: 'transparent',
            outline: 'none',
            boxSizing: 'border-box',
            paddingRight: suffix ? 48 : 20,
            transition: 'border-color .3s',
          }}
        />
        {/* Floating label */}
        <label style={{
          position: 'absolute',
          left: 20,
          top: floating ? 10 : 26,
          fontSize: floating ? 12 : 15,
          fontWeight: floating ? 400 : 400,
          color: error ? '#fc2d2d' : focused ? AZUL : '#000',
          fontFamily: FONT,
          pointerEvents: 'none',
          transition: 'top .2s, font-size .2s, color .2s',
        }}>
          {label}
        </label>
        {/* Suffix (eye icon) */}
        {suffix && (
          <div style={{
            position: 'absolute',
            right: 16,
            top: '50%',
            transform: 'translateY(-50%)',
            display: 'flex',
            alignItems: 'center',
          }}>
            {suffix}
          </div>
        )}
      </div>
      {error && (
        <span style={{ display: 'block', marginTop: 4, fontSize: 11, color: '#fc2d2d', fontFamily: FONT, paddingLeft: 4 }}>
          {error}
        </span>
      )}
    </div>
  )
}

// ─── Eye icon ─────────────────────────────────────────────────────────────────
function EyeIcon({ visible }: { visible: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      {visible ? (
        <>
          <path d="M1 9s3-6 8-6 8 6 8 6-3 6-8 6-8-6-8-6z" stroke={GREY3} strokeWidth="1.3" />
          <circle cx="9" cy="9" r="2.5" stroke={GREY3} strokeWidth="1.3" />
          <path d="M2 2l14 14" stroke={GREY3} strokeWidth="1.3" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M1 9s3-6 8-6 8 6 8 6-3 6-8 6-8-6-8-6z" stroke={GREY3} strokeWidth="1.3" />
          <circle cx="9" cy="9" r="2.5" stroke={GREY3} strokeWidth="1.3" />
        </>
      )}
    </svg>
  )
}

// ─── Decorative right panel ───────────────────────────────────────────────────
function RightPanel() {
  return (
    <div style={{
      flex: 1,
      minHeight: '100vh',
      background: AZUL,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <img
        src="/ilustracao-avante-web.svg"
        alt="Avante Web"
        style={{
          position: 'absolute',
          top: '50%',
          right: '-8%',
          transform: 'translateY(-50%)',
          width: '92%',
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      />
    </div>
  )
}

// ─── Main login screen ────────────────────────────────────────────────────────
function LoginScreen() {
  const v = useViewport()
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd]   = useState(false)
  const [loading, setLoading]   = useState(false)
  const [toastOpen, setToastOpen] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const validate = () => {
    const e: typeof errors = {}
    if (!email) e.email = 'E-mail é obrigatório.'
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Informe um e-mail válido.'
    if (!password) e.password = 'Senha é obrigatória.'
    else if (password.length < 6) e.password = 'A senha deve ter ao menos 6 caracteres.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setToastOpen(true) }, 1800)
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: FONT }}>

      {/* ── Left panel (form) ────────────────────────────────────────────── */}
      <div style={{
        flex: 1,
        minHeight: '100vh',
        background: WHITE,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 48,
          width: '100%',
          maxWidth: 360,
          padding: '0 20px',
        }}>

          {/* Logo */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Logo variant="dark" height={24} />
          </div>

          {/* Heading */}
          <div style={{ textAlign: 'center' }}>
            <h1 style={{
              fontFamily: FONT,
              fontSize: 28,
              fontWeight: 700,
              color: '#000',
              margin: 0,
              lineHeight: 1.25,
              marginBottom: 12,
            }}>
              Bem-vindo ao Avante Web
            </h1>
            <p style={{
              fontFamily: FONT,
              fontSize: 18,
              fontWeight: 400,
              color: GREY4,
              margin: 0,
              lineHeight: 1.5,
            }}>
              Tão fácil de mexer<br />
              que é pra todo mundo.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate style={{ width: '100%' }}>
            <FloatingInput
              label="E-mail"
              type="email"
              placeholder="seu@email.com.br"
              value={email}
              onChange={v => { setEmail(v); setErrors(p => ({ ...p, email: undefined })) }}
              error={errors.email}
            />
            <FloatingInput
              label="Senha"
              type={showPwd ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={v => { setPassword(v); setErrors(p => ({ ...p, password: undefined })) }}
              error={errors.password}
              suffix={
                <button
                  type="button"
                  onClick={() => setShowPwd(v => !v)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}
                  aria-label={showPwd ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  <EyeIcon visible={showPwd} />
                </button>
              }
            />

            {/* Terms */}
            <p style={{
              fontFamily: FONT,
              fontSize: 12,
              fontWeight: 500,
              color: '#000',
              textAlign: 'center',
              lineHeight: 1.5,
              padding: '0 24px',
              margin: '0 0 20px',
            }}>
              Ao continuar, você concorda com os{' '}
              <button type="button" style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: FONT, fontSize: 12, fontWeight: 600, color: AZUL, padding: 0, textDecoration: 'underline' }}>
                Termos de Serviço
              </button>{' '}
              e Política de Privacidade da Avante
            </p>

            {/* Entrar button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%',
                height: 47,
                background: loading ? '#6b8fe8' : AZUL,
                border: 'none',
                borderRadius: 8,
                fontFamily: FONT,
                fontSize: 15,
                fontWeight: 600,
                color: WHITE,
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                transition: 'background .2s',
              }}
            >
              {loading ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ animation: 'spin 1s linear infinite' }}>
                    <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
                    <path d="M8 2a6 6 0 0 1 6 6" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                  Entrando…
                </>
              ) : 'Entrar'}
            </button>

            {/* Spinner keyframes inline */}
            <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
          </form>

          {/* Esqueci minha senha */}
          <button
            type="button"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: FONT,
              fontSize: 13,
              fontWeight: 400,
              color: '#000',
              padding: 0,
              marginTop: -32,
              textDecoration: 'none',
            }}
          >
            Esqueci minha senha
          </button>
        </div>
      </div>

      {/* ── Right panel (blue, decorative) ──────────────────────────────── */}
      {!v.isMobile && <RightPanel />}

      <Toast
        open={toastOpen}
        onClose={() => setToastOpen(false)}
        variant="success"
        title="Login realizado"
        description="Você foi autenticado com sucesso."
        duration={4000}
      />
    </div>
  )
}

export const Default: Story = {
  render: () => <LoginScreen />,
  name: 'Login',
}
