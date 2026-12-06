import { Router } from "express"
import express from "express"
import mongoose from "mongoose"
import { Media } from "../models/Media.js"
import { requireAuth } from "../middleware/auth.js"

const router = Router()
const MAX_BYTES = 4 * 1024 * 1024
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif"]

// Assinaturas dos formatos aceitos, para não confiar só no cabeçalho
function sniff(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg"
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png"
  if (buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP") return "image/webp"
  if (buf.subarray(0, 3).toString() === "GIF") return "image/gif"
  return null
}

// Envio: corpo binário da imagem; nome e dimensões vão nos cabeçalhos
router.post(
  "/",
  requireAuth,
  express.raw({ type: ALLOWED, limit: MAX_BYTES }),
  async (req, res) => {
    if (!Buffer.isBuffer(req.body) || !req.body.length) {
      return res.status(400).json({ message: "Envie uma imagem JPG, PNG, WEBP ou GIF de até 4 MB." })
    }
    const type = sniff(req.body)
    if (!type) return res.status(400).json({ message: "O arquivo enviado não é uma imagem válida." })
    const media = await Media.create({
      filename: decodeURIComponent(req.get("x-filename") || "imagem"),
      contentType: type,
      size: req.body.length,
      width: parseInt(req.get("x-width")) || undefined,
      height: parseInt(req.get("x-height")) || undefined,
      data: req.body,
      uploadedBy: req.user._id,
    })
    res.status(201).json({ id: media._id, url: `/api/media/${media._id}`, size: media.size })
  }
)

// Público: entrega a imagem com cache longo (o conteúdo de um id nunca muda)
router.get("/:id", async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).end()
  const media = await Media.findById(req.params.id).select("+data contentType size")
  if (!media) return res.status(404).end()
  res.set({
    "Content-Type": media.contentType,
    "Content-Length": media.size,
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  })
  res.send(media.data)
})

router.delete("/:id", requireAuth, async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(404).json({ message: "Imagem não encontrada." })
  await Media.findByIdAndDelete(req.params.id)
  res.json({ ok: true })
})

export default router
