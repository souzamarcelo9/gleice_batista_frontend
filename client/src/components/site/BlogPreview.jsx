import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Reveal } from "./Reveal"
import PostCard from "./PostCard"
import { api } from "@/lib/api"

export default function BlogPreview() {
  const [posts, setPosts] = useState([])

  useEffect(() => {
    api("/posts?limit=3")
      .then((d) => setPosts(d.items))
      .catch(() => setPosts([]))
  }, [])

  // Sem artigos publicados, a seção simplesmente não aparece
  if (!posts.length) return null
  const [first, ...rest] = posts

  return (
    <section id="artigos" className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-4xl leading-[1.08] md:text-5xl">Artigos</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Seus direitos explicados sem juridiquês. Para dicas rápidas, acompanhe também o Instagram @gleicebatistaadvogada.
            </p>
          </div>
          <Button variant="outline" asChild className="self-start md:self-auto">
            <Link to="/blog">Ver todos os artigos</Link>
          </Button>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <Reveal>
            <PostCard post={first} large />
          </Reveal>
          <div className="flex flex-col gap-10">
            {rest.map((p, i) => (
              <Reveal key={p._id} delay={0.1 + i * 0.08}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
