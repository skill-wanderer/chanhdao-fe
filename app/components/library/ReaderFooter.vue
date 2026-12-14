<script setup lang="ts">
import type { LibraryBook, LibraryChapter } from '~/types/library'

/**
 * Bottom of the reader: where you are, how long is left, and a bar for the
 * whole book that can be dragged to any place in it.
 */
const props = defineProps<{
  book: LibraryBook | null
  chapter: LibraryChapter
  /** Place in the whole book, 0–1. */
  place: number
  percent: number
  minutesLeft: number
  /** Page numbers within the chapter; only shown when turning pages. */
  page: number
  pageCount: number
}>()

const emit = defineEmits<{ seek: [chapter: string, position: number] }>()

const STEPS = 1000
const dragged = ref<number | null>(null)
const shown = computed(() => dragged.value ?? props.place)

/** Where each chapter starts in the book, 0–1. */
const starts = computed(() => {
  const chapters = props.book?.chapters ?? []
  const total = chapters.reduce((sum, chapter) => sum + chapter.words, 0) || 1
  let before = 0
  return chapters.map((chapter) => {
    const start = before / total
    before += chapter.words
    return { slug: chapter.slug, title: chapter.title, start, share: chapter.words / total }
  })
})

/** A tick where each part of the book begins. */
const ticks = computed(() => {
  const firsts = props.book?.parts.slice(1).map(part => part.entries.find(entry => entry.type === 'chapter')?.slug) ?? []
  return starts.value.filter(chapter => firsts.includes(chapter.slug)).map(chapter => chapter.start)
})

function chapterAt(place: number) {
  return starts.value.findLast(chapter => chapter.start <= place + 1e-9) ?? starts.value[0]
}

const target = computed(() => dragged.value === null ? null : chapterAt(dragged.value))

function onInput(event: Event) {
  dragged.value = Number((event.target as HTMLInputElement).value) / STEPS
}

function onChange(event: Event) {
  const input = event.target as HTMLInputElement
  const place = Number(input.value) / STEPS
  const chapter = chapterAt(place)
  dragged.value = null
  // Let the arrow keys turn pages again.
  input.blur()
  if (chapter) emit('seek', chapter.slug, chapter.share ? Math.min(1, Math.max(0, (place - chapter.start) / chapter.share)) : 0)
}
</script>

<template>
  <footer class="reader-foot">
    <div class="reader-seek" :style="{ '--place': `${shown * 100}%` }">
      <span v-for="tick in ticks" :key="tick" class="reader-seek__tick" :style="{ left: `${tick * 100}%` }" aria-hidden="true" />
      <input
        type="range"
        min="0"
        :max="STEPS"
        step="1"
        :value="Math.round(shown * STEPS)"
        :disabled="!book"
        aria-label="Vị trí trong sách"
        :aria-valuetext="`${Math.round(shown * 100)}%, ${(target ?? chapter).title}`"
        @input="onInput"
        @change="onChange"
      >
      <output v-if="target" class="reader-seek__label">
        <strong>{{ Math.round(shown * 100) }}%</strong> {{ target.title }}
      </output>
    </div>
    <p class="reader-foot__text">
      <span class="reader-foot__page">Trang {{ page }}/{{ pageCount }}<span class="reader-foot__of"> của chương</span></span>
      <span class="reader-foot__left">{{ minutesLeft ? `Còn ${minutesLeft} phút hết chương` : 'Hết chương' }}</span>
      <span class="reader-foot__percent">{{ percent }}%</span>
    </p>
  </footer>
</template>
