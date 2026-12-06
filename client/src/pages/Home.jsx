import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import Hero from "@/components/site/Hero"
import Areas from "@/components/site/Areas"
import Process from "@/components/site/Process"
import About from "@/components/site/About"
import Manifesto from "@/components/site/Manifesto"
import Faq from "@/components/site/Faq"
import BlogPreview from "@/components/site/BlogPreview"
import Contact from "@/components/site/Contact"
import { scrollToId } from "@/hooks/useCaseArea"

export default function Home() {
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) setTimeout(() => scrollToId(hash.slice(1)), 80)
  }, [hash])

  return (
    <>
      <title>Gleice Batista Advocacia | Direito Cível, do Consumidor e Trabalhista</title>
      <Hero />
      <Areas />
      <Process />
      <About />
      <Manifesto />
      <Faq />
      <BlogPreview />
      <Contact />
    </>
  )
}
