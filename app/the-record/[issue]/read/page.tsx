import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleReader } from '@/components/article-reader'
import { PageHeader } from '@/components/page-header'
import { getIssue, getIssues } from '@/lib/content'

export const dynamicParams = false

export function generateStaticParams() {
  return getIssues()
    .filter((i) => i.articlePath)
    .map((i) => ({ issue: i.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ issue: string }> }): Promise<Metadata> {
  const issue = getIssue((await params).issue)
  return issue ? { title: `read issue ${issue.number}: ${issue.title}` } : {}
}

export default async function IssueReadPage({ params }: { params: Promise<{ issue: string }> }) {
  const issue = getIssue((await params).issue)
  if (!issue?.articlePath) notFound()

  return (
    <>
      <PageHeader
        kicker={`issue ${issue.number}`}
        title={issue.title}
        crumbs={[
          { href: '/the-record', label: 'the record' },
          { href: `/the-record/${issue.slug}`, label: `issue ${issue.number}` },
          { label: 'read' },
        ]}
      />
      <ArticleReader filePath={issue.articlePath} backHref={`/the-record/${issue.slug}`} backLabel={`back to issue ${issue.number}`} />
    </>
  )
}
