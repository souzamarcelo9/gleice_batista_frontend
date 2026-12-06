import { useEffect, useRef, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, Bold, Heading2, ImagePlus, Italic, List, Loader2, Quote, Trash2, Upload } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { api, mediaUrl, uploadImage } from "@/lib/api"
import ArticleBody from "@/components/site/ArticleBody"
import { cn } from "@/lib/utils"

const empty = { title: "", excerpt: "", content: "", coverImage: "", category: "geral", tags: "", published: false, seo: { title: "", description: "" } }
const categories = [
  ["trabalhista", "Direito do Trabalho"],
  ["consumidor", "Direito do Consumidor"],
  ["previdenciario", "Direito Previdenciário"],
  ["civel", "Contratos e Cível"],
  ["geral", "Geral"],
]

export default function PostEditor() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(!!id)
  const [saving, setSaving] = useState(false)
  const [slug, setSlug] = useState("")
  const [uploading, setUploading] = useState(null) // "cover" | "inline" | null
  const [dragOver, setDragOver] = useState(false)
  const coverInput = useRef(null)
  const inlineInput = useRef(null)

  const uploadCover = async (file) => {
    if (!file) return
    setUploading("cover")
    try {
      const { url } = await uploadImage(file)
      setForm((f) => ({ ...f, coverImage: url }))
      toast.success("Capa enviada")
    } catch (e) {
      toast.error(e.message)
    } finally {
      setUploading(null)
    }
  }

  // Envia a imagem e insere no texto, na posição do cursor
  const uploadInline = async (file) => {
    if (!file) return
    const ta = document.getElementById("content")
    const pos = ta?.selectionStart ?? form.content.length
    setUploading("inline")
    try {
      const { url } = await uploadImage(file)
      const snippet = `\n\n![Descreva a imagem aqui](${url})\n\n`
      setForm((f) => ({ ...f, content: f.content.slice(0, pos) + snippet + f.content.slice(pos) }))
      toast.success("Imagem inserida no texto")
    } catch (e) {
      toast.error(e.message)
    } finally {
      setUploading(null)
    }
  }

  useEffect(() => {
    if (!id) return
    api(`/posts/id/${id}`, { auth: true })
      .then((p) => {
        setForm({ ...empty, ...p, tags: (p.tags || []).join(", "), seo: { title: p.seo?.title || "", description: p.seo?.description || "" } })
        setSlug(p.slug)
      })
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false))
  }, [id])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e?.target ? e.target.value : e }))
  const setSeo = (k) => (e) => setForm((f) => ({ ...f, seo: { ...f.seo, [k]: e.target.value } }))

  // Atalhos simples de formatação Markdown
  const wrap = (before, after = "", linePrefix = false) => {
    const ta = document.getElementById("content")
    const { selectionStart: s, selectionEnd: e, value } = ta
    const sel = value.slice(s, e)
    const insert = linePrefix ? sel.split("\n").map((l) => before + l).join("\n") : before + (sel || "texto") + after
    const next = value.slice(0, s) + insert + value.slice(e)
    setForm((f) => ({ ...f, content: next }))
    requestAnimationFrame(() => { ta.focus(); ta.setSelectionRange(s + before.length, s + insert.length - after.length) })
  }

  const save = async (publish) => {
    setSaving(true)
    setErrors({})
    const body = {
      ...form,
      published: publish ?? form.published,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
    }
    delete body._id; delete body.slug; delete body.author; delete body.createdAt; delete body.updatedAt; delete body.__v
    delete body.views; delete body.publishedAt; delete body.readingMinutes
    try {
      const saved = id
        ? await api(`/posts/${id}`, { method: "PUT", body, auth: true })
        : await api("/posts", { method: "POST", body, auth: true })
      toast.success(saved.published ? "Artigo publicado" : "Rascunho salvo")
      setForm((f) => ({ ...f, published: saved.published }))
      setSlug(saved.slug)
      if (!id) navigate(`/admin/artigos/${saved._id}`, { replace: true })
    } catch (e) {
      setErrors(e.errors || {})
      toast.error(e.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <p className="text-muted-foreground">Carregando artigo…</p>

  return (
    <div className="max-w-5xl">
      <title>{id ? "Editar artigo" : "Novo artigo"} | Painel</title>
      <Link to="/admin/artigos" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ink"><ArrowLeft className="size-4" /> Artigos</Link>
      <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="text-4xl">{id ? "Editar artigo" : "Novo artigo"}</h1>
        <div className="flex gap-2">
          {slug && form.published && <Button variant="ghost" asChild><a href={`/blog/${slug}`} target="_blank" rel="noopener noreferrer">Ver no site</a></Button>}
          <Button variant="outline" onClick={() => save(false)} disabled={saving}>{form.published ? "Despublicar" : "Salvar rascunho"}</Button>
          <Button onClick={() => save(true)} disabled={saving}>{saving && <Loader2 className="animate-spin" />}{form.published ? "Salvar alterações" : "Publicar"}</Button>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_18rem]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Label htmlFor="title">Título</Label>
            <Input id="title" value={form.title} onChange={set("title")} className="h-12 font-display text-xl md:text-xl" aria-invalid={!!errors.title} />
            {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="excerpt">Resumo <span className="font-normal text-muted-foreground">(aparece na lista de artigos; se vazio, é gerado do texto)</span></Label>
            <Textarea id="excerpt" rows={2} maxLength={400} value={form.excerpt} onChange={set("excerpt")} />
          </div>

          <Tabs defaultValue="write">
            <div className="flex items-center justify-between gap-3">
              <Label htmlFor="content">Texto</Label>
              <TabsList className="rounded-md bg-muted p-1">
                <TabsTrigger value="write" className="rounded px-3 py-1 data-[state=active]:bg-paper data-[state=active]:shadow-sm">Escrever</TabsTrigger>
                <TabsTrigger value="preview" className="rounded px-3 py-1 data-[state=active]:bg-paper data-[state=active]:shadow-sm">Pré-visualizar</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="write" className="mt-2">
              <div className="flex gap-1 rounded-t-md border border-b-0 border-input bg-muted/60 p-1">
                {[
                  [Heading2, "Subtítulo", () => wrap("## ", "", true)],
                  [Bold, "Negrito", () => wrap("**", "**")],
                  [Italic, "Itálico", () => wrap("_", "_")],
                  [List, "Lista", () => wrap("- ", "", true)],
                  [Quote, "Citação", () => wrap("> ", "", true)],
                ].map(([Icon, label, fn]) => (
                  <Button key={label} type="button" size="icon" variant="ghost" className="size-8" onClick={fn} aria-label={label} title={label}><Icon /></Button>
                ))}
                <span className="mx-1 w-px self-stretch bg-border" aria-hidden="true" />
                <Button type="button" size="sm" variant="ghost" className="h-8" onClick={() => inlineInput.current?.click()} disabled={!!uploading}>
                  {uploading === "inline" ? <Loader2 className="animate-spin" /> : <ImagePlus />} Inserir imagem
                </Button>
                <input ref={inlineInput} type="file" accept="image/*" className="hidden" onChange={(e) => { uploadInline(e.target.files[0]); e.target.value = "" }} />
              </div>
              <Textarea
                id="content"
                rows={22}
                value={form.content}
                onChange={set("content")}
                className={cn("rounded-t-none font-mono text-sm leading-relaxed md:text-sm", errors.content && "border-destructive")}
                placeholder={"Escreva o artigo aqui.\n\n## Subtítulo\n\nUse **negrito** para destacar e - para listas."}
              />
              {errors.content && <p className="mt-2 text-sm text-destructive">{errors.content}</p>}
              <p className="mt-2 text-xs text-muted-foreground">Formatação em Markdown: ## subtítulo, **negrito**, _itálico_, - lista, &gt; citação, [texto](link). Em imagens, o texto entre colchetes vira a legenda.</p>
            </TabsContent>
            <TabsContent value="preview" className="mt-2 min-h-96 rounded-md border bg-paper p-6 md:p-10">
              <h2 className="mb-6 text-4xl">{form.title || "Sem título"}</h2>
              {form.coverImage && <img src={mediaUrl(form.coverImage)} alt="" className="mb-8 aspect-[16/8] w-full rounded-md object-cover" />}
              <ArticleBody>{form.content || "_Nada escrito ainda._"}</ArticleBody>
            </TabsContent>
          </Tabs>
        </div>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-8 lg:self-start">
          <div className="flex items-center justify-between rounded-md border bg-paper p-4">
            <div>
              <p className="text-sm font-medium">Publicado</p>
              <p className="text-xs text-muted-foreground">{form.published ? "Visível no site" : "Somente no painel"}</p>
            </div>
            <Switch checked={form.published} onCheckedChange={set("published")} aria-label="Publicado" />
          </div>
          <div className="flex flex-col gap-2">
            <Label>Área</Label>
            <Select value={form.category} onValueChange={set("category")}>
              <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
              <SelectContent>{categories.map(([v, l]) => <SelectItem key={v} value={v}>{l}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label>Imagem de capa</Label>
            {form.coverImage ? (
              <div className="group relative overflow-hidden rounded-md border">
                <img src={mediaUrl(form.coverImage)} alt="Capa do artigo" className="aspect-video w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 flex gap-2 bg-gradient-to-t from-black/60 to-transparent p-2 pt-8">
                  <Button type="button" size="sm" variant="light" onClick={() => coverInput.current?.click()} disabled={!!uploading}>
                    {uploading === "cover" ? <Loader2 className="animate-spin" /> : <Upload />} Trocar
                  </Button>
                  <Button type="button" size="sm" variant="light" onClick={() => setForm((f) => ({ ...f, coverImage: "" }))} aria-label="Remover capa">
                    <Trash2 /> Remover
                  </Button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => coverInput.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); uploadCover(e.dataTransfer.files[0]) }}
                disabled={!!uploading}
                className={cn(
                  "flex aspect-video w-full flex-col items-center justify-center gap-2 rounded-md border border-dashed bg-paper px-4 text-center text-sm text-muted-foreground transition-colors hover:border-teal hover:text-ink",
                  dragOver && "border-teal bg-accent text-ink"
                )}
              >
                {uploading === "cover" ? <Loader2 className="size-6 animate-spin" /> : <ImagePlus className="size-6" />}
                <span className="font-medium">{uploading === "cover" ? "Enviando…" : "Enviar imagem de capa"}</span>
                <span className="text-xs">Clique ou arraste. Formato horizontal fica melhor.</span>
              </button>
            )}
            <input ref={coverInput} type="file" accept="image/*" className="hidden" onChange={(e) => { uploadCover(e.target.files[0]); e.target.value = "" }} />
            {errors.coverImage && <p className="text-sm text-destructive">{errors.coverImage}</p>}
            <details className="text-xs text-muted-foreground">
              <summary className="cursor-pointer">Usar um link de imagem</summary>
              <Input id="cover" className="mt-2 h-9" placeholder="https://…" value={form.coverImage.startsWith("/api/") ? "" : form.coverImage} onChange={set("coverImage")} />
            </details>
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor="tags">Palavras-chave</Label>
            <Input id="tags" className="h-10" placeholder="fgts, rescisão" value={form.tags} onChange={set("tags")} />
            <p className="text-xs text-muted-foreground">Separe por vírgula.</p>
          </div>
          <details className="rounded-md border bg-paper p-4">
            <summary className="cursor-pointer text-sm font-medium">Google (SEO)</summary>
            <div className="mt-4 flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="seo-title">Título no Google</Label>
                <Input id="seo-title" className="h-10" maxLength={70} value={form.seo.title} onChange={setSeo("title")} placeholder={form.title} />
                <p className="text-xs text-muted-foreground">{form.seo.title.length}/70</p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="seo-desc">Descrição no Google</Label>
                <Textarea id="seo-desc" rows={3} maxLength={170} value={form.seo.description} onChange={setSeo("description")} />
                <p className="text-xs text-muted-foreground">{form.seo.description.length}/170</p>
              </div>
            </div>
          </details>
        </aside>
      </div>
    </div>
  )
}
