import { useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import { motion } from "framer-motion"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import PostCard from "@/components/site/PostCard"
import { item, stagger } from "@/components/site/Reveal"
import { api } from "@/lib/api"
import { cn } from "@/lib/utils"

const filters = [
  { id: "", label: "Todos" },
  { id: "trabalhista", label: "Trabalhista" },
  { id: "consumidor", label: "Consumidor" },
  { id: "previdenciario", label: "Previdenciário" },
  { id: "civel", label: "Contratos" },
  { id: "geral", label: "Geral" },
]

export default function Blog() {
  const [params, setParams] = useSearchParams()
  const category = params.get("categoria") || ""
  const page = parseInt(params.get("pagina")) || 1
  const [q, setQ] = useState(params.get("busca") || "")
  const [data, setData] = useState({ items: [], pages: 1 })
  const [state, setState] = useState("loading")

  useEffect(() => {
    setState("loading")
    const qs = new URLSearchParams({ limit: "9", page: String(page) })
    if (category) qs.set("category", category)
    if (params.get("busca")) qs.set("q", params.get("busca"))
    api(`/posts?${qs}`)
      .then((d) => { setData(d); setState("ready") })
      .catch(() => setState("error"))
  }, [category, page, params])

  const update = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    if (!("pagina" in patch)) next.delete("pagina")
    setParams(next)
  }

  return (
    <>
      <title>Artigos | Gleice Batista Advocacia</title>
      <section className="bg-petrol pt-36 pb-16 text-paper md:pt-44">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="text-5xl md:text-7xl">
            Artigos
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.12 }} className="mt-5 max-w-xl text-lg text-paper/80">
            Dicas jurídicas em linguagem simples sobre trabalho, consumo, INSS e contratos.
          </motion.p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="-mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0" role="group" aria-label="Filtrar por área">
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => update({ categoria: f.id })}
                  aria-pressed={category === f.id}
                  className={cn(
                    "shrink-0 rounded-md border px-4 py-2 text-sm font-medium transition-colors",
                    category === f.id ? "border-petrol bg-petrol text-paper" : "border-input bg-paper hover:bg-accent"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); update({ busca: q.trim() }) }} className="relative md:w-80" role="search">
              <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar artigos" className="pl-9" aria-label="Buscar artigos" />
            </form>
          </div>

          {state === "loading" && (
            <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[16/9] rounded-md bg-muted" />
                  <div className="mt-5 h-4 w-1/2 rounded bg-muted" />
                  <div className="mt-3 h-6 w-4/5 rounded bg-muted" />
                </div>
              ))}
            </div>
          )}
          {state === "error" && <p className="mt-12 text-muted-foreground">Não foi possível carregar os artigos agora. Atualize a página em alguns instantes.</p>}
          {state === "ready" && !data.items.length && (
            <div className="mt-12 rounded-md bg-paper p-10 text-center">
              <p className="font-display text-2xl">Nenhum artigo encontrado</p>
              <p className="mt-2 text-muted-foreground">Tente outra palavra ou veja todas as áreas.</p>
              <Button variant="outline" className="mt-6" onClick={() => { setQ(""); setParams({}) }}>Ver todos os artigos</Button>
            </div>
          )}
          {state === "ready" && !!data.items.length && (
            <motion.div variants={stagger} initial="hidden" animate="show" className="mt-12 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {data.items.map((p) => (
                <motion.div key={p._id} variants={item}>
                  <PostCard post={p} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {data.pages > 1 && (
            <nav className="mt-14 flex items-center justify-center gap-3" aria-label="Paginação">
              <Button variant="outline" disabled={page <= 1} onClick={() => update({ pagina: String(page - 1) })}>Anteriores</Button>
              <span className="text-sm text-muted-foreground">Página {page} de {data.pages}</span>
              <Button variant="outline" disabled={page >= data.pages} onClick={() => update({ pagina: String(page + 1) })}>Próximos</Button>
            </nav>
          )}
        </div>
      </section>
    </>
  )
}
