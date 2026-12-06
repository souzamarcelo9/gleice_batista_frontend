import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Reveal } from "./Reveal"
import { WhatsAppIcon } from "./Icons"
import { faq, whatsappLink } from "@/lib/content"

export default function Faq() {
  return (
    <section id="duvidas" className="bg-aqua/45 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <Reveal>
          <h2 className="text-4xl leading-[1.08] md:text-5xl">Dúvidas frequentes</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            Não encontrou a sua dúvida aqui? Mande sua pergunta pelo WhatsApp.
          </p>
          <Button variant="outline" className="mt-6 border-ink/25" asChild>
            <a href={whatsappLink("Olá, Dra. Gleice. Tenho uma dúvida:")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-4" />
              Enviar pergunta
            </a>
          </Button>
        </Reveal>
        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="rounded-md bg-paper px-6 md:px-8">
            {faq.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`}>
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent>{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
