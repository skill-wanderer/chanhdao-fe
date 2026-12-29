<script setup lang="ts">
import type { LibraryBookMarks, LibraryBookSummary } from '~/types/library'
import { libraryBookPath } from '~/types/library'
import type { LibraryWork } from '~/utils/library-shelf'

/** The volumes of a work, each with what it covers: that is how a reader finds the one they want. */
defineProps<{
  work: LibraryWork
  /** Per book slug. */
  marks: Record<string, LibraryBookMarks>
}>()

/** The title of a volume that has one of its own: Quyển 4 of Phật học phổ thông is "Bản đồ tu Phật". */
function ownTitle(book: LibraryBookSummary): string {
  return book.series && book.title.startsWith(book.series) ? '' : book.title
}
</script>

<template>
  <ul class="divide-y divide-brand-primary/15 sm:grid sm:grid-cols-2 sm:gap-3 sm:divide-y-0 lg:grid-cols-3">
    <li v-for="book in work.books" :key="book.slug" class="flex">
      <NuxtLink
        :to="libraryBookPath(book.slug)"
        prefetch-on="interaction"
        class="group/volume block w-full px-4 py-3 text-text-primary no-underline transition-colors hover:bg-brand-primary/10 hover:text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-accent sm:rounded-xl sm:border sm:border-brand-primary/20 sm:hover:border-brand-primary/50"
      >
        <span class="block text-base font-semibold leading-snug transition-colors group-hover/volume:text-brand-accent">
          {{ ownTitle(book) ? `${book.volume} · ${ownTitle(book)}` : book.volume }}
        </span>
        <span class="mt-0.5 line-clamp-2 text-sm leading-relaxed text-text-secondary">{{ book.description }}</span>
        <span v-if="book.listenMinutes" class="mt-1 flex items-center gap-1 text-xs font-semibold text-brand-accent">
          <Icon name="mdi:headphones" aria-hidden="true" /> Có bản nghe
        </span>
        <LibraryBookProgress :work="{ ...work, books: [book] }" :marks="marks" class="mt-1.5" />
      </NuxtLink>
    </li>
  </ul>
</template>
