import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "./Reveal"
import { InstagramIcon as Instagram, WhatsAppIcon } from "./Icons"
import LeadForm from "./LeadForm"
import { office, whatsappLink } from "@/lib/content"

export default function Contact() {
  const items = [
    { icon: Phone, label: office.phoneDisplay, href: `tel:+${office.whatsapp}` },
    office.email && { icon: Mail, label: office.email, href: `mailto:${office.email}` },
    { icon: Instagram, label: office.instagramHandle, href: office.instagram },
    { icon: MapPin, label: [office.address, office.city].filter(Boolean).join(", ") + " e atendimento online" },
    office.hours && { icon: Clock, label: office.hours },
  ].filter(Boolean)
  return (
    <section id="contato" className="bg-ink py-20 text-paper md:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <Reveal>
          <h2 className="text-4xl leading-[1.08] md:text-5xl">Conte o que aconteceu</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-paper/75">
            Se você estiver perdido, pode me chamar. Descreva sua situação em poucas linhas: eu mesma leio cada mensagem e retorno com os próximos passos.
          </p>
          <ul className="mt-10 flex flex-col gap-4">
            {items.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-start gap-3.5 text-paper/90">
                <Icon className="mt-0.5 size-5 shrink-0 text-teal" />
                {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="hover:underline underline-offset-4">{label}</a> : <span>{label}</span>}
              </li>
            ))}
          </ul>
          <Button size="lg" className="mt-10 bg-[#1f8f4e] text-white hover:bg-[#187a42]" asChild>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              Prefiro conversar pelo WhatsApp
            </a>
          </Button>
        </Reveal>
        <Reveal delay={0.12} y={36}>
          <LeadForm />
        </Reveal>
      </div>
    </section>
  )
}
