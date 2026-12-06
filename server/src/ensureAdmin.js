import { User } from "./models/User.js"

// Cria o usuário administrador na primeira inicialização, a partir do .env
export async function ensureAdmin() {
  const { ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_NAME } = process.env
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) return
  const exists = await User.exists({ email: ADMIN_EMAIL.toLowerCase() })
  if (!exists) {
    await User.create({ name: ADMIN_NAME || "Administradora", email: ADMIN_EMAIL, password: ADMIN_PASSWORD })
    console.log(`Usuário admin criado: ${ADMIN_EMAIL}`)
  }
}
