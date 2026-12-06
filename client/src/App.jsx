import { lazy, Suspense, useEffect } from "react"
import { Route, Routes, useLocation } from "react-router-dom"
import SiteLayout from "@/components/site/SiteLayout"
import Home from "@/pages/Home"
import NotFound from "@/pages/NotFound"

// O painel é carregado sob demanda, para não pesar o site público
const Blog = lazy(() => import("@/pages/Blog"))
const BlogPost = lazy(() => import("@/pages/BlogPost"))
const AdminLayout = lazy(() => import("@/pages/admin/AdminLayout"))
const Login = lazy(() => import("@/pages/admin/Login"))
const Leads = lazy(() => import("@/pages/admin/Leads"))
const Posts = lazy(() => import("@/pages/admin/Posts"))
const PostEditor = lazy(() => import("@/pages/admin/PostEditor"))
const Account = lazy(() => import("@/pages/admin/Account"))

function ScrollReset() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollReset />
      <Suspense fallback={<div className="grid min-h-screen place-items-center text-muted-foreground">Carregando…</div>}>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route index element={<Home />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="*" element={<NotFound />} />
          </Route>
          <Route path="admin/login" element={<Login />} />
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<Leads />} />
            <Route path="artigos" element={<Posts />} />
            <Route path="artigos/novo" element={<PostEditor />} />
            <Route path="artigos/:id" element={<PostEditor />} />
            <Route path="conta" element={<Account />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  )
}
