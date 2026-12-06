import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { CheckCircle2, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { api } from "@/lib/api"
import { areas, whatsappLink } from "@/lib/content"
import { useCaseArea } from "@/hooks/useCaseArea"
import { cn } from "@/lib/utils"

const empty = { name: "", phone: "", email: "", area: "", message: "", preferredContact: "whatsapp", consent: false, website: "" }

function maskPhone(v) {
  const d = v.replace(/\D/g, "").slice(0, 11)
  if (d.length <= 2) return d.length ? `(${d}` : ""
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}

const contactOptions = [
  { id: "whatsapp", label: "WhatsApp" },
  { id: "telefone", label: "Ligação" },
  { id: "email", label: "E-mail" },
]

function FieldError({ id, msg }) {
  return (
    <AnimatePresence>
      {msg && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="text-sm text-destructive"
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

export default function LeadForm({ source = "formulario-site" }) {
  const { formArea } = useCaseArea()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState("idle") // idle | sending | sent | error
  const [serverMsg, setServerMsg] = useState("")

  useEffect(() => {
    if (formArea) setForm((f) => ({ ...f, area: formArea }))
  }, [formArea])

  const set = (k) => (e) => {
    const value = e?.target ? (k === "phone" ? maskPhone(e.target.value) : e.target.value) : e
    setForm((f) => ({ ...f, [k]: value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const validate = () => {
    const er = {}
    if (form.name.trim().length < 3) er.name = "Informe seu nome completo."
    if (form.phone.replace(/\D/g, "").length < 10) er.phone = "Informe um telefone com DDD."
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Informe um e-mail válido."
    if (form.preferredContact === "email" && !form.email) er.email = "Informe o e-mail para recebermos seu contato."
    if (!form.consent) er.consent = "É preciso autorizar o contato."
    setErrors(er)
    return !Object.keys(er).length
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setStatus("sending")
    const params = new URLSearchParams(window.location.search)
    try {
      await api("/leads", {
        method: "POST",
        body: {
          ...form,
          area: form.area || "outro",
          source,
          utm: {
            source: params.get("utm_source") || undefined,
            medium: params.get("utm_medium") || undefined,
            campaign: params.get("utm_campaign") || undefined,
          },
        },
      })
      setStatus("sent")
    } catch (err) {
      setErrors(err.errors || {})
      setServerMsg(err.message)
      setStatus("error")
    }
  }

  return (
    <div className="rounded-md bg-paper p-6 text-ink shadow-[0_30px_60px_-24px_rgb(0_0_0/0.5)] md:p-9">
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex min-h-[28rem] flex-col items-center justify-center text-center"
            role="status"
          >
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}>
              <CheckCircle2 className="size-14 text-teal" strokeWidth={1.5} />
            </motion.span>
            <h3 className="mt-6 text-3xl">Mensagem enviada</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-muted-foreground">
              Obrigada, {form.name.split(" ")[0]}. Vou ler o seu relato com atenção e retorno pelo canal que você escolheu. Se for urgente, me chame no WhatsApp (21) 98196-5280.
            </p>
            <Button variant="outline" className="mt-8" onClick={() => { setForm(empty); setStatus("idle") }}>
              Enviar outra mensagem
            </Button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0, y: -10 }} className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2 sm:col-span-2">
                <Label htmlFor="lead-name">Nome completo</Label>
                <Input id="lead-name" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby="err-name" />
                <FieldError id="err-name" msg={errors.name} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="lead-phone">Telefone com DDD</Label>
                <Input id="lead-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" value={form.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby="err-phone" />
                <FieldError id="err-phone" msg={errors.phone} />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="lead-email">
                  E-mail <span className="font-normal text-muted-foreground">(opcional)</span>
                </Label>
                <Input id="lead-email" type="email" autoComplete="email" value={form.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby="err-email" />
                <FieldError id="err-email" msg={errors.email} />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="lead-area">Assunto</Label>
              <Select value={form.area} onValueChange={set("area")}>
                <SelectTrigger id="lead-area">
                  <SelectValue placeholder="Selecione a área do seu caso" />
                </SelectTrigger>
                <SelectContent>
                  {areas.map((a) => (
                    <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>
                  ))}
                  <SelectItem value="outro">Outro assunto / não sei dizer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-medium">Prefere receber o retorno por</legend>
              <div className="grid grid-cols-3 gap-2">
                {contactOptions.map((o) => (
                  <label
                    key={o.id}
                    className={cn(
                      "cursor-pointer rounded-md border px-3 py-2.5 text-center text-sm font-medium transition-colors has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-ring/30",
                      form.preferredContact === o.id ? "border-petrol bg-petrol text-paper" : "border-input bg-paper hover:bg-accent"
                    )}
                  >
                    <input type="radio" name="preferredContact" value={o.id} checked={form.preferredContact === o.id} onChange={set("preferredContact")} className="sr-only" />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="flex flex-col gap-2">
              <Label htmlFor="lead-message">Conte brevemente o que aconteceu</Label>
              <Textarea id="lead-message" rows={4} maxLength={3000} value={form.message} onChange={set("message")} placeholder="Ex.: pedi demissão em março e a empresa não depositou o FGTS dos últimos meses." />
            </div>

            {/* Campo invisível para barrar robôs */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} className="hidden" aria-hidden="true" />

            <div className="flex flex-col gap-2">
              <div className="flex items-start gap-3">
                <Checkbox id="lead-consent" checked={form.consent} onCheckedChange={(v) => set("consent")(v === true)} aria-invalid={!!errors.consent} className="mt-0.5" />
                <Label htmlFor="lead-consent" className="block text-sm leading-snug font-normal text-muted-foreground">
                  Autorizo o uso dos meus dados para retorno sobre este contato, conforme a Lei Geral de Proteção de Dados (LGPD).
                </Label>
              </div>
              <FieldError id="err-consent" msg={errors.consent} />
            </div>

            {status === "error" && serverMsg && (
              <p className="rounded-md bg-destructive/10 px-4 py-3 text-sm text-destructive" role="alert">
                {serverMsg}{" "}
                {serverMsg.includes("conectar") && (
                  <a className="font-semibold underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                    Fale pelo WhatsApp.
                  </a>
                )}
              </p>
            )}

            <Button type="submit" size="lg" disabled={status === "sending"} className="mt-1">
              {status === "sending" ? <><Loader2 className="animate-spin" /> Enviando…</> : "Enviar mensagem"}
            </Button>
            <p className="text-center text-xs text-muted-foreground">Suas informações são confidenciais e protegidas pelo sigilo profissional.</p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
