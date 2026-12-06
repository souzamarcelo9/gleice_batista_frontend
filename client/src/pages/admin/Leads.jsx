import { useCallback, useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Download, Search, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { WhatsAppIcon } from "@/components/site/Icons"
import { api } from "@/lib/api"
import { areaLabel } from "@/lib/content"
import { formatDate } from "@/lib/utils"

export const STATUS = {
  novo: { label: "Novo", variant: "novo" },
  em_contato: { label: "Em contato", variant: "contato" },
  cliente: { label: "Virou cliente", variant: "cliente" },
  arquivado: { label: "Arquivado", variant: "arquivado" },
}
const contactLabel = { whatsapp: "WhatsApp", telefone: "Ligação", email: "E-mail" }
const dateTime = (d) => formatDate(d, { day: "2-digit", month: "2-digit", year: "2-digit", hour: "2-digit", minute: "2-digit" })

function Stat({ label, value, i }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="rounded-md border bg-paper p-5">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 font-display text-4xl">{value ?? 0}</p>
    </motion.div>
  )
}

function LeadDialog({ lead, onClose, onChanged }) {
  const [status, setStatus] = useState(lead?.status)
  const [notes, setNotes] = useState(lead?.notes || "")
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setStatus(lead?.status)
    setNotes(lead?.notes || "")
  }, [lead])

  if (!lead) return null
  const phoneDigits = lead.phone.replace(/\D/g, "")

  const save = async () => {
    setSaving(true)
    try {
      await api(`/leads/${lead._id}`, { method: "PATCH", body: { status, notes }, auth: true })
      toast.success("Contato atualizado")
      onChanged()
      onClose()
    } catch (e) {
      toast.error(e.message)
    } finally {
      setSaving(false)
    }
  }

  const remove = async () => {
    if (!window.confirm(`Excluir o contato de ${lead.name}? Esta ação não pode ser desfeita.`)) return
    try {
      await api(`/leads/${lead._id}`, { method: "DELETE", auth: true })
      toast.success("Contato excluído")
      onChanged()
      onClose()
    } catch (e) {
      toast.error(e.message)
    }
  }

  return (
    <Dialog open={!!lead} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl font-normal">{lead.name}</DialogTitle>
          <DialogDescription>Recebido em {dateTime(lead.createdAt)} pelo site</DialogDescription>
        </DialogHeader>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
          <div><dt className="text-muted-foreground">Telefone</dt><dd className="font-medium">{lead.phone}</dd></div>
          <div><dt className="text-muted-foreground">E-mail</dt><dd className="font-medium break-all">{lead.email || "Não informado"}</dd></div>
          <div><dt className="text-muted-foreground">Área</dt><dd className="font-medium">{areaLabel[lead.area]}</dd></div>
          <div><dt className="text-muted-foreground">Prefere retorno por</dt><dd className="font-medium">{contactLabel[lead.preferredContact]}</dd></div>
        </dl>
        {lead.message && <blockquote className="rounded-md bg-background p-4 text-sm leading-relaxed whitespace-pre-wrap">{lead.message}</blockquote>}
        <div className="flex flex-wrap gap-2">
          <Button size="sm" className="bg-[#1f8f4e] text-white hover:bg-[#187a42]" asChild>
            <a href={`https://wa.me/55${phoneDigits.replace(/^55/, "")}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon className="size-4" /> Abrir WhatsApp</a>
          </Button>
          {lead.email && <Button size="sm" variant="outline" asChild><a href={`mailto:${lead.email}`}>Enviar e-mail</a></Button>}
        </div>
        <div className="flex flex-col gap-2">
          <Label>Situação</Label>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
            <SelectContent>
              {Object.entries(STATUS).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="notes">Anotações internas</Label>
          <Textarea id="notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ex.: retornei por WhatsApp em 02/12, reunião marcada para sexta." />
        </div>
        <DialogFooter className="sm:justify-between">
          <Button variant="ghost" className="text-destructive" onClick={remove}><Trash2 /> Excluir</Button>
          <Button onClick={save} disabled={saving}>Salvar alterações</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export default function Leads() {
  const [stats, setStats] = useState(null)
  const [data, setData] = useState({ items: [], total: 0, pages: 1 })
  const [filters, setFilters] = useState({ status: "all", area: "all", q: "", page: 1 })
  const [search, setSearch] = useState("")
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(() => {
    setLoading(true)
    const qs = new URLSearchParams({ page: filters.page, limit: 20 })
    if (filters.status !== "all") qs.set("status", filters.status)
    if (filters.area !== "all") qs.set("area", filters.area)
    if (filters.q) qs.set("q", filters.q)
    Promise.all([api(`/leads?${qs}`, { auth: true }), api("/leads/stats", { auth: true })])
      .then(([list, st]) => { setData(list); setStats(st) })
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false))
  }, [filters])

  useEffect(load, [load])

  const exportCsv = async () => {
    try {
      const res = await api("/leads/export.csv", { auth: true, raw: true })
      const url = URL.createObjectURL(await res.blob())
      const a = Object.assign(document.createElement("a"), { href: url, download: "contatos.csv" })
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      toast.error(e.message)
    }
  }

  const s = stats?.byStatus || {}
  const total = Object.values(s).reduce((a, b) => a + b, 0)

  return (
    <div>
      <title>Contatos | Painel</title>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-4xl">Contatos</h1>
          <p className="mt-1 text-muted-foreground">Mensagens enviadas pelo formulário do site.</p>
        </div>
        <Button variant="outline" onClick={exportCsv}><Download /> Exportar planilha</Button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat i={0} label="Novos, aguardando retorno" value={s.novo} />
        <Stat i={1} label="Em contato" value={s.em_contato} />
        <Stat i={2} label="Viraram clientes" value={s.cliente} />
        <Stat i={3} label="Recebidos nos últimos 30 dias" value={stats?.last30} />
      </div>

      <div className="mt-8 flex flex-col gap-3 md:flex-row">
        <form className="relative flex-1" onSubmit={(e) => { e.preventDefault(); setFilters((f) => ({ ...f, q: search.trim(), page: 1 })) }}>
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input className="h-10 pl-9" placeholder="Buscar por nome, telefone, e-mail ou mensagem" value={search} onChange={(e) => setSearch(e.target.value)} />
        </form>
        <Select value={filters.status} onValueChange={(v) => setFilters((f) => ({ ...f, status: v, page: 1 }))}>
          <SelectTrigger className="h-10 md:w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as situações</SelectItem>
            {Object.entries(STATUS).map(([k, v]) => <SelectItem key={k} value={k}>{v.label}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filters.area} onValueChange={(v) => setFilters((f) => ({ ...f, area: v, page: 1 }))}>
          <SelectTrigger className="h-10 md:w-44"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as áreas</SelectItem>
            {Object.entries(areaLabel).filter(([k]) => k !== "geral").map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      <div className="mt-5 rounded-md border bg-paper">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nome</TableHead>
              <TableHead>Telefone</TableHead>
              <TableHead className="hidden md:table-cell">Área</TableHead>
              <TableHead>Situação</TableHead>
              <TableHead className="hidden sm:table-cell">Recebido</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.items.map((l) => (
              <TableRow key={l._id} className="cursor-pointer" onClick={() => setSelected(l)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setSelected(l)}>
                <TableCell className="font-medium">{l.name}</TableCell>
                <TableCell className="whitespace-nowrap">{l.phone}</TableCell>
                <TableCell className="hidden md:table-cell">{areaLabel[l.area]}</TableCell>
                <TableCell><Badge variant={STATUS[l.status].variant}>{STATUS[l.status].label}</Badge></TableCell>
                <TableCell className="hidden whitespace-nowrap text-muted-foreground sm:table-cell">{dateTime(l.createdAt)}</TableCell>
              </TableRow>
            ))}
            {!loading && !data.items.length && (
              <TableRow>
                <TableCell colSpan={5} className="py-14 text-center text-muted-foreground">
                  {total ? "Nenhum contato com esses filtros." : "Os contatos enviados pelo site aparecem aqui."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {data.pages > 1 && (
        <div className="mt-5 flex items-center justify-end gap-3 text-sm">
          <span className="text-muted-foreground">{data.total} contatos, página {data.page} de {data.pages}</span>
          <Button size="sm" variant="outline" disabled={data.page <= 1} onClick={() => setFilters((f) => ({ ...f, page: f.page - 1 }))}>Anterior</Button>
          <Button size="sm" variant="outline" disabled={data.page >= data.pages} onClick={() => setFilters((f) => ({ ...f, page: f.page + 1 }))}>Próxima</Button>
        </div>
      )}

      <LeadDialog lead={selected} onClose={() => setSelected(null)} onChanged={load} />
    </div>
  )
}
