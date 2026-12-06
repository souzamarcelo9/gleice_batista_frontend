import { Link } from "react-router-dom"
import { areaLabel } from "@/lib/content"
import { cn, formatDate } from "@/lib/utils"
import { mediaUrl } from "@/lib/api"

export function PostMeta({ post, className }) {
  return (
    <p className={cn("flex flex-wrap gap-x-3 text-sm text-muted-foreground", className)}>
      <span className="font-medium text-teal-deep">{areaLabel[post.category] || "Geral"}</span>
      <span>{formatDate(post.publishedAt || post.createdAt)}</span>
      <span>{post.readingMinutes} min de leitura</span>
    </p>
  )
}

export default function PostCard({ post, large = false }) {
  return (
    <Link to={`/blog/${post.slug}`} className="group flex h-full flex-col">
      {post.coverImage ? (
        <div className={cn("overflow-hidden rounded-md bg-muted", large ? "aspect-[16/10]" : "aspect-[16/9]")}>
          <img
            src={mediaUrl(post.coverImage)}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <div
          className={cn(
            "relative flex items-end overflow-hidden rounded-md bg-gradient-to-br from-petrol to-[#0a4a55] p-5",
            large ? "aspect-[16/10]" : "aspect-[16/9]"
          )}
        >
          <img src="/mark-white.png" alt="" aria-hidden="true" className="absolute -right-6 -bottom-6 w-3/5 opacity-[0.08] transition-transform duration-700 group-hover:scale-105" />
          <span className="relative font-display text-xl text-paper">{areaLabel[post.category] || "Geral"}</span>
        </div>
      )}
      <PostMeta post={post} className="mt-5" />
      <h3 className={cn("mt-2 leading-snug transition-colors group-hover:text-teal-deep", large ? "text-3xl" : "text-xl")}>
        {post.title}
      </h3>
      {post.excerpt && (
        <p className={cn("mt-2 leading-relaxed text-muted-foreground", large ? "line-clamp-3" : "line-clamp-2 text-[0.95rem]")}>
          {post.excerpt}
        </p>
      )}
    </Link>
  )
}
