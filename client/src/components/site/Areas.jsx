import { AnimatePresence, motion } from "framer-motion"
import { MessageSquareQuote } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Reveal } from "./Reveal"
import { areas } from "@/lib/content"
import { scrollToId, useCaseArea } from "@/hooks/useCaseArea"
import { cn } from "@/lib/utils"

export default function Areas() {
  const { area, setArea, setFormArea } = useCaseArea()

  const askAnalysis = (id) => {
    setFormArea(id)
    scrollToId("contato")
  }

  return (
    <section id="areas" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-4xl leading-[1.08] md:text-5xl">Áreas de atuação</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Escolha a área mais próxima da sua situação e veja como posso ajudar. Se não souber em qual ela se encaixa, me chame assim mesmo.
          </p>
        </Reveal>

        <Tabs value={area} onValueChange={setArea} className="mt-12 gap-0 lg:mt-16 lg:grid lg:grid-cols-[19rem_1fr] lg:gap-14">
          <Reveal delay={0.1}>
            <TabsList className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4 lg:flex lg:flex-col lg:items-stretch lg:gap-0">
              {areas.map((a) => (
                <TabsTrigger
                  key={a.id}
                  value={a.id}
                  className={cn(
                    "relative justify-center rounded-md border px-2 py-2.5 lg:block lg:justify-start lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-5 lg:text-left lg:whitespace-normal",
                    "data-[state=active]:border-petrol data-[state=active]:bg-petrol data-[state=active]:text-paper lg:data-[state=active]:bg-transparent lg:data-[state=active]:text-ink",
                    "data-[state=inactive]:text-muted-foreground hover:text-ink"
                  )}
                >
                  <span className="font-display text-base sm:text-lg lg:hidden">{a.short}</span>
                  <span className="hidden font-display lg:block lg:text-[1.75rem] lg:leading-tight">{a.name}</span>
                  <span className="hidden text-sm font-normal text-muted-foreground lg:mt-1.5 lg:block">{a.trigger}</span>
                  {area === a.id && (
                    <motion.span
                      layoutId="area-marker"
                      className="absolute top-0 bottom-0 -left-5 hidden w-[3px] bg-teal lg:block"
                      transition={{ type: "spring", stiffness: 400, damping: 36 }}
                    />
                  )}
                </TabsTrigger>
              ))}
            </TabsList>
          </Reveal>

          <div className="mt-8 lg:mt-0">
            <AnimatePresence mode="wait" initial={false}>
              {areas
                .filter((a) => a.id === area)
                .map((a) => (
                  <TabsContent key={a.id} value={a.id} forceMount asChild>
                    <motion.div
                      initial={{ opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="rounded-md bg-paper p-6 md:p-10"
                    >
                      <p className="max-w-[60ch] text-lg leading-relaxed">{a.summary}</p>

                      <div className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                        {a.services.map((s, i) => (
                          <motion.div
                            key={s.title}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.08 + i * 0.05 }}
                            className="border-t border-teal/40 pt-4"
                          >
                            <h3 className="font-sans text-base font-semibold">{s.title}</h3>
                            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">{s.text}</p>
                          </motion.div>
                        ))}
                      </div>

                      <div className="mt-10 rounded-md bg-background p-5 md:p-6">
                        <p className="flex items-center gap-2 text-sm font-semibold">
                          <MessageSquareQuote className="size-4 text-teal-deep" />
                          Dúvidas que eu ouço com frequência
                        </p>
                        <ul className="mt-3 flex flex-col gap-2">
                          {a.situations.map((s) => (
                            <li key={s} className="font-display text-lg leading-snug text-ink/85">
                              “{s}”
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <Button size="lg" className="h-auto min-h-12 py-3 whitespace-normal" onClick={() => askAnalysis(a.id)}>
                          {a.cta}
                        </Button>
                        <span className="text-sm text-muted-foreground">Eu mesma leio e respondo cada mensagem.</span>
                      </div>
                    </motion.div>
                  </TabsContent>
                ))}
            </AnimatePresence>
          </div>
        </Tabs>
      </div>
    </section>
  )
}
