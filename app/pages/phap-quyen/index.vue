<script setup lang="ts">
const { courses, searchCourses, getCoursesByDifficulty } = useCourses()
const config = useRuntimeConfig()
const siteUrl = ((config.public.siteUrl as string) || 'https://chanhdao.vn').replace(/\/+$/, '')

useSeo({
  title: 'Pháp tập học Phật | Khóa học Phật học miễn phí | Chánh Đạo',
  description: 'Xem toàn bộ pháp tập học Phật tại Chánh Đạo, từ nhập môn đến chuyên sâu, với nội dung miễn phí, dễ theo dõi và phù hợp cho người Việt tự học.',
  url: '/phap-quyen',
  pageType: 'CollectionPage',
  keywords: [
    'pháp tập học Phật',
    'khóa học Phật học miễn phí',
    'Phật học online',
    'nội dung Phật học cho người Việt',
    'Chánh Đạo pháp tập',
  ],
  about: [
    'pháp tập',
    'khóa học Phật học',
    'học Phật miễn phí',
    'giáo lý Phật giáo',
  ],
  audience: 'Người Việt tự học Phật qua pháp tập',
  schemas: [
    {
      '@type': 'ItemList',
      name: 'Danh sách pháp tập học Phật',
      itemListElement: courses.value.map((course, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: course.title,
        url: `${siteUrl}${getCoursePath(course.slug)}`,
      })),
    },
  ],
})

const searchQuery = ref('')
const selectedDifficulty = ref<string>('all')

const filteredCourses = computed(() => {
  let result = courses.value

  if (searchQuery.value.trim()) {
    result = searchCourses(searchQuery.value)
  }

  if (selectedDifficulty.value !== 'all') {
    result = result.filter(c => c.difficulty === selectedDifficulty.value)
  }

  return result
})

// Thư viện: books without video, audio or questions yet are not pháp tập, so
// they are only found there (the library build leaves out their course path).
const { data: library } = await useLibraryIndex()
const libraryBookCount = computed(() => library.value?.books.length ?? 0)
const libraryOnlyTitles = computed(() => (library.value?.books ?? [])
  .filter(book => !book.coursePath)
  .map(book => book.title))
/** The first few by name, then a count: "A, B, C và 4 cuốn khác". */
const libraryOnlyText = computed(() => {
  const named = libraryOnlyTitles.value.slice(0, 3)
  const rest = libraryOnlyTitles.value.length - named.length
  return rest ? `${named.join(', ')} và ${rest} cuốn khác` : joinVietnameseList(named)
})

const difficulties = ['all', 'beginner', 'intermediate', 'advanced']
const difficultyLabels: Record<string, string> = {
  all: 'Tất cả cấp độ',
  beginner: 'Cơ bản',
  intermediate: 'Trung cấp',
  advanced: 'Nâng cao',
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="pt-[170px] pb-[60px] px-5 text-center">
      <div class="max-w-[700px] mx-auto">
        <h1 class="gradient-text text-[clamp(2rem,5vw,3.5rem)] font-black font-serif mb-3">Pháp tập</h1>
        <p class="text-text-secondary text-[1.1rem] leading-relaxed mb-7">
          Pháp tập mở và miễn phí với nội dung đa dạng, để bạn học theo nhu cầu.
        </p>

        <!-- Search -->
        <div class="flex justify-center">
          <SearchBar @search="(q: string) => searchQuery = q" />
        </div>
      </div>
    </section>

    <!-- Filters & Grid -->
    <section class="section">
      <!-- Thư viện -->
      <NuxtLink
        v-if="libraryBookCount"
        to="/thu-vien"
        class="group mb-10 flex flex-col gap-4 rounded-card border border-brand-primary/25 bg-gradient-to-r from-[#FFFDF5] to-[#F9EDCB] p-5 text-text-primary no-underline shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:text-text-primary hover:shadow-brand sm:flex-row sm:items-center sm:gap-5 sm:p-6"
      >
        <span class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-primary/15 text-brand-accent">
          <Icon name="mdi:bookshelf" class="text-2xl" aria-hidden="true" />
        </span>
        <span class="min-w-0 flex-1">
          <span class="block font-serif text-lg font-bold leading-snug sm:text-xl">Muốn đọc trọn bộ kinh sách? Mở Thư viện</span>
          <span class="mt-1 block text-sm leading-relaxed text-text-secondary">
            {{ libraryBookCount }} bộ kinh sách đọc như sách giấy: lật trang, tô sáng, ghi chú, đọc khi không có mạng.
            <template v-if="libraryOnlyTitles.length">
              <strong class="font-semibold text-text-primary">{{ libraryOnlyText }}</strong>
              hiện chỉ có trong Thư viện.
            </template>
          </span>
        </span>
        <span class="btn btn-primary btn-sm shrink-0 self-start sm:self-auto">
          Vào Thư viện <Icon name="mdi:arrow-right" aria-hidden="true" />
        </span>
      </NuxtLink>

      <!-- Difficulty Filter -->
      <div class="flex gap-2.5 flex-wrap mb-6">
        <button
          v-for="diff in difficulties"
          :key="diff"
          class="py-2 px-5 rounded-full text-sm font-medium border cursor-pointer transition-all duration-300 capitalize"
          :class="selectedDifficulty === diff
            ? 'bg-brand-primary border-brand-primary text-white'
            : 'bg-transparent border-brand-primary/20 text-text-secondary hover:border-brand-primary hover:text-brand-primary'"
          @click="selectedDifficulty = diff"
        >
          {{ difficultyLabels[diff] || diff }}
        </button>
      </div>

      <!-- Results Count -->
      <p class="text-sm text-text-muted mb-6">
        Tìm thấy {{ filteredCourses.length }} pháp tập
      </p>

      <!-- Course Grid -->
      <div v-if="filteredCourses.length" class="card-grid">
        <CourseCard v-for="course in filteredCourses" :key="course.id" :course="course" />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-[60px] px-5">
        <Icon name="mdi:magnify-close" class="text-text-light text-5xl mb-4" />
          <h3 class="text-xl font-semibold mb-2">Không tìm thấy pháp tập</h3>
          <p class="text-text-muted">Thử từ khóa khác hoặc điều chỉnh bộ lọc.</p>
      </div>
    </section>
  </div>
</template>

