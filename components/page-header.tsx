import Link from 'next/link'
import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'

interface Crumb {
  href?: string
  label: string
}

interface PageHeaderProps {
  kicker?: string
  title: string
  crumbs?: Crumb[]
  children?: ReactNode
}

export function PageHeader({ kicker, title, crumbs, children }: PageHeaderProps) {
  return (
    <header className="border-b-3 border-ink bg-blush px-5 py-8 sm:px-10 sm:py-12">
      {crumbs?.length ? (
        <nav aria-label="breadcrumb" className="mb-4 text-sm">
          <ol className="flex flex-wrap items-center gap-1">
            {crumbs.map((c, i) => (
              <li key={`${c.label}-${i}`} className="flex items-center gap-1">
                {i > 0 ? <ChevronRight className="size-3.5" aria-hidden="true" /> : null}
                {c.href ? (
                  <Link href={c.href} className="underline underline-offset-2 hover:text-teal">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-semibold">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      ) : null}
      {kicker ? <p className="mb-2 font-mono text-sm uppercase tracking-widest text-teal">{kicker}</p> : null}
      <h1 className="display text-balance text-5xl text-hotpink [text-shadow:1px_1px_0_var(--color-ink)] sm:text-7xl">{title}</h1>
      {children ? <div className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed">{children}</div> : null}
    </header>
  )
}
