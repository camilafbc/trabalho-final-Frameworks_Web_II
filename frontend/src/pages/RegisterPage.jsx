import { useState } from 'react'
import { Alert, Box, Button, TextField } from '@mui/material'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { useAuth } from '../components/useAuth'

function getErrorMessage(error) {
  return error.response?.data?.detail
    ?? error.response?.data?.mensagem
    ?? 'Não foi possível criar a conta. Confira os dados e tente novamente.'
}

function RegisterPage() {
  const { user, signUp } = useAuth()
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (user) return <Navigate to="/ordens" replace />

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      await signUp({ nome: nome.trim(), email: email.trim(), senha })
      navigate('/ordens', { replace: true })
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthLayout
      eyebrow="Comece por aqui"
      title="Crie sua conta"
      description="Cadastre-se para abrir e acompanhar ordens de serviço."
      footer={<>Já tem uma conta? <Link to="/login">Entrar</Link></>}
    >
      <Box component="form" onSubmit={handleSubmit} className="auth-form">
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          label="Nome"
          autoComplete="name"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          required
          fullWidth
          slotProps={{ htmlInput: { maxLength: 100 } }}
          disabled={busy}
        />
        <TextField
          label="E-mail"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          fullWidth
          slotProps={{ htmlInput: { maxLength: 254 } }}
          disabled={busy}
        />
        <TextField
          label="Senha (mínimo 8 caracteres)"
          type="password"
          autoComplete="new-password"
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
          required
          fullWidth
          slotProps={{ htmlInput: { minLength: 8, maxLength: 72 } }}
          disabled={busy}
        />
        <Button type="submit" variant="contained" size="large" disabled={busy}>
          {busy ? 'Criando conta...' : 'Criar conta'}
        </Button>
      </Box>
    </AuthLayout>
  )
}

export default RegisterPage
