import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/page-header'
import { PdfViewer } from '@/components/pdf-viewer'
import { getIssue, getIssues } from '@/lib/content'

export const dynamicParams = false

export function generateStaticParams() {
  return getIssues()
    .filter((i) => i.pdfUrl)
    .map((i) => ({ issue: i.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ issue: string }> }): Promise<Metadata> {
  const issue = getIssue((await params).issue)
  return issue ? { title: `issue ${issue.number} pdf: ${issue.title}` } : {}
}

export default async function IssuePdfPage({ params }: { params: Promise<{ issue: string }> }) {
  const issue = getIssue((await params).issue)
  if (!issue?.pdfUrl) notFound()

  return (
    <>
      <PageHeader
        kicker={`issue ${issue.number} · pdf`}
        title={issue.title}
        crumbs={[
          { href: '/the-record', label: 'the record' },
          { href: `/the-record/${issue.slug}`, label: `issue ${issue.number}` },
          { label: 'pdf' },
        ]}
      />
      <PdfViewer
        src={issue.pdfUrl}
        title={`pdf of gftr issue ${issue.number}, ${issue.title}`}
        downloadName={`gftr-${issue.slug}.pdf`}
        backHref={`/the-record/${issue.slug}`}
        backLabel={`back to issue ${issue.number}`}
      />
    </>
  )
}
