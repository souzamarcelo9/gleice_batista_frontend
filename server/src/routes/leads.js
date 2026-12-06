import { Router } from "express"
import rateLimit from "express-rate-limit"
import { z } from "zod"
import { Lead, AREAS, LEAD_STATUS } from "../models/Lead.js"
import { requireAuth } from "../middleware/auth.js"
import { validate } from "../middleware/validate.js"

const router = Router()

const createLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 8,
  message: { message: "Recebemos várias mensagens deste dispositivo. Tente novamente mais tarde ou chame no WhatsApp." },
})

const createSchema = z.object({
  name: z.string().trim().min(3, "Informe seu nome completo.").max(120),
  email: z.union([z.literal(""), z.string().trim().toLowerCase().email("Informe um e-mail válido.")]).optional(),
  phone: z
    .string()
    .trim()
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Informe um telefone com DDD."),
  area: z.enum(AREAS).default("outro"),
  message: z.string().trim().max(3000, "A mensagem pode ter até 3000 caracteres.").optional(),
  preferredContact: z.enum(["whatsapp", "telefone", "email"]).default("whatsapp"),
  source: z.string().trim().max(60).optional(),
  consent: z.literal(true, { error: "É preciso autorizar o contato." }),
  website: z.string().optional(), // honeypot anti-spam
  utm: z.object({ source: z.string().optional(), medium: z.string().optional(), campaign: z.string().optional() }).optional(),
})

// Público: recebe o formulário do site
router.post("/", createLimiter, validate(createSchema), async (req, res) => {
  const { website, utm, ...data } = req.body
  if (website) return res.status(201).json({ ok: true }) // robô: finge sucesso e descarta
  await Lead.create({
    ...data,
    meta: { userAgent: req.get("user-agent"), referrer: req.get("referer"), utm },
  })
  res.status(201).json({ ok: true, message: "Mensagem recebida. Retornaremos em até 1 dia útil." })
})

// Daqui para baixo, apenas o painel
router.use(requireAuth)

router.get("/stats", async (_req, res) => {
  const since = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
  const [byStatus, byArea, last30] = await Promise.all([
    Lead.aggregate([{ $group: { _id: "$status", total: { $sum: 1 } } }]),
    Lead.aggregate([{ $group: { _id: "$area", total: { $sum: 1 } } }]),
    Lead.countDocuments({ createdAt: { $gte: since } }),
  ])
  const toObj = (arr) => Object.fromEntries(arr.map((i) => [i._id, i.total]))
  res.json({ byStatus: toObj(byStatus), byArea: toObj(byArea), last30 })
})

router.get("/", async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1)
  const limit = Math.min(100, parseInt(req.query.limit) || 20)
  const filter = {}
  if (LEAD_STATUS.includes(req.query.status)) filter.status = req.query.status
  if (AREAS.includes(req.query.area)) filter.area = req.query.area
  if (req.query.q) {
    const rx = new RegExp(req.query.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i")
    filter.$or = [{ name: rx }, { email: rx }, { phone: rx }, { message: rx }]
  }
  const [items, total] = await Promise.all([
    Lead.find(filter).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit),
    Lead.countDocuments(filter),
  ])
  res.json({ items, total, page, pages: Math.ceil(total / limit) || 1 })
})

router.get("/export.csv", async (_req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 }).lean()
  const cols = ["createdAt", "name", "phone", "email", "area", "status", "preferredContact", "message", "notes"]
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""').replace(/\r?\n/g, " ")}"`
  const rows = leads.map((l) => cols.map((c) => esc(c === "createdAt" ? new Date(l.createdAt).toLocaleString("pt-BR") : l[c])).join(";"))
  res.setHeader("Content-Type", "text/csv; charset=utf-8")
  res.setHeader("Content-Disposition", 'attachment; filename="leads.csv"')
  res.send("﻿" + [cols.join(";"), ...rows].join("\n"))
})

const updateSchema = z.object({
  status: z.enum(LEAD_STATUS).optional(),
  notes: z.string().max(5000).optional(),
})

router.patch("/:id", validate(updateSchema), async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
  if (!lead) return res.status(404).json({ message: "Contato não encontrado." })
  res.json(lead)
})

router.delete("/:id", async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id)
  if (!lead) return res.status(404).json({ message: "Contato não encontrado." })
  res.json({ ok: true })
})

export default router
