import allPaths from '../app/data/paths'

const staticRoutes = [
  '/',
  '/auth/callback',
  '/feedback',
  '/gioi-thieu',
  '/lien-he',
  '/phap-lo',
  '/phap-quyen',
  '/robots.txt',
  '/search',
  '/sitemap.xml',
  '/thien-thu',
  '/tri-an',
]

/** Library, course and lesson pages are added by ./library/module.ts and ./courses/module.ts. */
export const prerenderRoutes = [
  ...staticRoutes,
  ...allPaths.map(path => `/phap-lo/${path.slug}`),
]
