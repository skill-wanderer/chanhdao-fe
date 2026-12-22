declare module '#library/sitemap-data' {
  export interface LibrarySitemapBook {
    slug: string
    updatedAt: string
    categories: string[]
    authors: string[]
  }

  export const librarySitemapBooks: LibrarySitemapBook[]
}
