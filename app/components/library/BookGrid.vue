<script setup lang="ts">
import type { LibraryBookSummary } from '~/types/library'

/** Books as cards, with this reader's progress and which books are saved for offline reading. */
withDefaults(defineProps<{
  books: LibraryBookSummary[]
  /** How many covers, from the first, to load right away. */
  eager?: number
}>(), { eager: 3 })

const reading = useReadingState()
const offline = useLibraryOffline()

function percentFor(bookSlug: string): number | undefined {
  return reading.loaded.value ? reading.progressFor(bookSlug)?.percent : undefined
}

function isDownloaded(bookSlug: string): boolean {
  return offline.supported.value ? offline.isDownloaded(bookSlug) : false
}
</script>

<template>
  <ul class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
    <li v-for="(book, index) in books" :key="book.slug" class="flex">
      <LibraryBookCard
        :book="book"
        :percent="percentFor(book.slug)"
        :downloaded="isDownloaded(book.slug)"
        :eager="index < eager"
        class="w-full"
      />
    </li>
  </ul>
</template>
