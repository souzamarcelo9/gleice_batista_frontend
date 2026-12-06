import jwt from "jsonwebtoken"
import { User } from "../models/User.js"

export function signToken(user) {
  return jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" })
}

function readToken(req) {
  const header = req.headers.authorization || ""
  return header.startsWith("Bearer ") ? header.slice(7) : null
}

export async function requireAuth(req, res, next) {
  const token = readToken(req)
  if (!token) return res.status(401).json({ message: "Faça login para continuar." })
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(payload.sub)
    if (!user) return res.status(401).json({ message: "Sessão inválida. Faça login novamente." })
    req.user = user
    next()
  } catch {
    return res.status(401).json({ message: "Sessão expirada. Faça login novamente." })
  }
}

// Não bloqueia; só identifica o admin quando houver token válido
export async function optionalAuth(req, _res, next) {
  const token = readToken(req)
  if (token) {
    try {
      const payload = jwt.verify(token, process.env.JWT_SECRET)
      req.user = await User.findById(payload.sub)
    } catch {
      /* visitante comum */
    }
  }
  next()
}
