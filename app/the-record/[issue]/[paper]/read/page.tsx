import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleReader } from '@/components/article-reader'
import { PageHeader } from '@/components/page-header'
import { getFounder, getIssues, getPaper, paperDisplayTitle } from '@/lib/content'

type Params = Promise<{ issue: string; paper: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return getIssues().flatMap((i) => i.papers.filter((p) => p.articlePath).map((p) => ({ issue: i.slug, paper: p.slug })))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { issue, paper } = await params
  const found = getPaper(issue, paper)
  return found ? { title: `read: ${paperDisplayTitle(found.paper, getFounder(found.paper.founder))}` } : {}
}

export default async function PaperReadPage({ params }: { params: Params }) {
  const { issue: issueSlug, paper: paperSlug } = await params
  const found = getPaper(issueSlug, paperSlug)
  if (!found?.paper.articlePath) notFound()
  const { issue, paper } = found
  const founder = getFounder(paper.founder)
  const base = `/the-record/${issue.slug}/${paper.slug}`

  return (
    <>
      <PageHeader
        kicker={`issue ${issue.number}${founder ? ` · by ${founder.name}` : ''}`}
        title={paperDisplayTitle(paper, founder)}
        crumbs={[
          { href: `/the-record/${issue.slug}`, label: `issue ${issue.number}` },
          { href: base, label: paper.slug },
          { label: 'read' },
        ]}
      />
      <ArticleReader filePath={paper.articlePath!} backHref={base} backLabel="back to paper" />
    </>
  )
}
