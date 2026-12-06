import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { motion, useScroll } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import PostCard, { PostMeta } from "@/components/site/PostCard"
import { Reveal } from "@/components/site/Reveal"
import { WhatsAppIcon } from "@/components/site/Icons"
import { api, mediaUrl } from "@/lib/api"
import ArticleBody from "@/components/site/ArticleBody"
import { office, whatsappLink } from "@/lib/content"

export default function BlogPost() {
  const { slug } = useParams()
  const [data, setData] = useState(null)
  const [state, setState] = useState("loading")
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    setState("loading")
    api(`/posts/${slug}`)
      .then((d) => { setData(d); setState("ready") })
      .catch((e) => setState(e.status === 404 ? "notfound" : "error"))
  }, [slug])

  if (state !== "ready") {
    return (
      <section className="mx-auto min-h-[70vh] max-w-3xl px-5 pt-40 pb-20">
        {state === "loading" && <div className="h-12 w-3/4 animate-pulse rounded bg-muted" />}
        {state === "notfound" && (
          <>
            <h1 className="text-4xl">Artigo não encontrado</h1>
            <p className="mt-4 text-muted-foreground">O endereço pode ter mudado ou o artigo foi retirado do ar.</p>
            <Button asChild className="mt-8"><Link to="/blog">Ver todos os artigos</Link></Button>
          </>
        )}
        {state === "error" && <p className="text-muted-foreground">Não foi possível carregar o artigo. Atualize a página em alguns instantes.</p>}
      </section>
    )
  }

  const { post, related } = data
  return (
    <>
      <title>{`${post.seo?.title || post.title} | Gleice Batista Advocacia`}</title>
      <meta name="description" content={post.seo?.description || post.excerpt} />
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-teal" aria-hidden="true" />

      <article>
        <header className="bg-petrol pt-36 pb-14 text-paper md:pt-44 md:pb-20">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-paper/75 hover:text-paper">
              <ArrowLeft className="size-4" /> Artigos
            </Link>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mt-6 text-4xl leading-[1.08] md:text-6xl">
              {post.title}
            </motion.h1>
            <PostMeta post={post} className="mt-6 text-paper/75 [&>span:first-child]:text-teal" />
          </div>
        </header>

        {post.coverImage && (
          <div className="mx-auto -mt-2 max-w-5xl px-5 md:px-8">
            <motion.img initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} src={mediaUrl(post.coverImage)} alt="" className="mt-10 aspect-[16/8] w-full rounded-md object-cover" />
          </div>
        )}

        <div className="mx-auto max-w-4xl px-5 py-14 md:px-8 md:py-20">
          <Reveal>
            <ArticleBody>{post.content}</ArticleBody>
          </Reveal>

          <aside className="mt-16 rounded-md bg-ink p-7 text-paper md:p-10">
            <p className="font-display text-2xl md:text-3xl">Está passando por uma situação parecida?</p>
            <p className="mt-3 max-w-xl text-paper/75">
              Cada caso tem detalhes que mudam a resposta. Conte o que aconteceu e receba uma orientação sobre os próximos passos.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button variant="light" size="lg" asChild><Link to="/#contato">Pedir análise do caso</Link></Button>
              <Button size="lg" className="bg-[#1f8f4e] text-white hover:bg-[#187a42]" asChild>
                <a href={whatsappLink(`Olá, Dra. Gleice. Li o artigo "${post.title}" e gostaria de conversar sobre meu caso.`)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
              </Button>
            </div>
          </aside>
          <p className="mt-6 text-sm text-muted-foreground">
            Texto informativo escrito por Dra. {office.name}, {office.tagline.toLowerCase()}{office.oab && ` (${office.oab})`}. Não substitui a análise individual do seu caso.
          </p>
        </div>
      </article>

      {!!related?.length && (
        <section className="bg-paper py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <h2 className="text-3xl">Leia também</h2>
            <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => <PostCard key={p._id} post={p} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
