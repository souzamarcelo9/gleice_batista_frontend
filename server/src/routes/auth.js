import { Router } from "express"
import rateLimit from "express-rate-limit"
import { z } from "zod"
import { User } from "../models/User.js"
import { requireAuth, signToken } from "../middleware/auth.js"
import { validate } from "../middleware/validate.js"

const router = Router()

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  message: { message: "Muitas tentativas de login. Aguarde 15 minutos." },
})

const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email("Informe um e-mail válido."),
  password: z.string({ error: "Informe a senha." }).min(1, "Informe a senha."),
})

router.post("/login", loginLimiter, validate(loginSchema), async (req, res) => {
  const user = await User.findOne({ email: req.body.email }).select("+password")
  if (!user || !(await user.checkPassword(req.body.password))) {
    return res.status(401).json({ message: "E-mail ou senha incorretos." })
  }
  res.json({ token: signToken(user), user: { id: user._id, name: user.name, email: user.email } })
})

router.get("/me", requireAuth, (req, res) => {
  const { _id, name, email } = req.user
  res.json({ user: { id: _id, name, email } })
})

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Informe a senha atual."),
  newPassword: z.string().min(8, "A nova senha precisa ter pelo menos 8 caracteres."),
})

router.put("/password", requireAuth, validate(passwordSchema), async (req, res) => {
  const user = await User.findById(req.user._id).select("+password")
  if (!(await user.checkPassword(req.body.currentPassword))) {
    return res.status(400).json({ message: "A senha atual não confere." })
  }
  user.password = req.body.newPassword
  await user.save()
  res.json({ message: "Senha alterada." })
})

export default router
