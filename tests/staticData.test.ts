import assert from 'node:assert/strict'
import { test } from 'node:test'
import { setImmediate } from 'node:timers/promises'

import { updateOnChange } from '../build/static-data/watch.ts'

test('files saved during an update lead to one more update, also after an error', async () => {
  let save = (_event: string, _path: string) => {}
  const nuxt = { hook: (_name: string, handler: typeof save) => { save = handler } }
  const finish: (() => void)[] = []
  const fail: ((error: Error) => void)[] = []
  const errors: unknown[] = []
  const update = () => new Promise<void>((resolve, reject) => { finish.push(resolve); fail.push(reject) })
  updateOnChange(nuxt as never, /data\/courses\//, update, { error: error => errors.push(error) })

  save('change', 'pages/index.vue')
  assert.equal(finish.length, 0)

  save('change', 'data/courses/a.ts')
  assert.equal(finish.length, 1)
  save('change', 'data/courses/b.ts')
  save('change', 'data/courses/c.ts')
  assert.equal(finish.length, 1)

  const broken = new Error('a file does not load')
  fail[0]!(broken)
  await setImmediate()
  assert.deepEqual(errors, [broken])
  assert.equal(finish.length, 2)

  finish[1]!()
  await setImmediate()
  assert.equal(finish.length, 2)

  save('change', 'data/courses/a.ts')
  assert.equal(finish.length, 3)
})
