import assert from 'node:assert/strict'
import { test } from 'node:test'

import { alignNarration, formatPlayTime, offsetAtTime, parseNarrationTimes, sentenceAtTime, timeAtOffset } from '../app/utils/narration.ts'
import type { NarrationPiece } from '../app/utils/narration.ts'
import { ALMOST_FINISHED, extendReach, isFinished, PAGE_REST_MS, reachFromProgress, restAtTheEnd } from '../app/utils/reading-progress.ts'
import { listenFirst, listenMinutes, parseNarrationList, unusedNarration } from '../build/library/narration.ts'

/** Sentences of two seconds with a pause of half a second. */
function read(...sentences: string[]) {
  return { duration: sentences.length * 2.5, cues: sentences.map((text, index): [number, number, string] => [index * 2.5, index * 2.5 + 2, text]) }
}

function said(pieces: NarrationPiece[], ...sentences: string[]): string[] {
  const raw = pieces.map(piece => piece.text).join('')
  return alignNarration(read(...sentences), pieces).sentences.map(({ from, to }) => raw.slice(from, to))
}

test('finds the sentences on the page, with the quotes and stops around them', () => {
  assert.deepEqual(
    said([{ text: 'Mở đầu' }, { text: 'Phật dạy: “Tâm bình thường là đạo.” ' }, { text: 'Vậy thì (nên nhớ) phải làm sao?' }],
      'Mở đầu.', 'Phật dạy: "Tâm bình thường là đạo."', 'Vậy thì (nên nhớ) phải làm sao?'),
    ['Mở đầu', 'Phật dạy: “Tâm bình thường là đạo.”', 'Vậy thì (nên nhớ) phải làm sao?'],
  )
})

test('passes over what the voice leaves out: footnote numbers, their arrows and Chinese characters', () => {
  assert.deepEqual(
    said([{ text: 'Niệm Phật 念佛 (' }, { text: '12', skip: true }, { text: ') là gì? ' }, { text: '南無阿彌陀佛 ' }, { text: 'Là nhớ Phật.' }],
      'Niệm Phật () là gì?', 'Là nhớ Phật.'),
    ['Niệm Phật 念佛 (12) là gì?', 'Là nhớ Phật.'],
  )
})

test('a sentence that is worded differently is what stands between its neighbours', () => {
  assert.deepEqual(
    said([{ text: 'Câu đầu. ' }, { text: 'HT. Tuyên Hóa giảng Kinh & Luật. ' }, { text: 'Câu cuối.' }],
      'Câu đầu.', 'Hòa thượng Tuyên Hóa giảng Kinh và Luật.', 'Câu cuối.'),
    ['Câu đầu.', 'HT. Tuyên Hóa giảng Kinh & Luật.', 'Câu cuối.'],
  )
  // At the very end, and several at once.
  const last = said([{ text: 'Câu đầu. ' }, { text: 'HT. Thích Trí Tịnh. ' }, { text: 'TT. Thích Nhật Từ.' }],
    'Câu đầu.', 'Hòa thượng Thích Trí Tịnh.', 'Thượng tọa Thích Nhật Từ.')
  assert.equal(last.length, 3)
  assert.ok(last[1]!.startsWith('HT. Thích') && last[2]!.endsWith('Nhật Từ.'), JSON.stringify(last))
})

test('a short sentence is not taken for the same words further on', () => {
  const long = 'Đây là một đoạn văn khá dài nói về nhiều điều khác nhau trong đời sống tu tập hằng ngày. '
  const spans = said([{ text: `Hai. ${long}` }, { text: long }, { text: 'Một. Hết.' }], 'Một.', 'Hai.', long.trim(), long.trim(), 'Một.', 'Hết.')
  assert.deepEqual(spans.slice(1), ['Hai.', long.trim(), long.trim(), 'Một.', 'Hết.'])
})

test('sentences never overlap or go back, whatever the page says', () => {
  const pages: NarrationPiece[][] = [[], [{ text: '' }], [{ text: 'Hoàn toàn khác.' }], [{ text: '一二三' }], [{ text: 'c b a' }]]
  for (const page of pages) {
    const timeline = alignNarration(read('a', 'b', 'c', '佛', ''), page)
    assert.equal(timeline.sentences.length, 5)
    let previous = 0
    for (const { from, to } of timeline.sentences) {
      assert.ok(from >= previous && to >= from && to <= timeline.length, JSON.stringify(timeline.sentences))
      previous = to
    }
  }
})

test('goes from a time to a place and back', () => {
  const page = 'Một hai ba. “Bốn năm sáu.” Bảy tám chín.'
  const timeline = alignNarration(read('Một hai ba.', '"Bốn năm sáu."', 'Bảy tám chín.'), [{ text: page }])
  assert.equal(sentenceAtTime(timeline, 0), 0)
  assert.equal(sentenceAtTime(timeline, 2.2), 0, 'the pause belongs to the sentence before it')
  assert.equal(sentenceAtTime(timeline, 2.5), 1)
  assert.equal(sentenceAtTime(timeline, 99), 2)
  assert.equal(offsetAtTime(timeline, 0), 0)
  assert.equal(offsetAtTime(timeline, 2.2), page.indexOf(' “'))
  assert.equal(offsetAtTime(timeline, 99), page.length)
  // From anywhere in a sentence it starts at its beginning, also from its quote.
  assert.equal(timeAtOffset(timeline, 0), 0)
  assert.equal(timeAtOffset(timeline, page.indexOf('“')), 2.5)
  assert.equal(timeAtOffset(timeline, page.indexOf('năm')), 2.5)
  assert.equal(timeAtOffset(timeline, page.indexOf('Bảy')), 5)
  assert.equal(timeAtOffset(timeline, page.length), 5)
  for (const time of [0, 1, 3, 4.4, 6]) {
    const sentence = timeline.sentences[sentenceAtTime(timeline, time)]!
    assert.equal(timeAtOffset(timeline, offsetAtTime(timeline, time)), sentence.start)
  }
})

test('a broken sentence file is refused, never half used', () => {
  assert.deepEqual(parseNarrationTimes({ duration: 2, cues: [[0, 1.5, 'Một.']] }), { duration: 2, cues: [[0, 1.5, 'Một.']] })
  for (const broken of [null, 'text', [], {}, { duration: 0, cues: [[0, 1, 'a']] }, { duration: 2, cues: [] }, { duration: 2, cues: [[0, null, 'a']] }, { duration: 2, cues: [[1, 0, 'a']] }, { duration: 2, cues: ['a'] }]) {
    assert.equal(parseNarrationTimes(broken), null, JSON.stringify(broken))
  }
})

test('shows times as people write them', () => {
  assert.deepEqual([0, 59.9, 60, 440, 3785].map(formatPlayTime), ['0:00', '0:59', '1:00', '7:20', '1:03:05'])
})

// ---- When a chapter is finished ----

test('a chapter is finished after reading, listening, or some of each', () => {
  const steps: [number, number][] = [[0, 0.3], [0.3, 0.6], [0.6, 1]]
  assert.ok(isFinished(steps.reduce((reached, [from, to]) => extendReach(reached, from, to), 0)))
  // Read again from the start, or a part twice.
  assert.equal(extendReach(0.6, 0, 0.2), 0.6)
  assert.equal(extendReach(0.6, 0.55, 0.8), 0.8)
})

test('looking at the last page does not finish a chapter', () => {
  assert.equal(extendReach(0.1, 0.9, 1), 0.1)
  assert.equal(isFinished(extendReach(0, 0.5, 1)), false)
  // A longer screen passes over more at once.
  assert.equal(extendReach(0.1, 0.3, 0.6, 0.2), 0.6)
})

test('what was read before counts, unless they only jumped there', () => {
  const chapter = { slug: 'b', bookStart: 0.5, bookShare: 0.2 }
  assert.equal(reachFromProgress({ chapterSlug: 'b', position: 0.5, percent: 60 }, chapter), 0.5)
  assert.equal(reachFromProgress({ chapterSlug: 'b', position: 0.5, percent: 30 }, chapter), null)
  assert.equal(reachFromProgress({ chapterSlug: 'a', position: 0.5, percent: 100 }, chapter), null)
  assert.equal(reachFromProgress(undefined, chapter), null)
})

test('the end of a chapter has to stay on screen for a while', () => {
  assert.equal(restAtTheEnd(10), 5000)
  assert.equal(restAtTheEnd(100), 9000)
  assert.equal(restAtTheEnd(900), 20000)
  assert.ok(restAtTheEnd(0) > PAGE_REST_MS)
  // Until then a look at them is not enough, and going on from there is.
  assert.ok(!isFinished(extendReach(0, 0, ALMOST_FINISHED)))
  assert.ok(isFinished(extendReach(ALMOST_FINISHED, 1, 1)))
})

// ---- The list of published audio ----

test('reads the published list, and stops the build when it is broken', () => {
  const list = { sach: { a: { file: '0a1b2c3d', seconds: 61 }, b: { file: 'ffffffff', seconds: 20 } } }
  assert.deepEqual(parseNarrationList(JSON.stringify(list)), list)
  assert.deepEqual(parseNarrationList('{}'), {})
  for (const broken of ['', '[]', '{"sach":[]}', '{"sach":{"a":{}}}', '{"sach":{"a":{"file":"../x","seconds":3}}}', '{"sach":{"a":{"file":"0a1b2c3d","seconds":0}}}', '<<<<<<< HEAD\n{}']) {
    assert.throws(() => parseNarrationList(broken), /publish-audiobooks/, broken)
  }
})

test('says which audio has lost its chapter', () => {
  const list = parseNarrationList('{"sach":{"a":{"file":"0a1b2c3d","seconds":61},"cu":{"file":"0a1b2c3e","seconds":6}}}')
  assert.equal(unusedNarration(list, 'sach', ['a', 'cu']), null)
  assert.equal(unusedNarration(list, 'khac', ['a']), null)
  assert.match(unusedNarration(list, 'sach', ['a', 'b'])!, /1 chapter\(s\).*: cu\./)
})

test('starts a book at its first chapter with audio', () => {
  const narration = { file: 'bc2591f2', seconds: 328 }
  const chapters = [{ slug: 'loi-tua', title: 'Lời tựa', minutes: 2 }, { slug: 'mot', title: 'Một', minutes: 5, narration }, { slug: 'hai', title: 'Hai', minutes: 5, narration }]
  assert.deepEqual(listenFirst(chapters), { slug: 'mot', title: 'Một', narration })
  assert.equal(listenFirst(chapters.slice(0, 1)), undefined)
})

test('adds up the listening time of a book', () => {
  assert.equal(listenMinutes([{}, {}]), 0)
  assert.equal(listenMinutes([{ narration: { file: '', seconds: 20 } }, {}]), 1)
  assert.equal(listenMinutes([{ narration: { file: '', seconds: 328 } }, { narration: { file: '', seconds: 440 } }]), 13)
})
