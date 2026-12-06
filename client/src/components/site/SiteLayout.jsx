import { Outlet } from "react-router-dom"
import Header from "./Header"
import Footer from "./Footer"
import WhatsAppFloat from "./WhatsAppFloat"
import { CaseAreaProvider } from "@/hooks/useCaseArea"

export default function SiteLayout() {
  return (
    <CaseAreaProvider>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-paper focus:px-4 focus:py-2">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat />
    </CaseAreaProvider>
  )
}
