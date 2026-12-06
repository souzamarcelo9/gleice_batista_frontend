import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { api } from "@/lib/api"
import { useAuth } from "@/hooks/useAuth"

export default function Account() {
  const { user } = useAuth()
  const [form, setForm] = useState({ currentPassword: "", newPassword: "", confirm: "" })
  const [saving, setSaving] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (form.newPassword !== form.confirm) return toast.error("A confirmação não confere com a nova senha.")
    setSaving(true)
    try {
      await api("/auth/password", { method: "PUT", auth: true, body: { currentPassword: form.currentPassword, newPassword: form.newPassword } })
      toast.success("Senha alterada")
      setForm({ currentPassword: "", newPassword: "", confirm: "" })
    } catch (err) {
      toast.error(err.errors?.newPassword || err.message)
    } finally {
      setSaving(false)
    }
  }

  const field = (k, label, auto) => (
    <div className="flex flex-col gap-2">
      <Label htmlFor={k}>{label}</Label>
      <Input id={k} type="password" autoComplete={auto} className="h-10" value={form[k]} onChange={(e) => setForm((f) => ({ ...f, [k]: e.target.value }))} required />
    </div>
  )

  return (
    <div className="max-w-md">
      <title>Minha conta | Painel</title>
      <h1 className="text-4xl">Minha conta</h1>
      <p className="mt-1 text-muted-foreground">{user.name}, {user.email}</p>
      <form onSubmit={submit} className="mt-8 flex flex-col gap-5 rounded-md border bg-paper p-6">
        <h2 className="font-sans text-base font-semibold">Alterar senha</h2>
        {field("currentPassword", "Senha atual", "current-password")}
        {field("newPassword", "Nova senha (mínimo 8 caracteres)", "new-password")}
        {field("confirm", "Confirme a nova senha", "new-password")}
        <Button type="submit" disabled={saving} className="self-start">Alterar senha</Button>
      </form>
    </div>
  )
}
