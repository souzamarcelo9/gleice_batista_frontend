import { Router } from "express"
import mongoose from "mongoose"
import { z } from "zod"
import { Post, CATEGORIES } from "../models/Post.js"
import { optionalAuth, requireAuth } from "../middleware/auth.js"
import { validate } from "../middleware/validate.js"

const router = Router()

// Público: lista de artigos publicados. Com ?all=1 e login, inclui rascunhos.
router.get("/", optionalAuth, async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page) || 1)
  const limit = Math.min(50, parseInt(req.query.limit) || 9)
  const filter = {}
  if (!(req.user && req.query.all === "1")) filter.published = true
  if (CATEGORIES.includes(req.query.category)) filter.category = req.query.category
  if (req.query.q) {
    const rx = new RegExp(req.query.q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i")
    filter.$or = [{ title: rx }, { excerpt: rx }, { tags: rx }]
  }
  const [items, total] = await Promise.all([
    Post.find(filter)
      .select("-content")
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit),
    Post.countDocuments(filter),
  ])
  res.json({ items, total, page, pages: Math.ceil(total / limit) || 1 })
})

// Painel: busca por id (inclui rascunho)
router.get("/id/:id", requireAuth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Artigo não encontrado." })
  const post = await Post.findById(req.params.id)
  if (!post) return res.status(404).json({ message: "Artigo não encontrado." })
  res.json(post)
})

// Público: artigo pelo slug
router.get("/:slug", optionalAuth, async (req, res) => {
  const filter = { slug: req.params.slug }
  if (!req.user) filter.published = true
  const post = await Post.findOneAndUpdate(filter, { $inc: { views: req.user ? 0 : 1 } }, { new: true }).populate("author", "name")
  if (!post) return res.status(404).json({ message: "Artigo não encontrado." })
  const related = await Post.find({ published: true, category: post.category, _id: { $ne: post._id } })
    .select("title slug excerpt coverImage category publishedAt readingMinutes")
    .sort({ publishedAt: -1 })
    .limit(3)
  res.json({ post, related })
})

const postSchema = z.object({
  title: z.string().trim().min(5, "O título precisa ter pelo menos 5 caracteres.").max(180),
  excerpt: z.string().trim().max(400).optional().default(""),
  content: z.string().trim().min(20, "Escreva o conteúdo do artigo."),
  coverImage: z
    .union([z.literal(""), z.string().trim().regex(/^\/api\/media\/[a-f0-9]{24}$/), z.string().trim().url("Informe um link de imagem válido.")])
    .optional()
    .default(""),
  category: z.enum(CATEGORIES).default("geral"),
  tags: z.array(z.string().trim().min(1)).max(12).optional().default([]),
  published: z.boolean().default(false),
  seo: z.object({ title: z.string().max(70).optional(), description: z.string().max(170).optional() }).optional(),
})

router.post("/", requireAuth, validate(postSchema), async (req, res) => {
  const post = await Post.create({ ...req.body, author: req.user._id })
  res.status(201).json(post)
})

router.put("/:id", requireAuth, validate(postSchema), async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Artigo não encontrado." })
  const post = await Post.findById(req.params.id)
  if (!post) return res.status(404).json({ message: "Artigo não encontrado." })
  post.set(req.body)
  await post.save()
  res.json(post)
})

router.delete("/:id", requireAuth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Artigo não encontrado." })
  const post = await Post.findByIdAndDelete(req.params.id)
  if (!post) return res.status(404).json({ message: "Artigo não encontrado." })
  res.json({ ok: true })
})

export default router
