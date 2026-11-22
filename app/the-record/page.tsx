import type { Metadata } from 'next'
import Link from 'next/link'
import { IssueCover } from '@/components/issue-cover'
import { PageHeader } from '@/components/page-header'
import { StatusStamp } from '@/components/status-stamp'
import { getIssues } from '@/lib/content'

export const metadata: Metadata = {
  title: 'the record',
  description: 'every issue of girls, for the record.',
}

export default function RecordPage() {
  const issues = getIssues()
  return (
    <>
      <PageHeader kicker="the magazine library" title="the record.exe" crumbs={[{ href: '/', label: 'home' }, { label: 'the record' }]}>
        every issue of gftr, each with four research papers from the girls.
      </PageHeader>
      <section className="bg-cream px-5 py-10 sm:px-10">
        {issues.length ? (
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {issues.map((issue) => (
              <li key={issue.slug}>
                <Link href={`/the-record/${issue.slug}`} className="group ink-frame pop block bg-sky p-4 transition-transform hover:-translate-y-1">
                  <IssueCover issue={issue} />
                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-sm">issue {issue.number}</p>
                      <h2 className="display mt-1 text-3xl text-ink group-hover:text-hotpink">{issue.title}</h2>
                    </div>
                    <StatusStamp status={issue.status} className="shrink-0" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p>no issues yet.</p>
        )}
      </section>
    </>
  )
}
