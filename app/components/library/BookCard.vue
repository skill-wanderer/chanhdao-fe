<script setup lang="ts">
import type { LibraryBookSummary } from '~/types/library'
import { libraryBookPath } from '~/types/library'

const props = defineProps<{
  book: LibraryBookSummary
  /** Reading progress on this book, 0–100, if the reader has started it. */
  percent?: number
  /** Whether this book has been downloaded for offline reading on this device. */
  downloaded?: boolean
  /** Load the cover right away (first row of the shelf). */
  eager?: boolean
}>()

const to = computed(() => libraryBookPath(props.book.slug))
/** The series, or else the book's main category. */
const label = computed(() => props.book.series ?? props.book.categories?.[0]?.name)
</script>

<template>
  <NuxtLink
    :to="to"
    prefetch-on="interaction"
    class="group flex gap-4 rounded-card border border-brand-primary/15 bg-white p-4 text-text-primary no-underline shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-brand hover:text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:flex-col sm:gap-0 sm:p-5"
  >
    <div class="w-28 shrink-0 sm:mx-auto sm:mb-5 sm:w-40">
      <LibraryBookCover :title="book.title" :cover="book.cover" :volume="book.volume" :eager="eager" />
    </div>

    <div class="flex min-w-0 flex-1 flex-col">
      <p v-if="label" class="mb-1 text-xs font-semibold uppercase tracking-wider text-brand-accent">
        {{ label }}
      </p>
      <h3 class="font-serif text-lg font-bold leading-snug transition-colors group-hover:text-brand-accent sm:text-xl">
        {{ book.title }}
      </h3>
      <p v-if="book.author" class="mt-1 text-sm text-text-secondary">
        {{ book.author }}
      </p>
      <p class="mt-2 line-clamp-3 text-sm leading-relaxed text-text-muted">
        {{ book.description }}
      </p>

      <div class="mt-auto pt-3">
        <p class="flex flex-wrap gap-x-3 gap-y-1 text-xs text-text-muted">
          <span class="inline-flex items-center gap-1">
            <Icon name="mdi:format-list-bulleted" aria-hidden="true" />
            {{ book.chapterCount }} chương
          </span>
          <span class="inline-flex items-center gap-1">
            <Icon name="mdi:clock-outline" aria-hidden="true" />
            Khoảng {{ formatReadingTime(book.minutes) }} đọc
          </span>
          <span v-if="downloaded" class="inline-flex items-center gap-1 font-semibold text-semantic-success">
            <Icon name="mdi:check-circle" aria-hidden="true" />
            Đã tải offline
          </span>
        </p>
        <div v-if="percent !== undefined" class="mt-3">
          <div class="progress-bar" role="progressbar" :aria-valuenow="percent" aria-valuemin="0" aria-valuemax="100" :aria-label="`Đã đọc ${percent}%`">
            <div class="progress-bar-fill" :style="{ width: `${Math.max(percent, 2)}%` }" />
          </div>
          <p class="mt-1 text-xs font-semibold text-brand-accent">
            Đã đọc {{ percent }}%
          </p>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>
