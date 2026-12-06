import mongoose from "mongoose"

export const AREAS = ["trabalhista", "consumidor", "previdenciario", "civel", "outro"]
export const LEAD_STATUS = ["novo", "em_contato", "cliente", "arquivado"]

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
    area: { type: String, enum: AREAS, default: "outro" },
    message: { type: String, trim: true, maxlength: 3000 },
    preferredContact: { type: String, enum: ["whatsapp", "telefone", "email"], default: "whatsapp" },
    source: { type: String, default: "formulario", maxlength: 60 },
    consent: { type: Boolean, required: true },
    status: { type: String, enum: LEAD_STATUS, default: "novo", index: true },
    notes: { type: String, trim: true, maxlength: 5000, default: "" },
    meta: {
      userAgent: String,
      referrer: String,
      utm: { source: String, medium: String, campaign: String },
    },
  },
  { timestamps: true }
)

leadSchema.index({ createdAt: -1 })
leadSchema.index({ name: "text", email: "text", phone: "text", message: "text" })

export const Lead = mongoose.model("Lead", leadSchema)
