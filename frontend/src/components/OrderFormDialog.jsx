import { useState } from 'react'
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Stack,
  TextField,
} from '@mui/material'

const emptyOrder = {
  titulo: '',
  descricao: '',
  clienteOuSolicitante: '',
  status: 'ABERTA',
  prioridade: 'MEDIA',
}

function OrderFormDialog({ open, order, busy, onClose, onSubmit }) {
  const [values, setValues] = useState(() => order ? { ...order } : emptyOrder)

  const update = (field) => (event) =>
    setValues((current) => ({ ...current, [field]: event.target.value }))

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit({
      ...values,
      titulo: values.titulo.trim(),
      descricao: values.descricao.trim(),
      clienteOuSolicitante: values.clienteOuSolicitante.trim(),
    })
  }

  return (
    <Dialog open={open} onClose={busy ? undefined : onClose} fullWidth maxWidth="sm">
      <BoxForm onSubmit={handleSubmit}>
        <DialogTitle>{order ? 'Editar ordem' : 'Nova ordem de serviço'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              label="Título"
              value={values.titulo}
              onChange={update('titulo')}
              required
              fullWidth
              slotProps={{ htmlInput: { maxLength: 120 } }}
              disabled={busy}
            />
            <TextField
              label="Cliente ou solicitante"
              value={values.clienteOuSolicitante}
              onChange={update('clienteOuSolicitante')}
              required
              fullWidth
              slotProps={{ htmlInput: { maxLength: 160 } }}
              disabled={busy}
            />
            <TextField
              label="Descrição"
              value={values.descricao}
              onChange={update('descricao')}
              required
              fullWidth
              multiline
              minRows={3}
              slotProps={{ htmlInput: { maxLength: 2000 } }}
              disabled={busy}
            />
            <TextField
              select
              label="Prioridade"
              value={values.prioridade}
              onChange={update('prioridade')}
              fullWidth
              disabled={busy}
            >
              <MenuItem value="BAIXA">Baixa</MenuItem>
              <MenuItem value="MEDIA">Média</MenuItem>
              <MenuItem value="ALTA">Alta</MenuItem>
            </TextField>
            <TextField
              select
              label="Status"
              value={values.status}
              onChange={update('status')}
              fullWidth
              disabled={busy}
            >
              <MenuItem value="ABERTA">Aberta</MenuItem>
              <MenuItem value="EM_ANDAMENTO">Em andamento</MenuItem>
              <MenuItem value="CONCLUIDA">Concluída</MenuItem>
            </TextField>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={onClose} color="inherit" disabled={busy}>Cancelar</Button>
          <Button type="submit" variant="contained" disabled={busy}>
            {busy ? 'Salvando...' : order ? 'Salvar alterações' : 'Criar ordem'}
          </Button>
        </DialogActions>
      </BoxForm>
    </Dialog>
  )
}

function BoxForm({ children, onSubmit }) {
  return <form onSubmit={onSubmit}>{children}</form>
}

export default OrderFormDialog
