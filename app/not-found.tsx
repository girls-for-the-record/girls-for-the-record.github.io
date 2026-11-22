import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="flex flex-col items-center gap-5 bg-palemint px-6 py-20 text-center">
      <p className="font-mono text-sm">error 404</p>
      <h1 className="display text-6xl text-hotpink [text-shadow:1px_1px_0_var(--color-ink)]">page not found</h1>
      <p className="max-w-md">this page isn&apos;t on the record. it may not be published yet.</p>
      <Link href="/" className="btn bg-pink">
        back home
      </Link>
    </section>
  )
}
