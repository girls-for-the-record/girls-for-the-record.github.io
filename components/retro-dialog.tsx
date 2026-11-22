'use client'

import { useEffect, useId, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

interface RetroDialogProps {
  open: boolean
  onClose: () => void
  title: string
  icon?: ReactNode
  children: ReactNode
  actions?: ReactNode
}

export function RetroDialog({ open, onClose, title, icon, children, actions }: RetroDialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="m-auto w-[min(92vw,28rem)] bg-transparent p-0 backdrop:bg-ink/50"
    >
      <div className="ink-frame pop bg-cream">
        <div className="titlebar-stripes flex items-center justify-between gap-3 border-b-3 border-ink px-3 py-2">
          <h2 id={titleId} className="display-upright flex items-center gap-2 text-lg text-cream [text-shadow:1px_1px_0_var(--color-ink)]">
            {icon}
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="ink-frame grid size-8 place-items-center bg-butter text-ink"
            aria-label="close popup"
          >
            <X className="size-4" strokeWidth={3} aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-4 p-5 text-base leading-relaxed">{children}</div>
        {actions ? <div className="flex flex-wrap justify-end gap-3 border-t-3 border-dashed border-ink px-5 py-4">{actions}</div> : null}
      </div>
    </dialog>
  )
}
