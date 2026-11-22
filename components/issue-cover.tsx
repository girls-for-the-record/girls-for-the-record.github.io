import Image from 'next/image'
import type { Issue } from '@/lib/content'

export function IssueCover({ issue, sizes = '(min-width: 1024px) 360px, 90vw' }: { issue: Issue; sizes?: string }) {
  if (issue.cover) {
    return (
      <Image
        src={issue.cover}
        alt={issue.coverAlt}
        width={1143}
        height={1376}
        sizes={sizes}
        className="ink-frame h-auto w-full bg-white"
      />
    )
  }

  return (
    <div className="ink-frame flex aspect-[1143/1376] w-full flex-col justify-between bg-palemint p-5" role="img" aria-label={`cover for issue ${issue.number} not uploaded yet`}>
      <p className="font-mono text-sm">issue {issue.number}</p>
      <p className="display text-balance text-4xl text-teal">{issue.title}</p>
      <p className="ink-frame self-start border-dashed bg-cream px-2 py-1 text-xs">cover coming soon</p>
    </div>
  )
}
