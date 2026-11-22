import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/page-header'
import { PdfViewer } from '@/components/pdf-viewer'
import { getFounder, getIssues, getPaper, paperDisplayTitle } from '@/lib/content'

type Params = Promise<{ issue: string; paper: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return getIssues().flatMap((i) => i.papers.filter((p) => p.pdfUrl).map((p) => ({ issue: i.slug, paper: p.slug })))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { issue, paper } = await params
  const found = getPaper(issue, paper)
  return found ? { title: `pdf: ${paperDisplayTitle(found.paper, getFounder(found.paper.founder))}` } : {}
}

export default async function PaperPdfPage({ params }: { params: Params }) {
  const { issue: issueSlug, paper: paperSlug } = await params
  const found = getPaper(issueSlug, paperSlug)
  if (!found?.paper.pdfUrl) notFound()
  const { issue, paper } = found
  const title = paperDisplayTitle(paper, getFounder(paper.founder))
  const base = `/the-record/${issue.slug}/${paper.slug}`

  return (
    <>
      <PageHeader
        kicker={`issue ${issue.number} · pdf`}
        title={title}
        crumbs={[
          { href: `/the-record/${issue.slug}`, label: `issue ${issue.number}` },
          { href: base, label: paper.slug },
          { label: 'pdf' },
        ]}
      />
      <PdfViewer src={paper.pdfUrl!} title={`pdf of ${title}`} downloadName={`gftr-${issue.slug}-${paper.slug}.pdf`} backHref={base} backLabel="back to paper" />
    </>
  )
}
