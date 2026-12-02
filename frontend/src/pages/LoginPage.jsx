import { useState } from 'react'
import { Alert, Box, Button, TextField } from '@mui/material'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { useAuth } from '../components/useAuth'

function getErrorMessage(error) {
  return error.response?.data?.detail
    ?? error.response?.data?.mensagem
    ?? 'Não foi possível entrar. Verifique suas credenciais e tente novamente.'
}

function LoginPage() {
  const { user, signIn } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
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
      await signIn({ email: email.trim(), senha })
      navigate(location.state?.from?.pathname ?? '/ordens', { replace: true })
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthLayout
      eyebrow="Bem-vindo de volta"
      title="Acesse sua conta"
      description="Entre para acompanhar e organizar suas ordens de serviço."
      footer={<>Ainda não tem uma conta? <Link to="/cadastro">Criar conta</Link></>}
    >
      <Box component="form" onSubmit={handleSubmit} className="auth-form">
        {error && <Alert severity="error">{error}</Alert>}
        <TextField
          label="E-mail"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          fullWidth
          disabled={busy}
        />
        <TextField
          label="Senha"
          type="password"
          autoComplete="current-password"
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
          required
          fullWidth
          disabled={busy}
        />
        <Button type="submit" variant="contained" size="large" disabled={busy}>
          {busy ? 'Entrando...' : 'Entrar'}
        </Button>
      </Box>
    </AuthLayout>
  )
}

export default LoginPage
