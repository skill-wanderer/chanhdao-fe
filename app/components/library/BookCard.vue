<script setup lang="ts">
import type { LibraryBookMarks } from '~/types/library'
import { libraryBookPath } from '~/types/library'
import type { LibraryWork } from '~/utils/library-shelf'
import { formatVolumeCount, volumeUnit } from '~/utils/library-shelf'

/**
 * A work as a cover card, on screens wider than a phone. It leads to the book,
 * or for a work in several volumes, shows and hides them.
 */
const props = defineProps<{
  work: LibraryWork
  /** Per book slug. */
  marks: Record<string, LibraryBookMarks>
  /** Its volumes are showing. */
  open: boolean
  /** Id of the element that shows its volumes. */
  volumesId: string
}>()

const emit = defineEmits<{ 'update:open': [open: boolean] }>()

const several = computed(() => props.work.books.length > 1)
const book = computed(() => props.work.books[0]!)
const unit = computed(() => volumeUnit(props.work))
/** The series, unless that is the title; or else the main category. */
const label = computed(() => (several.value ? undefined : book.value.series) ?? book.value.categories?.[0]?.name)
const chapters = computed(() => props.work.books.reduce((sum, volume) => sum + volume.chapterCount, 0))
const minutes = computed(() => {
  const total = props.work.books.reduce((sum, volume) => sum + volume.minutes, 0)
  // Of several volumes, to the hour.
  return several.value && total > 60 ? Math.round(total / 60) * 60 : total
})

/** The title takes clicks for the whole card. */
const titleClass = 'text-left text-inherit no-underline outline-none after:absolute after:inset-0 after:rounded-card hover:text-inherit focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand-accent'
</script>

<template>
  <article
    class="group relative flex flex-col rounded-card border bg-white p-5 text-text-primary shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-brand"
    :class="open ? 'border-brand-accent' : 'border-brand-primary/15 hover:border-brand-primary/35'"
  >
    <div class="relative mx-auto mb-5 w-40">
      <template v-if="several">
        <span class="absolute inset-0 -translate-y-2 translate-x-2.5 rounded-[10px] bg-[#d9cba6] ring-1 ring-black/5" aria-hidden="true" />
        <span class="absolute inset-0 -translate-y-1 translate-x-[5px] rounded-[10px] bg-[#ebe0c2] ring-1 ring-black/5" aria-hidden="true" />
      </template>
      <LibraryBookCover :title="work.title" :cover="book.cover" :volume="several ? `${work.books.length} ${unit}` : book.volume" />
    </div>

    <p v-if="label" class="mb-1 text-xs font-semibold uppercase tracking-wider text-brand-accent">
      {{ label }}
    </p>
    <h3 class="font-serif text-xl font-bold leading-snug transition-colors group-hover:text-brand-accent">
      <button v-if="several" type="button" :class="titleClass" :aria-expanded="open" :aria-controls="open ? volumesId : undefined" @click="emit('update:open', !open)">
        {{ work.title }}
      </button>
      <NuxtLink v-else :to="libraryBookPath(book.slug)" prefetch-on="interaction" :class="titleClass">
        {{ work.title }}
      </NuxtLink>
    </h3>
    <p v-if="book.author" class="mt-1 text-sm text-text-secondary">
      {{ book.author }}
    </p>
    <p v-if="several" class="mt-3 inline-flex items-center gap-1 self-start rounded-full border border-brand-primary/40 px-3.5 py-1.5 text-sm font-semibold text-brand-accent" aria-hidden="true">
      {{ open ? `Ẩn các ${unit}` : `Chọn ${unit} để đọc` }}
      <Icon name="mdi:chevron-down" class="text-lg transition-transform duration-200" :class="{ 'rotate-180': open }" />
    </p>
    <p v-else class="mt-2 line-clamp-3 text-sm leading-relaxed text-text-muted">
      {{ book.description }}
    </p>

    <div class="mt-auto pt-3">
      <p class="flex flex-wrap gap-x-3 gap-y-1 text-xs text-text-muted">
        <span v-if="several" class="inline-flex items-center gap-1">
          <Icon name="mdi:bookshelf" aria-hidden="true" />
          {{ formatVolumeCount(work) }}
        </span>
        <span class="inline-flex items-center gap-1">
          <Icon name="mdi:format-list-bulleted" aria-hidden="true" />
          {{ chapters }} chương
        </span>
        <span class="inline-flex items-center gap-1">
          <Icon name="mdi:clock-outline" aria-hidden="true" />
          Khoảng {{ formatReadingTime(minutes) }} đọc
        </span>
      </p>
      <LibraryBookProgress :work="work" :marks="marks" class="mt-3" />
    </div>
  </article>
</template>
