import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatDate(value, opts = { day: "2-digit", month: "long", year: "numeric" }) {
  if (!value) return ""
  return new Date(value).toLocaleDateString("pt-BR", opts)
}
