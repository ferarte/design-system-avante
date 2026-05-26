import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Modal } from '../../components/Modal'
import { Toast } from '../../components/Toast'
import { Logo } from '../../components/Logo'
import { useViewport } from '../_utils/useViewport'

const meta: Meta = {
  title: 'Páginas/Listagem de Produtos',
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj

// ─── Tokens from Avante CSS ──────────────────────────────────────────────────
const C = {
  azul: '#1D50DC',
  azulOp20: '#1D50DC20',
  azulHover: '#A5B9F1', // color-mix(in srgb, #1D50DC 40%, white)
  bg: '#f4f7f9',        // --cool-grey-bg-new
  thead: '#f6f9fc',     // --cool-grey
  rowOdd: '#EDF2F7',    // --cool-grey-bg
  rowEven: '#FFFFFF',
  dark: '#282e3f',      // --dark-purple
  grey3: '#95a7b5',     // --cool-grey-3
  grey2: '#c3d0d8',     // --cool-grey-2
  red: '#fc2d2d',       // --red-alert
  white: '#ffffff',
  text: '#282E3F',
  border: '#c3d0d8',
}

const FONT = '"Neue Haas Grotesk Display Pro", "Inter", sans-serif'

// ─── Seed data (from real Produtos.html) ─────────────────────────────────────
interface Product {
  id: number
  descricao: string
  referencia: string
  marca: string
  custo: string
  estoque: string
  estoqueNeg: boolean
  precoVenda: string
}

const PRODUCTS: Product[] = [
  { id: 1,  descricao: 'PRODUTO MERCADORIA REVENDA',        referencia: '00',             marca: 'HP',        custo: '10,40',    estoque: '11.296,170', estoqueNeg: false, precoVenda: '30,00'      },
  { id: 2,  descricao: 'PRODUTO MATERIAL USO E CONSUMO',    referencia: '',               marca: '',          custo: '150,00',   estoque: '235,000',    estoqueNeg: false, precoVenda: '555.000,00' },
  { id: 3,  descricao: 'PRODUTO + EMBALAGEM',               referencia: '3318',           marca: '',          custo: '80,00',    estoque: '345,000',    estoqueNeg: false, precoVenda: '160,00'     },
  { id: 4,  descricao: 'PRESTACAO DE SERVICOS',             referencia: 'CSOSN ICMS 102', marca: '',          custo: '5,00',     estoque: '646,000',    estoqueNeg: false, precoVenda: '10,00'      },
  { id: 5,  descricao: 'PRODUTO MATERIA PRIMA',             referencia: 'CSOSN ICMS 102', marca: '',          custo: '0,00',     estoque: '9.262,000',  estoqueNeg: false, precoVenda: '104,00'     },
  { id: 6,  descricao: 'PRODUTO EM PROCESSO',               referencia: 'CSOSN ICMS 102', marca: '',          custo: '180,84',   estoque: '-920,000',   estoqueNeg: true,  precoVenda: '8.200,00'   },
  { id: 7,  descricao: 'Prestação de serviço',              referencia: '',               marca: '',          custo: '0,00',     estoque: '10.000,000', estoqueNeg: false, precoVenda: '10,00'      },
  { id: 8,  descricao: 'PRODUTO ACABADO',                   referencia: 'Campo referencia', marca: 'COCA COLA', custo: '46,572', estoque: '-187,842',   estoqueNeg: true,  precoVenda: '99,50'      },
  { id: 9,  descricao: 'PRODUTO COM GRADE',                 referencia: 'REFERENCIA',     marca: '',          custo: '46,57',    estoque: '-4,000',     estoqueNeg: true,  precoVenda: '30,00'      },
  { id: 10, descricao: 'PRODUTO + SUBPRODUTO',              referencia: 'CSOSN ICMS 102', marca: '',          custo: '2.315,00', estoque: '809,000',    estoqueNeg: false, precoVenda: '2.500,00'   },
  { id: 11, descricao: 'Shorts',                            referencia: '',               marca: '',          custo: '0,00',     estoque: '658,000',    estoqueNeg: false, precoVenda: '50,00'      },
  { id: 12, descricao: 'PRODUTO MATERIAL DE USO E CONSUMO', referencia: 'CSOSN ICMS 102', marca: '',          custo: '50,879',   estoque: '10.000,000', estoqueNeg: false, precoVenda: '101,758'    },
]

// ─── Icons ────────────────────────────────────────────────────────────────────
function IconEdit() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <path d="M10 1.5l2.5 2.5-7.5 7.5-3 .5.5-3 7.5-7.5z" stroke={C.azul} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function IconDuplicate() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <rect x="4" y="4" width="8" height="8" rx="1.5" stroke={C.azul} strokeWidth="1.2" />
      <path d="M2 10V2.5A.5.5 0 0 1 2.5 2H10" stroke={C.azul} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}
function IconHistory() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
      <circle cx="7" cy="7" r="5.5" stroke={C.azul} strokeWidth="1.2" />
      <path d="M7 4v3.5l2 1.5" stroke={C.azul} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function IconProduct() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect x="4" y="10" width="20" height="14" rx="2" stroke={C.azul} strokeWidth="1.3" />
      <path d="M9 10V8a5 5 0 0 1 10 0v2" stroke={C.azul} strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

// ─── Table filter input in th ──────────────────────────────────────────────────
function ThFilter({ placeholder, width, align = 'left' }: { placeholder: string; width?: number | string; align?: 'left' | 'center' | 'right' }) {
  const [val, setVal] = useState('')
  return (
    <th style={{
      padding: '6px 8px',
      width: width ?? 'auto',
      textAlign: align,
      background: C.thead,
      fontFamily: FONT,
      fontWeight: 600,
      fontSize: 11,
      color: C.dark,
      verticalAlign: 'middle',
      userSelect: 'none',
    }}>
      <input
        value={val}
        onChange={e => setVal(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%',
          border: 'none',
          background: 'transparent',
          outline: 'none',
          fontFamily: FONT,
          fontSize: 11,
          fontWeight: 600,
          color: C.dark,
          textAlign: align,
          cursor: 'text',
        }}
      />
    </th>
  )
}

// ─── Icon action button ────────────────────────────────────────────────────────
function ActionBtn({ title, onClick, children }: { title: string; onClick?: () => void; children: React.ReactNode }) {
  const [hov, setHov] = useState(false)
  return (
    <button
      title={title}
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        width: 32,
        height: 32,
        border: 'none',
        borderRadius: 6,
        background: hov ? C.azulOp20 : 'transparent',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'background 120ms',
        padding: 0,
      }}
    >
      {children}
    </button>
  )
}

// ─── Accordion filter panel ───────────────────────────────────────────────────
function FilterAccordion({ onConsultar }: { onConsultar: () => void }) {
  const [open, setOpen] = useState(true)
  const [secao, setSecao] = useState('')
  const [grupo, setGrupo] = useState('')
  const [marca, setMarca] = useState('')
  const [tipoItem, setTipoItem] = useState('')
  const [codBarras, setCodBarras] = useState('')

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontFamily: FONT,
    fontSize: 11,
    fontWeight: 600,
    color: C.grey3,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  }
  const inputStyle: React.CSSProperties = {
    width: '100%',
    height: 40,
    border: `1px solid ${C.border}`,
    borderRadius: 6,
    padding: '0 10px',
    fontFamily: FONT,
    fontSize: 12,
    color: C.dark,
    background: C.white,
    outline: 'none',
    boxSizing: 'border-box',
  }
  const selectStyle: React.CSSProperties = { ...inputStyle, appearance: 'none', cursor: 'pointer' }

  return (
    <div style={{ marginBottom: 16, border: `1px solid ${C.border}`, borderRadius: 8, background: C.white, overflow: 'hidden' }}>
      {/* Header */}
      <div
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '10px 16px',
          cursor: 'pointer',
          background: open ? C.azulOp20 : C.white,
          borderBottom: open ? `1px solid ${C.border}` : 'none',
          fontFamily: FONT,
          fontSize: 13,
          fontWeight: 600,
          color: C.dark,
          userSelect: 'none',
          transition: 'background 150ms',
        }}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ transform: open ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 200ms' }}>
          <path d="M2 4l4 4 4-4" stroke={C.dark} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Filtros
      </div>

      {open && (
        <>
          <div style={{ padding: '16px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px 16px' }}>
            <div>
              <label style={labelStyle}>Seção</label>
              <select style={selectStyle} value={secao} onChange={e => setSecao(e.target.value)}>
                <option value=""> </option>
                <option>1 - SECAO</option>
                <option>2 - CARTUCHO</option>
                <option>26 - CELULAR</option>
                <option>27 - BEBIDAS</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Grupo</label>
              <select style={selectStyle} value={grupo} onChange={e => setGrupo(e.target.value)}>
                <option value=""> </option>
                <option>1 - GRUPO PADRAO</option>
                <option>2 - PRODUTO PRODUCAO</option>
                <option>3 - Bebidas</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Marca</label>
              <select style={selectStyle} value={marca} onChange={e => setMarca(e.target.value)}>
                <option value=""> </option>
                <option>APPLE</option>
                <option>COCA COLA</option>
                <option>HP</option>
                <option>KINGSTON</option>
                <option>MARCA PADRAO</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Tipo Item</label>
              <select style={selectStyle} value={tipoItem} onChange={e => setTipoItem(e.target.value)}>
                <option value=""> </option>
                <option value="00">00 - Mercadoria para Revenda</option>
                <option value="01">01 - Matéria Prima</option>
                <option value="09">09 - Serviços</option>
                <option value="99">99 - Outras</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Código de Barras</label>
              <input
                type="text"
                style={inputStyle}
                value={codBarras}
                onChange={e => setCodBarras(e.target.value)}
                placeholder=""
              />
            </div>
            <div>
              <label style={labelStyle}>Tipo Custo</label>
              <select style={selectStyle}>
                <option>Último Custo</option>
                <option>Custo Médio</option>
              </select>
            </div>
          </div>

          {/* Footer */}
          <div style={{
            padding: '10px 16px',
            background: '#f9fafb',
            borderTop: `1px solid ${C.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}>
            <span style={{ fontFamily: FONT, fontSize: 12, color: C.grey3 }}>
              Filtre a exibição dos dados da forma que preferir!
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                onClick={() => { setSecao(''); setGrupo(''); setMarca(''); setTipoItem(''); setCodBarras('') }}
                style={{
                  height: 40,
                  padding: '0 20px',
                  border: `1.5px solid ${C.border}`,
                  borderRadius: 6,
                  background: C.white,
                  fontFamily: FONT,
                  fontSize: 12,
                  fontWeight: 600,
                  color: C.dark,
                  cursor: 'pointer',
                }}
              >
                Limpar Filtros
              </button>
              <button
                onClick={onConsultar}
                style={{
                  height: 40,
                  padding: '0 24px',
                  border: 'none',
                  borderRadius: 6,
                  background: C.azul,
                  fontFamily: FONT,
                  fontSize: 12,
                  fontWeight: 600,
                  color: C.white,
                  cursor: 'pointer',
                }}
              >
                Consultar
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

// ─── Main screen ─────────────────────────────────────────────────────────────
function ProductListScreen() {
  const v = useViewport()
  const [products, setProducts] = useState<Product[]>(PRODUCTS)
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [toastVariant, setToastVariant] = useState<'success' | 'error'>('success')
  const [currentPage, setCurrentPage] = useState(1)

  const rowsPerPage = 10
  const totalPages = Math.ceil(products.length / rowsPerPage)
  const pageRows = products.slice((currentPage - 1) * rowsPerPage, currentPage * rowsPerPage)

  const handleDelete = () => {
    if (!deleteTarget) return
    setProducts(ps => ps.filter(p => p.id !== deleteTarget.id))
    setToastMsg(`"${deleteTarget.descricao}" foi removido.`)
    setToastVariant('success')
    setDeleteTarget(null)
  }

  // ── td styles ──────────────────────────────────────────────────────────────
  const td = (align: 'left' | 'center' | 'right' = 'left', width?: number | string): React.CSSProperties => ({
    padding: '6px 10px',
    textAlign: align,
    fontFamily: FONT,
    fontSize: 12,
    fontWeight: 500,
    lineHeight: '13px',
    color: C.dark,
    width,
    verticalAlign: 'middle',
  })

  const tdFirst: React.CSSProperties = { borderRadius: '10px 0 0 10px' }
  const tdLast: React.CSSProperties = { borderRadius: '0 10px 10px 0' }
  const tdAction: React.CSSProperties = { ...td('center', 60), whiteSpace: 'nowrap' }

  return (
    <div style={{ minHeight: '100vh', background: C.bg, fontFamily: FONT }}>

      {/* ── Topbar ─────────────────────────────────────────────────────────── */}
      <header style={{
        background: C.white,
        borderBottom: `1px solid ${C.border}`,
        height: 56,
        display: 'flex',
        alignItems: 'center',
        padding: v.isMobile ? '0 12px' : '0 24px',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 20,
        boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
      }}>
        <Logo variant="blue" height={24} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: C.azul, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: FONT, fontSize: 11, fontWeight: 700, color: C.white,
          }}>AE</div>
          {!v.isSmallMobile && (
            <span style={{ fontFamily: FONT, fontSize: 12, fontWeight: 500, color: C.dark, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: v.isMobile ? 140 : 'none' }}>
              AVANTE EMPRESAS LTDA
            </span>
          )}
        </div>
      </header>

      {/* ── Main content ───────────────────────────────────────────────────── */}
      <main style={{ padding: v.isMobile ? '16px 12px' : '24px 32px', maxWidth: 1300, margin: '0 auto' }}>

        {/* Page header — cabecario-v2-01 */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingBottom: 24,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <IconProduct />
            <div>
              <div style={{ fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dark, lineHeight: 1 }}>
                Produtos
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button style={{
              height: 40, padding: '0 20px', borderRadius: 6,
              border: `1.5px solid ${C.border}`,
              background: C.white, fontFamily: FONT, fontSize: 12, fontWeight: 600,
              color: C.dark, cursor: 'pointer',
            }}>
              Sair
            </button>
            <button style={{
              height: 40, padding: '0 24px', borderRadius: 6,
              border: 'none',
              background: C.azul, fontFamily: FONT, fontSize: 12, fontWeight: 600,
              color: C.white, cursor: 'pointer',
            }}>
              Novo
            </button>
          </div>
        </div>

        {/* Filter accordion */}
        <FilterAccordion onConsultar={() => {
          setToastMsg('Consulta realizada com sucesso.')
          setToastVariant('success')
        }} />

        {/* Card with table — cardv2 */}
        <div style={{
          background: C.white,
          borderRadius: 5,
          boxShadow: '0 1px 3px 0 rgba(0,0,0,0.2), 0 1px 1px 0 rgba(0,0,0,0.14), 0 2px 1px -1px rgba(0,0,0,0.12)',
          padding: '16px 16px 40px 16px',
          boxSizing: 'border-box',
        }}>

          {/* Table header toolbar */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 8, gap: 8 }}>
            <button style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              height: 32, padding: '0 14px', border: `1px solid ${C.border}`,
              borderRadius: 5, background: C.white, fontFamily: FONT,
              fontSize: 11, fontWeight: 600, color: C.dark, cursor: 'pointer',
            }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="1" y="3" width="12" height="9" rx="1" stroke={C.dark} strokeWidth="1.1" />
                <path d="M4 1v4M7 1v4M10 1v4" stroke={C.dark} strokeWidth="1.1" strokeLinecap="round" />
              </svg>
              Relatório
            </button>
          </div>

          {/* datatablev2-01 */}
          <div style={{ overflowX: 'auto' }}>
            <table style={{
              width: '100%',
              borderCollapse: 'separate',
              borderSpacing: '0 8px',
              tableLayout: 'fixed',
            }}>
              {/* Thead with inline filter inputs */}
              <thead>
                <tr style={{ background: C.thead }}>
                  {/* Código */}
                  <th style={{
                    width: 60, padding: '6px 8px', textAlign: 'center',
                    background: C.thead, fontFamily: FONT, fontSize: 11, fontWeight: 600, color: C.dark,
                    borderRadius: '10px 0 0 10px',
                  }}>
                    <input placeholder="Código" style={{ width: '100%', border: 'none', background: 'transparent', outline: 'none', fontFamily: FONT, fontSize: 11, fontWeight: 600, color: C.dark, textAlign: 'center' }} />
                  </th>
                  <ThFilter placeholder="Descrição"   width={275} />
                  <ThFilter placeholder="Referência"  width={200} />
                  <ThFilter placeholder="Marca"       width={80}  />
                  <ThFilter placeholder="Custo"       width={60}  align="right" />
                  <ThFilter placeholder="Estoque"     width={70}  align="right" />
                  <ThFilter placeholder="Preço venda" width={90}  align="right" />
                  <th style={{ width: 60, background: C.thead, fontFamily: FONT, fontSize: 11, fontWeight: 600, color: C.dark, textAlign: 'center', padding: '6px 8px' }}>Editar</th>
                  <th style={{ width: 60, background: C.thead, fontFamily: FONT, fontSize: 11, fontWeight: 600, color: C.dark, textAlign: 'center', padding: '6px 8px' }}>Duplicar</th>
                  <th style={{ width: 60, background: C.thead, fontFamily: FONT, fontSize: 11, fontWeight: 600, color: C.dark, textAlign: 'center', padding: '6px 8px', borderRadius: '0 10px 10px 0' }}>Histórico</th>
                </tr>
              </thead>

              <tbody>
                {pageRows.map((p, i) => {
                  const isOdd = i % 2 !== 0
                  const rowBg = isOdd ? C.rowOdd : C.rowEven

                  return (
                    <tr
                      key={p.id}
                      style={{ background: rowBg, cursor: 'default' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = C.azulHover; (e.currentTarget as HTMLElement).style.color = '#000' }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = rowBg; (e.currentTarget as HTMLElement).style.color = '' }}
                    >
                      <td style={{ ...td('center', 60), ...tdFirst }}>{p.id}</td>
                      <td style={td('left', 275)}>{p.descricao}</td>
                      <td style={td('left', 200)}>{p.referencia}</td>
                      <td style={td('left', 80)}>{p.marca}</td>
                      <td style={td('right', 60)}>{p.custo}</td>
                      <td style={{ ...td('right', 70), color: p.estoqueNeg ? C.red : C.dark }}>
                        {p.estoque}
                      </td>
                      <td style={td('right', 90)}>{p.precoVenda}</td>
                      <td style={tdAction}>
                        <ActionBtn title="Editar" onClick={() => { setToastMsg(`Editando "${p.descricao}"`); setToastVariant('success') }}>
                          <IconEdit />
                        </ActionBtn>
                      </td>
                      <td style={tdAction}>
                        <ActionBtn title="Duplicar" onClick={() => { setToastMsg(`Produto "${p.descricao}" duplicado.`); setToastVariant('success') }}>
                          <IconDuplicate />
                        </ActionBtn>
                      </td>
                      <td style={{ ...tdAction, ...tdLast }}>
                        <ActionBtn title="Histórico" onClick={() => { setToastMsg(`Histórico de "${p.descricao}"`); setToastVariant('success') }}>
                          <IconHistory />
                        </ActionBtn>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Paginator */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 16,
            paddingTop: 12,
            borderTop: `1px solid ${C.grey2}`,
          }}>
            <span style={{ fontFamily: FONT, fontSize: 12, color: C.grey3 }}>
              {products.length} produto{products.length !== 1 ? 's' : ''} encontrado{products.length !== 1 ? 's' : ''}
            </span>
            <div style={{ display: 'inline-flex', gap: 4, height: 35, alignItems: 'center' }}>
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                style={{
                  width: 35, height: 35, border: `1px solid ${C.border}`,
                  borderRadius: 5, background: C.white, fontFamily: FONT,
                  fontSize: 12, fontWeight: 600, cursor: currentPage === 1 ? 'default' : 'pointer',
                  color: C.grey3, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: currentPage === 1 ? 0.4 : 1,
                }}
              >
                ‹
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  style={{
                    width: 35, height: 35, border: 'none',
                    borderRadius: 5,
                    background: page === currentPage ? C.azul : 'transparent',
                    color: page === currentPage ? C.white : C.dark,
                    fontFamily: FONT, fontSize: 12, fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                style={{
                  width: 35, height: 35, border: `1px solid ${C.border}`,
                  borderRadius: 5, background: C.white, fontFamily: FONT,
                  fontSize: 12, fontWeight: 600, cursor: currentPage === totalPages ? 'default' : 'pointer',
                  color: C.grey3, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: currentPage === totalPages ? 0.4 : 1,
                }}
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Delete modal */}
      <Modal
        open={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        variant="error"
        title="Excluir produto?"
        footer={
          <>
            <button
              onClick={() => setDeleteTarget(null)}
              style={{ height: 40, padding: '0 20px', borderRadius: 6, border: `1.5px solid ${C.border}`, background: C.white, fontFamily: FONT, fontSize: 12, fontWeight: 600, color: C.dark, cursor: 'pointer' }}
            >
              Cancelar
            </button>
            <button
              onClick={handleDelete}
              style={{ height: 40, padding: '0 20px', borderRadius: 6, border: 'none', background: '#fc2d2d', fontFamily: FONT, fontSize: 12, fontWeight: 600, color: C.white, cursor: 'pointer' }}
            >
              Excluir
            </button>
          </>
        }
      >
        <span>
          Você está prestes a excluir <strong>"{deleteTarget?.descricao}"</strong>. Esta ação não pode ser desfeita.
        </span>
      </Modal>

      <Toast
        open={!!toastMsg}
        onClose={() => setToastMsg(null)}
        variant={toastVariant}
        description={toastMsg ?? ''}
        duration={3500}
      />
    </div>
  )
}

export const Default: Story = {
  render: () => <ProductListScreen />,
  name: 'Listagem de Produtos',
}
