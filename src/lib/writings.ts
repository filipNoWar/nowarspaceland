import { remark } from 'remark'
import remarkHtml from 'remark-html'

export type Genre = 'cronica' | 'reflexion' | 'cancion' | 'relato'

export interface WritingFrontmatter {
  titulo: string
  fecha: string
  slug: string
  genero: Genre
  foto?: string
  fotoAlt?: string
}

export interface Writing extends WritingFrontmatter {
  excerpt: string
  bodyHtml: string
  signatureHtml: string
  rawBody: string
}

export const GENRE_LABELS: Record<Genre, string> = {
  cronica: 'Crónica y narrativa',
  reflexion: 'Reflexión y ensayo',
  cancion: 'Rimas y canciones',
  relato: 'Relato corto y ficción',
}

const FIRMA_SEPARATOR = '---firma'

// Minimal frontmatter parser — no Node.js dependencies
function parseFrontmatter(raw: string): { data: Record<string, string>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { data: {}, content: raw }

  const yamlBlock = match[1]
  const content = match[2]
  const data: Record<string, string> = {}

  for (const line of yamlBlock.split('\n')) {
    const colonIdx = line.indexOf(':')
    if (colonIdx === -1) continue
    const key = line.slice(0, colonIdx).trim()
    const value = line.slice(colonIdx + 1).trim().replace(/^["']|["']$/g, '')
    if (key) data[key] = value
  }

  return { data, content }
}

function stripMarkdown(text: string): string {
  return text
    .replace(/#{1,6}\s+/g, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/`(.+?)`/g, '$1')
    .replace(/\[(.+?)\]\(.+?\)/g, '$1')
    .replace(/^[-*+]\s+/gm, '')
    .replace(/\n{2,}/g, ' ')
    .trim()
}

export function getExcerpt(rawBody: string, maxLength = 180): string {
  const bodyPart = rawBody.includes(FIRMA_SEPARATOR)
    ? rawBody.split(FIRMA_SEPARATOR)[0]
    : rawBody

  const clean = stripMarkdown(bodyPart)
  if (clean.length <= maxLength) return clean

  const cut = clean.slice(0, maxLength)
  const lastSpace = cut.lastIndexOf(' ')
  return cut.slice(0, lastSpace > 0 ? lastSpace : maxLength) + '…'
}

async function markdownToHtml(md: string): Promise<string> {
  const result = await remark().use(remarkHtml).process(md)
  return result.toString()
}

// Vite loads .md files as raw strings at build time
const rawFiles = import.meta.glob('/content/writings/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

let _cachedWritings: Writing[] | null = null

export async function getAllWritings(): Promise<Writing[]> {
  if (_cachedWritings) return _cachedWritings

  const writings: Writing[] = []

  for (const [, raw] of Object.entries(rawFiles)) {
    const { data, content } = parseFrontmatter(raw as string)
    const fm = data as unknown as WritingFrontmatter

    const [bodyRaw, signatureRaw] = content.includes(FIRMA_SEPARATOR)
      ? content.split(FIRMA_SEPARATOR)
      : [content, '']

    const [bodyHtml, signatureHtml] = await Promise.all([
      markdownToHtml(bodyRaw.trim()),
      signatureRaw ? markdownToHtml(signatureRaw.trim()) : Promise.resolve(''),
    ])

    writings.push({
      titulo: fm.titulo ?? '',
      fecha: fm.fecha ?? '',
      slug: fm.slug ?? '',
      genero: fm.genero ?? 'reflexion',
      foto: fm.foto,
      fotoAlt: fm.fotoAlt,
      excerpt: getExcerpt(bodyRaw),
      bodyHtml,
      signatureHtml,
      rawBody: bodyRaw,
    })
  }

  writings.sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
  )

  _cachedWritings = writings
  return writings
}

export function getFeaturedWritings(all: Writing[], count = 3): Writing[] {
  return all.slice(0, count)
}
