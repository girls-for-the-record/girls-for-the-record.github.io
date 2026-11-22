import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { ComputerNav, type ComputerItem } from '@/components/computer-nav'
import { FounderCard } from '@/components/founder-card'
import { IssueCover } from '@/components/issue-cover'
import { StatusStamp } from '@/components/status-stamp'
import { getFounders, getIssues, getSite } from '@/lib/content'

export default function HomePage() {
  const site = getSite()
  const founders = getFounders()
  const issues = getIssues()
  const latest = issues[issues.length - 1]

  const computers: ComputerItem[] = [
    { label: 'the record.exe', caption: 'the magazine library', href: '/the-record', bezel: 'bg-pink', screen: 'bg-teal' },
    { label: 'the girls.exe', caption: 'meet the four founders', href: '/the-girls', bezel: 'bg-mint', screen: 'bg-blueberry' },
    { label: 'the girl hotline', caption: 'get in touch', href: '/the-girl-hotline', bezel: 'bg-apple', screen: 'bg-choc' },
    { label: 'the guest list.exe', caption: 'guest researchers & contributors', bezel: 'bg-sky', screen: 'bg-ocean', locked: true },
    { label: 'the projects.exe', caption: "what we're working on", bezel: 'bg-butter', screen: 'bg-hotpink', locked: true },
    { label: 'girl talk live.exe', caption: 'conversations & events', bezel: 'bg-blush', screen: 'bg-teal', locked: true },
  ]

  return (
    <>
      <section className="grid items-center gap-8 border-b-3 border-ink bg-blush px-5 py-10 sm:px-10 lg:grid-cols-[1.25fr_1fr] lg:py-14">
        <div className="space-y-6">
          <h1 className="sr-only">girls, for the record</h1>
          <Image
            src="/brand/gftr-wordmark.png"
            alt="girls, for the record"
            width={2172}
            height={724}
            priority
            sizes="(min-width: 1024px) 640px, 92vw"
            className="ink-frame pop h-auto w-full -rotate-1"
          />
          <p className="display text-4xl text-teal sm:text-5xl">{site.tagline}</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/the-record" className="btn bg-hotpink text-cream">
              <Sparkles className="size-4" aria-hidden="true" />
              enter the girlverse.exe
            </Link>
            <Link href="/the-girls" className="btn bg-mint">
              meet the girls
            </Link>
          </div>
        </div>
        <div className="mx-auto w-full max-w-sm rotate-2 animate-float">
          <Image
            src="/covers/issue-000-fieldnotes-from-the-girls.png"
            alt="illustrated gftr issue 000 cover, fieldnotes from the girls: the four founders drawn in cartoon style among pink hearts, one on a corded phone, beside a pink laptop reading 'a little barbie told us everything.'"
            width={1143}
            height={1376}
            sizes="(min-width: 1024px) 384px, 80vw"
            className="ink-frame pop h-auto w-full"
          />
        </div>
      </section>

      <section aria-labelledby="desktop-heading" className="border-b-3 border-ink bg-cream px-5 py-12 sm:px-10">
        <h2 id="desktop-heading" className="display mb-8 text-4xl text-hotpink [text-shadow:1px_1px_0_var(--color-ink)] sm:text-5xl">
          pick a computer
        </h2>
        <ComputerNav items={computers} />
      </section>

      <section id="agenda" aria-labelledby="agenda-heading" className="scroll-mt-4 border-b-3 border-ink bg-[#FFD1E9] px-5 py-12 sm:px-10">
        <div className="ink-frame pop max-w-3xl bg-cream">
          <div className="flex items-center justify-between border-b-3 border-ink bg-ocean px-3 py-1.5 text-cream">
            <h2 id="agenda-heading" className="display-upright text-xl [text-shadow:1px_1px_0_var(--color-ink)]">
              the girl agenda.txt
            </h2>
            <span className="font-mono text-xs">read-only</span>
          </div>
          <div className="space-y-3 p-5 font-mono text-base leading-relaxed sm:p-7">
            {site.agenda.map((line) => (
              <p key={line}>{`> ${line}`}</p>
            ))}
            <p aria-hidden="true">
              {'> '}
              <span className="animate-blink">_</span>
            </p>
          </div>
        </div>
      </section>

      {latest ? (
        <section aria-labelledby="latest-heading" className="grid gap-8 border-b-3 border-ink bg-sky px-5 py-12 sm:px-10 md:grid-cols-[18rem_1fr] md:items-center">
          <div className="w-full max-w-72 -rotate-1">
            <IssueCover issue={latest} sizes="288px" />
          </div>
          <div className="space-y-4">
            <p className="font-mono text-sm uppercase tracking-widest text-teal">latest issue · {latest.number}</p>
            <h2 id="latest-heading" className="display text-balance text-5xl text-hotpink [text-shadow:1px_1px_0_var(--color-ink)]">
              {latest.title}
            </h2>
            <StatusStamp status={latest.status} />
            {latest.description ? <p className="max-w-xl text-lg">{latest.description}</p> : null}
            <div>
              <Link href={`/the-record/${latest.slug}`} className="btn bg-pink">
                open issue {latest.number}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="girls-heading" className="bg-cream px-5 py-12 sm:px-10">
        <h2 id="girls-heading" className="display mb-8 text-4xl text-hotpink [text-shadow:1px_1px_0_var(--color-ink)] sm:text-5xl">
          the girls.exe
        </h2>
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
