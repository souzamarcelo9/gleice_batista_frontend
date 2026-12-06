import { connectDB } from "./config/db.js"
import { createApp } from "./app.js"
import { ensureAdmin } from "./ensureAdmin.js"

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET não definido no .env")
  process.exit(1)
}

const PORT = process.env.PORT || 5000

try {
  await connectDB()
  await ensureAdmin()
  createApp().listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`))
} catch (err) {
  console.error("Falha ao iniciar:", err.message)
  process.exit(1)
}
