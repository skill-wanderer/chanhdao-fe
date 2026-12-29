<script setup lang="ts">
import type { LibraryContributor } from '~/types/library'
import { libraryAuthorPath, libraryBookPath, libraryCategoryPath, libraryChapterPath } from '~/types/library'
import { isLibraryTranslatorRole } from '~/utils/library-shelf'

const route = useRoute()
const bookSlug = route.params.book as string

const { data: book, error } = await useLibraryBook(bookSlug)
if (error.value || !book.value) {
  throw createError({ statusCode: 404, statusMessage: 'Không tìm thấy sách', fatal: true })
}

useLibraryApp()

const reading = useReadingState()

/** Saved progress, if it still points at a chapter of this book. */
const progress = computed(() => {
  if (!reading.loaded.value || !book.value) return undefined
  const saved = reading.progressFor(bookSlug)
  return saved && book.value.chapters.some(chapter => chapter.slug === saved.chapterSlug) ? saved : undefined
})
const hasNotes = computed(() => reading.loaded.value && Boolean(reading.bookmarksFor(bookSlug).length || reading.highlightsFor(bookSlug).length))
const readPath = computed(() => libraryChapterPath(bookSlug, progress.value?.chapterSlug ?? book.value!.firstChapter))
const finishedChapters = computed(() => reading.loaded.value ? reading.completedChapters(bookSlug) : [])
onMounted(() => { reading.loadCompletions(bookSlug) })

// ---- Listening ----
// It starts right here, and the player at the bottom of the page leads to the words being read.

const { track, playing, start, toggle } = useNarration()
const listening = computed(() => track.value?.book === bookSlug)

/** Where to listen from: the place they left, or the next chapter once they were through that one. */
const listenAt = computed(() => {
  const { chapters } = book.value!
  const saved = progress.value
  const here = chapters.findIndex(chapter => chapter.slug === saved?.chapterSlug)
  if (saved && saved.position < 0.99 && chapters[here]?.narration) return { chapter: chapters[here], position: saved.position }
  const chapter = chapters.slice(here + 1).find(item => item.narration) ?? chapters.find(item => item.narration)
  return chapter ? { chapter, position: 0 } : undefined
})

function listen() {
  if (listening.value) {
    toggle()
    return
  }
  const { chapter, position } = listenAt.value ?? {}
  if (!chapter?.narration) return
  start({ book: bookSlug, bookTitle: book.value!.title, chapter: chapter.slug, title: chapter.title, narration: chapter.narration }, position)
}

const updatedLabel = computed(() => book.value?.updatedAt
  ? new Date(book.value.updatedAt).toLocaleDateString('vi-VN')
  : '')

const config = useRuntimeConfig()
const siteUrl = ((config.public.siteUrl as string) || 'https://chanhdao.vn').replace(/\/+$/, '')
const absolute = (path?: string) => (path && !/^https?:/i.test(path) ? `${siteUrl}${path}` : path)

const people = computed(() => book.value?.authors ?? [])
const categories = computed(() => book.value?.categories ?? [])

/** The credit line as schema.org Book properties: author, translator (roles with "dịch") or contributor. */
function creditSchema(): Record<string, unknown> {
  const person = (author: LibraryContributor) => ({ '@type': 'Person', 'name': author.name, 'url': `${siteUrl}${libraryAuthorPath(author.slug)}` })
  const authors = people.value.filter(author => !author.role)
  const translators = people.value.filter(author => isLibraryTranslatorRole(author.role))
  const contributors = people.value.filter(author => author.role && !isLibraryTranslatorRole(author.role))
  if (!people.value.length && book.value?.author) return { author: { '@type': 'Person', 'name': book.value.author } }
  return {
    ...(authors.length ? { author: authors.map(person) } : {}),
    ...(translators.length ? { translator: translators.map(person) } : {}),
    ...(contributors.length ? { contributor: contributors.map(person) } : {}),
  }
}

useSeo({
  title: () => `${book.value!.title} | Thư viện Chánh Đạo`,
  description: () => `Đọc trọn ${book.value!.title}${book.value!.author ? ` của ${book.value!.author}` : ''}: ${book.value!.description}`,
  url: libraryBookPath(bookSlug),
  image: () => book.value!.cover,
  pageType: 'WebPage',
  keywords: () => [
    book.value!.title,
    book.value!.series ?? '',
    ...(people.value.length ? people.value.map(author => author.name) : [book.value!.author ?? '']),
    ...categories.value.map(category => category.name),
    'đọc sách Phật giáo',
    'thư viện Phật học',
  ],
  dateModified: () => book.value!.updatedAt,
  breadcrumbs: () => [
    { name: 'Trang chủ', url: '/' },
    { name: 'Thư viện', url: '/thu-vien' },
    { name: book.value!.title, url: libraryBookPath(bookSlug) },
  ],
  schemas: () => [{
    '@type': 'Book',
    'name': book.value!.title,
    'description': book.value!.description,
    'inLanguage': 'vi',
    'bookFormat': 'https://schema.org/EBook',
    'isAccessibleForFree': true,
    'url': `${siteUrl}${libraryBookPath(bookSlug)}`,
    ...(book.value!.cover ? { image: absolute(book.value!.cover) } : {}),
    ...creditSchema(),
    ...(categories.value.length ? { genre: categories.value.map(category => category.name) } : {}),
    ...(book.value!.series ? { isPartOf: { '@type': 'BookSeries', 'name': book.value!.series } } : {}),
  }],
})
</script>

<template>
  <div v-if="book">
    <div class="section" style="padding-bottom: 0;">
      <BreadcrumbNav :items="[{ label: 'Trang chủ', to: '/' }, { label: 'Thư viện', to: '/thu-vien' }, { label: book.title }]" />
    </div>

    <section class="section !pt-6 md:!pt-8">
      <div class="grid gap-8 md:grid-cols-[220px_1fr] md:gap-12 lg:grid-cols-[260px_1fr]">
        <div class="mx-auto w-44 sm:w-52 md:mx-0 md:w-full">
          <LibraryBookCover :title="book.title" :cover="book.cover" :volume="book.volume" sizes="208px md:260px" eager />
        </div>

        <div class="min-w-0">
          <p v-if="book.series" class="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-accent">
            {{ book.series }}
          </p>
          <h1 class="gradient-text font-serif text-[clamp(1.9rem,4vw,2.8rem)] font-bold leading-tight">
            {{ book.title }}
          </h1>
          <p v-if="people.length" class="mt-2 text-lg text-text-secondary">
            <template v-for="(person, index) in people" :key="`${person.slug}-${index}`">
              <span v-if="index" aria-hidden="true"> · </span>
              <span v-if="person.role">{{ person.role }}: </span>
              <NuxtLink
                :to="libraryAuthorPath(person.slug)"
                class="text-text-secondary underline decoration-brand-primary/40 decoration-1 underline-offset-4 transition-colors hover:text-brand-accent hover:decoration-brand-accent"
              >{{ person.name }}</NuxtLink>
            </template>
          </p>
          <p v-else-if="book.author" class="mt-2 text-lg text-text-secondary">
            {{ book.author }}
          </p>
          <p class="mt-4 max-w-2xl leading-[1.8] text-text-secondary">
            {{ book.description }}
          </p>

          <ul v-if="categories.length" class="mt-4 flex flex-wrap gap-2" aria-label="Thể loại">
            <li v-for="category in categories" :key="category.slug">
              <NuxtLink
                :to="libraryCategoryPath(category.slug)"
                class="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-brand-primary/25 bg-white px-3.5 text-sm font-medium text-text-secondary no-underline transition-colors hover:border-brand-primary hover:text-brand-accent"
              >
                <Icon name="mdi:tag-outline" aria-hidden="true" />
                {{ category.name }}
              </NuxtLink>
            </li>
          </ul>

          <p class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-muted">
            <span class="inline-flex items-center gap-1.5"><Icon name="mdi:format-list-bulleted" aria-hidden="true" /> {{ book.chapterCount }} chương</span>
            <span class="inline-flex items-center gap-1.5"><Icon name="mdi:clock-outline" aria-hidden="true" /> Khoảng {{ formatReadingTime(book.minutes) }} đọc</span>
            <span v-if="book.listenMinutes" class="inline-flex items-center gap-1.5"><Icon name="mdi:headphones" aria-hidden="true" /> {{ formatReadingTime(book.listenMinutes) }} nghe (giọng đọc AI)</span>
            <span v-if="updatedLabel" class="inline-flex items-center gap-1.5"><Icon name="mdi:update" aria-hidden="true" /> Cập nhật {{ updatedLabel }}</span>
          </p>

          <ClientOnly>
            <div v-if="progress" class="mt-6 max-w-md">
              <p class="mb-2 text-sm text-text-secondary">
                Đang đọc: <strong class="text-text-primary">{{ progress.chapterTitle }}</strong>
              </p>
              <div class="progress-bar" role="progressbar" :aria-valuenow="progress.percent" aria-valuemin="0" aria-valuemax="100" :aria-label="`Đã đọc ${progress.percent}%`">
                <div class="progress-bar-fill" :style="{ width: `${Math.max(progress.percent, 2)}%` }" />
              </div>
              <p class="mt-1 text-xs font-semibold text-brand-accent">
                Đã đọc {{ progress.percent }}%<template v-if="finishedChapters.length">
                  · Đã xong {{ finishedChapters.length }}/{{ book.chapterCount }} chương
                </template>
              </p>
            </div>
          </ClientOnly>

          <div class="mt-6 flex flex-wrap items-center gap-3">
            <NuxtLink :to="readPath" class="btn btn-primary">
              <Icon name="mdi:book-open-page-variant" aria-hidden="true" />
              {{ progress ? 'Đọc tiếp' : 'Bắt đầu đọc' }}
            </NuxtLink>
            <button v-if="listenAt" type="button" class="btn btn-outline !border-solid" @click="listen">
              <Icon :name="listening && playing ? 'mdi:pause' : 'mdi:headphones'" aria-hidden="true" />
              {{ listening && playing ? 'Tạm dừng nghe' : listening || progress ? 'Nghe tiếp' : 'Nghe sách' }}
            </button>
            <NuxtLink v-if="book.coursePath" :to="book.coursePath" :prefetch="false" class="btn btn-outline btn-sm">
              Học theo pháp tập: video, audio, câu hỏi
              <Icon name="mdi:arrow-right" aria-hidden="true" />
            </NuxtLink>
          </div>

          <div class="mt-4 flex flex-col gap-3">
            <LibraryOfflineButton :book="book" />
            <LibraryInstallPrompt compact />
          </div>
        </div>
      </div>

      <div class="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section aria-labelledby="muc-luc">
          <h2 id="muc-luc" class="mb-4 font-serif text-2xl font-bold text-text-primary">
            Mục lục
          </h2>
          <div class="rounded-card border border-brand-primary/15 bg-white p-3 shadow-card sm:p-5">
            <LibraryToc
              :book="book"
              :current="progress?.chapterSlug"
              :completed="finishedChapters"
              :playing="listening && playing ? track?.chapter : undefined"
            />
          </div>
        </section>

        <aside class="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <ClientOnly>
            <section v-if="hasNotes" aria-labelledby="so-tay">
              <h2 id="so-tay" class="mb-3 font-serif text-xl font-bold text-text-primary">
                Sổ tay của bạn
              </h2>
              <div class="rounded-card border border-brand-primary/15 bg-white p-4 shadow-card">
                <LibraryNotebook :book-slug="bookSlug" :book="book" />
              </div>
            </section>
          </ClientOnly>
          <ClientOnly>
            <LibrarySyncNote compact />
          </ClientOnly>
        </aside>
      </div>
    </section>
  </div>
</template>
