
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { StatusStamp } from '@/components/status-stamp'
import { ACCENT_BG } from '@/components/founder-card'
import { paperDisplayTitle, type Founder, type Paper } from '@/lib/content'
import { cn } from '@/lib/utils'

export function PaperCard({ paper, founder }: { paper: Paper; founder?: Founder }) {
  const title = paperDisplayTitle(paper, founder)

  return (
    <Link
      href={`/the-record/${paper.issueSlug}/${paper.slug}`}
      className="group ink-frame pop flex h-full flex-col bg-cream transition-transform hover:-translate-y-1"
    >
      <div className={cn(
        'flex items-center justify-between border-b-3 border-ink px-3 py-1.5',
        founder ? ACCENT_BG[founder.accent] : 'bg-mint'
      )}>
        <span className="font-mono text-xs">{paper.slug}.doc</span>
        <StatusStamp status={paper.status} className="rotate-2 text-xs" />
      </div>

      {paper.cover ? (
        <div className="flex justify-center border-b-3 border-ink bg-white p-4">
          <Image
            src={paper.cover}
            alt={paper.coverAlt}
            width={1224}
            height={1584}
            sizes="(max-width: 768px) 80vw, 320px"
            className="ink-frame h-auto w-full max-w-80 object-contain"
          />
        </div>
      ) : null}

      <div className="flex flex-1 gap-4 p-4">
        {!paper.cover && founder ? (
          <div className="ink-frame h-28 w-20 shrink-0 bg-white">
            <Image
              src={founder.avatar}
              alt=""
              width={1004}
              height={1567}
              sizes="80px"
              className="h-full w-full object-contain p-1"
            />
          </div>
        ) : null}

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="display text-2xl text-ink">{title}</h3>

          {founder ? (
            <p className="mt-1 text-sm">by {founder.name}</p>
          ) : null}

          <p className="mt-1 text-sm text-teal">
            {founder?.sector || 'sector to be announced'}
          </p>

          {paper.abstract ? (
            <p className="mt-3 text-sm leading-relaxed">
              {paper.abstract}
            </p>
          ) : null}

          <span className="mt-auto flex items-center gap-1 pt-3 text-sm font-semibold group-hover:underline">
            open paper <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  )
}
