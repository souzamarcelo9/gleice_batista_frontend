import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { LockKeyhole, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "./Icons"
import { useAuth } from "@/hooks/useAuth"
import { cn } from "@/lib/utils"

const links = [
  { href: "#areas", label: "Áreas de atuação" },
  { href: "#como-funciona", label: "Como eu trabalho" },
  { href: "#sobre", label: "Sobre" },
  { href: "#duvidas", label: "Dúvidas" },
  { href: "/blog", label: "Artigos", route: true },
]

export default function Header() {
  const { pathname } = useLocation()
  const isHome = pathname === "/"
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { user } = useAuth()
  const adminLabel = user ? "Painel" : "Área restrita"

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  const solid = scrolled || !isHome || open
  const to = (l) => (l.route ? l.href : isHome ? l.href : `/${l.href}`)

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,color] duration-300",
        solid ? "bg-paper/95 text-ink shadow-[0_1px_0_var(--border)] backdrop-blur" : "bg-transparent text-paper"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="Página inicial">
          <Logo light={!solid} className="h-9 md:h-11 xl:h-12" />
        </Link>

        <nav className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-7" aria-label="Principal">
          {links.map((l) =>
            l.route || !isHome ? (
              <Link key={l.href} to={to(l)} className="text-sm font-medium opacity-85 transition-opacity hover:opacity-100">
                {l.label}
              </Link>
            ) : (
              <a key={l.href} href={l.href} className="text-sm font-medium opacity-85 transition-opacity hover:opacity-100">
                {l.label}
              </a>
            )
          )}
          <Link
            to="/admin"
            title={adminLabel}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-sm font-medium transition-colors xl:px-3",
              solid ? "border-input hover:bg-accent" : "border-paper/35 hover:bg-paper/10"
            )}
          >
            <LockKeyhole className="size-3.5" />
            {/* em notebooks menores só o cadeado aparece, para o menu caber numa linha */}
            <span className="sr-only xl:not-sr-only">{adminLabel}</span>
          </Link>
          <Button asChild variant={solid ? "default" : "light"}>
            <a href={isHome ? "#contato" : "/#contato"}>Falar com a advogada</a>
          </Button>
        </nav>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="menu-mobile"
            aria-label="Principal"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t bg-paper lg:hidden"
          >
            <div className="flex flex-col px-5 py-4">
              {links.map((l) => (
                <Link key={l.href} to={to(l)} onClick={() => setOpen(false)} className="border-b py-3.5 font-display text-xl last:border-0">
                  {l.label}
                </Link>
              ))}
              <Button asChild size="lg" className="mt-4">
                <a href={isHome ? "#contato" : "/#contato"} onClick={() => setOpen(false)}>
                  Falar com a advogada
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="mt-2">
                <Link to="/admin" onClick={() => setOpen(false)}>
                  <LockKeyhole /> {adminLabel}
                </Link>
              </Button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
