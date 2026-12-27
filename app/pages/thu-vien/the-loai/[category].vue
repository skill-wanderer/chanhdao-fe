<script setup lang="ts">
import { LIBRARY_BASE_PATH, libraryBookPath, libraryCategoryPath } from '~/types/library'
import { formatShelfSize, hasLibraryCategory, libraryShelfCategories, libraryShelfWorks } from '~/utils/library-shelf'

/** The books of one category, in shelf order. */
const route = useRoute()
const categorySlug = route.params.category as string

const { data: library } = await useLibraryIndex()
const shelf = computed(() => library.value?.books ?? [])
const categories = computed(() => libraryShelfCategories(shelf.value, library.value?.categories))
const category = computed(() => categories.value.find(item => item.slug === categorySlug))
if (!category.value) {
  throw createError({ statusCode: 404, statusMessage: 'Không tìm thấy thể loại', fatal: true })
}

useLibraryApp()

const books = computed(() => shelf.value.filter(book => hasLibraryCategory(book, categorySlug)))
const works = computed(() => libraryShelfWorks(shelf.value, { category: categorySlug }))
const otherCategories = computed(() => categories.value.filter(item => item.slug !== categorySlug))
const name = computed(() => category.value?.name ?? '')
const titles = computed(() => books.value.map(book => book.title))
/** The first few titles, then a count: "A, B, C và 2 cuốn khác". */
const titleList = computed(() => {
  const named = titles.value.slice(0, 3)
  const rest = titles.value.length - named.length
  return rest ? `${named.join(', ')} và ${rest} cuốn khác` : joinVietnameseList(named)
})

const config = useRuntimeConfig()
const siteUrl = ((config.public.siteUrl as string) || 'https://chanhdao.vn').replace(/\/+$/, '')

useSeo({
  title: () => `Sách ${name.value} | Thư viện Chánh Đạo`,
  description: () => [category.value?.description, `${books.value.length} cuốn: ${titleList.value}.`].filter(Boolean).join(' '),
  url: libraryCategoryPath(categorySlug),
  pageType: 'CollectionPage',
  keywords: () => [name.value, `sách ${name.value}`, ...titles.value, 'thư viện Phật học', 'đọc sách Phật giáo'],
  about: () => [name.value, 'Kinh sách Phật giáo'],
  breadcrumbs: () => [
    { name: 'Trang chủ', url: '/' },
    { name: 'Thư viện', url: LIBRARY_BASE_PATH },
    { name: name.value, url: libraryCategoryPath(categorySlug) },
  ],
  schemas: () => [{
    '@type': 'ItemList',
    'name': `Sách ${name.value} trong Thư viện Chánh Đạo`,
    'itemListElement': books.value.map((book, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': book.title,
      'url': `${siteUrl}${libraryBookPath(book.slug)}`,
    })),
  }],
})
</script>

<template>
  <div v-if="category">
    <div class="section" style="padding-bottom: 0;">
      <BreadcrumbNav :items="[{ label: 'Trang chủ', to: '/' }, { label: 'Thư viện', to: LIBRARY_BASE_PATH }, { label: name }]" />
    </div>

    <section class="section !pt-6 md:!pt-8">
      <header class="mb-8 max-w-3xl">
        <p class="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-accent">
          Thể loại
        </p>
        <h1 class="gradient-text font-serif text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight">
          {{ name }}
        </h1>
        <p v-if="category.description" class="mt-4 text-[1.05rem] leading-[1.8] text-text-secondary">
          {{ category.description }}
        </p>
        <p class="mt-2 text-sm text-text-muted">
          {{ formatShelfSize(works) }}
        </p>
      </header>

      <LibraryBookGrid :works="works" by-teacher />

      <nav v-if="otherCategories.length" aria-labelledby="the-loai-khac" class="mt-12">
        <h2 id="the-loai-khac" class="mb-3 font-serif text-xl font-bold text-text-primary">
          Thể loại khác
        </h2>
        <ul class="flex flex-wrap gap-2">
          <li v-for="item in otherCategories" :key="item.slug">
            <NuxtLink
              :to="libraryCategoryPath(item.slug)"
              class="inline-flex min-h-11 items-center rounded-full border border-brand-primary/25 bg-white px-4 text-sm font-medium text-text-secondary no-underline transition-colors hover:border-brand-primary hover:text-brand-accent"
            >
              {{ item.name }}
            </NuxtLink>
          </li>
        </ul>
      </nav>

      <NuxtLink :to="LIBRARY_BASE_PATH" class="btn btn-outline btn-sm mt-10">
        <Icon name="mdi:bookshelf" aria-hidden="true" />
        Xem cả Tủ sách
      </NuxtLink>
    </section>
  </div>
</template>
