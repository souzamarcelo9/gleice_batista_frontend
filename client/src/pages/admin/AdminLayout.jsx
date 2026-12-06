import { Navigate, NavLink, Outlet, useLocation } from "react-router-dom"
import { ExternalLink, FileText, LogOut, UserCog, Users } from "lucide-react"
import { Monogram } from "@/components/site/Icons"
import { useAuth } from "@/hooks/useAuth"
import { cn } from "@/lib/utils"

const nav = [
  { to: "/admin", label: "Contatos", icon: Users, end: true },
  { to: "/admin/artigos", label: "Artigos", icon: FileText },
  { to: "/admin/conta", label: "Minha conta", icon: UserCog },
]

export default function AdminLayout() {
  const { user, loading, logout } = useAuth()
  const location = useLocation()

  if (loading) return <div className="grid min-h-screen place-items-center text-muted-foreground">Carregando…</div>
  if (!user) return <Navigate to="/admin/login" state={{ from: location.pathname }} replace />

  const linkCls = ({ isActive }) =>
    cn(
      "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
      isActive ? "bg-paper/10 text-paper" : "text-paper/65 hover:bg-paper/5 hover:text-paper"
    )

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[15rem_1fr]">
      <meta name="robots" content="noindex" />
      <aside className="sticky top-0 z-30 flex flex-col bg-ink text-paper lg:h-screen">
        <div className="flex items-center gap-3 px-5 py-4 lg:py-6">
          <Monogram light className="h-8" />
          <div className="leading-tight">
            <p className="font-display">Painel</p>
            <p className="text-xs text-paper/60">{user.name}</p>
          </div>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-1 lg:flex-col lg:pb-0">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkCls}>
              <Icon className="size-4" /> <span className="whitespace-nowrap">{label}</span>
            </NavLink>
          ))}
          <a href="/" target="_blank" rel="noopener noreferrer" className={linkCls({ isActive: false })}>
            <ExternalLink className="size-4" /> <span className="whitespace-nowrap">Ver site</span>
          </a>
          <button onClick={logout} className={cn(linkCls({ isActive: false }), "lg:mt-auto lg:mb-4")}>
            <LogOut className="size-4" /> Sair
          </button>
        </nav>
      </aside>
      <main className="min-w-0 px-5 py-8 md:px-10 md:py-10">
        <Outlet />
      </main>
    </div>
  )
}
