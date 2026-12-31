<script setup lang="ts">
import type { LibraryBookMarks } from '~/types/library'
import { libraryBookPath } from '~/types/library'
import type { LibraryWork } from '~/utils/library-shelf'
import { formatListening, formatVolumeCount, volumeUnit, workCredits } from '~/utils/library-shelf'

/**
 * A work as a cover card, on screens wider than a phone. It leads to the book.
 * For a work in several volumes it links to the first few, and its button
 * shows and hides all of them.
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

/** How many of its volumes a card has room to name on one line. */
const NAMED_VOLUMES = 4

const several = computed(() => props.work.books.length > 1)
const book = computed(() => props.work.books[0]!)
const unit = computed(() => volumeUnit(props.work))
const credits = computed(() => workCredits(props.work).join(' · '))
/** The volumes the card names, leaving room to say how many more there are. */
const named = computed(() => {
  const { books } = props.work
  return books.length > NAMED_VOLUMES ? books.slice(0, NAMED_VOLUMES - 1) : books
})
const unnamed = computed(() => props.work.books.length - named.value.length)
/** The series, unless that is the title; or else the main category. */
const label = computed(() => (several.value ? undefined : book.value.series) ?? book.value.categories?.[0]?.name)
const chapters = computed(() => props.work.books.reduce((sum, volume) => sum + volume.chapterCount, 0))
const minutes = computed(() => {
  const total = props.work.books.reduce((sum, volume) => sum + volume.minutes, 0)
  // Of several volumes, to the hour.
  return several.value && total > 60 ? Math.round(total / 60) * 60 : total
})
/** "Có bản nghe · 1 giờ 16 phút". */
const listening = computed(() => {
  const length = several.value ? 0 : book.value.listenMinutes
  return [formatListening(props.work), length && formatReadingTime(length)].filter(Boolean).join(' · ')
})
</script>

<template>
  <article
    class="group relative flex flex-col rounded-card border bg-white p-5 text-text-primary shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-brand"
    :class="open ? 'border-brand-accent' : 'border-brand-primary/15 hover:border-brand-primary/35'"
  >
    <LibraryWorkCover :work="work" class="mx-auto mb-5 w-40" />

    <p v-if="label" class="mb-1 text-xs font-semibold uppercase tracking-wider text-brand-accent">
      {{ label }}
    </p>
    <h3 class="font-serif text-xl font-bold leading-snug transition-colors group-hover:text-brand-accent">
      <template v-if="several">
        {{ work.title }}
      </template>
      <!-- Takes clicks for the whole card. -->
      <NuxtLink
        v-else
        :to="libraryBookPath(book.slug)"
        prefetch-on="interaction"
        class="text-inherit no-underline outline-none after:absolute after:inset-0 after:rounded-card hover:text-inherit focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-brand-accent"
      >
        {{ work.title }}
      </NuxtLink>
    </h3>
    <p v-if="credits" class="mt-1 text-sm text-text-secondary">
      {{ credits }}
    </p>
    <template v-if="several">
      <ul class="mt-3 grid auto-cols-[1fr] grid-flow-col gap-1.5 text-center text-[0.8rem] font-semibold leading-9 xl:text-[0.875rem]" :aria-label="`Các ${unit} của ${work.title}`">
        <li v-for="volume in named" :key="volume.slug">
          <NuxtLink
            :to="libraryBookPath(volume.slug)"
            prefetch-on="interaction"
            class="relative z-[1] block whitespace-nowrap rounded-lg border border-brand-primary/40 bg-surface-bg text-text-primary no-underline transition-colors hover:border-brand-accent hover:bg-brand-primary/15 hover:text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
          >
            {{ volume.volume }}
          </NuxtLink>
        </li>
        <li v-if="unnamed" class="whitespace-nowrap py-px text-text-secondary">
          +{{ unnamed }} {{ unit }}
        </li>
      </ul>
      <!--
        Takes clicks for the whole card too. No transform on the button itself, not even on hover:
        its "after" layer would then cover the button instead of the card.
      -->
      <button
        type="button"
        class="btn mt-3 h-12 w-full justify-center !gap-1.5 !px-3 !text-base !transition-shadow after:absolute after:inset-0 after:rounded-card hover:!transform-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
        :class="open ? 'btn-outline !border-solid' : 'btn-primary'"
        :aria-expanded="open"
        :aria-controls="open ? volumesId : undefined"
        @click="emit('update:open', !open)"
      >
        <span>{{ open ? `Ẩn các ${unit}` : `Chọn ${unit} để đọc` }}<span class="sr-only">: {{ work.title }}</span></span>
        <Icon name="mdi:chevron-down" class="text-2xl transition-transform duration-200" :class="{ 'rotate-180': open }" aria-hidden="true" />
      </button>
    </template>
    <p v-else class="mt-2 line-clamp-3 text-sm leading-relaxed text-text-muted">
      {{ book.description }}
    </p>

    <div class="mt-auto pt-3">
      <p v-if="listening" class="mb-2 flex items-center gap-1.5 text-sm font-semibold text-brand-accent">
        <Icon name="mdi:headphones" class="shrink-0 text-lg" aria-hidden="true" />
        {{ listening }}
      </p>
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
