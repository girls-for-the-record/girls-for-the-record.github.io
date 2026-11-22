import type { Metadata } from 'next'
import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { HotlineForm } from '@/components/hotline-form'
import { PageHeader } from '@/components/page-header'
import { getSite } from '@/lib/content'

export const metadata: Metadata = {
  title: 'the girl hotline',
  description: 'get in touch with girls, for the record.',
}

export default function HotlinePage() {
  const { hotline } = getSite()

  return (
    <>
      <PageHeader kicker="contact" title="the girl hotline" crumbs={[{ href: '/', label: 'home' }, { label: 'the girl hotline' }]} />
      <section className="grid items-start gap-8 bg-cream px-5 py-10 sm:px-10 md:grid-cols-[1fr_18rem]">
        <div className="space-y-6">
          <p className="text-lg">want to reach the girls? leave a message after the beep.</p>
          <HotlineForm />
          {hotline.socials.length > 0 ? (
            <ul className="flex flex-wrap gap-3">
              {hotline.socials.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="btn bg-sky">
                    {s.label}
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <Image
          src="/brand/pink-computer.jpg"
          alt="illustration of hands typing on a pink retro computer with a cupcake and a 'cute' sticker"
          width={736}
          height={1229}
          sizes="288px"
          className="ink-frame pop mx-auto h-auto w-full max-w-72 rotate-2"
        />
      </section>
    </>
  )
}
