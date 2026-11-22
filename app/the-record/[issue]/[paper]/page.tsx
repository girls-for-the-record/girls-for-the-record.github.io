import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHeader } from '@/components/page-header'
import { PublicationActions } from '@/components/publication-actions'
import { StatusStamp } from '@/components/status-stamp'
import { getFounder, getIssues, getPaper, paperDisplayTitle } from '@/lib/content'

type Params = Promise<{ issue: string; paper: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return getIssues().flatMap((i) => i.papers.map((p) => ({ issue: i.slug, paper: p.slug })))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { issue, paper } = await params
  const found = getPaper(issue, paper)
  if (!found) return {}
  return { title: paperDisplayTitle(found.paper, getFounder(found.paper.founder)), description: found.paper.abstract || undefined }
}

export default async function PaperPage({ params }: { params: Params }) {
  const { issue: issueSlug, paper: paperSlug } = await params
  const found = getPaper(issueSlug, paperSlug)
  if (!found) notFound()
  const { issue, paper } = found
  const founder = getFounder(paper.founder)
  const title = paperDisplayTitle(paper, founder)
  const base = `/the-record/${issue.slug}/${paper.slug}`

  return (
    <>
      <PageHeader
        kicker={`issue ${issue.number} · research paper`}
        title={title}
        crumbs={[
          { href: '/the-record', label: 'the record' },
          { href: `/the-record/${issue.slug}`, label: `issue ${issue.number}` },
          { label: paper.slug },
        ]}
      />
      <section className="grid gap-8 bg-cream px-5 py-10 sm:px-10 md:grid-cols-[1fr_16rem]">
        <div className="space-y-5">
          <StatusStamp status={paper.status} />
          <div>
            <h2 className="display text-2xl text-teal">abstract</h2>
            <p className="mt-2 max-w-2xl text-lg leading-relaxed">{paper.abstract || 'abstract coming soon.'}</p>
          </div>
          <PublicationActions
            status={paper.status}
            basePath={base}
            hasArticle={Boolean(paper.articlePath)}
            pdfUrl={paper.pdfUrl}
            downloadName={`gftr-${issue.slug}-${paper.slug}.pdf`}
            noun="paper"
          />
        </div>
        {founder ? (
          <Link href={`/the-girls/${founder.slug}`} className="group ink-frame pop block self-start bg-white transition-transform hover:-translate-y-1">
            <p className="border-b-3 border-ink bg-mint px-3 py-1.5 font-mono text-xs">written by</p>
            <Image src={founder.avatar} alt={founder.avatarAlt} width={1004} height={1567} sizes="256px" className="mx-auto h-64 w-auto object-contain p-3" />
            <div className="border-t-3 border-ink bg-cream p-3">
              <p className="display text-3xl text-hotpink group-hover:underline">{founder.name}</p>
              <p className="text-sm">{founder.sector || 'research sector to be announced'}</p>
            </div>
          </Link>
        ) : null}
      </section>
    </>
  )
}
