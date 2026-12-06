import mongoose from "mongoose"

// Imagens enviadas pelo painel (capas e imagens dentro dos artigos).
// Ficam no próprio MongoDB; o painel já reduz e comprime antes de enviar.
const mediaSchema = new mongoose.Schema(
  {
    filename: { type: String, trim: true, maxlength: 200 },
    contentType: { type: String, required: true },
    size: { type: Number, required: true },
    width: Number,
    height: Number,
    data: { type: Buffer, required: true, select: false },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
)

export const Media = mongoose.model("Media", mediaSchema)
