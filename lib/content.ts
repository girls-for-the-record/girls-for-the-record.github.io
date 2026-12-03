
import 'server-only'
import fs from 'node:fs'
import path from 'node:path'

export type PublicationStatus = 'coming-soon' | 'published' | 'unavailable'
export type Accent = 'pink' | 'mint' | 'sky' | 'apple' | 'yellow' | 'blue'

export interface SocialLink {
  label: string
  url: string
}

export interface ExternalPublication {
  title: string
  url?: string
  venue?: string
  year?: string
}

export interface Founder {
  slug: string
  name: string
  sector: string
  bio: string
  avatar: string
  avatarAlt: string
  accent: Accent
  socials: SocialLink[]
  publications: ExternalPublication[]
}

export interface Paper {
  slug: string
  title: string
  founder: string
  status: PublicationStatus
  abstract: string
  issueSlug: string
  issueNumber: string
  articlePath: string | null
  pdfUrl: string | null
  cover: string | null
  coverAlt: string
}

export interface Issue {
  slug: string
  number: string
  title: string
  status: PublicationStatus
  date: string
  cover: string | null
  coverAlt: string
  description: string
  papers: Paper[]
  articlePath: string | null
  pdfUrl: string | null
}

export interface SiteConfig {
  name: string
  shortName: string
  tagline: string
  established: string
  agenda: string[]
  hotline: {
    locked: boolean
    lockedMessage: string
    email: string
    socials: SocialLink[]
  }
}

const ROOT = process.cwd()
const CONTENT_DIR = path.join(ROOT, 'content')
const ISSUES_DIR = path.join(CONTENT_DIR, 'issues')
const ARTICLES_DIR = path.join(CONTENT_DIR, 'articles')
const PUBLIC_DIR = path.join(ROOT, 'public')
const STATUSES: PublicationStatus[] = ['coming-soon', 'published', 'unavailable']
const ARTICLE_EXTENSIONS = ['.md', '.mdx']

const ISSUE_001_COVERS: Record<string, string> = {
  vidhula: 'covers/001-artificial-intelligence.png',
  iniya: 'covers/002-human-computer-interaction.png',
  dheepthi: 'covers/003-data-science.png',
  sanjana: 'covers/004-cybersecurity.png',
}

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(file, 'utf8')) as T
}

function normaliseStatus(value: unknown): PublicationStatus {
  return STATUSES.includes(value as PublicationStatus)
    ? (value as PublicationStatus)
    : 'coming-soon'
}

function publicFileUrl(relativeUrl: string): string | null {
  const clean = relativeUrl.replace(/^\/+/, '')
  return fs.existsSync(path.join(PUBLIC_DIR, clean))
    ? `/${clean}`
    : null
}

function findArticle(...segments: string[]): string | null {
  for (const ext of ARTICLE_EXTENSIONS) {
    const candidate = path.join(ARTICLES_DIR, ...segments) + ext
    if (fs.existsSync(candidate)) return candidate
  }
  return null
}

export function getSite(): SiteConfig {
  return readJson<SiteConfig>(path.join(CONTENT_DIR, 'site.json'))
}

export function getFounders(): Founder[] {
  const raw = readJson<Partial<Founder>[]>(path.join(CONTENT_DIR, 'founders.json'))
  return raw.map((f) => ({
    slug: f.slug ?? '',
    name: f.name ?? '',
    sector: f.sector ?? '',
    bio: f.bio ?? '',
    avatar: f.avatar ?? '',
    avatarAlt: f.avatarAlt ?? f.name ?? '',
    accent: f.accent ?? 'pink',
    socials: (f.socials ?? []).filter((s) => s.url && s.label),
    publications: (f.publications ?? []).filter((p) => p.title),
  }))
}

export function getFounder(slug: string): Founder | undefined {
  return getFounders().find((f) => f.slug === slug)
}

interface RawPaper {
  slug: string
  title?: string
  founder: string
  status?: string
  abstract?: string
  cover?: string
  coverAlt?: string
}

interface RawIssue {
  number: string
  title: string
  status?: string
  date?: string
  cover?: string
  coverAlt?: string
  description?: string
  papers?: RawPaper[]
}

function loadIssue(file: string): Issue {
  const slug = path.basename(file, '.json')
  const raw = readJson<RawIssue>(file)
  const status = normaliseStatus(raw.status)
  const published = status === 'published'

  const papers: Paper[] = (raw.papers ?? []).map((p) => {
    const paperStatus = normaliseStatus(p.status)
    const paperPublished = paperStatus === 'published'

    const coverPath =
      p.cover ||
      (raw.number === '001'
        ? ISSUE_001_COVERS[p.founder]
        : undefined)

    return {
      slug: p.slug,
      title: p.title ?? '',
      founder: p.founder,
      status: paperStatus,
      abstract: p.abstract ?? '',
      issueSlug: slug,
      issueNumber: raw.number,
      articlePath: paperPublished
        ? findArticle(slug, p.slug)
        : null,
      pdfUrl: paperPublished
        ? publicFileUrl(`pdfs/${slug}/${p.slug}.pdf`)
        : null,
      cover: paperPublished && coverPath
        ? publicFileUrl(coverPath)
        : null,
      coverAlt: p.coverAlt || `Research paper cover: ${p.title || p.slug}`,
    }
  })

  return {
    slug,
    number: raw.number,
    title: raw.title,
    status,
    date: raw.date ?? '',
    cover: raw.cover ? publicFileUrl(raw.cover) : null,
    coverAlt: raw.coverAlt || `cover of gftr issue ${raw.number}, ${raw.title}`,
    description: raw.description ?? '',
    papers,
    articlePath: published ? findArticle(slug, 'index') : null,
    pdfUrl: published ? publicFileUrl(`pdfs/${slug}/issue.pdf`) : null,
  }
}

export function getIssues(): Issue[] {
  if (!fs.existsSync(ISSUES_DIR)) return []
  return fs
    .readdirSync(ISSUES_DIR)
    .filter((f) => f.endsWith('.json'))
    .map((f) => loadIssue(path.join(ISSUES_DIR, f)))
    .sort((a, b) =>
      a.number.localeCompare(b.number, undefined, { numeric: true })
    )
}

export function getIssue(slug: string): Issue | undefined {
  return getIssues().find((i) => i.slug === slug)
}

export function getPaper(
  issueSlug: string,
  paperSlug: string
): { issue: Issue; paper: Paper } | undefined {
  const issue = getIssue(issueSlug)
  const paper = issue?.papers.find((p) => p.slug === paperSlug)
  return issue && paper ? { issue, paper } : undefined
}

export function getPapersByFounder(
  founderSlug: string
): { issue: Issue; paper: Paper }[] {
  return getIssues().flatMap((issue) =>
    issue.papers
      .filter((p) => p.founder === founderSlug)
      .map((paper) => ({ issue, paper }))
  )
}

export function paperDisplayTitle(paper: Paper, founder?: Founder): string {
  if (paper.title) return paper.title
  const index = paper.slug.replace(/\D/g, '') || paper.slug
  return `research paper ${index}${founder ? ` · ${founder.name}` : ''}`
}

export function readArticleSource(filePath: string): string {
  return fs.readFileSync(filePath, 'utf8')
}
