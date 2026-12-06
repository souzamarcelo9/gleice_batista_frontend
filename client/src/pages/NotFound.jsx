import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[75vh] max-w-3xl flex-col justify-center px-5 pt-28 pb-20">
      <title>Página não encontrada | Gleice Batista Advocacia</title>
      <img src="/mark-teal.png" alt="" aria-hidden="true" className="w-40 opacity-40" />
      <h1 className="mt-4 text-4xl md:text-5xl">Esta página não existe</h1>
      <p className="mt-4 text-lg text-muted-foreground">O endereço pode estar incorreto ou o conteúdo foi movido.</p>
      <Button asChild size="lg" className="mt-8 self-start"><Link to="/">Voltar para o início</Link></Button>
    </section>
  )
}
