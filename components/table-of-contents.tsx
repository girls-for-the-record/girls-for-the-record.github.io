'use client'

import { useEffect, useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export interface TocHeading {
  id: string
  text: string
  depth: number
}

export function TableOfContents({ headings }: { headings: TocHeading[] }) {
  const [activeId, setActiveId] = useState<string | null>(headings[0]?.id ?? null)
  const [open, setOpen] = useState(false)
  const listId = useId()
  const minDepth = Math.min(...headings.map((h) => h.depth))

  useEffect(() => {
    const elements = headings.map((h) => document.getElementById(h.id)).filter((el): el is HTMLElement => el !== null)
    if (!elements.length) return

    const visible = new Map<string, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top)
          else visible.delete(entry.target.id)
        }
        if (visible.size) {
          const [topmost] = [...visible.entries()].sort((a, b) => a[1] - b[1])
          setActiveId(topmost[0])
        } else {
          const passed = elements.filter((el) => el.getBoundingClientRect().top < 0)
          if (passed.length) setActiveId(passed[passed.length - 1].id)
        }
      },
      { rootMargin: '0px 0px -65% 0px', threshold: 0 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [headings])

  if (!headings.length) return null

  return (
    <nav aria-label="table of contents" className="ink-frame pop-sm bg-palemint">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-2 border-b-3 border-ink bg-mint px-3 py-2 lg:pointer-events-none"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="display-upright text-lg">contents.txt</span>
        <ChevronDown className={cn('size-5 transition-transform lg:hidden', open && 'rotate-180')} aria-hidden="true" />
      </button>
      <ol id={listId} className={cn('max-h-[70vh] space-y-0.5 overflow-y-auto p-2 text-sm lg:block', open ? 'block' : 'hidden')}>
        {headings.map((h) => {
          const active = h.id === activeId
          return (
            <li key={h.id} style={{ paddingLeft: `${(h.depth - minDepth) * 0.9}rem` }}>
              <a
                href={`#${h.id}`}
                aria-current={active ? 'location' : undefined}
                onClick={() => {
                  setActiveId(h.id)
                  setOpen(false)
                }}
                className={cn(
                  'block border-2 px-2 py-1 leading-snug transition-colors',
                  active ? 'border-ink bg-cream font-semibold text-hotpink' : 'border-transparent hover:border-ink hover:bg-cream',
                )}
              >
                {h.text}
              </a>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
