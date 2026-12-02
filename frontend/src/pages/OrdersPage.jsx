import { useEffect, useState } from 'react'
import {
  Alert,
  AppBar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Toolbar,
  Typography,
} from '@mui/material'
import { Link, useNavigate } from 'react-router-dom'
import OrderFormDialog from '../components/OrderFormDialog'
import { useAuth } from '../components/useAuth'
import {
  createOrder,
  deleteOrder,
  getOrders,
  updateOrder,
  updateOrderStatus,
} from '../service'

const statusLabels = {
  ABERTA: 'Aberta',
  EM_ANDAMENTO: 'Em andamento',
  CONCLUIDA: 'Concluída',
}

const priorityLabels = { BAIXA: 'Baixa', MEDIA: 'Média', ALTA: 'Alta' }

function getErrorMessage(error, fallback) {
  return error.response?.data?.detail
    ?? error.response?.data?.mensagem
    ?? fallback
}

function OrdersPage() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [filters, setFilters] = useState({ status: '', titulo: '' })
  const [appliedFilters, setAppliedFilters] = useState({ status: '', titulo: '' })
  const [formOpen, setFormOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [notice, setNotice] = useState({ open: false, text: '', severity: 'success' })

  const showNotice = (text, severity = 'success') =>
    setNotice({ open: true, text, severity })

  const loadOrders = async () => {
    try {
      const params = Object.fromEntries(
        Object.entries(appliedFilters).filter(([, value]) => value),
      )
      setOrders(await getOrders(params))
    } catch (error) {
      showNotice(getErrorMessage(error, 'Não foi possível carregar as ordens.'), 'error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    const params = Object.fromEntries(
      Object.entries(appliedFilters).filter(([, value]) => value),
    )
    getOrders(params)
      .then((result) => {
        if (active) setOrders(result)
      })
      .catch((error) => {
        if (active) {
          setNotice({
            open: true,
            text: getErrorMessage(error, 'Não foi possível carregar as ordens.'),
            severity: 'error',
          })
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [appliedFilters])

  const handleSave = async (order) => {
    setBusy(true)
    try {
      if (selectedOrder) {
        await updateOrder(selectedOrder.id, order)
        showNotice('Ordem atualizada com sucesso.')
      } else {
        await createOrder(order)
        showNotice('Ordem criada com sucesso.')
      }
      setFormOpen(false)
      setSelectedOrder(null)
      setLoading(true)
      await loadOrders()
    } catch (error) {
      showNotice(getErrorMessage(error, 'Não foi possível salvar a ordem.'), 'error')
    } finally {
      setBusy(false)
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      await updateOrderStatus(id, status)
      showNotice('Status atualizado.')
      setLoading(true)
      await loadOrders()
    } catch (error) {
      showNotice(getErrorMessage(error, 'Não foi possível alterar o status.'), 'error')
    }
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    setBusy(true)
    try {
      await deleteOrder(deleteTarget.id)
      setDeleteTarget(null)
      showNotice('Ordem excluída.')
      setLoading(true)
      await loadOrders()
    } catch (error) {
      showNotice(getErrorMessage(error, 'Não foi possível excluir a ordem.'), 'error')
    } finally {
      setBusy(false)
    }
  }

  const startEditing = (order) => {
    setSelectedOrder(order)
    setFormOpen(true)
  }

  const closeForm = () => {
    if (!busy) {
      setFormOpen(false)
      setSelectedOrder(null)
    }
  }

  const countOpen = orders.filter((order) => order.status === 'ABERTA').length
  const countInProgress = orders.filter((order) => order.status === 'EM_ANDAMENTO').length
  const countCompleted = orders.filter((order) => order.status === 'CONCLUIDA').length

  return (
    <Box className="app-shell">
      <AppBar position="static" color="transparent" elevation={0} className="topbar">
        <Toolbar className="topbar-inner">
          <Link to="/ordens" className="brand">
            <span className="brand-mark" aria-hidden="true">O</span>
            <span>Oficina<span>OS</span></span>
          </Link>
          <Box className="topbar-user">
            <Box className="user-greeting">
              <Typography variant="body2" color="text.secondary">Olá,</Typography>
              <Typography variant="body2" fontWeight={700}>{user?.nome}</Typography>
            </Box>
            <Button color="inherit" onClick={() => { signOut(); navigate('/login') }}>
              Sair
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="main" className="dashboard">
        <Box className="dashboard-heading">
          <Box>
            <Typography className="eyebrow">Painel de manutenção</Typography>
            <Typography component="h1" variant="h4">Ordens de serviço</Typography>
            <Typography color="text.secondary">
              Acompanhe solicitações e mantenha cada atendimento em dia.
            </Typography>
          </Box>
          <Button
            variant="contained"
            size="large"
            onClick={() => { setSelectedOrder(null); setFormOpen(true) }}
          >
            + Nova ordem
          </Button>
        </Box>

        <Box className="summary-grid">
          <SummaryCard label="Total listado" value={orders.length} tone="violet" />
          <SummaryCard label="Abertas" value={countOpen} tone="amber" />
          <SummaryCard label="Em andamento" value={countInProgress} tone="blue" />
          <SummaryCard label="Concluídas" value={countCompleted} tone="green" />
        </Box>

        <Box className="orders-panel">
          <Box className="filter-row">
            <Box>
              <Typography component="h2" variant="h6">Todas as ordens</Typography>
              <Typography variant="body2" color="text.secondary">
                Pesquise e atualize os atendimentos cadastrados.
              </Typography>
            </Box>
            <Box
              component="form"
              className="filter-controls"
              onSubmit={(event) => {
                event.preventDefault()
                setLoading(true)
                setAppliedFilters(filters)
              }}
            >
              <TextField
                size="small"
                label="Buscar por título"
                value={filters.titulo}
                onChange={(event) => setFilters((current) => ({ ...current, titulo: event.target.value }))}
              />
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel id="status-filter-label">Status</InputLabel>
                <Select
                  labelId="status-filter-label"
                  label="Status"
                  value={filters.status}
                  onChange={(event) => setFilters((current) => ({ ...current, status: event.target.value }))}
                >
                  <MenuItem value="">Todos</MenuItem>
                  <MenuItem value="ABERTA">Aberta</MenuItem>
                  <MenuItem value="EM_ANDAMENTO">Em andamento</MenuItem>
                  <MenuItem value="CONCLUIDA">Concluída</MenuItem>
                </Select>
              </FormControl>
              <Button type="submit" variant="outlined">Filtrar</Button>
            </Box>
          </Box>

          <TableContainer className="orders-table-wrap">
            <Table aria-label="Ordens de serviço">
              <TableHead>
                <TableRow>
                  <TableCell>Ordem</TableCell>
                  <TableCell>Solicitante</TableCell>
                  <TableCell>Prioridade</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Abertura</TableCell>
                  <TableCell align="right">Ações</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 7 }}>
                      <CircularProgress size={28} aria-label="Carregando ordens" />
                    </TableCell>
                  </TableRow>
                ) : orders.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} align="center" sx={{ py: 7 }}>
                      <Typography color="text.secondary">
                        Nenhuma ordem encontrada. Ajuste os filtros ou crie uma nova ordem.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : orders.map((order) => (
                  <TableRow key={order.id} hover>
                    <TableCell>
                      <Typography className="order-title">{order.titulo}</Typography>
                      <Typography variant="caption" color="text.secondary">OS #{order.id}</Typography>
                    </TableCell>
                    <TableCell>{order.clienteOuSolicitante}</TableCell>
                    <TableCell>
                      <Chip
                        label={priorityLabels[order.prioridade]}
                        size="small"
                        className={`priority-chip ${order.prioridade.toLowerCase()}`}
                      />
                    </TableCell>
                    <TableCell>
                      <FormControl size="small" className="status-select">
                        <Select
                          aria-label={`Status da ordem ${order.titulo}`}
                          value={order.status}
                          onChange={(event) => handleStatusChange(order.id, event.target.value)}
                        >
                          {Object.entries(statusLabels).map(([value, label]) => (
                            <MenuItem key={value} value={value}>{label}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </TableCell>
                    <TableCell>{formatDate(order.dataAbertura)}</TableCell>
                    <TableCell align="right">
                      <Box className="row-actions">
                        <Button size="small" onClick={() => navigate(`/ordens/${order.id}`)}>
                          Detalhes
                        </Button>
                        <Button size="small" onClick={() => startEditing(order)}>Editar</Button>
                        <Button size="small" color="error" onClick={() => setDeleteTarget(order)}>
                          Excluir
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>

      <OrderFormDialog
        key={`${selectedOrder?.id ?? 'new'}-${formOpen ? 'open' : 'closed'}`}
        open={formOpen}
        order={selectedOrder}
        busy={busy}
        onClose={closeForm}
        onSubmit={handleSave}
      />
      <Dialog open={Boolean(deleteTarget)} onClose={() => !busy && setDeleteTarget(null)}>
        <DialogTitle>Excluir ordem de serviço?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            A ordem “{deleteTarget?.titulo}” será removida permanentemente.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteTarget(null)} disabled={busy}>Cancelar</Button>
          <Button color="error" variant="contained" onClick={handleDelete} disabled={busy}>
            {busy ? 'Excluindo...' : 'Excluir'}
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={notice.open}
        autoHideDuration={4500}
        onClose={() => setNotice((current) => ({ ...current, open: false }))}
      >
        <Alert
          severity={notice.severity}
          variant="filled"
          onClose={() => setNotice((current) => ({ ...current, open: false }))}
        >
          {notice.text}
        </Alert>
      </Snackbar>
    </Box>
  )
}

function SummaryCard({ label, value, tone }) {
  return (
    <Box className={`summary-card ${tone}`}>
      <span className="summary-dot" />
      <Typography variant="body2" color="text.secondary">{label}</Typography>
      <Typography component="p" variant="h4">{value}</Typography>
    </Box>
  )
}

function formatDate(value) {
  if (!value) return '—'
  return new Intl.DateTimeFormat('pt-BR', { timeZone: 'UTC' }).format(new Date(`${value}T00:00:00Z`))
}

export default OrdersPage
