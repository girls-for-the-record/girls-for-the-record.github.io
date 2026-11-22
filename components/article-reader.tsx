import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { TableOfContents } from '@/components/table-of-contents'
import { renderMarkdown } from '@/lib/markdown'
import { readArticleSource } from '@/lib/content'

interface ArticleReaderProps {
  filePath: string
  backHref: string
  backLabel: string
}

export async function ArticleReader({ filePath, backHref, backLabel }: ArticleReaderProps) {
  const { html, headings } = await renderMarkdown(readArticleSource(filePath))

  return (
    <div className="grid gap-6 px-5 py-8 sm:px-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
      <aside className="lg:sticky lg:top-4 lg:self-start">
        <Link href={backHref} className="mb-4 inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-2">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {backLabel}
        </Link>
        <TableOfContents headings={headings} />
      </aside>
      <article className="article-body ink-frame max-w-3xl bg-white px-5 py-6 sm:px-10 sm:py-10" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  )
}
