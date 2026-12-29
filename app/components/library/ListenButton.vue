<script setup lang="ts">
import type { LibraryBookSummary } from '~/types/library'

/** Listens to a book right where it is listed. */
const props = defineProps<{
  book: LibraryBookSummary
  /** What it says for a book they have not started. */
  label?: string
}>()

const { speaking, goesOn, listen } = useBookListening(() => props.book)
</script>

<template>
  <button type="button" class="btn btn-listen" @click="listen">
    <Icon :name="speaking ? 'mdi:pause' : 'mdi:headphones'" class="shrink-0 text-xl" aria-hidden="true" />
    <span>{{ speaking ? 'Tạm dừng' : goesOn ? 'Nghe tiếp' : label || 'Nghe sách' }}<span class="sr-only">: {{ book.title }}</span></span>
  </button>
</template>
