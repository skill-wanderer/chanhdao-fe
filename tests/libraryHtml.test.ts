import assert from 'node:assert/strict'
import { test } from 'node:test'

import { cleanChapterHtml } from '../build/library/html.ts'

test('converts border-l paragraphs to r-quote without r-strong', () => {
  const { html } = cleanChapterHtml(
    '<p class="!mb-0 border-l-4 border-brand-primary font-semibold">* Lớn lao thay!</p>',
    { chapterTitle: 'Chương 1' },
  )
  assert.equal(html, '<p class="r-quote">* Lớn lao thay!</p>')
})

test('converts decorative aria-hidden divider before footnotes to hr', () => {
  const { html } = cleanChapterHtml(
    `<section>
      <p>Đoạn văn<sup class="ml-0.5">1</sup>.</p>
      <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20"></span><span>❀</span><span class="h-px w-20"></span></div>
      <h3>Chú thích:</h3>
      <p><sup>1</sup>. Giải thích.</p>
    </section>`,
    { chapterTitle: 'Chương 1' },
  )
  assert.doesNotMatch(html, /❀/)
  assert.match(html, /<hr>\s*<h3>Chú thích:<\/h3>/)
})

test('prunes trailing decorative aria-hidden divider at end of section', () => {
  const { html } = cleanChapterHtml(
    `<section>
      <p>Đoạn văn kết thúc.</p>
      <div class="my-10 flex items-center justify-center gap-4" aria-hidden="true"><span class="h-px w-20"></span><span>❀</span><span class="h-px w-20"></span></div>
    </section>`,
    { chapterTitle: 'Chương 1' },
  )
  assert.doesNotMatch(html, /❀/)
  assert.doesNotMatch(html, /<hr\s*\/?>/)
  assert.equal(html, '<section>\n      <p>Đoạn văn kết thúc.</p></section>')
})

test('removes repeated chapter heading and empty header wrapper', () => {
  const { html } = cleanChapterHtml(
    '<div class="prose-content"><section><header class="mb-2"><h2 class="!mt-0">LỜI TỰA</h2></header><p>Nội dung</p></section></div>',
    { chapterTitle: 'LỜI TỰA' },
  )
  assert.doesNotMatch(html, /<header/i)
  assert.doesNotMatch(html, /<h2/i)
  assert.equal(html, '<section><p>Nội dung</p></section>')
})

test('removes repeated chapter heading inside header while keeping parent section label', () => {
  const { html } = cleanChapterHtml(
    '<section><header class="mb-2"><p class="!mb-1 text-xs font-medium uppercase tracking-widest text-brand-accent">IV. LUẬN VỀ VIỆC LỚN SANH TỬ</p><h2 class="!mt-0">4. Khuyên nên giữ lòng thành kính</h2></header><p>Nội dung</p></section>',
    { chapterTitle: '4. Khuyên nên giữ lòng thành kính' },
  )
  assert.doesNotMatch(html, /<h2/i)
  assert.match(html, /<header><p class="r-caps r-muted">IV\. LUẬN VỀ VIỆC LỚN SANH TỬ<\/p><\/header>/)
  assert.match(html, /<p>Nội dung<\/p>/)
})

test('keeps header intact when its heading does not match chapterTitle', () => {
  const { html } = cleanChapterHtml(
    '<header><p>Phật Học Phổ Thông</p><h2>Triết Lý Đạo Phật</h2></header><p>Nội dung</p>',
    { chapterTitle: 'Thay lời tựa' },
  )
  assert.match(html, /<header><p>Phật Học Phổ Thông<\/p><h2>Triết Lý Đạo Phật<\/h2><\/header>/)
})

test('links consecutive footnotes in separate paragraphs', () => {
  const { html, footnotes } = cleanChapterHtml(
    `<section>
      <p>Câu một<sup>13</sup> và câu hai<sup>14</sup>.</p>
      <p><sup>13</sup> . Giải thích mười ba.</p>
      <p><sup>14</sup> . Giải thích mười bốn.</p>
    </section>`,
    { chapterTitle: 'Chương 1' },
  )
  assert.equal(footnotes, 2)
  assert.match(html, /id="fn-1"/)
  assert.match(html, /id="fn-2"/)
})
