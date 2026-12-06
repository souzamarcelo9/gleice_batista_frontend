const BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "")
const TOKEN_KEY = "gb_admin_token"

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
}

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message)
    this.status = status
    this.errors = errors || {}
  }
}

export async function api(path, { method = "GET", body, auth = false, raw = false } = {}) {
  const headers = {}
  if (body !== undefined) headers["Content-Type"] = "application/json"
  const token = tokenStore.get()
  if (auth && token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(`${BASE}/api${path}`, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined })
  } catch {
    throw new ApiError("Não foi possível conectar ao servidor. Verifique sua internet e tente de novo.", 0)
  }
  if (raw && res.ok) return res
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    if (res.status === 401 && auth) {
      tokenStore.clear()
      window.dispatchEvent(new Event("gb:logout"))
    }
    throw new ApiError(data.message || "Algo deu errado. Tente novamente.", res.status, data.errors)
  }
  return data
}

// Monta o endereço de uma imagem enviada pelo painel (/api/media/:id),
// considerando a API em outro domínio quando VITE_API_URL estiver definida.
export function mediaUrl(src) {
  if (!src) return ""
  return src.startsWith("/api/") ? `${BASE}${src}` : src
}

// Reduz a imagem no navegador (máx. 1600 px, WEBP) e envia ao servidor.
export async function uploadImage(file, { maxSize = 1600, quality = 0.82 } = {}) {
  if (!file?.type?.startsWith("image/")) throw new ApiError("Escolha um arquivo de imagem (JPG, PNG ou WEBP).", 400)

  let blob = file
  let width
  let height
  if (file.type !== "image/gif") {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
    width = Math.round(bitmap.width * scale)
    height = Math.round(bitmap.height * scale)
    const canvas = document.createElement("canvas")
    canvas.width = width
    canvas.height = height
    canvas.getContext("2d").drawImage(bitmap, 0, 0, width, height)
    blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", quality))
    if (!blob || blob.type !== "image/webp") {
      blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality))
    }
  }
  if (blob.size > 4 * 1024 * 1024) throw new ApiError("Imagem grande demais mesmo após a compressão. O limite é 4 MB.", 413)

  let res
  try {
    res = await fetch(`${BASE}/api/media`, {
      method: "POST",
      headers: {
        "Content-Type": blob.type,
        Authorization: `Bearer ${tokenStore.get()}`,
        "X-Filename": encodeURIComponent(file.name),
        ...(width && { "X-Width": String(width), "X-Height": String(height) }),
      },
      body: blob,
    })
  } catch {
    throw new ApiError("Não foi possível enviar a imagem. Verifique sua internet e tente de novo.", 0)
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new ApiError(data.message || "Não foi possível enviar a imagem.", res.status)
  return data // { id, url, size }
}
