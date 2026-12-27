<script setup lang="ts">
import { LIBRARY_BASE_PATH, libraryAuthorPath, libraryBookPath } from '~/types/library'
import { formatShelfSize, hasLibraryAuthor, libraryAuthorRoles, libraryShelfWorks } from '~/utils/library-shelf'

/** Everything on the shelf that credits one person: as author, translator, compiler or editor. */
const route = useRoute()
const authorSlug = route.params.author as string

const { data: library } = await useLibraryIndex()
const shelf = computed(() => library.value?.books ?? [])
const books = computed(() => shelf.value.filter(book => hasLibraryAuthor(book, authorSlug)))
const works = computed(() => libraryShelfWorks(shelf.value, { author: authorSlug }))
const person = computed(() => books.value[0]?.authors?.find(author => author.slug === authorSlug))
if (!person.value) {
  throw createError({ statusCode: 404, statusMessage: 'Không tìm thấy tác giả', fatal: true })
}

useLibraryApp()

const name = computed(() => person.value?.name ?? '')
/** "Tác giả", "Việt dịch", or both. */
const roles = computed(() => libraryAuthorRoles(books.value, authorSlug).join(' · '))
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
  title: () => `${name.value} | Thư viện Chánh Đạo`,
  description: () => `${name.value} trong Thư viện Chánh Đạo: ${titleList.value}. Đọc trọn văn bản trên điện thoại, máy tính bảng và máy tính, kể cả khi không có mạng.`,
  url: libraryAuthorPath(authorSlug),
  pageType: 'CollectionPage',
  keywords: () => [name.value, ...titles.value, 'thư viện Phật học', 'đọc sách Phật giáo'],
  about: () => [name.value, 'Kinh sách Phật giáo'],
  breadcrumbs: () => [
    { name: 'Trang chủ', url: '/' },
    { name: 'Thư viện', url: LIBRARY_BASE_PATH },
    { name: name.value, url: libraryAuthorPath(authorSlug) },
  ],
  schemas: () => [{
    '@type': 'ItemList',
    'name': `Sách của ${name.value} trong Thư viện Chánh Đạo`,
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
  <div v-if="person">
    <div class="section" style="padding-bottom: 0;">
      <BreadcrumbNav :items="[{ label: 'Trang chủ', to: '/' }, { label: 'Thư viện', to: LIBRARY_BASE_PATH }, { label: name }]" />
    </div>

    <section class="section !pt-6 md:!pt-8">
      <header class="mb-8 max-w-3xl">
        <p class="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-accent">
          {{ roles }}
        </p>
        <h1 class="gradient-text font-serif text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight">
          {{ name }}
        </h1>
        <p class="mt-3 text-[1.05rem] leading-[1.8] text-text-secondary">
          {{ formatShelfSize(works) }} trong Thư viện
        </p>
      </header>

      <LibraryBookGrid :works="works" />

      <NuxtLink :to="LIBRARY_BASE_PATH" class="btn btn-outline btn-sm mt-10">
        <Icon name="mdi:bookshelf" aria-hidden="true" />
        Xem cả Tủ sách
      </NuxtLink>
    </section>
  </div>
</template>
