import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { IssueCover } from '@/components/issue-cover'
import { PageHeader } from '@/components/page-header'
import { PaperCard } from '@/components/paper-card'
import { PublicationActions } from '@/components/publication-actions'
import { StatusStamp } from '@/components/status-stamp'
import { getFounders, getIssue, getIssues } from '@/lib/content'

export const dynamicParams = false

export function generateStaticParams() {
  return getIssues().map((i) => ({ issue: i.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ issue: string }> }): Promise<Metadata> {
  const issue = getIssue((await params).issue)
  return issue ? { title: `issue ${issue.number}: ${issue.title}`, description: issue.description || undefined } : {}
}

export default async function IssuePage({ params }: { params: Promise<{ issue: string }> }) {
  const issue = getIssue((await params).issue)
  if (!issue) notFound()
  const founders = getFounders()

  return (
    <>
      <PageHeader
        kicker={`issue ${issue.number}${issue.date ? ` · ${issue.date}` : ''}`}
        title={issue.title}
        crumbs={[{ href: '/', label: 'home' }, { href: '/the-record', label: 'the record' }, { label: `issue ${issue.number}` }]}
      />
      <section className="grid gap-8 border-b-3 border-ink bg-cream px-5 py-10 sm:px-10 md:grid-cols-[18rem_1fr]">
        <div className="w-full max-w-72">
          <IssueCover issue={issue} sizes="288px" />
        </div>
        <div className="space-y-5">
          <StatusStamp status={issue.status} />
          <p className="max-w-2xl text-lg leading-relaxed">{issue.description || 'issue description coming soon.'}</p>
          <PublicationActions
            status={issue.status}
            basePath={`/the-record/${issue.slug}`}
            hasArticle={Boolean(issue.articlePath)}
            pdfUrl={issue.pdfUrl}
            downloadName={`gftr-${issue.slug}.pdf`}
            noun="issue"
          />
        </div>
      </section>
      <section aria-labelledby="papers-heading" className="bg-palemint px-5 py-10 sm:px-10">
        <h2 id="papers-heading" className="display mb-6 text-4xl text-hotpink [text-shadow:1px_1px_0_var(--color-ink)]">
          the research papers
        </h2>
        <ul className="grid gap-6 md:grid-cols-2">
          {issue.papers.map((paper) => (
            <li key={paper.slug}>
              <PaperCard paper={paper} founder={founders.find((f) => f.slug === paper.founder)} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
