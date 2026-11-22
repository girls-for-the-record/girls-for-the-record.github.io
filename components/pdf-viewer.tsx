import Link from 'next/link'
import { ArrowLeft, Download, ExternalLink } from 'lucide-react'

interface PdfViewerProps {
  src: string
  title: string
  downloadName: string
  backHref: string
  backLabel: string
}

export function PdfViewer({ src, title, downloadName, backHref, backLabel }: PdfViewerProps) {
  return (
    <div className="space-y-4 px-5 py-8 sm:px-10">
      <div className="flex flex-wrap items-center gap-3">
        <Link href={backHref} className="mr-auto inline-flex items-center gap-1 text-sm font-semibold underline underline-offset-2">
          <ArrowLeft className="size-4" aria-hidden="true" />
          {backLabel}
        </Link>
        <a href={src} target="_blank" rel="noopener noreferrer" className="btn bg-sky">
          <ExternalLink className="size-4" aria-hidden="true" />
          open in new tab
        </a>
        <a href={src} download={downloadName} className="btn bg-apple">
          <Download className="size-4" aria-hidden="true" />
          download pdf
        </a>
      </div>
      <div className="ink-frame pop bg-white">
        <iframe src={`${src}#view=FitH`} title={title} className="block h-[80vh] w-full" />
      </div>
      <p className="text-sm">
        pdf not showing? some phones can&apos;t display pdfs inline. use{' '}
        <a href={src} download={downloadName} className="underline">
          download pdf
        </a>{' '}
        instead.
      </p>
    </div>
  )
}
