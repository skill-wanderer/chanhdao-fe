/**
 * Categories and credits of library books, resolved against the lists in
 * app/data/library.ts (libraryCategories and libraryAuthors).
 *
 * A book that names a category or person missing from those lists stops the
 * build: a typo would otherwise drop the book from a filter without a sound.
 *
 * Only type imports, so tests can load this file with plain Node.
 */
import type { LibraryAuthorConfig, LibraryBookConfig, LibraryCategoryConfig } from '../../app/data/library'
import type { LibraryCategoryRef, LibraryContributor } from '../../app/types/library'

export interface LibraryCatalog {
  categories: LibraryCategoryConfig[]
  authors: Record<string, LibraryAuthorConfig>
}

export interface ResolvedBookCatalog {
  categories: LibraryCategoryRef[]
  authors: LibraryContributor[]
  /** Things to fix in app/data/library.ts that do not stop the build. */
  warnings: string[]
}

/** Slugs end up in URLs: /thu-vien/the-loai/<slug>, /thu-vien/tac-gia/<slug>. */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const SOURCE = 'app/data/library.ts'

/** Checks the two lists themselves; throws on a slug that cannot be a URL, a repeated slug or a missing name. */
export function checkLibraryCatalog(catalog: LibraryCatalog): void {
  const seen = new Set<string>()
  for (const category of catalog.categories) {
    if (!SLUG.test(category.slug)) {
      throw new Error(`Thư viện: category slug "${category.slug}" in libraryCategories (${SOURCE}) must be lowercase letters, digits and dashes.`)
    }
    if (seen.has(category.slug)) {
      throw new Error(`Thư viện: category "${category.slug}" is listed twice in libraryCategories (${SOURCE}).`)
    }
    if (!category.name?.trim()) {
      throw new Error(`Thư viện: category "${category.slug}" in libraryCategories (${SOURCE}) has no name.`)
    }
    seen.add(category.slug)
  }

  for (const [slug, author] of Object.entries(catalog.authors)) {
    if (!SLUG.test(slug)) {
      throw new Error(`Thư viện: author slug "${slug}" in libraryAuthors (${SOURCE}) must be lowercase letters, digits and dashes.`)
    }
    if (!author.name?.trim()) {
      throw new Error(`Thư viện: author "${slug}" in libraryAuthors (${SOURCE}) has no name.`)
    }
  }
}

/** The categories and credited people of one book, with their names. */
export function resolveBookCatalog(config: LibraryBookConfig, catalog: LibraryCatalog): ResolvedBookCatalog {
  const where = `"${config.course}" in ${SOURCE}`
  const warnings: string[] = []

  const categories: LibraryCategoryRef[] = []
  for (const slug of config.categories ?? []) {
    const category = catalog.categories.find(item => item.slug === slug)
    if (!category) {
      const known = catalog.categories.map(item => item.slug).join(', ')
      throw new Error(`Thư viện: ${where} has category "${slug}", which is not in libraryCategories (${known}).`)
    }
    if (categories.some(item => item.slug === slug)) {
      warnings.push(`Thư viện: ${where} lists category "${slug}" twice.`)
      continue
    }
    categories.push({ slug, name: category.name.trim() })
  }
  if (!categories.length) {
    warnings.push(`Thư viện: ${where} has no categories, so the shelf only lists it under "Tất cả".`)
  }

  const authors = (config.authors ?? []).map((credit): LibraryContributor => {
    const slug = typeof credit === 'string' ? credit : credit.author
    const role = typeof credit === 'string' ? '' : credit.role?.trim()
    if (!Object.hasOwn(catalog.authors, slug)) {
      throw new Error(`Thư viện: ${where} credits "${slug}", who is not in libraryAuthors. Add them there first.`)
    }
    const name = catalog.authors[slug]!.name.trim()
    return role ? { slug, name, role } : { slug, name }
  })
  if (!authors.length) {
    warnings.push(`Thư viện: ${where} credits no one, so it shows the course author and has no author page.`)
  }

  return { categories, authors, warnings }
}

/** The credit line printed on a book: "Ngẫu Ích Đại Sư · Việt dịch: Thích Tuệ Nhuận". */
export function formatCredits(authors: LibraryContributor[]): string {
  return authors.map(author => (author.role ? `${author.role}: ${author.name}` : author.name)).join(' · ')
}
