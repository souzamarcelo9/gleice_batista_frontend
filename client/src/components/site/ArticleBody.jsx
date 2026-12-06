import Markdown from "react-markdown"
import { mediaUrl } from "@/lib/api"

// Texto do artigo em Markdown, com imagens responsivas e legenda (o texto alternativo)
const components = {
  img: ({ src, alt }) => (
    <figure className="my-8">
      <img src={mediaUrl(src)} alt={alt || ""} loading="lazy" className="w-full rounded-md" />
      {alt && <figcaption className="mt-2 text-center text-sm text-muted-foreground">{alt}</figcaption>}
    </figure>
  ),
  p: ({ node, children }) => {
    // Evita <figure> dentro de <p> quando a imagem está sozinha no parágrafo
    const onlyImage = node?.children?.length === 1 && node.children[0].tagName === "img"
    return onlyImage ? <>{children}</> : <p>{children}</p>
  },
}

export default function ArticleBody({ children }) {
  return (
    <div className="prose-artigo">
      <Markdown components={components}>{children}</Markdown>
    </div>
  )
}
