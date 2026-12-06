import { useState } from "react"
import { Navigate, useLocation, useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Logo } from "@/components/site/Icons"
import { useAuth } from "@/hooks/useAuth"

export default function Login() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [sending, setSending] = useState(false)

  if (user) return <Navigate to={location.state?.from || "/admin"} replace />

  const submit = async (e) => {
    e.preventDefault()
    setError("")
    setSending(true)
    try {
      await login(email, password)
      navigate(location.state?.from || "/admin", { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <title>Entrar | Painel</title>
      <div className="relative hidden overflow-hidden bg-petrol p-12 text-paper lg:flex lg:flex-col lg:justify-between">
        <img src="/mark-white.png" alt="" aria-hidden="true" className="absolute -right-24 -bottom-16 w-[42rem] max-w-none opacity-[0.06]" />
        <Logo variant="stacked" light className="relative h-28 self-start" />
        <p className="relative max-w-md font-display text-4xl leading-tight">Painel de contatos e artigos do site.</p>
      </div>
      <div className="flex items-center justify-center px-5 py-16">
        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          <h1 className="text-4xl">Entrar</h1>
          <p className="mt-2 text-muted-foreground">Use o e-mail e a senha cadastrados.</p>
          <div className="mt-8 flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="password">Senha</Label>
              <Input id="password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required />
            </div>
            {error && <p className="rounded-md bg-destructive/10 px-3 py-2 text-sm text-destructive" role="alert">{error}</p>}
            <Button type="submit" size="lg" disabled={sending}>
              {sending && <Loader2 className="animate-spin" />} Entrar
            </Button>
          </div>
        </motion.form>
      </div>
    </div>
  )
}
