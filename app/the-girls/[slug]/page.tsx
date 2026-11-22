import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ExternalLink } from 'lucide-react'
import { ACCENT_BG } from '@/components/founder-card'
import { PageHeader } from '@/components/page-header'
import { PaperCard } from '@/components/paper-card'
import { getFounder, getFounders, getPapersByFounder } from '@/lib/content'
import { cn } from '@/lib/utils'

type Params = Promise<{ slug: string }>

export const dynamicParams = false

export function generateStaticParams() {
  return getFounders().map((f) => ({ slug: f.slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const founder = getFounder((await params).slug)
  return founder ? { title: founder.name.toLowerCase(), description: founder.bio || undefined } : {}
}

export default async function FounderPage({ params }: { params: Params }) {
  const founder = getFounder((await params).slug)
  if (!founder) notFound()
  const papers = getPapersByFounder(founder.slug)

  return (
    <>
      <PageHeader
        kicker={founder.sector || 'research sector to be announced'}
        title={founder.name}
        crumbs={[{ href: '/', label: 'home' }, { href: '/the-girls', label: 'the girls' }, { label: founder.name.toLowerCase() }]}
      />
      <section className="grid gap-8 border-b-3 border-ink bg-cream px-5 py-10 sm:px-10 md:grid-cols-[18rem_1fr]">
        <div className="ink-frame pop self-start bg-white">
          <p className={cn('border-b-3 border-ink px-3 py-1.5 font-mono text-xs', ACCENT_BG[founder.accent])}>{founder.slug}.exe</p>
          <Image src={founder.avatar} alt={founder.avatarAlt} width={1004} height={1567} priority sizes="288px" className="mx-auto h-auto w-full object-contain p-4" />
        </div>
        <div className="space-y-8">
          <div>
            <h2 className="display text-3xl text-teal">about</h2>
            <p className="mt-2 max-w-2xl text-lg leading-relaxed">{founder.bio || 'bio coming soon.'}</p>
          </div>
          {founder.socials.length ? (
            <div>
              <h2 className="display text-3xl text-teal">find her online</h2>
              <ul className="mt-3 flex flex-wrap gap-3">
                {founder.socials.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn bg-sky">
                      {s.label}
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {founder.publications.length ? (
            <div>
              <h2 className="display text-3xl text-teal">other publications</h2>
              <ul className="mt-3 space-y-2">
                {founder.publications.map((p) => (
                  <li key={p.title} className="ink-frame bg-palemint px-4 py-2">
                    {p.url ? (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                        {p.title}
                      </a>
                    ) : (
                      <span className="font-semibold">{p.title}</span>
                    )}
                    {p.venue || p.year ? <span className="text-sm"> · {[p.venue, p.year].filter(Boolean).join(', ')}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
      <section aria-labelledby="papers-heading" className="bg-palemint px-5 py-10 sm:px-10">
        <h2 id="papers-heading" className="display mb-6 text-4xl text-hotpink [text-shadow:1px_1px_0_var(--color-ink)]">
          her papers in gftr
        </h2>
        {papers.length ? (
          <ul className="grid gap-6 md:grid-cols-2">
            {papers.map(({ paper }) => (
              <li key={`${paper.issueSlug}-${paper.slug}`}>
                <PaperCard paper={paper} founder={founder} />
              </li>
            ))}
          </ul>
        ) : (
          <p>no papers yet.</p>
        )}
      </section>
    </>
  )
}
