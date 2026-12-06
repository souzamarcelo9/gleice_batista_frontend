import { useState } from "react"
import { BadgeCheck, Compass, MessagesSquare, MonitorSmartphone, UserRound } from "lucide-react"
import { Reveal } from "./Reveal"
import { InstagramIcon as Instagram } from "./Icons"
import { about, office, principles } from "@/lib/content"

const icons = [UserRound, MessagesSquare, Compass, MonitorSmartphone]

function Portrait() {
  const [failed, setFailed] = useState(false)
  return (
    <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
      <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-md border border-teal/60" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-petrol">
        {!failed ? (
          <img
            src={office.photo}
            alt={`Dra. ${office.name}, advogada`}
            className="size-full object-cover"
            onError={() => setFailed(true)}
            loading="lazy"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-6 p-10 text-paper">
            <img src="/logo-white.png" alt="Gleice Batista Advocacia" className="w-4/5" />
          </div>
        )}
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="sobre" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal y={0} x={-30}>
          <Portrait />
        </Reveal>

        <div>
          <Reveal>
            <h2 className="text-4xl leading-[1.08] md:text-5xl">Dra. {office.name}</h2>
            <p className="mt-2 text-muted-foreground">{office.tagline}{office.oab && `, ${office.oab}`}</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex max-w-[62ch] flex-col gap-5 text-lg leading-relaxed">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 20)}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.15}>
            <ul className="mt-8 flex flex-col gap-2.5">
              {about.credentials.map((c) => (
                <li key={c} className="flex items-start gap-2.5 text-[0.95rem]">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-teal-deep" />
                  {c}
                </li>
              ))}
            </ul>
            <a href={office.instagram} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-[0.95rem] font-medium text-teal-deep underline-offset-4 hover:underline">
              <Instagram className="size-4" /> Dicas jurídicas toda semana em {office.instagramHandle}
            </a>
          </Reveal>

          <div className="mt-12 grid gap-px overflow-hidden rounded-md border bg-border sm:grid-cols-2">
            {principles.map((p, i) => {
              const Icon = icons[i]
              return (
                <Reveal key={p.title} delay={0.05 * i} className="bg-paper p-6">
                  <Icon className="size-5 text-teal-deep" />
                  <h3 className="mt-3 font-sans text-base font-semibold">{p.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">{p.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
