import assert from 'node:assert/strict'
import { test } from 'node:test'

import { isFurther } from '../app/utils/reading-progress.ts'

const phone = { percent: 80, readAt: Date.parse('2026-12-01T10:00:00Z') }
const newDevice = { percent: 2, readAt: Date.parse('2026-12-24T10:00:00Z') }

test('a device that has seen less of the book never takes progress away, however recent it is', () => {
  assert.equal(isFurther(newDevice, phone), false)
  assert.equal(isFurther(phone, newDevice), true)
})

test('between equals the most recent place wins, so going back to a chapter is kept', () => {
  const rereading = { percent: 80, readAt: phone.readAt + 1000 }
  assert.equal(isFurther(rereading, phone), true)
  assert.equal(isFurther(phone, rereading), false)
  assert.equal(isFurther(phone, phone), false)
})

test('devices end at the same record in whatever order they sync', () => {
  const records = [phone, newDevice, { percent: 80, readAt: phone.readAt + 1000 }, { percent: 55, readAt: 0 }]
  const merge = (list: typeof records) => list.reduce((kept, next) => (isFurther(next, kept) ? next : kept))
  for (let start = 0; start < records.length; start++) {
    const order = [...records.slice(start), ...records.slice(0, start)]
    assert.equal(merge(order), records[2])
    assert.equal(merge(order.reverse()), records[2])
  }
})
