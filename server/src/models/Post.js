import mongoose from "mongoose"
import slugify from "slugify"

export const CATEGORIES = ["trabalhista", "consumidor", "previdenciario", "civel", "geral"]

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    slug: { type: String, unique: true, index: true },
    excerpt: { type: String, trim: true, maxlength: 400 },
    content: { type: String, required: true },
    coverImage: { type: String, trim: true, default: "" },
    category: { type: String, enum: CATEGORIES, default: "geral" },
    tags: [{ type: String, trim: true, lowercase: true }],
    published: { type: Boolean, default: false, index: true },
    publishedAt: { type: Date },
    readingMinutes: { type: Number, default: 1 },
    views: { type: Number, default: 0 },
    seo: {
      title: { type: String, trim: true, maxlength: 70 },
      description: { type: String, trim: true, maxlength: 170 },
    },
    author: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
)

postSchema.pre("validate", async function () {
  if (this.isModified("title") || !this.slug) {
    const base = slugify(this.title, { lower: true, strict: true, locale: "pt" }) || "artigo"
    let slug = base
    let n = 2
    while (await mongoose.models.Post.exists({ slug, _id: { $ne: this._id } })) {
      slug = `${base}-${n++}`
    }
    this.slug = slug
  }
  if (this.isModified("content")) {
    const words = this.content.trim().split(/\s+/).length
    this.readingMinutes = Math.max(1, Math.round(words / 200))
    if (!this.excerpt) {
      const plain = this.content.replace(/[#>*_`\[\]()!-]/g, "").replace(/\s+/g, " ").trim()
      this.excerpt = plain.slice(0, 220) + (plain.length > 220 ? "…" : "")
    }
  }
  if (this.isModified("published") && this.published && !this.publishedAt) {
    this.publishedAt = new Date()
  }
})

export const Post = mongoose.model("Post", postSchema)
