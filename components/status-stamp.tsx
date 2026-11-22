import type { PublicationStatus } from '@/lib/content'
import { cn } from '@/lib/utils'

const LABELS: Record<PublicationStatus, string> = {
  published: 'out now',
  'coming-soon': 'coming soon',
  unavailable: 'unavailable',
}

const STYLES: Record<PublicationStatus, string> = {
  published: 'bg-apple',
  'coming-soon': 'bg-butter',
  unavailable: 'bg-blush line-through decoration-2',
}

export function StatusStamp({ status, className }: { status: PublicationStatus; className?: string }) {
  return (
    <span className={cn('ink-frame display-upright inline-block -rotate-2 px-2.5 py-0.5 text-sm pop-sm', STYLES[status], className)}>
      <span className="sr-only">status: </span>
      {LABELS[status]}
    </span>
  )
}
