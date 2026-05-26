import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Button } from '../../components/Button'
import { Input } from '../../components/Input'
import { Select } from '../../components/Select'
import { Checkbox } from '../../components/Checkbox'
import { Tabs } from '../../components/Tabs'
import { Modal } from '../../components/Modal'
import { Toast } from '../../components/Toast'
import { Badge } from '../../components/Badge'
import { Logo } from '../../components/Logo'
import { useViewport } from '../_utils/useViewport'

const meta: Meta = {
  title: 'Páginas/Cadastro de Produto',
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj

const ChevronIcon = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
    <path d="M5 2l5 5-5 5" stroke="var(--color-neutral-300)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

function ProductFormScreen() {
  const v = useViewport()
  const twoCol = v.isMobile ? '1fr' : '1fr 1fr'
  const [nome, setNome] = useState('')
  const [sku, setSku] = useState('')
  const [preco, setPreco] = useState('')
  const [precoPromo, setPrecoPromo] = useState('')
  const [estoque, setEstoque] = useState('')
  const [estoqueMin, setEstoqueMin] = useState('')
  const [categoria, setCategoria] = useState('')
  const [status, setStatus] = useState('active')
  const [trackStock, setTrackStock] = useState(true)
  const [destaque, setDestaque] = useState(false)
  const [cancelModal, setCancelModal] = useState(false)
  const [saved, setSaved] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!nome.trim()) e.nome = 'Nome do produto é obrigatório.'
    if (!categoria) e.categoria = 'Selecione uma categoria.'
    if (!preco) e.preco = 'Preço é obrigatório.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSaved(true)
    }, 1500)
  }

  const infoTab = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: v.isMobile ? '1fr' : '1fr auto', gap: 16 }}>
        <Input
          label="Nome do produto"
          placeholder="Ex: Camiseta Básica Algodão"
          value={nome}
          onChange={(e) => { setNome(e.target.value); setErrors((p) => ({ ...p, nome: undefined })) }}
          error={errors.nome}
        />
        <Input
          label="SKU"
          placeholder="CAM-001"
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          hint="Código interno do produto."
          style={{ width: 140 }}
        />
      </div>

      <div>
        <label style={{ display: 'block', fontFamily: 'var(--font-text)', fontSize: 12, fontWeight: 500, color: 'var(--color-neutral-700)', marginBottom: 4 }}>
          Descrição
        </label>
        <textarea
          placeholder="Descreva o produto, materiais, tamanhos disponíveis..."
          style={{
            width: '100%',
            minHeight: 96,
            padding: '8px 12px',
            border: '1.5px solid var(--color-neutral-300)',
            borderRadius: 'var(--radius-sm)',
            background: 'var(--color-neutral-0)',
            fontFamily: 'var(--font-text)',
            fontSize: 12,
            fontWeight: 500,
            color: 'var(--color-neutral-700)',
            resize: 'vertical',
            outline: 'none',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--color-primary-500)' }}
          onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--color-neutral-300)' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: twoCol, gap: 16 }}>
        <Select
          label="Categoria"
          placeholder="Selecione uma categoria"
          value={categoria}
          onChange={(e) => { setCategoria(e.target.value); setErrors((p) => ({ ...p, categoria: undefined })) }}
          error={errors.categoria}
          options={[
            { value: 'vestuario', label: 'Vestuário' },
            { value: 'calcados', label: 'Calçados' },
            { value: 'acessorios', label: 'Acessórios' },
            { value: 'eletronicos', label: 'Eletrônicos' },
            { value: 'casa', label: 'Casa & Decoração' },
          ]}
        />
        <Select
          label="Status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          options={[
            { value: 'active', label: 'Ativo' },
            { value: 'inactive', label: 'Inativo' },
            { value: 'draft', label: 'Rascunho' },
          ]}
        />
      </div>

      <div style={{ display: 'flex', gap: 24 }}>
        <Checkbox
          label="Produto em destaque"
          checked={destaque}
          onChange={(e) => setDestaque(e.target.checked)}
          hint="Aparece na página inicial."
        />
      </div>
    </div>
  )

  const precoTab = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: twoCol, gap: 16 }}>
        <Input
          label="Preço de venda (R$)"
          placeholder="0,00"
          value={preco}
          onChange={(e) => { setPreco(e.target.value); setErrors((p) => ({ ...p, preco: undefined })) }}
          error={errors.preco}
          prefix={<span style={{ fontFamily: 'var(--font-text)', fontSize: 12, color: 'var(--color-neutral-400)' }}>R$</span>}
        />
        <Input
          label="Preço promocional (R$)"
          placeholder="0,00"
          value={precoPromo}
          onChange={(e) => setPrecoPromo(e.target.value)}
          hint="Deixe em branco para não aplicar."
          prefix={<span style={{ fontFamily: 'var(--font-text)', fontSize: 12, color: 'var(--color-neutral-400)' }}>R$</span>}
        />
      </div>

      {preco && precoPromo && Number(precoPromo.replace(',', '.')) < Number(preco.replace(',', '.')) && (
        <div style={{
          padding: '10px 14px',
          background: 'var(--color-success-light)',
          borderRadius: 'var(--radius-sm)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM4.5 7l2 2 3-3.5" stroke="var(--color-success-dark)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: 'var(--font-text)', fontSize: 12, fontWeight: 500, color: 'var(--color-success-dark)' }}>
            Desconto de {Math.round((1 - Number(precoPromo.replace(',', '.')) / Number(preco.replace(',', '.'))) * 100)}% aplicado.
          </span>
        </div>
      )}

      <Select
        label="Método de cobrança"
        options={[
          { value: 'unit', label: 'Por unidade' },
          { value: 'kg', label: 'Por peso (kg)' },
          { value: 'meter', label: 'Por metro' },
        ]}
        defaultValue="unit"
      />
    </div>
  )

  const estoqueTab = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <Checkbox
        label="Controlar estoque deste produto"
        checked={trackStock}
        onChange={(e) => setTrackStock(e.target.checked)}
        hint="Se desmarcado, o produto sempre aparece disponível."
      />

      {trackStock && (
        <div style={{ display: 'grid', gridTemplateColumns: twoCol, gap: 16 }}>
          <Input
            label="Quantidade em estoque"
            type="number"
            placeholder="0"
            value={estoque}
            onChange={(e) => setEstoque(e.target.value)}
            hint="Unidades disponíveis atualmente."
          />
          <Input
            label="Estoque mínimo"
            type="number"
            placeholder="0"
            value={estoqueMin}
            onChange={(e) => setEstoqueMin(e.target.value)}
            hint="Alerta quando atingir este valor."
          />
        </div>
      )}

      {trackStock && estoque && estoqueMin && Number(estoque) <= Number(estoqueMin) && (
        <div style={{
          padding: '10px 14px',
          background: 'var(--color-warning-light)',
          borderRadius: 'var(--radius-sm)',
          display: 'flex',
          gap: 8,
          alignItems: 'center',
        }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M7 1.5L13 12.5H1L7 1.5z" stroke="var(--color-warning-dark)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M7 5.5v3" stroke="var(--color-warning-dark)" strokeWidth="1.2" strokeLinecap="round" />
            <circle cx="7" cy="10.25" r="0.5" fill="var(--color-warning-dark)" />
          </svg>
          <span style={{ fontFamily: 'var(--font-text)', fontSize: 12, fontWeight: 500, color: 'var(--color-warning-dark)' }}>
            Estoque atual abaixo ou igual ao mínimo definido.
          </span>
        </div>
      )}
    </div>
  )

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-neutral-50)', fontFamily: 'var(--font-display)' }}>
      {/* Topbar */}
      <header style={{
        background: 'var(--color-neutral-0)',
        borderBottom: '1px solid var(--color-neutral-100)',
        padding: v.isMobile ? '0 12px' : '0 32px',
        height: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 10,
        boxShadow: 'var(--shadow-sm)',
      }}>
        <Logo variant="blue" height={24} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'var(--color-primary-100)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'var(--font-display)',
            fontSize: 12,
            fontWeight: 700,
            color: 'var(--color-primary-600)',
          }}>
            FA
          </div>
          <span style={{ fontFamily: 'var(--font-text)', fontSize: 12, fontWeight: 500, color: 'var(--color-neutral-700)' }}>
            Fernando
          </span>
        </div>
      </header>

      <main style={{ padding: v.isMobile ? '16px 12px' : '32px', maxWidth: 860, margin: '0 auto' }}>
        {/* Breadcrumb */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 24 }}>
          {['Painel', 'Produtos', 'Novo Produto'].map((item, i, arr) => (
            <span key={item} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{
                fontFamily: 'var(--font-text)',
                fontSize: 12,
                color: i < arr.length - 1 ? 'var(--color-neutral-400)' : 'var(--color-neutral-700)',
                fontWeight: i < arr.length - 1 ? 400 : 600,
                cursor: i < arr.length - 1 ? 'pointer' : 'default',
              }}>
                {item}
              </span>
              {i < arr.length - 1 && <ChevronIcon />}
            </span>
          ))}
        </nav>

        {/* Page title */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 600, color: 'var(--color-neutral-700)', lineHeight: 1.2 }}>
              Novo Produto
            </h1>
            <p style={{ fontFamily: 'var(--font-text)', fontSize: 13, color: 'var(--color-neutral-400)', marginTop: 4 }}>
              Preencha as informações do produto para adicioná-lo ao catálogo.
            </p>
          </div>
          <Badge variant="neutral">Rascunho</Badge>
        </div>

        {/* Form card */}
        <div style={{
          background: 'var(--color-neutral-0)',
          borderRadius: 8,
          boxShadow: 'var(--shadow-sm)',
          overflow: 'hidden',
        }}>
          <div style={{ padding: '20px 24px 0' }}>
            <Tabs
              items={[
                { key: 'info', label: 'Informações gerais', content: <div style={{ padding: '20px 0 24px' }}>{infoTab}</div> },
                { key: 'preco', label: 'Preços', content: <div style={{ padding: '20px 0 24px' }}>{precoTab}</div> },
                { key: 'estoque', label: 'Estoque', content: <div style={{ padding: '20px 0 24px' }}>{estoqueTab}</div> },
              ]}
              defaultActiveKey="info"
            />
          </div>
        </div>

        {/* Footer actions */}
        <div style={{
          display: 'flex',
          flexDirection: v.isMobile ? 'column-reverse' : 'row',
          justifyContent: 'flex-end',
          gap: 10,
          marginTop: 24,
          paddingTop: 24,
          borderTop: '1px solid var(--color-neutral-100)',
        }}>
          <Button variant="outline" onClick={() => setCancelModal(true)}>
            Cancelar
          </Button>
          <Button variant="ghost" onClick={() => {}}>
            Salvar rascunho
          </Button>
          <Button loading={loading} onClick={handleSave}>
            Publicar produto
          </Button>
        </div>
      </main>

      {/* Cancel confirmation */}
      <Modal
        open={cancelModal}
        onClose={() => setCancelModal(false)}
        variant="info"
        title="Descartar alterações?"
        footer={
          <>
            <Button variant="outline" onClick={() => setCancelModal(false)}>Continuar editando</Button>
            <Button variant="danger" onClick={() => setCancelModal(false)}>Descartar</Button>
          </>
        }
      >
        As informações preenchidas serão perdidas se você sair agora.
      </Modal>

      {/* Success toast */}
      <Toast
        open={saved}
        onClose={() => setSaved(false)}
        variant="success"
        title="Produto publicado"
        description={`"${nome || 'Novo produto'}" foi adicionado ao catálogo.`}
        duration={5000}
      />
    </div>
  )
}

export const Default: Story = {
  render: () => <ProductFormScreen />,
  name: 'Cadastro de Produto',
}
