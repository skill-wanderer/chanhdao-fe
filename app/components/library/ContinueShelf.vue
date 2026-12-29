<script setup lang="ts">
import type { LibraryBookSummary } from '~/types/library'
import { libraryChapterPath } from '~/types/library'

/** "Đang đọc": the books this reader has open, most recent first. */
const props = defineProps<{ books: LibraryBookSummary[] }>()

const reading = useReadingState()

const items = computed(() => reading.recentProgress.value
  .map(progress => ({ progress, book: props.books.find(book => book.slug === progress.bookSlug) }))
  .filter((item): item is { progress: typeof item.progress, book: LibraryBookSummary } => Boolean(item.book))
  .slice(0, 6))
</script>

<template>
  <section v-if="reading.loaded.value && items.length" aria-labelledby="dang-doc" class="mb-12">
    <h2 id="dang-doc" class="mb-4 font-serif text-2xl font-bold text-text-primary">
      Đang đọc
    </h2>
    <ul class="grid gap-4 md:grid-cols-2">
      <li v-for="{ progress, book } in items" :key="book.slug" class="relative flex gap-4 rounded-card border border-brand-primary/20 bg-white p-4 shadow-card">
        <div class="w-16 shrink-0">
          <LibraryBookCover :title="book.title" :cover="book.cover" sizes="64px" />
        </div>
        <div class="flex min-w-0 flex-1 flex-col">
          <p class="truncate pr-10 font-serif font-bold text-text-primary">
            {{ book.title }}
          </p>
          <p class="mt-0.5 line-clamp-2 text-sm text-text-secondary">
            {{ progress.chapterTitle || 'Đang đọc' }}
          </p>
          <div class="mt-auto pt-3">
            <div class="progress-bar" role="progressbar" :aria-valuenow="progress.percent" aria-valuemin="0" aria-valuemax="100" :aria-label="`Đã đọc ${progress.percent}%`">
              <div class="progress-bar-fill" :style="{ width: `${Math.max(progress.percent, 2)}%` }" />
            </div>
            <div class="mt-2 flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs text-text-muted">{{ progress.percent }}% · {{ formatRelativeDate(progress.readAt) }}</span>
              <div class="flex flex-wrap gap-2">
                <LibraryListenButton v-if="book.listenMinutes" :book="book" class="btn-sm !gap-1.5 !px-3.5 !py-2 text-sm" />
                <NuxtLink :to="libraryChapterPath(book.slug, progress.chapterSlug)" class="btn btn-primary btn-sm !px-4 !py-2 text-sm">
                  Đọc tiếp
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
        <button
          type="button"
          class="absolute right-2 top-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-text-light transition-colors hover:bg-brand-primary/10 hover:text-text-secondary"
          :aria-label="`Bỏ ${book.title} khỏi danh sách đang đọc`"
          title="Bỏ khỏi danh sách đang đọc"
          @click="reading.removeProgress(book.slug)"
        >
          <Icon name="mdi:close" aria-hidden="true" />
        </button>
      </li>
    </ul>
  </section>
</template>
