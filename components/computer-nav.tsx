'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Lock } from 'lucide-react'
import { RetroDialog } from '@/components/retro-dialog'
import { cn } from '@/lib/utils'

export interface ComputerItem {
  label: string
  caption: string
  href?: string
  bezel: string
  screen: string
  locked?: boolean
}

const LOCKED_MESSAGE = "access denied. something's brewing..."

export function ComputerNav({ items }: { items: ComputerItem[] }) {
  const [lockedItem, setLockedItem] = useState<ComputerItem | null>(null)

  return (
    <>
      <ul className="grid grid-cols-1 gap-x-6 gap-y-10 min-[420px]:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => {
          const body = <Computer item={item} index={i} />
          return (
            <li key={item.label} className="mx-auto w-full max-w-xs">
              {item.locked || !item.href ? (
                <button type="button" onClick={() => setLockedItem(item)} className="group block w-full text-left" aria-haspopup="dialog">
                  {body}
                </button>
              ) : (
                <Link href={item.href} className="group block">
                  {body}
                </Link>
              )}
            </li>
          )
        })}
      </ul>

      <RetroDialog
        open={lockedItem !== null}
        onClose={() => setLockedItem(null)}
        title="access denied.exe"
        icon={<Lock className="size-5" strokeWidth={3} aria-hidden="true" />}
        actions={
          <button type="button" className="btn bg-mint" onClick={() => setLockedItem(null)} autoFocus>
            okay, i&apos;ll wait
          </button>
        }
      >
        <div className="flex items-center gap-4">
          <div className="ink-frame grid size-16 shrink-0 place-items-center bg-butter animate-wiggle">
            <Lock className="size-8" strokeWidth={2.5} aria-hidden="true" />
          </div>
          <p className="display text-3xl text-hotpink">{lockedItem?.label} is locked</p>
        </div>
        <p className="font-mono">{LOCKED_MESSAGE}</p>
      </RetroDialog>
    </>
  )
}

function Computer({ item, index }: { item: ComputerItem; index: number }) {
  return (
    <div className="flex flex-col items-center transition-transform duration-200 group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5" style={{ rotate: `${index % 2 ? 1.5 : -1.5}deg` }}>
      <div className={cn('ink-frame pop relative w-full p-2.5 sm:p-3', item.bezel)}>
        <div className={cn('ink-frame relative flex aspect-[4/3] flex-col items-center justify-center overflow-hidden px-2 text-center', item.screen)}>
          <span className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(0_0_0/0.08)_0_2px,transparent_2px_4px)]" aria-hidden="true" />
          {item.locked ? (
            <Lock className="mb-1 size-7 text-cream drop-shadow-[2px_2px_0_var(--color-ink)] group-hover:animate-wiggle sm:size-9" strokeWidth={2.5} aria-hidden="true" />
          ) : null}
          <span className="display relative text-lg text-cream [text-shadow:1px_1px_0_var(--color-ink)] sm:text-2xl">{item.label}</span>
          <span className="relative mt-1 font-mono text-[0.7rem] text-cream/90 sm:text-xs">
            {item.locked ? 'locked' : 'click to open'}
            <span className="animate-blink">_</span>
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between px-1">
          <span className="h-1.5 w-1/2 bg-ink/30" aria-hidden="true" />
          <span className={cn('ink-frame size-3', item.locked ? 'bg-blush' : 'bg-apple')} aria-hidden="true" />
        </div>
      </div>
      <div className={cn('ink-frame -mt-[3px] h-4 w-1/3 border-t-0', item.bezel)} aria-hidden="true" />
      <div className={cn('ink-frame pop-sm h-3 w-2/3', item.bezel)} aria-hidden="true" />
      <p className="mt-3 text-center text-sm">{item.caption}</p>
    </div>
  )
}
