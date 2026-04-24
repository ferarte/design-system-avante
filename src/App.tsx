import './index.css'
import { Button } from './components/Button'
import { Input } from './components/Input'
import { Badge } from './components/Badge'
import { Typography } from './components/Typography'

export default function App() {
  return (
    <div style={{ padding: '2rem', maxWidth: '640px', margin: '0 auto' }}>
      <Typography variant="heading-lg" style={{ marginBottom: '0.25rem' }}>
        Avante Design System
      </Typography>
      <Typography variant="body-sm" color="#95A7B5" style={{ marginBottom: '2rem' }}>
        Fácil de usar. Ótimo pra vender.
      </Typography>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        <Button variant="primary">Salvar</Button>
        <Button variant="dark">Salvar e permanecer</Button>
        <Button variant="outline">Cancelar</Button>
        <Button variant="ghost">Ver detalhes</Button>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        <Badge variant="primary">Finalizado</Badge>
        <Badge variant="success">Aprovado</Badge>
        <Badge variant="warning">Pendente</Badge>
        <Badge variant="error">Cancelado</Badge>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '360px' }}>
        <Input label="Nome do produto" placeholder="Digite o nome..." />
        <Input label="CNPJ" placeholder="00.000.000/0000-00" hint="Apenas números" />
        <Input label="E-mail" defaultValue="email-invalido" error="Informe um e-mail válido" />
      </div>
    </div>
  )
}
