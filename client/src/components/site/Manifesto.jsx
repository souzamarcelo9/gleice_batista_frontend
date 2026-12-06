import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Reveal } from "./Reveal"
import { scrollToId } from "@/hooks/useCaseArea"

const ease = [0.22, 1, 0.36, 1]

// Seção com a arte "Direito não é aquilo que alguém pode te dar..." do Instagram
export default function Manifesto() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const imgY = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"])

  return (
    <section ref={ref} className="overflow-hidden bg-[#1c1f20] py-20 text-paper md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <motion.div
          initial={{ clipPath: "inset(12% 12% 12% 12% round 6px)", opacity: 0 }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0% round 6px)", opacity: 1 }}
          viewport={{ once: true, margin: "0px 0px -15% 0px" }}
          transition={{ duration: 1.2, ease }}
          className="relative aspect-square overflow-hidden rounded-md shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)]"
        >
          <motion.img
            src="/direito-frase.jpg"
            alt="Direito não é aquilo que alguém pode te dar e sim aquilo que ninguém pode te tirar!"
            loading="lazy"
            style={{ y: imgY, scale: 1.1 }}
            className="size-full object-cover"
          />
        </motion.div>

        <div>
          <Reveal>
            <span aria-hidden="true" className="block h-px w-16 bg-[#c9ae6b]" />
            <h2 className="mt-8 text-4xl leading-[1.08] md:text-5xl">Direito não é favor.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-paper/80">
              Salário, FGTS, o benefício do INSS, a devolução de uma cobrança indevida: nada disso depende da boa vontade de
              ninguém. Está na lei.
            </p>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-paper/80">
              Meu trabalho é garantir que o que é seu continue sendo seu.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <Button size="lg" variant="light" className="mt-10" onClick={() => scrollToId("contato")}>
              Quero saber quais são os meus direitos
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
