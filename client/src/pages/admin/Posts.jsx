import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Eye, Pencil, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { api } from "@/lib/api"
import { areaLabel } from "@/lib/content"
import { formatDate } from "@/lib/utils"

export default function Posts() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    api("/posts?all=1&limit=50", { auth: true })
      .then((d) => setPosts(d.items))
      .catch((e) => toast.error(e.message))
      .finally(() => setLoading(false))
  }
  useEffect(load, [])

  const remove = async (p) => {
    if (!window.confirm(`Excluir o artigo "${p.title}"? Esta ação não pode ser desfeita.`)) return
    try {
      await api(`/posts/${p._id}`, { method: "DELETE", auth: true })
      toast.success("Artigo excluído")
      load()
    } catch (e) {
      toast.error(e.message)
    }
  }

  return (
    <div>
      <title>Artigos | Painel</title>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-4xl">Artigos</h1>
          <p className="mt-1 text-muted-foreground">Textos publicados no blog do site.</p>
        </div>
        <Button asChild><Link to="/admin/artigos/novo"><Plus /> Escrever artigo</Link></Button>
      </div>

      <div className="mt-8 rounded-md border bg-paper">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Título</TableHead>
              <TableHead className="hidden md:table-cell">Área</TableHead>
              <TableHead>Situação</TableHead>
              <TableHead className="hidden lg:table-cell">Leituras</TableHead>
              <TableHead className="hidden sm:table-cell">Data</TableHead>
              <TableHead className="w-28 text-right"><span className="sr-only">Ações</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {posts.map((p) => (
              <TableRow key={p._id}>
                <TableCell className="max-w-md font-medium">
                  <Link to={`/admin/artigos/${p._id}`} className="hover:underline">{p.title}</Link>
                </TableCell>
                <TableCell className="hidden md:table-cell">{areaLabel[p.category]}</TableCell>
                <TableCell>{p.published ? <Badge variant="cliente">Publicado</Badge> : <Badge variant="arquivado">Rascunho</Badge>}</TableCell>
                <TableCell className="hidden lg:table-cell">{p.views}</TableCell>
                <TableCell className="hidden whitespace-nowrap text-muted-foreground sm:table-cell">{formatDate(p.publishedAt || p.updatedAt, { day: "2-digit", month: "2-digit", year: "numeric" })}</TableCell>
                <TableCell>
                  <div className="flex justify-end gap-1">
                    {p.published && (
                      <Button size="icon" variant="ghost" className="size-8" asChild>
                        <a href={`/blog/${p.slug}`} target="_blank" rel="noopener noreferrer" aria-label="Ver no site"><Eye /></a>
                      </Button>
                    )}
                    <Button size="icon" variant="ghost" className="size-8" asChild>
                      <Link to={`/admin/artigos/${p._id}`} aria-label="Editar"><Pencil /></Link>
                    </Button>
                    <Button size="icon" variant="ghost" className="size-8 text-destructive" onClick={() => remove(p)} aria-label="Excluir"><Trash2 /></Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
            {!loading && !posts.length && (
              <TableRow>
                <TableCell colSpan={6} className="py-14 text-center text-muted-foreground">
                  Nenhum artigo ainda. <Link to="/admin/artigos/novo" className="font-medium text-petrol underline">Escreva o primeiro.</Link>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
