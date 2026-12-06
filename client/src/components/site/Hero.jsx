import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { WhatsAppIcon } from "./Icons"
import { areas, office, whatsappLink } from "@/lib/content"
import { scrollToId, useCaseArea } from "@/hooks/useCaseArea"

const lines = ["Eu não vendo", "só serviço.", "Ofereço direção."]
const ease = [0.22, 1, 0.36, 1]

export default function Hero() {
  const { setArea } = useCaseArea()

  const choose = (id) => {
    setArea(id)
    scrollToId("areas")
  }

  return (
    <section className="relative overflow-hidden bg-petrol text-paper">
      {/* A pena da logo como marca d'água */}
      <motion.img
        src="/mark-white.png"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 0.05, y: 0 }}
        transition={{ duration: 1.6, delay: 0.3, ease }}
        className="pointer-events-none absolute -right-[8vw] -bottom-[6vw] w-[80vw] max-w-none select-none md:w-[56vw]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pt-32 pb-16 md:px-8 md:pt-40 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16 lg:pb-20">
        <div>
          <h1 className="text-[clamp(2.7rem,5.4vw,5rem)] leading-[0.98]">
            {lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, delay: 0.15 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7, ease }}>
            <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-paper/85 md:text-xl">
              Advocacia trabalhista, do consumidor e previdenciária. Se você está perdido diante de um problema com o trabalho,
              com uma empresa ou com o INSS, pode me chamar.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" variant="light" onClick={() => scrollToId("contato")}>
                Contar o meu caso
              </Button>
              <Button size="lg" variant="outline" className="border-paper/40 text-paper hover:bg-paper/10" asChild>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-4" />
                  Conversar no WhatsApp
                </a>
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease }}
          className="rounded-md bg-paper p-6 text-ink shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] md:p-8"
        >
          <h2 className="font-display text-2xl md:text-[1.75rem]">Por onde começamos?</h2>
          <p className="mt-2 text-sm text-muted-foreground">Escolha o que mais se parece com a sua situação.</p>
          <ul className="mt-5 flex flex-col gap-2">
            {areas.map((a, i) => (
              <motion.li
                key={a.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 1.05 + i * 0.09, ease }}
              >
                <button
                  type="button"
                  onClick={() => choose(a.id)}
                  className="group flex w-full items-center justify-between gap-4 rounded-md border border-border bg-background/60 px-4 py-3 text-left transition-colors hover:border-teal hover:bg-paper"
                >
                  <span>
                    <span className="block font-semibold">{a.trigger}</span>
                    <span className="mt-0.5 block text-sm text-muted-foreground">{a.name}</span>
                  </span>
                  <ArrowDown className="size-4 shrink-0 text-teal-deep transition-transform group-hover:translate-y-0.5" />
                </button>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
        className="relative border-t border-paper/15"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-10 gap-y-2 px-5 py-5 text-sm text-paper/75 md:px-8">
          <span>
            Dra. {office.name}, {office.tagline.toLowerCase()}
            {office.oab && `, ${office.oab}`}
          </span>
          <span>{office.city} e atendimento online em todo o Brasil</span>
        </div>
      </motion.div>
    </section>
  )
}
