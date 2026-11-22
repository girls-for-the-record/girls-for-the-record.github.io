'use client'

import { useState, type FormEvent } from 'react'
import { AlertTriangle, Heart, Loader2, Send } from 'lucide-react'
import { cn } from '@/lib/utils'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mwlorlky'

type Status = 'idle' | 'sending' | 'success' | 'error'

export function HotlineForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus('sending')
    setErrorMessage('')

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      })

      if (response.ok) {
        form.reset()
        setStatus('success')
        return
      }

      const data = (await response.json().catch(() => null)) as { errors?: { message: string }[] } | null
      setErrorMessage(data?.errors?.map((e) => e.message).join(', ') || 'the line dropped. please try again.')
      setStatus('error')
    } catch {
      setErrorMessage('we couldn’t reach the hotline. check your connection and try again.')
      setStatus('error')
    }
  }

  const sending = status === 'sending'

  return (
    <div className="ink-frame pop max-w-xl bg-cream">
      <div className="titlebar-stripes flex items-center justify-between gap-3 border-b-3 border-ink px-3 py-2">
        <h2 className="display-upright text-xl text-cream [text-shadow:1px_1px_0_var(--color-ink)]">new message.txt</h2>
        <span className="font-mono text-xs text-cream">to: the girls</span>
      </div>

      <form
        action={FORMSPREE_ENDPOINT}
        method="POST"
        onSubmit={handleSubmit}
        className="space-y-5 bg-[repeating-linear-gradient(180deg,transparent_0_31px,rgb(58_166_185/0.25)_31px_32px)] p-5 sm:p-7"
      >
        <Field id="hotline-name" label="name" required>
          <input id="hotline-name" name="name" type="text" autoComplete="name" required disabled={sending} className="field" />
        </Field>
        <Field id="hotline-email" label="email address" required>
          <input id="hotline-email" name="email" type="email" autoComplete="email" required disabled={sending} className="field" />
        </Field>
        <Field id="hotline-subject" label="subject" required>
          <input id="hotline-subject" name="subject" type="text" required disabled={sending} className="field" />
        </Field>
        <Field id="hotline-message" label="message" required>
          <textarea id="hotline-message" name="message" rows={6} required disabled={sending} className="field resize-y" />
        </Field>

        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className={cn('btn bg-hotpink text-cream', sending && 'opacity-80')} disabled={sending}>
            {sending ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
            {sending ? 'sending…' : status === 'error' ? 'try again' : 'send message'}
          </button>
        </div>

        <div aria-live="polite" role="status">
          {status === 'success' ? (
            <p className="ink-frame flex items-center gap-2 bg-apple px-4 py-3 font-medium">
              <Heart className="size-4 shrink-0 fill-hotpink text-hotpink" aria-hidden="true" />
              message delivered! we&apos;ll get back to you soon ♡
            </p>
          ) : null}
          {status === 'error' ? (
            <p className="ink-frame flex items-start gap-2 bg-blush px-4 py-3 font-medium" role="alert">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>message not sent: {errorMessage} your message is still here.</span>
            </p>
          ) : null}
        </div>
      </form>
    </div>
  )
}

function Field({ id, label, required, children }: { id: string; label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
        {required ? <span aria-hidden="true" className="text-hotpink"> *</span> : null}
      </label>
      {children}
    </div>
  )
}
