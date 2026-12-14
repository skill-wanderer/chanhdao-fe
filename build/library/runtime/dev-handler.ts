/**
 * Dev only: serves the generated library data at /_library/** so that pages
 * rendered on the dev server can fetch it. In production the same files are
 * static assets (see ../module.ts).
 */
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createError, defineEventHandler, getRequestURL, setResponseHeader } from 'h3'
import { useRuntimeConfig } from 'nitropack/runtime'

export default defineEventHandler(async (event) => {
  const dir = useRuntimeConfig(event).libraryDataDir as string
  const file = decodeURIComponent(getRequestURL(event).pathname.replace(/^\/_library\//, ''))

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
