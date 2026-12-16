<script setup lang="ts">
import type { ReadingBookmark, ReadingHighlight } from '~/composables/useReadingState'
import type { LibraryBook } from '~/types/library'
import { NOTE_LIMIT } from '~/composables/useReadingState'
import { libraryChapterPath } from '~/types/library'

export type NotebookItem =
  | ({ kind: 'bookmark' } & ReadingBookmark)
  | ({ kind: 'highlight' } & ReadingHighlight)

/**
 * "Sổ tay": everything the reader marked in a book, in reading order. On the
 * book page items are links; in the reader they open the place directly.
 */
const props = defineProps<{
  bookSlug: string
  book?: LibraryBook | null
  inReader?: boolean
}>()

const emit = defineEmits<{ open: [item: NotebookItem] }>()

const reading = useReadingState()
const filter = ref<'all' | 'highlights' | 'notes' | 'bookmarks'>('all')
const editing = ref('')
const draft = ref('')
const copied = ref(false)

const items = computed<NotebookItem[]>(() => reading.loaded.value
  ? [
      ...reading.highlightsFor(props.bookSlug).map(item => ({ kind: 'highlight' as const, ...item })),
      ...reading.bookmarksFor(props.bookSlug).map(item => ({ kind: 'bookmark' as const, ...item })),
    ]
  : [])

const filters = computed(() => [
  { value: 'all' as const, label: 'Tất cả', count: items.value.length },
  { value: 'highlights' as const, label: 'Tô sáng', count: items.value.filter(item => item.kind === 'highlight').length },
  { value: 'notes' as const, label: 'Ghi chú', count: items.value.filter(item => item.kind === 'highlight' && item.note).length },
  { value: 'bookmarks' as const, label: 'Dấu trang', count: items.value.filter(item => item.kind === 'bookmark').length },
])

const order = computed(() => new Map(props.book?.chapters.map((chapter, index) => [chapter.slug, index]) ?? []))

const groups = computed(() => {
  const shown = items.value.filter((item) => {
    if (filter.value === 'highlights') return item.kind === 'highlight'
    if (filter.value === 'notes') return item.kind === 'highlight' && Boolean(item.note)
    if (filter.value === 'bookmarks') return item.kind === 'bookmark'
    return true
  })
  const chapters = new Map<string, NotebookItem[]>()
  for (const item of shown) chapters.set(item.chapterSlug, [...(chapters.get(item.chapterSlug) ?? []), item])
  return [...chapters]
    .map(([slug, list]) => ({
      slug,
      title: list.find(item => item.chapterTitle)?.chapterTitle ?? slug,
      items: list.sort((a, b) => a.position - b.position),
    }))
    .sort((a, b) => (order.value.get(a.slug) ?? Infinity) - (order.value.get(b.slug) ?? Infinity))
})

function linkTo(item: NotebookItem) {
  return { path: libraryChapterPath(item.bookSlug, item.chapterSlug), query: { pos: item.position.toFixed(6) } }
}

function onOpen(event: MouseEvent, item: NotebookItem) {
  if (!props.inReader || event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  emit('open', item)
}

function edit(item: ReadingHighlight) {
  editing.value = item.id
  draft.value = item.note ?? ''
}

function saveNote() {
  reading.updateHighlight(editing.value, { note: draft.value })
  editing.value = ''
}

function remove(item: NotebookItem) {
  if (item.kind === 'highlight') reading.removeHighlight(item.id)
  else reading.removeBookmark(item.id)
}

/** The notebook as plain text, for a document or a message. */
async function copyAll() {
  const lines = [props.book?.title ?? '', props.book?.author ?? '', ''].filter((line, index) => line || index === 2)
  for (const group of groups.value) {
    lines.push(group.title)
    for (const item of group.items) {
      if (item.kind === 'bookmark') {
        lines.push(`- Dấu trang: ${item.excerpt ?? ''}`)
      }
      else {
        lines.push(`- “${item.text}”`)
        if (item.note) lines.push(`  Ghi chú: ${item.note}`)
      }
    }
    lines.push('')
  }
  try {
    await navigator.clipboard.writeText(lines.join('\n').trim())
    copied.value = true
    setTimeout(() => { copied.value = false }, 2000)
  }
  catch {
    copied.value = false
  }
}
</script>

<template>
  <div class="lib-notes">
    <p v-if="!items.length" class="lib-notes__empty">
      Chưa có gì trong sổ tay. Khi đọc, bôi đen một đoạn để tô sáng hoặc ghi chú, hoặc nhấn
      <Icon name="mdi:bookmark-outline" aria-hidden="true" /> để đánh dấu trang.
    </p>

    <template v-else>
      <div class="lib-notes__filters" role="group" aria-label="Lọc sổ tay">
        <button
          v-for="option in filters"
          :key="option.value"
          type="button"
          class="lib-notes__filter"
          :aria-pressed="filter === option.value"
          :disabled="!option.count"
          @click="filter = option.value"
        >
          {{ option.label }} <span>{{ option.count }}</span>
        </button>
      </div>

      <section v-for="group in groups" :key="group.slug" class="lib-notes__group">
        <h3 class="lib-notes__chapter">
          {{ group.title }}
        </h3>
        <ul class="lib-notes__list">
          <li v-for="item in group.items" :key="item.id" class="lib-notes__item" :data-color="item.kind === 'highlight' ? item.color : undefined">
            <NuxtLink :to="linkTo(item)" :prefetch="false" class="lib-notes__link" @click.capture="onOpen($event, item)">
              <span v-if="item.kind === 'bookmark'" class="lib-notes__kind"><Icon name="mdi:bookmark" aria-hidden="true" /> Dấu trang</span>
              <span class="lib-notes__text">{{ item.kind === 'highlight' ? item.text : item.excerpt }}</span>
            </NuxtLink>

            <form v-if="item.kind === 'highlight' && editing === item.id" class="lib-notes__form" @submit.prevent="saveNote">
              <textarea
                v-model="draft"
                rows="3"
                :maxlength="NOTE_LIMIT"
                aria-label="Ghi chú"
                placeholder="Viết ghi chú…"
                @keydown.esc.stop="editing = ''"
                @keydown.ctrl.enter.prevent="saveNote"
                @keydown.meta.enter.prevent="saveNote"
              />
              <div>
                <button type="submit" class="lib-notes__save">
                  Lưu
                </button>
                <button type="button" class="lib-notes__action" @click="editing = ''">
                  Hủy
                </button>
              </div>
            </form>
            <p v-else-if="item.kind === 'highlight' && item.note" class="lib-notes__note">
              {{ item.note }}
            </p>

            <p v-if="editing !== item.id" class="lib-notes__actions">
              <span>{{ formatRelativeDate(item.createdAt) }}</span>
              <button v-if="item.kind === 'highlight'" type="button" class="lib-notes__action" @click="edit(item)">
                {{ item.note ? 'Sửa ghi chú' : 'Ghi chú' }}
              </button>
              <button type="button" class="lib-notes__action" @click="remove(item)">
                Xóa
              </button>
            </p>
          </li>
        </ul>
      </section>

      <button type="button" class="lib-notes__copy" @click="copyAll">
        <Icon :name="copied ? 'mdi:check' : 'mdi:content-copy'" aria-hidden="true" />
        {{ copied ? 'Đã sao chép' : 'Sao chép sổ tay' }}
      </button>
    </template>
  </div>
</template>

<style scoped>
.lib-notes__empty {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.65;
  color: var(--r-text-soft, #6B5B3E);
}

.lib-notes__filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}

.lib-notes__filter {
  min-height: 2rem;
  padding: 0 0.7rem;
  border: 1px solid var(--r-border, #E5E1D8);
  border-radius: 999px;
  background: none;
  color: var(--r-text-soft, #4A453D);
  font: inherit;
  font-size: 0.8rem;
  cursor: pointer;
}

.lib-notes__filter span {
  color: var(--r-muted, #6E675C);
}

.lib-notes__filter[aria-pressed='true'] {
  border-color: var(--r-accent, #8A6309);
  background: var(--r-accent-soft, rgba(212, 175, 55, 0.15));
  color: var(--r-text, #1C1A17);
  font-weight: 600;
}

.lib-notes__filter:disabled {
  opacity: 0.45;
  cursor: default;
}

.lib-notes__group {
  margin-top: 1.25rem;
}

.lib-notes__chapter {
  margin: 0 0 0.25rem;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  line-height: 1.45;
  color: var(--r-text, #1C1A17);
}

.lib-notes__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.lib-notes__item {
  padding: 0.75rem 0;
  border-bottom: 1px solid var(--r-border, #E5E1D8);
}

.lib-notes__link {
  display: block;
  color: var(--r-text, #1C1A17);
  text-decoration: none;
}

.lib-notes__link:hover .lib-notes__text,
.lib-notes__link:focus-visible .lib-notes__text {
  color: var(--r-accent, #8A6309);
}

.lib-notes__kind {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  margin-bottom: 0.15rem;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--r-accent, #8A6309);
}

.lib-notes__text {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 5;
  font-family: 'Lora', Georgia, serif;
  font-size: 0.92rem;
  line-height: 1.6;
  white-space: pre-line;
}

.lib-notes__item[data-color] .lib-notes__text {
  padding-left: 0.75rem;
  border-left: 4px solid var(--note-color);
}

.lib-notes__item[data-color='yellow'] { --note-color: #F2C230; }
.lib-notes__item[data-color='blue'] { --note-color: #6FB1EE; }
.lib-notes__item[data-color='pink'] { --note-color: #F08DB4; }
.lib-notes__item[data-color='orange'] { --note-color: #F2A053; }

.lib-notes__note {
  margin: 0.5rem 0 0;
  padding: 0.5rem 0.75rem;
  border-radius: 8px;
  background: var(--r-callout, rgba(212, 175, 55, 0.08));
  color: var(--r-text, #1C1A17);
  font-size: 0.88rem;
  line-height: 1.55;
  white-space: pre-line;
}

.lib-notes__actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0.4rem 0 0;
  font-size: 0.76rem;
  color: var(--r-muted, #6E675C);
}

.lib-notes__actions span {
  margin-right: auto;
}

.lib-notes__action {
  min-height: 1.75rem;
  padding: 0;
  border: 0;
  background: none;
  color: var(--r-text-soft, #4A453D);
  font: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}

.lib-notes__action:hover {
  color: var(--r-accent, #8A6309);
}

.lib-notes__form {
  margin-top: 0.5rem;
  font-size: 0.85rem;
}

.lib-notes__form textarea {
  width: 100%;
  padding: 0.5rem 0.65rem;
  border: 1px solid var(--r-border, #E5E1D8);
  border-radius: 8px;
  background: var(--r-bg, #fff);
  color: inherit;
  font: inherit;
  font-size: 0.95rem;
  line-height: 1.5;
  resize: vertical;
}

.lib-notes__form textarea:focus-visible {
  border-color: var(--r-accent, #8A6309);
  outline: 2px solid var(--r-accent-soft, rgba(212, 175, 55, 0.25));
  outline-offset: 0;
}

.lib-notes__form div {
  display: flex;
  gap: 1rem;
  margin-top: 0.4rem;
}

.lib-notes__save {
  min-height: 2rem;
  padding: 0 1rem;
  border: 0;
  border-radius: 8px;
  background: var(--r-accent, #8A6309);
  color: var(--r-bg, #fff);
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.lib-notes__copy {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  margin-top: 1rem;
  padding: 0;
  border: 0;
  background: none;
  color: var(--r-accent, #8A6309);
  font: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
}
</style>
