import Image from 'next/image'
import Link from 'next/link'
import type { Accent, Founder } from '@/lib/content'
import { cn } from '@/lib/utils'

export const ACCENT_BG: Record<Accent, string> = {
  pink: 'bg-pink',
  mint: 'bg-mint',
  sky: 'bg-sky',
  apple: 'bg-apple',
  yellow: 'bg-butter',
  blue: 'bg-ocean',
}

export function FounderCard({ founder, tilt = 0 }: { founder: Founder; tilt?: number }) {
  return (
    <Link
      href={`/the-girls/${founder.slug}`}
      className="group ink-frame pop flex flex-col bg-cream transition-transform hover:-translate-y-1 hover:rotate-0"
      style={{ rotate: `${tilt}deg` }}
    >
      <div className={cn('border-b-3 border-ink px-3 py-1.5 font-mono text-xs', ACCENT_BG[founder.accent])}>
        {founder.slug}.exe
      </div>
      <div className="relative bg-white px-4 pt-4">
        <Image
          src={founder.avatar}
          alt={founder.avatarAlt}
          width={1004}
          height={1567}
          sizes="(min-width: 1024px) 260px, (min-width: 640px) 40vw, 80vw"
          className="mx-auto h-72 w-auto object-contain transition-transform group-hover:animate-wiggle sm:h-80"
        />
      </div>
      <div className="border-t-3 border-ink p-4">
        <h3 className="display text-4xl text-hotpink">{founder.name}</h3>
        <p className="mt-1 text-sm">{founder.sector || 'research sector to be announced'}</p>
      </div>
    </Link>
  )
}
