import { useRef } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { Reveal } from "./Reveal"
import { steps } from "@/lib/content"

export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="como-funciona" className="bg-paper py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-4xl leading-[1.08] md:text-5xl">Como eu trabalho</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
            Antes de falar em processo, eu quero entender a sua história. A partir dela, você sabe exatamente qual é o caminho.
          </p>
        </Reveal>

        <ol ref={ref} className="relative">
          <span aria-hidden="true" className="absolute top-2 bottom-2 left-[1.15rem] w-px bg-border" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: progress }}
            className="absolute top-2 bottom-2 left-[1.15rem] w-px origin-top bg-teal"
          />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.05} className="relative pb-12 pl-16 last:pb-0">
              <span className="absolute top-0 left-0 grid size-[2.3rem] place-items-center rounded-full border border-teal bg-paper font-display text-lg text-teal-deep">
                {i + 1}
              </span>
              <h3 className="pt-1 text-2xl leading-tight">{s.title}</h3>
              <p className="mt-2 max-w-[52ch] leading-relaxed text-muted-foreground">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
