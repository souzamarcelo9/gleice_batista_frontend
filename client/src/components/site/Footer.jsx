import { Link } from "react-router-dom"
import { LockKeyhole } from "lucide-react"
import { Logo } from "./Icons"
import { office } from "@/lib/content"

export default function Footer() {
  return (
    <footer className="bg-[#0a2030] text-paper/70">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <div>
          <Logo variant="stacked" light className="h-28" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            Dra. {office.name}, {office.tagline.toLowerCase()}
            {office.oab && `, ${office.oab}`}. Protegendo os seus direitos.
          </p>
        </div>
        <nav aria-label="Rodapé" className="flex flex-col gap-2.5 text-sm">
          <a href="/#areas" className="hover:text-paper">Áreas de atuação</a>
          <a href="/#como-funciona" className="hover:text-paper">Como eu trabalho</a>
          <a href="/#sobre" className="hover:text-paper">Sobre a advogada</a>
          <Link to="/blog" className="hover:text-paper">Artigos</Link>
          <a href="/#contato" className="hover:text-paper">Contato</a>
        </nav>
        <div className="flex flex-col gap-2.5 text-sm">
          <a href={office.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-paper">Instagram {office.instagramHandle}</a>
          <a href={office.threads} target="_blank" rel="noopener noreferrer" className="hover:text-paper">Threads</a>
          <a href={`https://wa.me/${office.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-paper">WhatsApp {office.phoneDisplay}</a>
          {office.linkedin && <a href={office.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-paper">LinkedIn</a>}
          {office.email && <a href={`mailto:${office.email}`} className="hover:text-paper">{office.email}</a>}
          <Link
            to="/admin"
            className="mt-4 inline-flex items-center gap-2 self-start rounded-md border border-paper/25 px-4 py-2.5 font-medium text-paper transition-colors hover:border-teal hover:bg-paper/5"
          >
            <LockKeyhole className="size-4 text-teal" /> Área restrita
          </Link>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs md:flex-row md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} {office.name} Advocacia. Conteúdo informativo, em conformidade com o Provimento 205/2021 do CFOAB.</p>
        </div>
      </div>
    </footer>
  )
}
