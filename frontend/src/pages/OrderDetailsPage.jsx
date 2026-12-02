import { useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Typography,
} from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import { getOrder } from '../service'

const labels = {
  status: { ABERTA: 'Aberta', EM_ANDAMENTO: 'Em andamento', CONCLUIDA: 'Concluída' },
  prioridade: { BAIXA: 'Baixa', MEDIA: 'Média', ALTA: 'Alta' },
}

function OrderDetailsPage() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getOrder(id)
      .then((result) => { if (active) setOrder(result) })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.data?.detail ?? 'Não foi possível encontrar esta ordem.')
        }
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [id])

  return (
    <Box className="app-shell">
      <Box component="main" className="details-page">
        <Button component={Link} to="/ordens" color="inherit" sx={{ mb: 3 }}>
          ← Voltar às ordens
        </Button>
        {loading ? (
          <Box className="screen-loader"><CircularProgress aria-label="Carregando ordem" /></Box>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : order && (
          <Paper elevation={0} className="details-card">
            <Typography className="eyebrow">Ordem #{order.id}</Typography>
            <Typography component="h1" variant="h4">{order.titulo}</Typography>
            <Box className="details-chips">
              <Chip label={labels.status[order.status]} color="primary" variant="outlined" />
              <Chip label={`Prioridade ${labels.prioridade[order.prioridade]}`} />
            </Box>
            <Box className="details-grid">
              <Detail label="Cliente ou solicitante" value={order.clienteOuSolicitante} />
              <Detail label="Data de abertura" value={formatDate(order.dataAbertura)} />
              <Detail label="Descrição" value={order.descricao} wide />
            </Box>
          </Paper>
        )}
      </Box>
    </Box>
  )
}

function Detail({ label, value, wide }) {
  return (
    <Box className={wide ? 'detail-item wide' : 'detail-item'}>
      <Typography variant="overline" color="text.secondary">{label}</Typography>
      <Typography sx={{ whiteSpace: 'pre-wrap' }}>{value}</Typography>
    </Box>
  )
}

function formatDate(value) {
  if (!value) return '—'
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
}

export default OrderDetailsPage
