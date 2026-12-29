<script setup lang="ts">
import type { NotebookItem } from './Notebook.vue'
import type { BookSearchResult } from '~/composables/useBookSearch'
import type { LibraryBook, LibraryChapter } from '~/types/library'

export type ReaderPanelTab = 'toc' | 'notes' | 'search'

/** Contents, notebook and search: beside the text on large screens, over it on small ones. */
defineProps<{
  tab: ReaderPanelTab
  query: string
  book: LibraryBook | null
  chapter: LibraryChapter
  headings: { title: string, level: number, offset: number }[]
  currentHeading: number
  percent: number
  /** Slugs of the finished chapters. */
  completed: string[]
  /** Chapter being read aloud. */
  playing?: string
}>()

const emit = defineEmits<{
  'update:tab': [tab: ReaderPanelTab]
  'update:query': [query: string]
  'chapter': [slug: string]
  'heading': [offset: number]
  'item': [item: NotebookItem]
  'result': [result: BookSearchResult, query: string]
}>()

const tabs: { value: ReaderPanelTab, label: string }[] = [
  { value: 'toc', label: 'Mục lục' },
  { value: 'notes', label: 'Sổ tay' },
  { value: 'search', label: 'Tìm' },
]

const search = ref<{ focus: () => void } | null>(null)
defineExpose({ focusSearch: () => search.value?.focus() })
</script>

<template>
  <div>
    <div class="reader-tabs-wrap">
      <div class="reader-tabs" role="tablist" aria-label="Mục lục, sổ tay, tìm trong sách">
        <button
          v-for="item in tabs"
          :key="item.value"
          type="button"
          role="tab"
          :aria-selected="tab === item.value"
          @click="emit('update:tab', item.value)"
        >
          {{ item.label }}
        </button>
      </div>
    </div>

    <div class="reader-panel__body">
      <div v-if="tab === 'toc'" role="tabpanel" aria-label="Mục lục">
        <p class="reader-book-progress">
          Chương {{ chapter.index + 1 }}/{{ chapter.total }} · Đã đọc {{ percent }}% sách<template v-if="completed.length">
            · Đã xong {{ completed.length }} chương
          </template>
        </p>
        <LibraryToc
          v-if="book"
          :book="book"
          :current="chapter.slug"
          :headings="headings"
          :current-heading="currentHeading"
          :completed="completed"
          :playing="playing"
          in-reader
          @open="emit('chapter', $event)"
          @heading="emit('heading', $event)"
        />
        <p v-else class="reader-book-progress">
          Đang tải mục lục…
        </p>
      </div>

      <div v-else-if="tab === 'notes'" role="tabpanel" aria-label="Sổ tay">
        <LibraryNotebook :book-slug="chapter.book" :book="book" in-reader @open="emit('item', $event)" />
        <LibrarySyncNote compact class="mt-6" />
      </div>

      <div v-else role="tabpanel" aria-label="Tìm trong sách">
        <LibraryReaderSearch
          ref="search"
          :book-slug="chapter.book"
          :query="query"
          :current="chapter.slug"
          @update:query="emit('update:query', $event)"
          @open="(result, words) => emit('result', result, words)"
        />
      </div>
    </div>
  </div>
</template>
