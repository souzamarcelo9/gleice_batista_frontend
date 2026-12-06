import path from "node:path"
import fs from "node:fs"
import express from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import authRoutes from "./routes/auth.js"
import leadRoutes from "./routes/leads.js"
import postRoutes from "./routes/posts.js"
import mediaRoutes from "./routes/media.js"

export function createApp() {
  const app = express()
  app.set("trust proxy", 1)

  const origins = (process.env.CORS_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean)
  app.use(helmet({ contentSecurityPolicy: false, crossOriginResourcePolicy: false }))
  app.use(cors({ origin: origins.length ? origins : true }))
  app.use(express.json({ limit: "1mb" }))
  if (process.env.NODE_ENV !== "test") app.use(morgan("dev"))

  app.get("/api/health", (_req, res) => res.json({ ok: true }))
  app.use("/api/auth", authRoutes)
  app.use("/api/leads", leadRoutes)
  app.use("/api/posts", postRoutes)
  app.use("/api/media", mediaRoutes)
  app.use("/api", (_req, res) => res.status(404).json({ message: "Rota não encontrada." }))

  // Em produção, serve o site React a partir do mesmo servidor
  const dist = path.resolve(import.meta.dirname, "../../client/dist")
  if (process.env.NODE_ENV === "production" && fs.existsSync(dist)) {
    app.use(express.static(dist, { maxAge: "7d", index: false }))
    app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, "index.html")))
  }

  // Erros
  app.use((err, _req, res, _next) => {
    if (err.type === "entity.too.large") return res.status(413).json({ message: "Imagem grande demais. O limite é 4 MB." })
    if (err.code === 11000) return res.status(409).json({ message: "Registro duplicado." })
    if (err.name === "ValidationError") return res.status(400).json({ message: err.message })
    console.error(err)
    res.status(500).json({ message: "Erro interno. Tente novamente em instantes." })
  })

  return app
}
