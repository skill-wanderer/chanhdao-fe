/**
 * Turns a lesson's reading HTML into clean reader HTML.
 *
 * Lesson HTML is styled for the course page with Tailwind classes (fixed text
 * sizes and colours). The reader needs plain semantic HTML that follows the
 * reader's own font size and light/sepia/dark themes, so this:
 * - drops scripts, embeds and every attribute except a small safe list,
 * - maps the few classes that carry meaning (boxed notes, quotes, centred or
 *   right-aligned text, labels) to `r-*` reader classes,
 * - links footnote markers like <sup>(1)</sup> or <sup>38</sup> to their notes,
 * - removes an opening heading that only repeats the chapter title.
 */
import { parse, renderSync, COMMENT_NODE, DOCTYPE_NODE, ELEMENT_NODE, TEXT_NODE } from 'ultrahtml'

interface HtmlNode {
  type: number
  name?: string
  attributes?: Record<string, string>
  children?: HtmlNode[]
  value?: string
}

export interface CleanHtmlResult {
  html: string
  text: string
  footnotes: number
}

const DROP_ELEMENTS = new Set([
  'script', 'style', 'iframe', 'object', 'embed', 'form', 'input', 'button', 'select', 'textarea',
  'noscript', 'svg', 'video', 'audio', 'canvas', 'link', 'meta', 'template', 'head', 'title',
])

const KEEP_ELEMENTS = new Set([
  'p', 'br', 'hr', 'strong', 'b', 'em', 'i', 'u', 's', 'sub', 'sup', 'small', 'mark', 'span', 'a',
  'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'dl', 'dt', 'dd', 'blockquote', 'q', 'cite',
  'pre', 'code', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'caption', 'colgroup', 'col',
  'figure', 'figcaption', 'img', 'section', 'article', 'aside', 'header', 'footer', 'div', 'abbr',
  'del', 'ins',
])

const BOX_ELEMENTS = new Set(['div', 'section', 'aside', 'article'])
const BLOCK_ELEMENTS = new Set(['p', 'li', 'div', 'dd', 'dt', 'aside', 'section', 'blockquote', 'td', 'th', 'header', 'footer', 'figcaption'])
const HEADING = /^h[1-6]$/
const FOOTNOTE_LABEL = /^(?:\(\s*\d{1,3}\s*\)|\[\s*\d{1,3}\s*\]|\d{1,3}|\*{1,3})$/

function element(name: string, attributes: Record<string, string>, children: HtmlNode[]): HtmlNode {
  return { type: ELEMENT_NODE, name, attributes, children }
}

function escapeAttribute(value: string): string {
  // Values come from the source HTML still entity-encoded, so only quotes and
  // angle brackets need escaping here.
  return value.replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function decodeEntities(value: string): string {
  return value
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&#x27;|&apos;/gi, '\'')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(Number.parseInt(code, 16)))
}

function textOf(node: HtmlNode): string {
  if (node.type === TEXT_NODE) return decodeEntities(node.value ?? '')
  if (node.type !== ELEMENT_NODE) return ''
  const inner = (node.children ?? []).map(textOf).join('')
  return BLOCK_ELEMENTS.has(node.name!) || HEADING.test(node.name!) || node.name === 'br' ? ` ${inner} ` : inner
}

function normalizeTitle(value: string): string {
  return value.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
}

function safeUrl(value: string | undefined, kind: 'href' | 'src'): string | null {
  if (!value) return null
  const url = value.trim()
  if (/^https?:\/\//i.test(url)) return url
  if (url.startsWith('/') && !url.startsWith('//')) return url
  if (kind === 'href' && (url.startsWith('#') || /^(?:mailto|tel):/i.test(url))) return url
  return null
}

function readerClasses(name: string, cls: string, style: string, textLength: number): { classes: string[], callout: boolean } {
  const classes: string[] = []
  const isBox = BOX_ELEMENTS.has(name)
  const callout = isBox && /\brounded(?:-[a-z0-9]+)?\b/.test(cls) && /\b(?:border|bg-[a-z]+-\d+)/.test(cls)

  if (callout) {
    classes.push('r-callout')
    if (/\b(?:border|bg)-secondary/.test(cls)) classes.push('r-callout--alt')
  }
  else if ((isBox || name === 'p') && /\bborder-l-\d\b/.test(cls)) {
    classes.push('r-quote')
  }

  if (/\btext-center\b/.test(cls) || /text-align\s*:\s*center/i.test(style)) classes.push('r-center')
  if (/\btext-right\b/.test(cls) || /text-align\s*:\s*right/i.test(style)) classes.push('r-right')
  if (/\bitalic\b/.test(cls) && name !== 'em' && name !== 'i') classes.push('r-italic')
  if (/\bfont-(?:semibold|bold|extrabold)\b/.test(cls) && ['p', 'div', 'span', 'li'].includes(name) && textLength <= 160 && !classes.includes('r-quote')) classes.push('r-strong')
  if (/\buppercase\b/.test(cls) && textLength <= 80) classes.push('r-caps')
  if (/\b(?:text-sm|text-xs|opacity-\d+|text-text-muted|text-text-light)\b/.test(cls) && ['p', 'span', 'div', 'small'].includes(name)) classes.push('r-muted')

  return { classes, callout }
}

function keepAttributes(name: string, source: Record<string, string>): Record<string, string> {
  const attributes: Record<string, string> = {}
  if (source.id && /^[\w-]+$/.test(source.id)) attributes.id = source.id

  if (name === 'a') {
    const href = safeUrl(source.href, 'href')
    if (href) {
      attributes.href = escapeAttribute(href)
      if (/^https?:\/\//i.test(href)) {
        attributes.target = '_blank'
        attributes.rel = 'noopener noreferrer'
      }
    }
  }

  if (name === 'img') {
    const src = safeUrl(source.src, 'src')
    if (src) attributes.src = escapeAttribute(src)
    attributes.alt = escapeAttribute(source.alt ?? '')
    if (/^\d+$/.test(source.width ?? '')) attributes.width = source.width!
    if (/^\d+$/.test(source.height ?? '')) attributes.height = source.height!
    attributes.loading = 'lazy'
    attributes.decoding = 'async'
  }

  if ((name === 'td' || name === 'th') && /^\d+$/.test(source.colspan ?? '')) attributes.colspan = source.colspan!
  if ((name === 'td' || name === 'th') && /^\d+$/.test(source.rowspan ?? '')) attributes.rowspan = source.rowspan!
  if (name === 'ol' && /^\d+$/.test(source.start ?? '')) attributes.start = source.start!
  if (name === 'ol' && /^[1aAiI]$/.test(source.type ?? '')) attributes.type = source.type!
  if (name === 'abbr' && source.title) attributes.title = escapeAttribute(source.title)

  return attributes
}

function isBlank(node: HtmlNode): boolean {
  return node.type === TEXT_NODE && !decodeEntities(node.value ?? '').trim()
}

function transformNodes(nodes: HtmlNode[] = []): HtmlNode[] {
  return nodes.flatMap(transformNode)
}

function transformNode(node: HtmlNode): HtmlNode[] {
  if (node.type === TEXT_NODE) return [node]
  if (node.type === COMMENT_NODE || node.type === DOCTYPE_NODE || node.type !== ELEMENT_NODE) return []

  const sourceName = (node.name ?? '').toLowerCase()
  if (DROP_ELEMENTS.has(sourceName)) return []
  const source = node.attributes ?? {}
  // Course-only study banners and badges do not belong in the book reader.
  if (/\b(?:format-notice|badge)\b/.test(source.class ?? '')) return []

  const children = transformNodes(node.children)
  if (!KEEP_ELEMENTS.has(sourceName)) return children

  const text = children.map(textOf).join('').replace(/\s+/g, ' ').trim()
  if (sourceName === 'div' && source['aria-hidden'] === 'true' && text && !/[\p{L}\p{N}]/u.test(text)) {
    return [element('hr', {}, [])]
  }
  const { classes, callout } = readerClasses(sourceName, source.class ?? '', source.style ?? '', text.length)
  const attributes = keepAttributes(sourceName, source)
  if (classes.length) attributes.class = classes.join(' ')

  let name = sourceName === 'h1' ? 'h2' : sourceName
  if (callout) name = 'aside'

  // Plain wrappers carry no meaning once their classes are gone.
  if ((name === 'div' || name === 'span') && Object.keys(attributes).length === 0) return children

  // Empty paragraphs and boxes left over from layout markup.
  const hasElementChild = children.some(child => child.type === ELEMENT_NODE)
  if (['p', 'div', 'span', 'section', 'aside', 'header', 'footer', 'blockquote', 'small', 'strong', 'em'].includes(name) && !hasElementChild && !text) {
    return []
  }

  if (name === 'img' && !attributes.src) return []

  const result = element(name, attributes, name === 'br' || name === 'hr' || name === 'img' || name === 'col' ? [] : children)

  // Wide tables scroll sideways on phones instead of breaking the page width.
  if (name === 'table') return [element('div', { class: 'r-table' }, [result])]
  return [result]
}

/** First heading or <header> in document order, ignoring whitespace. */
function firstTitleElement(nodes: HtmlNode[]): { node: HtmlNode, siblings: HtmlNode[] } | null {
  for (const node of nodes) {
    if (isBlank(node)) continue
    if (node.type !== ELEMENT_NODE) return null
    if (HEADING.test(node.name!) || node.name === 'header') return { node, siblings: nodes }
    if (['section', 'article'].includes(node.name!)) return firstTitleElement(node.children ?? [])
    return null
  }
  return null
}

function removeRepeatedTitle(nodes: HtmlNode[], chapterTitle: string): void {
  const first = firstTitleElement(nodes)
  if (!first) return
  const expected = normalizeTitle(chapterTitle)

  if (first.node.name === 'header') {
    const headerChildren = first.node.children ?? []
    const match = headerChildren.find(
      child => child.type === ELEMENT_NODE && HEADING.test(child.name!) && normalizeTitle(textOf(child)) === expected,
    )
    if (!match) return
    headerChildren.splice(headerChildren.indexOf(match), 1)
    const hasContent = headerChildren.some(child => child.type === ELEMENT_NODE || !isBlank(child))
    if (!hasContent) {
      first.siblings.splice(first.siblings.indexOf(first.node), 1)
    }
    return
  }

  if (normalizeTitle(textOf(first.node)) === expected) {
    first.siblings.splice(first.siblings.indexOf(first.node), 1)
  }
}

function pruneTrailingHr(nodes: HtmlNode[]): void {
  while (nodes.length) {
    const last = nodes[nodes.length - 1]!
    if (isBlank(last) || (last.type === ELEMENT_NODE && last.name === 'hr')) {
      nodes.pop()
      continue
    }
    if (last.type === ELEMENT_NODE && ['section', 'article'].includes(last.name!) && last.children) {
      pruneTrailingHr(last.children)
    }
    break
  }
}

function walk(nodes: HtmlNode[], visit: (node: HtmlNode) => void): void {
  for (const node of nodes) {
    if (node.type !== ELEMENT_NODE) continue
    visit(node)
    walk(node.children ?? [], visit)
  }
}

/**
 * The marker that opens a footnote block, e.g. <p><small><sup>(1)</sup> note…</small></p>
 * or <p><strong>(1)</strong> note…</p>. A block only becomes a note when an
 * earlier <sup> reference has the same label, so numbered paragraphs that are
 * not footnotes stay as they are.
 */
function leadingSup(block: HtmlNode): HtmlNode | null {
  let current: HtmlNode | undefined = block
  for (let depth = 0; current && depth < 4; depth++) {
    const firstChild: HtmlNode | undefined = (current.children ?? []).find(child => !isBlank(child))
    if (!firstChild || firstChild.type !== ELEMENT_NODE) return null
    if (firstChild.name === 'sup') return firstChild
    if ((firstChild.name === 'strong' || firstChild.name === 'b') && FOOTNOTE_LABEL.test(labelOf(firstChild))) return firstChild
    if (!['small', 'span', 'strong', 'em', 'i', 'b'].includes(firstChild.name!)) return null
    current = firstChild
  }
  return null
}

function labelOf(sup: HtmlNode): string {
  return textOf(sup).replace(/\s+/g, ' ').trim()
}

function linkFootnotes(nodes: HtmlNode[]): number {
  const noteMarkers = new Set<HtmlNode>()
  const items: Array<{ kind: 'ref', sup: HtmlNode, label: string } | { kind: 'note', block: HtmlNode, label: string }> = []

  walk(nodes, (node) => {
    if (!['p', 'li', 'div', 'dd'].includes(node.name!)) return
    const sup = leadingSup(node)
    if (!sup) return
    const label = labelOf(sup)
    if (!FOOTNOTE_LABEL.test(label)) return
    // A note has text after its marker.
    if (textOf(node).replace(/\s+/g, ' ').trim().length <= label.length + 1) return
    noteMarkers.add(sup)
  })

  walk(nodes, (node) => {
    if (node.name === 'sup' && !noteMarkers.has(node)) {
      const label = labelOf(node)
      if (FOOTNOTE_LABEL.test(label)) items.push({ kind: 'ref', sup: node, label })
    }
    if (['p', 'li', 'div', 'dd'].includes(node.name!)) {
      const sup = leadingSup(node)
      if (sup && noteMarkers.has(sup)) items.push({ kind: 'note', block: node, label: labelOf(sup) })
    }
  })

  const waiting = new Map<string, HtmlNode[]>()
  let count = 0
  for (const item of items) {
    if (item.kind === 'ref') {
      const queue = waiting.get(item.label) ?? []
      queue.push(item.sup)
      waiting.set(item.label, queue)
      continue
    }

    const ref = waiting.get(item.label)?.shift()
    if (!ref) continue
    count++
    const id = `fn-${count}`
    ref.attributes = { ...ref.attributes, class: 'r-fnref' }
    ref.children = [element('a', { href: `#${id}`, id: `fnref-${count}`, 'data-footnote': id, 'aria-label': `Chú thích ${escapeAttribute(item.label)}` }, ref.children ?? [])]

    item.block.attributes = { ...item.block.attributes, id, class: [item.block.attributes?.class, 'r-fn'].filter(Boolean).join(' ') }
    item.block.children = [
      ...(item.block.children ?? []),
      { type: TEXT_NODE, value: ' ' },
      element('a', { href: `#fnref-${count}`, class: 'r-fnback', 'aria-label': 'Quay lại chỗ đang đọc' }, [{ type: TEXT_NODE, value: '↩' }]),
    ]
  }
  return count
}

export function cleanChapterHtml(input: string, options: { chapterTitle: string }): CleanHtmlResult {
  const document = parse(input) as HtmlNode
  const nodes = transformNodes(document.children)
  pruneTrailingHr(nodes)
  removeRepeatedTitle(nodes, options.chapterTitle)
  const footnotes = linkFootnotes(nodes)

  const html = renderSync({ ...document, children: nodes } as Parameters<typeof renderSync>[0])
    .replace(/\n{3,}/g, '\n\n')
    .trim()
  const text = nodes.map(textOf).join(' ').replace(/\s+/g, ' ').trim()

  return { html, text, footnotes }
}
