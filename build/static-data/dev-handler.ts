/**
 * Dev only: serves generated JSON files (see ./serve.ts) so that pages rendered
 * on the dev server can fetch them. In production the same files are static
 * assets.
 */
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createError, defineEventHandler, getRequestURL, setResponseHeader } from 'h3'
import { useRuntimeConfig } from 'nitropack/runtime'

export default defineEventHandler(async (event) => {
  const dirs = useRuntimeConfig(event).staticDataDirs as Record<string, string>
  const [, name = '', file = ''] = /^\/([^/]+)\/(.+)$/.exec(decodeURIComponent(getRequestURL(event).pathname)) ?? []
  const dir = dirs[name]

  if (!dir || !/^[\w/-]+\.json$/.test(file) || file.includes('..')) {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }

  try {
    const body = await readFile(join(dir, file), 'utf8')
    setResponseHeader(event, 'content-type', 'application/json; charset=utf-8')
    setResponseHeader(event, 'cache-control', 'no-store')
    return body
  }
  catch {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }
})
