import 'server-only'
import matter from 'gray-matter'
import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeSlug from 'rehype-slug'
import rehypeStringify from 'rehype-stringify'
import { visit } from 'unist-util-visit'
import { toString } from 'hast-util-to-string'
import type { Root, Element } from 'hast'

export interface Heading {
  id: string
  text: string
  depth: number
}

export interface RenderedArticle {
  html: string
  headings: Heading[]
  frontmatter: Record<string, unknown>
}

const HEADING_TAGS: Record<string, number> = { h1: 1, h2: 2, h3: 3, h4: 4 }

function collectHeadings(target: Heading[]) {
  return () => (tree: Root) => {
    visit(tree, 'element', (node: Element) => {
      const depth = HEADING_TAGS[node.tagName]
      const id = node.properties?.id
      if (depth && typeof id === 'string') {
        target.push({ id, text: toString(node).trim(), depth })
      }
    })
  }
}

function openExternalLinksSafely() {
  return (tree: Root) => {
    visit(tree, 'element', (node: Element) => {
      const href = node.properties?.href
      if (node.tagName === 'a' && typeof href === 'string' && /^https?:\/\//.test(href)) {
        node.properties.target = '_blank'
        node.properties.rel = ['noopener', 'noreferrer']
      }
    })
  }
}

export async function renderMarkdown(source: string): Promise<RenderedArticle> {
  const { content, data } = matter(source)
  const headings: Heading[] = []

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(collectHeadings(headings))
    .use(openExternalLinksSafely)
    .use(rehypeStringify)
    .process(content)

  return { html: String(file), headings, frontmatter: data }
}
