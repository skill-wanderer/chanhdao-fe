<script setup lang="ts">
import type { LibraryBookSummary } from '~/types/library'
import { libraryBookPath } from '~/types/library'
import { LIBRARY_LISTEN_PATH, libraryShelfWorks, volumeUnit } from '~/utils/library-shelf'

/**
 * "Sách nói": the books that can be listened to, each with a button that plays
 * it right here. Nothing while no book on the shelf has audio.
 */
const props = defineProps<{
  /** The whole shelf. */
  books: LibraryBookSummary[]
  /** Id for the heading. */
  headingId: string
}>()

/** Three rows on a tablet, two on a computer. Phones swipe through them. */
const ROOM = 6

/** One card per work: a series starts with its first volume that has audio. */
const works = computed(() => libraryShelfWorks(props.books, { listen: true }))
const shown = computed(() => works.value.slice(0, ROOM))
const several = computed(() => shown.value.length > 1)
const items = computed(() => shown.value.map((work) => {
  const others = work.books.length - 1
  return {
    key: work.key,
    book: work.books[0]!,
    length: [formatReadingTime(work.books[0]!.listenMinutes!), others && `và ${others} ${volumeUnit(work)} khác`].filter(Boolean).join(' · '),
  }
}))
const total = computed(() => props.books.filter(book => book.listenMinutes).length)
</script>

<template>
  <section
    v-if="shown.length"
    :aria-labelledby="headingId"
    class="overflow-hidden rounded-card bg-gradient-to-br from-[#4A3820] via-[#3A2B18] to-[#271C10] p-5 text-[#EADFC6] shadow-brand sm:p-8"
  >
    <div class="grid items-center gap-5 sm:gap-7" :class="{ 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12': !several }">
      <div class="flex items-start gap-4 sm:gap-5">
        <span class="hidden h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#EBCB6B] text-4xl text-[#2B2117] sm:inline-flex" aria-hidden="true">
          <Icon name="mdi:headphones" />
        </span>
        <div class="min-w-0 flex-1">
          <p class="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[#EBCB6B]">
            <Icon name="mdi:headphones" class="text-lg sm:hidden" aria-hidden="true" />
            Sách nói
          </p>
          <h2 :id="headingId" class="mt-1 scroll-mt-40 font-serif text-2xl font-bold leading-tight text-[#FFF8E6] md:text-3xl">
            Nghe kinh sách tại đây
          </h2>
          <p class="mt-2 max-w-2xl leading-relaxed">
            <span class="max-sm:hidden">
              Bấm nút là nghe, không cần đăng nhập. Giọng đọc AI tiếng Việt đọc đến đâu, chữ sáng đến đó; chỉnh được tốc độ, hẹn được giờ tắt,
              và nghe hết chương nào là hoàn thành chương đó.
            </span>
            <template v-if="total < books.length">
              Đã có {{ total }} cuốn, các cuốn khác đang được thực hiện.
            </template>
          </p>
          <p class="mt-2 text-sm">
            Giọng đọc AI:
            <NuxtLink
              to="/tri-an#giong-doc"
              prefetch-on="interaction"
              class="font-semibold text-[#EBCB6B] underline decoration-[#EBCB6B]/50 underline-offset-4 hover:text-[#FFF8E6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBCB6B]"
            >VieNeu-TTS</NuxtLink>
          </p>
        </div>
      </div>

      <!-- "relative" keeps the words for screen readers inside the row that phones swipe through. -->
      <ul
        class="relative flex gap-3"
        :class="several && '-mx-5 snap-x scroll-px-5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3'"
      >
        <li
          v-for="{ key, book, length } in items"
          :key="key"
          class="flex gap-4 rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10"
          :class="several ? 'w-[17.5rem] shrink-0 snap-start sm:w-auto' : 'w-full sm:p-5'"
        >
          <NuxtLink
            :to="libraryBookPath(book.slug)"
            prefetch-on="interaction"
            tabindex="-1"
            aria-hidden="true"
            class="block shrink-0 self-start"
            :class="several ? 'w-20' : 'w-24 sm:w-28'"
          >
            <LibraryBookCover :title="book.title" :cover="book.cover" sizes="120px" />
          </NuxtLink>
          <div class="flex min-w-0 flex-1 flex-col">
            <h3 class="font-serif text-lg font-bold leading-snug" :class="{ 'sm:text-xl': !several }">
              <NuxtLink
                :to="libraryBookPath(book.slug)"
                prefetch-on="interaction"
                class="line-clamp-2 text-[#FFF8E6] no-underline hover:text-[#EBCB6B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBCB6B]"
              >
                {{ book.title }}
              </NuxtLink>
            </h3>
            <p v-if="book.author" class="mt-0.5 line-clamp-1 text-sm" :title="book.author">
              {{ book.author }}
            </p>
            <p class="mt-1 text-sm">
              {{ length }}
            </p>
            <div class="mt-auto pt-3">
              <LibraryListenButton :book="book" label="Nghe ngay" class="btn-listen--on-dark btn-sm !px-5" />
            </div>
          </div>
        </li>
      </ul>

      <NuxtLink
        v-if="works.length > shown.length"
        :to="LIBRARY_LISTEN_PATH"
        class="inline-flex min-h-11 items-center gap-2 justify-self-start font-semibold text-[#EBCB6B] underline decoration-[#EBCB6B]/50 underline-offset-4 hover:text-[#FFF8E6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EBCB6B]"
      >
        Xem tất cả {{ total }} cuốn nghe được
        <Icon name="mdi:arrow-right" aria-hidden="true" />
      </NuxtLink>
    </div>
  </section>
</template>
