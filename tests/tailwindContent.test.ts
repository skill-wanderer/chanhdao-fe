import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'

import config from '../tailwind.config.ts'

// tailwind.config.ts leaves the text of the reading books out of Tailwind's scan,
// so a class that only their text uses would get no style unless it is listed.
test('lists every class the text of the reading books uses', () => {
  const excluded = (config.content as string[])
    .filter(path => path.startsWith('!'))
    .map(path => path.slice('!./'.length, -'/**'.length))
  assert.ok(excluded.length > 100, `only ${excluded.length} reading books found`)

  const listed = new Set(config.safelist as string[])
  const missing = new Map<string, string>()
  for (const book of excluded) {
    for (const file of readdirSync(book, { recursive: true, encoding: 'utf8' })) {
      if (!file.endsWith('.ts')) continue
      for (const [, names] of readFileSync(`${book}/${file}`, 'utf8').matchAll(/class=["']([^"']*)["']/g)) {
        for (const name of names!.split(/\s+/)) {
          if (name && !listed.has(name)) missing.set(name, `${book}/${file}`)
        }
      }
    }
  }
  assert.deepEqual([...missing], [], 'add these to the safelist in tailwind.config.ts')
})
