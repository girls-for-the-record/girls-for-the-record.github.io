'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, type ReactNode } from 'react'
import { Heart, Lock, Maximize2, Minimize2, Minus, X } from 'lucide-react'
import { RetroDialog } from '@/components/retro-dialog'
import { cn } from '@/lib/utils'

interface NavItem {
  href: string
  label: string
  locked?: boolean
}

interface BrowserShellProps {
  children: ReactNode
  established: string
  hotlineLocked: boolean
}

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)
}

export function BrowserShell({ children, established, hotlineLocked }: BrowserShellProps) {
  const pathname = usePathname()
  const [minimised, setMinimised] = useState(false)
  const [maximised, setMaximised] = useState(false)
  const [closeOpen, setCloseOpen] = useState(false)

  const nav: NavItem[] = [
    { href: '/', label: 'home' },
    { href: '/the-record', label: 'the record' },
    { href: '/the-girls', label: 'the girls' },
    { href: '/the-girl-hotline', label: 'the girl hotline', locked: hotlineLocked },
  ]

  const address = `gftr://fieldnotes${pathname === '/' ? '/home' : pathname}`

  return (
    <div className={cn('mx-auto transition-[max-width,padding] duration-300', maximised ? 'max-w-none px-2 py-2 sm:px-3 sm:py-3' : 'max-w-7xl px-3 py-6 sm:px-6 sm:py-10 lg:px-10')}>
      <div className="ink-frame bg-cream shadow-[10px_10px_0_var(--color-ink)]">
        <header className="titlebar-stripes flex items-center gap-3 border-b-3 border-ink px-2 py-2 sm:px-3">
          <Link href="/" className="ink-frame shrink-0 bg-cream pop-sm" aria-label="gftr home">
            <Image src="/brand/gftr-logo.png" alt="" width={44} height={44} className="size-9 sm:size-11" priority />
          </Link>
          <p className="display-upright min-w-0 flex-1 truncate text-lg text-cream [text-shadow:1px_1px_0_var(--color-ink)] sm:text-2xl">
            <Heart className="mr-1.5 inline size-4 -translate-y-0.5 fill-cream sm:size-5" aria-hidden="true" />
            gftr — fieldnotes.exe
          </p>
          <div className="group/controls flex shrink-0 items-center gap-2 pr-1 sm:gap-2.5">
            <WindowButton label="close window" onClick={() => setCloseOpen(true)} className="bg-[#F4A6A6]">
              <X className="size-3" strokeWidth={3.5} aria-hidden="true" />
            </WindowButton>
            <WindowButton label={minimised ? 'restore window' : 'minimise window'} onClick={() => setMinimised((m) => !m)} className="bg-[#FFE49A]" pressed={minimised}>
              <Minus className="size-3" strokeWidth={3.5} aria-hidden="true" />
            </WindowButton>
            <WindowButton label={maximised ? 'restore window size' : 'maximise window'} onClick={() => setMaximised((m) => !m)} className="bg-[#A8DDB5]" pressed={maximised}>
              {maximised ? <Minimize2 className="size-3" strokeWidth={3} aria-hidden="true" /> : <Maximize2 className="size-3" strokeWidth={3} aria-hidden="true" />}
            </WindowButton>
          </div>
        </header>

        <nav aria-label="main" className="flex items-center gap-1 overflow-x-auto border-b-3 border-ink bg-mint px-2 py-2 sm:px-3">
          <ul className="flex items-center gap-1 sm:gap-2">
            {nav.map((item) => {
              const active = isActive(pathname, item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={cn(
                      'display-upright flex items-center gap-1.5 whitespace-nowrap border-3 px-3 py-1.5 text-base transition-colors sm:text-lg',
                      active ? 'border-ink bg-cream pop-sm' : 'border-transparent hover:border-ink hover:bg-palemint',
                    )}
                  >
                    {item.label}
                    {item.locked ? (
                      <>
                        <Lock className="size-3.5" strokeWidth={3} aria-hidden="true" />
                        <span className="sr-only">(locked)</span>
                      </>
                    ) : null}
                  </Link>
                </li>
              )
            })}
          </ul>
          <span className="ml-auto hidden shrink-0 items-center gap-1 pr-1 text-hotpink lg:flex" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <Heart key={i} className="size-4" strokeWidth={2.5} />
            ))}
          </span>
        </nav>

        <div className="flex flex-wrap items-center gap-2 border-b-3 border-ink bg-sky px-2 py-2 text-sm sm:flex-nowrap sm:px-3">
          <span className="ink-frame shrink-0 bg-cream px-2 py-1 font-semibold">address</span>
          <output aria-label="current address" className="ink-frame min-w-0 flex-1 truncate bg-cream px-3 py-1 font-mono text-[0.8rem] sm:text-sm">
            {address}
          </output>
          <span className="hidden shrink-0 font-medium lg:block">est. {established} · girl-led · independent</span>
        </div>

        {minimised ? (
          <div className="flex flex-col items-center gap-4 bg-palemint px-6 py-16 text-center">
            <p className="display text-3xl text-teal sm:text-4xl">window minimised</p>
            <p>the girls are still here. we just tucked the page away.</p>
            <button type="button" className="btn bg-pink" onClick={() => setMinimised(false)}>
              restore window
            </button>
          </div>
        ) : (
          <main id="main" className="min-h-[60vh]">
            {children}
          </main>
        )}

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t-3 border-ink bg-blush px-3 py-2 text-sm">
          <span>
            <span className="mr-2 inline-block size-2.5 bg-hotpink align-middle animate-blink" aria-hidden="true" />
            done · girls, for the record
          </span>
          <span className="font-mono text-xs">© {established} gftr · all rights reserved by the girls</span>
        </footer>
      </div>

      <RetroDialog
        open={closeOpen}
        onClose={() => setCloseOpen(false)}
        title="close fieldnotes.exe?"
        actions={
          <button type="button" className="btn bg-mint" onClick={() => setCloseOpen(false)} autoFocus>
            stay online
          </button>
        }
      >
        <p className="display text-3xl text-hotpink">nice try, bestie.</p>
        <p>the girls never log off. this window stays open so you don&apos;t lose your place.</p>
      </RetroDialog>
    </div>
  )
}

function WindowButton({
  label,
  onClick,
  className,
  pressed,
  children,
}: {
  label: string
  onClick: () => void
  className?: string
  pressed?: boolean
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      className={cn(
        'window-dot grid size-5 place-items-center border-2 border-ink text-ink/70 shadow-[1px_1px_0_var(--color-ink)] transition-transform hover:scale-110 active:scale-95 sm:size-6',
        className,
      )}
    >
      <span className="opacity-0 transition-opacity group-hover/controls:opacity-100 group-focus-within/controls:opacity-100">{children}</span>
    </button>
  )
}
