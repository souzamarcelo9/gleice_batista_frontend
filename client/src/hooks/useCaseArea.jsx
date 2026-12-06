import { createContext, useContext, useState } from "react"

// Área escolhida pelo visitante (no topo ou nas abas), compartilhada com o formulário
const CaseAreaContext = createContext(null)

export function CaseAreaProvider({ children }) {
  const [area, setArea] = useState("consumidor")
  const [formArea, setFormArea] = useState("")
  return <CaseAreaContext.Provider value={{ area, setArea, formArea, setFormArea }}>{children}</CaseAreaContext.Provider>
}

export const useCaseArea = () => useContext(CaseAreaContext)

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" })
}
