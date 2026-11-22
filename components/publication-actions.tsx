import Link from 'next/link'
import { BookOpen, Download, FileText } from 'lucide-react'
import type { PublicationStatus } from '@/lib/content'

interface PublicationActionsProps {
  status: PublicationStatus
  basePath: string
  hasArticle: boolean
  pdfUrl: string | null
  downloadName: string
  noun: 'issue' | 'paper'
}

export function PublicationActions({ status, basePath, hasArticle, pdfUrl, downloadName, noun }: PublicationActionsProps) {
  if (status === 'coming-soon') {
    return <Notice>this {noun} is still being written. check back soon.</Notice>
  }
  if (status === 'unavailable') {
    return <Notice>this {noun} is currently unavailable.</Notice>
  }
  if (!hasArticle && !pdfUrl) {
    return <Notice>this {noun} is marked as published, but its files haven&apos;t been uploaded yet.</Notice>
  }

  return (
    <div className="flex flex-wrap gap-3">
      {hasArticle ? (
        <Link href={`${basePath}/read`} className="btn bg-pink">
          <BookOpen className="size-4" aria-hidden="true" />
          read as article
        </Link>
      ) : null}
      {pdfUrl ? (
        <>
          <Link href={`${basePath}/pdf`} className="btn bg-sky">
            <FileText className="size-4" aria-hidden="true" />
            view pdf
          </Link>
          <a href={pdfUrl} download={downloadName} className="btn bg-apple">
            <Download className="size-4" aria-hidden="true" />
            download pdf
          </a>
        </>
      ) : null}
    </div>
  )
}

function Notice({ children }: { children: React.ReactNode }) {
  return <p className="ink-frame inline-block border-dashed bg-cream px-4 py-2.5 text-base">{children}</p>
}
