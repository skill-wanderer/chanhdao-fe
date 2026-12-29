<script setup lang="ts">
import { libraryBookPath } from '~/types/library'

const { data: library, error } = await useLibraryIndex()
if (error.value || !library.value) {
  throw createError({ statusCode: 500, statusMessage: 'Không tải được thư viện', fatal: true })
}

useLibraryApp()

const books = computed(() => library.value?.books ?? [])
const {
  filter,
  works,
  counts,
  categoryOptions,
  authorOptions,
  isFiltered,
  byTeacher,
  clear,
  commitSearch,
} = useLibraryShelf(books, computed(() => library.value?.categories))

const reading = useReadingState()
const offline = useLibraryOffline()
const bookTitles = computed(() => Object.fromEntries(books.value.map(book => [book.slug, book.title])))
const recentBookmarks = computed(() => reading.recentBookmarks.value
  .filter(bookmark => bookTitles.value[bookmark.bookSlug])
  .slice(0, 5))

const config = useRuntimeConfig()
const siteUrl = ((config.public.siteUrl as string) || 'https://chanhdao.vn').replace(/\/+$/, '')

useSeo({
  title: 'Thư viện | Đọc và nghe kinh sách Phật học trên mọi thiết bị | Chánh Đạo',
  description: 'Thư viện Chánh Đạo: đọc trọn văn bản kinh sách Phật học và nghe sách nói trên điện thoại, máy tính bảng và máy tính. Lưu chỗ đang đọc, đánh dấu trang và đọc khi không có mạng.',
  url: '/thu-vien',
  pageType: 'CollectionPage',
  keywords: ['thư viện Phật học', 'đọc sách Phật giáo', 'Phật học phổ thông', 'đọc kinh sách online', 'nghe kinh sách', 'sách nói Phật giáo', 'đọc offline'],
  about: ['Phật học', 'Kinh sách Phật giáo', 'Thư viện số'],
  breadcrumbs: [
    { name: 'Trang chủ', url: '/' },
    { name: 'Thư viện', url: '/thu-vien' },
  ],
  schemas: () => [{
    '@type': 'ItemList',
    name: 'Tủ sách Thư viện Chánh Đạo',
    itemListElement: books.value.map((book, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: book.title,
      url: `${siteUrl}${libraryBookPath(book.slug)}`,
    })),
  }],
})
</script>

<template>
  <div>
    <div class="section" style="padding-bottom: 0;">
      <BreadcrumbNav :items="[{ label: 'Trang chủ', to: '/' }, { label: 'Thư viện' }]" />
    </div>

    <section class="section !pt-6 md:!pt-8">
      <header class="mb-6 md:mb-8">
        <p class="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-accent">
          Thư viện
        </p>
        <h1 class="gradient-text font-serif text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight">
          Đọc và nghe kinh sách trên mọi thiết bị
        </h1>
        <!-- Left out on phones, where the search and the list come first. -->
        <p class="mt-4 hidden max-w-2xl text-[1.05rem] leading-[1.8] text-text-secondary sm:block">
          Đọc trọn văn bản trên điện thoại, máy tính bảng hay máy tính. Chỉnh cỡ chữ và màu nền cho dễ đọc,
          đánh dấu trang, tải sách về để đọc khi không có mạng, và mở lại đúng chỗ đang đọc dở.
        </p>
      </header>

      <ClientOnly>
        <p
          v-if="!offline.isOnline.value"
          role="status"
          class="mb-6 flex items-center gap-2.5 rounded-xl border border-brand-primary/30 bg-[#FFF8E6] px-4 py-3 text-sm text-text-primary"
        >
          <Icon name="mdi:cloud-off-outline" class="shrink-0 text-lg text-brand-accent" aria-hidden="true" />
          <span>Bạn đang ngoại tuyến — vẫn có thể mở đọc các sách đã tải về bên dưới.</span>
        </p>
      </ClientOnly>

      <LibraryShelfToolbar
        v-model:query="filter.query"
        v-model:author="filter.author"
        :authors="authorOptions"
        class="mb-8"
        @commit="commitSearch"
      />

      <!-- Out of the way of a search: its results show right below the search box. -->
      <ClientOnly>
        <LibraryContinueShelf v-if="!isFiltered" :books="books" />
      </ClientOnly>
      <LibraryListenShelf v-if="!isFiltered" :books="books" heading-id="sach-noi" class="mb-10" />

      <section aria-labelledby="tu-sach">
        <LibraryShelfFilters
          v-model:category="filter.category"
          v-model:listen="filter.listen"
          v-model:sort="filter.sort"
          heading-id="tu-sach"
          :categories="categoryOptions"
          :all-count="counts.all"
          :works="works"
          :total="books.length"
          :listen-count="counts.listen"
          :can-listen="books.some(book => book.listenMinutes)"
          :filtered="isFiltered"
          @clear="clear"
        />

        <LibraryBookGrid v-if="works.length" :works="works" :by-teacher="byTeacher" />
        <div v-else class="rounded-card border border-dashed border-brand-primary/30 bg-white/60 px-5 py-12 text-center">
          <Icon name="mdi:book-search-outline" class="mb-3 text-5xl text-text-light" aria-hidden="true" />
          <h3 class="mb-2 font-serif text-xl font-bold text-text-primary">
            Không tìm thấy sách phù hợp
          </h3>
          <p class="mx-auto mb-5 max-w-md text-text-muted">
            Thử từ khóa ngắn hơn, hoặc bỏ bớt thể loại và tác giả đã chọn.
          </p>
          <button type="button" class="btn btn-outline btn-sm" @click="clear">
            <Icon name="mdi:filter-remove-outline" aria-hidden="true" />
            Xóa bộ lọc
          </button>
        </div>
      </section>

      <div class="mt-12">
        <LibraryInstallPrompt />
      </div>

      <div class="mt-12 grid gap-8" :class="recentBookmarks.length ? 'lg:grid-cols-2' : 'max-w-2xl'">
        <ClientOnly>
          <section v-if="recentBookmarks.length" aria-labelledby="dau-trang">
            <h2 id="dau-trang" class="mb-3 font-serif text-2xl font-bold text-text-primary">
              Dấu trang gần đây
            </h2>
            <div class="rounded-card border border-brand-primary/15 bg-white px-4 shadow-card">
              <LibraryBookmarkList :bookmarks="recentBookmarks" :book-titles="bookTitles" />
            </div>
          </section>
        </ClientOnly>
        <ClientOnly>
          <div>
            <LibrarySyncNote />
          </div>
        </ClientOnly>
      </div>
    </section>
  </div>
</template>
