import type { Metadata } from 'next'
import { FounderCard } from '@/components/founder-card'
import { PageHeader } from '@/components/page-header'
import { getFounders } from '@/lib/content'

export const metadata: Metadata = {
  title: 'the girls',
  description: 'meet the four founders of girls, for the record.',
}

export default function GirlsPage() {
  const founders = getFounders()
  return (
    <>
      <PageHeader kicker="the founders" title="the girls.exe" crumbs={[{ href: '/', label: 'home' }, { label: 'the girls' }]}>
        four founders, four research sectors.
      </PageHeader>
      <section className="bg-cream px-5 py-10 sm:px-10">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {founders.map((f, i) => (
            <li key={f.slug}>
              <FounderCard founder={f} tilt={i % 2 ? 1 : -1} />
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
