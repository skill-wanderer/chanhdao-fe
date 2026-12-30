<script setup lang="ts">
import { libraryPeople } from '~/data/library-people'
import { LIBRARY_BASE_PATH, libraryAuthorPath, libraryBookPath } from '~/types/library'
import { formatShelfSize, hasLibraryAuthor, libraryAuthorRoles, libraryShelfWorks } from '~/utils/library-shelf'

/** One person: a short introduction, when we have one, and everything on the shelf that credits them. */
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
const profile = libraryPeople[authorSlug]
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
  description: () => profile
    ? `Đôi nét về ${name.value}${profile.years ? ` (${profile.years})` : ''} và kinh sách trong Thư viện Chánh Đạo: ${titleList.value}. Đọc trọn văn bản, kể cả khi không có mạng.`
    : `${name.value} trong Thư viện Chánh Đạo: ${titleList.value}. Đọc trọn văn bản trên điện thoại, máy tính bảng và máy tính, kể cả khi không có mạng.`,
  url: libraryAuthorPath(authorSlug),
  pageType: 'CollectionPage',
  keywords: () => [name.value, ...titles.value, 'thư viện Phật học', 'đọc sách Phật giáo'],
  about: () => [name.value, 'Kinh sách Phật giáo'],
  breadcrumbs: () => [
    { name: 'Trang chủ', url: '/' },
    { name: 'Thư viện', url: LIBRARY_BASE_PATH },
    { name: name.value, url: libraryAuthorPath(authorSlug) },
  ],
  schemas: () => [...(profile
    ? [{
        '@type': 'Person',
        'name': name.value,
        'description': profile.about.join(' '),
        'url': `${siteUrl}${libraryAuthorPath(authorSlug)}`,
        ...(profile.photo && { image: `${siteUrl}${profile.photo}` }),
      }]
    : []), {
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
      <header class="mb-6 flex max-w-3xl gap-5 max-sm:flex-col sm:items-center md:gap-7">
        <img
          v-if="profile?.photo"
          :src="profile.photo"
          :alt="`Chân dung ${name}`"
          class="h-28 w-28 shrink-0 rounded-full border-2 border-brand-primary/30 object-cover md:h-32 md:w-32"
          width="128"
          height="128"
        >
        <div class="min-w-0">
          <p class="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-accent">
            {{ roles }}
          </p>
          <h1 class="gradient-text pb-1 font-serif text-[clamp(2rem,4.5vw,3rem)] font-bold leading-tight">
            {{ name }}
          </h1>
          <p v-if="profile?.years" class="mt-1 text-[1.05rem] text-text-secondary">
            {{ profile.years }}
          </p>
        </div>
      </header>

      <div class="mb-12 max-w-3xl">
        <template v-if="profile">
          <div class="space-y-4 text-[1.05rem] leading-[1.8] text-text-secondary">
            <p v-for="(paragraph, index) in profile.about" :key="index">
              {{ paragraph }}
            </p>
          </div>
          <div class="mt-5 text-sm leading-relaxed text-text-muted">
            <p class="font-semibold">
              Nguồn
            </p>
            <ul>
              <li v-for="source in profile.sources" :key="source.href">
                <NuxtLink
                  :to="source.href"
                  :target="source.href.startsWith('/') ? undefined : '_blank'"
                  class="inline-block py-1 text-brand-accent underline underline-offset-4"
                >
                  {{ source.label }}
                </NuxtLink>
              </li>
            </ul>
            <p v-if="profile.workOnly" class="mt-2">
              Chúng tôi mới chỉ biết về {{ name }} qua công việc này. Nếu bạn biết thêm, xin
              <NuxtLink to="/lien-he" class="text-brand-accent underline underline-offset-4">cho chúng tôi biết</NuxtLink>
              để bổ sung cho đúng.
            </p>
            <p v-else class="mt-2">
              Nếu có chỗ chưa đúng, xin
              <NuxtLink to="/feedback" class="text-brand-accent underline underline-offset-4">cho chúng tôi biết</NuxtLink>
              để sửa lại.
            </p>
          </div>
        </template>
        <p v-else class="leading-[1.8] text-text-secondary">
          Chúng tôi chưa có lời giới thiệu về {{ name }}. Nếu bạn biết thêm, xin
          <NuxtLink to="/lien-he" class="text-brand-accent underline underline-offset-4">cho chúng tôi biết</NuxtLink>
          để bổ sung cho đúng.
        </p>
      </div>

      <h2 class="pb-1 font-serif text-2xl font-bold gradient-text md:text-3xl">
        Kinh sách trong Thư viện
      </h2>
      <p class="mb-6 text-text-secondary">
        {{ formatShelfSize(works) }}
      </p>
      <LibraryBookGrid :works="works" />

      <NuxtLink :to="LIBRARY_BASE_PATH" class="btn btn-outline btn-sm mt-10">
        <Icon name="mdi:bookshelf" aria-hidden="true" />
        Xem cả Tủ sách
      </NuxtLink>
    </section>
  </div>
</template>
