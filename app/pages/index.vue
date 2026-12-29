<script setup lang="ts">
import allPaths from '~/data/paths'
import { libraryBooks } from '~/data/library'
import { libraryBookPath, libraryChapterPath } from '~/types/library'

const config = useRuntimeConfig()
const siteUrl = ((config.public.siteUrl as string) || 'https://chanhdao.vn').replace(/\/+$/, '')

useSeo({
  title: 'Chánh Đạo | Số hóa kinh điển | Mở đường tuệ giác.',
  description: 'Chánh Đạo giúp người Việt học Phật: pháp tập miễn phí và Thư viện để đọc trọn bộ kinh sách, nghe sách nói, kể cả khi không có mạng.',
  url: '/',
  keywords: [
    'Chánh Đạo',
    'học Phật online',
    'Phật học cho người Việt',
    'pháp lộ học Phật',
    'pháp tập miễn phí',
    'đọc kinh sách online',
    'thư viện kinh sách Phật giáo',
    'nghe kinh sách',
    'sách nói Phật giáo',
    'đọc kinh Phật offline',
    'AI hỗ trợ học Phật',
  ],
  about: [
    'Phật học',
    'giáo lý Phật giáo',
    'học Phật cho người Việt',
    'pháp lộ',
    'pháp tập',
    'kinh sách Phật giáo',
    'thư viện số',
  ],
  audience: 'Người Việt học Phật giáo',
  schemas: [
    {
      '@type': 'WebSite',
      name: 'Chánh Đạo',
      url: siteUrl,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${siteUrl}/search?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ],
})

const learningPaths = [
  { title: 'Phật học cơ bản', icon: 'mdi:book-open-variant', slug: 'phat-hoc-can-ban' },
  { title: 'Đọc hiểu kinh điển', icon: 'mdi:text-box-search-outline', slug: 'doc-hieu-kinh-dien' },
  { title: 'Ứng dụng vào đời sống', icon: 'mdi:meditation', slug: 'ung-dung-doi-song' },
]

const features = [
  {
    icon: 'mdi:lock-open-variant-outline',
    title: 'Miễn phí và mở',
    description: 'Mọi pháp tập đều có thể truy cập miễn phí, không có paywall.',
  },
  {
    icon: 'mdi:school-outline',
    title: 'Pháp lộ rõ ràng',
    description: 'Theo các pháp lộ được sắp xếp từ cơ bản đến nâng cao.',
  },
  {
    icon: 'mdi:chart-timeline-variant-shimmer',
    title: 'Theo dõi tiến độ',
    description: 'Đánh dấu bài học đã xong và theo dõi tiến độ trên từng pháp tập.',
  },
  {
    icon: 'mdi:brain',
    title: 'Nền tảng sử dụng các nội dung AI để hỗ trợ học tập',
    description: 'AI hỗ trợ soạn nội dung, tóm tắt ý chính và gợi ý câu hỏi cho việc học.',
  },
  {
    icon: 'mdi:play-box-multiple-outline',
    title: 'Học đa định dạng',
    description: 'Nội dung được định hướng triển khai qua video, slide, podcast, quiz và các hình thức học phù hợp khác.',
  },
  {
    icon: 'mdi:earth',
    title: 'Mã nguồn mở',
    description: 'Dự án mã nguồn mở để cộng đồng đóng góp và phát triển.',
  },
  {
    icon: 'mdi:bookshelf',
    title: 'Thư viện để đọc và nghe',
    description: 'Đọc trọn bộ kinh sách trên điện thoại, máy tính bảng hay máy tính: lật trang, tô sáng, ghi chú, đọc cả khi không có mạng; hoặc bật sách nói lên nghe.',
  },
  {
    icon: 'mdi:robot-outline',
    title: 'Định hướng cho người Việt',
    description: 'Nội dung và trải nghiệm được tối ưu cho người Việt học Phật giáo, để kết hợp công nghệ AI mới với việc tu học đạo Phật một cách gần gũi hơn.',
  },
]

const publishedCourseCount = useCourses().courses.value.length

// Thư viện: the shelf as the library build wrote it. If it cannot be loaded,
// the section still shows, without the covers.
const { data: library } = await useLibraryIndex()
const shelf = computed(() => library.value?.books ?? [])
const bookCount = computed(() => shelf.value.length || libraryBooks.length)
const chapterCount = computed(() => shelf.value.reduce((sum, book) => sum + book.chapterCount, 0))
const readingHours = computed(() => Math.round(shelf.value.reduce((sum, book) => sum + book.minutes, 0) / 60))
/** One cover per look: the Phật học phổ thông volumes share theirs. */
const shelfPreview = computed(() => {
  const seen = new Set<string>()
  return shelf.value
    .filter((book) => {
      const look = book.cover || book.slug
      if (seen.has(look)) return false
      seen.add(look)
      return true
    })
    .slice(0, 6)
})
const canListen = computed(() => shelf.value.some(book => book.listenMinutes))
const firstChapterPath = computed(() => {
  const book = shelf.value[0]
  return book?.firstChapter ? libraryChapterPath(book.slug, book.firstChapter) : undefined
})

// Reading follows the reader to other devices only with accounts and the sync API.
const { isAuthEnabled } = useKeycloak()
const canSync = useLibraryApi().isConfigured && isAuthEnabled.value

const readingFeatures = [
  {
    icon: 'mdi:book-open-page-variant-outline',
    title: 'Lật trang như sách thật',
    description: 'Đọc từng trang, hai cột trên màn hình rộng, hoặc cuộn liền mạch trên điện thoại.',
  },
  {
    icon: 'mdi:format-font',
    title: 'Chữ và nền vừa mắt',
    description: '4 màu nền, có giấy cũ và nền tối; 4 kiểu chữ; tùy chỉnh cỡ chữ và giãn dòng.',
  },
  {
    icon: 'mdi:marker',
    title: 'Tô sáng và ghi chú',
    description: 'Bôi đen một đoạn để tô màu hay ghi chú; tất cả được gom vào Sổ tay của từng cuốn.',
  },
  {
    icon: 'mdi:text-search',
    title: 'Tìm trong cả cuốn sách',
    description: 'Gõ một chữ hay một câu để tìm khắp cuốn sách và mở ngay đoạn đó.',
  },
  {
    icon: 'mdi:cloud-off-outline',
    title: 'Đọc khi không có mạng',
    description: 'Tải sách về máy và cài Thư viện ra màn hình chính như một ứng dụng.',
  },
  canSync
    ? {
        icon: 'mdi:cloud-sync-outline',
        title: 'Đọc tiếp trên mọi thiết bị',
        description: 'Tự nhớ chỗ đang đọc và dấu trang; đăng nhập để đọc tiếp trên máy khác.',
      }
    : {
        icon: 'mdi:bookmark-outline',
        title: 'Đọc tiếp đúng chỗ',
        description: 'Tự nhớ chỗ đang đọc và dấu trang; mở lại là đọc tiếp.',
      },
]
</script>

<template>
  <div>
    <!-- Hero -->
    <TheHero
      title="Học Phật học vững vàng với trợ lực AI"
      subtitle="Chào mừng đến với Chánh Đạo"
      description="Nền tảng mở dành cho người Việt học Phật giáo, với pháp tập và kinh sách miễn phí để đọc và nghe, kết hợp công nghệ AI mới để soạn nội dung học tập."
      :cta-primary="{ label: 'Xem pháp tập', to: '/phap-quyen' }"
      :cta-tertiary="{ label: 'Đọc kinh sách', to: '/thu-vien' }"
      :cta-listen="canListen ? { label: 'Nghe sách nói', to: '#sach-noi' } : undefined"
      :cta-secondary="{ label: 'Xem Pháp Lộ', to: '/phap-lo' }"
      :stats="[
        { value: String(allPaths.length), label: 'Pháp Lộ' },
        { value: String(publishedCourseCount), label: 'Pháp tập' },
        { value: String(bookCount), label: 'Kinh sách' },
        { value: '100%', label: 'Miễn phí' },
        { value: 'Mở', label: 'Cộng đồng' },
      ]"
    />

    <!-- Thư viện -->
    <section class="section pt-0" aria-labelledby="thu-vien-heading">
      <!-- Returning readers: the books they have open -->
      <ClientOnly>
        <LibraryContinueShelf :books="shelf" />
      </ClientOnly>

      <LibraryListenShelf :books="shelf" heading-id="sach-noi" class="mb-8" />

      <div class="rounded-card border border-brand-primary/30 bg-gradient-to-br from-[#FFFDF5] via-[#FDF7E6] to-[#F8EBC8] p-6 shadow-brand sm:p-8 lg:p-12">
        <div class="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-14">
          <div>
            <p class="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-accent">
              <Icon name="mdi:bookshelf" class="text-lg" aria-hidden="true" />
              Thư viện · Số hóa kinh điển
            </p>
            <h2 id="thu-vien-heading" class="font-serif text-3xl font-bold leading-tight text-text-primary md:text-4xl">
              Đọc như sách giấy, hoặc bật lên nghe
            </h2>
            <p class="mt-4 text-[1.05rem] leading-[1.8] text-text-secondary">
              {{ bookCount }} bộ kinh sách Phật học, dàn trang cẩn thận để dễ đọc lâu trên điện thoại, máy tính bảng hay máy tính.
              Đọc miễn phí, không cần đăng nhập.
            </p>

            <ul class="mt-8 grid gap-x-6 gap-y-5 sm:grid-cols-2">
              <li v-for="feature in readingFeatures" :key="feature.title" class="flex gap-3">
                <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary/15 text-brand-accent">
                  <Icon :name="feature.icon" class="text-xl" aria-hidden="true" />
                </span>
                <div class="min-w-0">
                  <h3 class="font-semibold leading-snug text-text-primary">{{ feature.title }}</h3>
                  <p class="mt-1 text-sm leading-relaxed text-text-secondary">{{ feature.description }}</p>
                </div>
              </li>
            </ul>

            <div class="mt-8 flex flex-wrap gap-3">
              <NuxtLink to="/thu-vien" class="btn btn-primary">
                Vào Thư viện
                <Icon name="mdi:arrow-right" aria-hidden="true" />
              </NuxtLink>
              <NuxtLink v-if="firstChapterPath" :to="firstChapterPath" prefetch-on="interaction" class="btn btn-secondary">
                <Icon name="mdi:book-open-page-variant-outline" aria-hidden="true" />
                Đọc thử một chương
              </NuxtLink>
            </div>
          </div>

          <div v-if="shelfPreview.length">
            <ul class="grid grid-cols-3 gap-3 sm:gap-5" aria-label="Một số kinh sách trong Thư viện">
              <li v-for="(book, index) in shelfPreview" :key="book.slug" :class="{ 'max-sm:hidden': index >= 3 }">
                <NuxtLink
                  :to="libraryBookPath(book.slug)"
                  :title="book.listenMinutes ? `${book.title} (có bản nghe)` : book.title"
                  prefetch-on="interaction"
                  class="relative block rounded-[10px] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent"
                >
                  <LibraryBookCover :title="book.title" :cover="book.cover" sizes="120px sm:170px" />
                  <LibraryListenBadge v-if="book.listenMinutes" />
                </NuxtLink>
              </li>
            </ul>
            <p class="mt-5 text-center text-sm text-text-muted">
              {{ bookCount }} bộ kinh sách · {{ chapterCount }} chương · khoảng {{ readingHours }} giờ đọc
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Thiện Thư is paused -->
    <section class="section section-narrow pt-0" aria-labelledby="cai-to-heading">
      <div class="glass-card p-6 md:p-8 border border-brand-primary/20">
        <div class="flex items-start gap-3">
          <Icon name="mdi:tune-vertical" class="text-brand-primary text-2xl mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <h2 id="cai-to-heading" class="text-xl md:text-2xl font-bold font-serif mb-3">Chánh Đạo đang cải tổ</h2>
            <p class="text-text-secondary leading-relaxed">
              Trợ lý AI Thiện Thư tạm ngưng trong giai đoạn này. Sau này sẽ có những cách để bạn dùng chính AI của mình
              tiếp cận kho tư liệu rộng lớn của Chánh Đạo.
              <NuxtLink to="/thien-thu" class="font-semibold text-brand-accent underline">Tìm hiểu thêm</NuxtLink>
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-narrow pt-0">
      <div class="glass-card p-6 md:p-8 border border-brand-primary/20">
        <div class="flex items-start gap-3">
          <Icon name="mdi:alert-circle-outline" class="text-brand-primary text-2xl mt-0.5 shrink-0" />
          <div>
            <h2 class="text-xl md:text-2xl font-bold font-serif mb-3">Lưu ý khi học với AI</h2>
            <p class="text-text-secondary leading-relaxed">
              Chúng tôi kiểm duyệt nội dung nghiêm túc, nhưng vẫn có thể tồn tại sai sót hoặc điểm chưa tương hợp.
              Bạn nên kiểm chứng thêm từ các nguồn tin cậy và thực tập với tinh thần quan sát, đối chiếu.
            </p>
            <p class="text-text-secondary leading-relaxed mt-3">
              Mục tiêu của nền tảng không chỉ là đọc văn bản, mà còn từng bước phát triển các hình thức học như video, slide, podcast, quiz và các trải nghiệm hỗ trợ tu tập tối đa.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section-narrow pt-0">
      <div class="glass-card p-6 md:p-8 border border-brand-primary/20">
        <div class="flex flex-col md:flex-row md:items-center gap-5 md:gap-8">
          <div class="flex items-center justify-center w-14 h-14 rounded-full bg-brand-primary/10 text-brand-primary shrink-0">
            <Icon name="mdi:message-draw" class="text-3xl" />
          </div>
          <div class="flex-1">
            <h2 class="text-2xl md:text-3xl font-bold font-serif gradient-text mb-3">Chúng tôi đang thu thập góp ý</h2>
            <p class="text-text-secondary leading-relaxed">
              Chánh Đạo đang được cải thiện liên tục từ phản hồi của người học. Hãy chia sẻ điều đang hữu ích, điểm còn khó dùng hoặc nội dung bạn muốn ưu tiên tiếp theo.
            </p>
          </div>
          <NuxtLink to="/feedback" class="btn btn-primary shrink-0">
            Gửi góp ý
            <Icon name="mdi:arrow-right" />
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="section section-glow">
      <div class="text-center mb-12">
        <h2 class="text-3xl md:text-4xl font-bold font-serif gradient-text mb-4">Vì sao chọn nền tảng này?</h2>
        <p class="text-text-secondary max-w-xl mx-auto leading-relaxed">
          Trải nghiệm học tập hiện đại, dễ tiếp cận và dễ duy trì lâu dài.
        </p>
      </div>

      <div class="card-grid">
        <div v-for="feature in features" :key="feature.title" class="glass-card p-6 text-center">
          <Icon :name="feature.icon" class="text-brand-primary text-3xl mb-4" />
          <h3 class="text-lg font-bold font-serif mb-2">{{ feature.title }}</h3>
          <p class="text-sm text-text-secondary leading-relaxed">{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <!-- Learning Paths -->
    <section class="section">
      <div class="flex items-center justify-between mb-8 flex-wrap gap-4">
        <div>
          <h2 class="text-3xl font-bold font-serif gradient-text mb-2">Pháp Lộ</h2>
          <p class="text-text-secondary">Bắt đầu từ nền tảng, học từng bước và kết hợp nhiều cách tiếp cận để duy trì việc tu học</p>
        </div>
        <NuxtLink to="/phap-lo" class="btn btn-outline btn-sm">
          Xem tất cả pháp lộ <Icon name="mdi:arrow-right" />
        </NuxtLink>
      </div>

      <div class="card-grid">
        <NuxtLink
          v-for="path in learningPaths"
          :key="path.slug"
          to="/phap-lo"
          class="glass-card p-6 text-center"
          style="text-decoration: none; color: inherit;"
        >
          <Icon :name="path.icon" class="text-brand-primary text-3xl mb-4" />
          <h3 class="text-lg font-bold font-serif">{{ path.title }}</h3>
        </NuxtLink>
      </div>
    </section>

    <!-- CTA Banner -->
    <section class="section section-narrow text-center">
      <div class="glass-card p-10 md:p-14">
        <Icon name="mdi:rocket-launch-outline" class="text-brand-primary text-4xl mb-4" />
        <h2 class="text-2xl md:text-3xl font-bold font-serif gradient-text mb-4">Sẵn sàng bắt đầu học?</h2>
        <p class="text-text-secondary mb-6 leading-relaxed">
          Bạn có thể bắt đầu ngay hôm nay: học theo các pháp tập mở, hoặc vào Thư viện đọc trọn bộ kinh sách.
          Nhiều hình thức học tập mới sẽ tiếp tục được bổ sung khi nền tảng được hoàn thiện.
        </p>
        <div class="flex gap-4 justify-center flex-wrap">
          <NuxtLink to="/phap-quyen" class="btn btn-primary">
            Khám phá pháp tập <Icon name="mdi:arrow-right" />
          </NuxtLink>
          <NuxtLink to="/thu-vien" class="btn btn-secondary">
            <Icon name="mdi:bookshelf" /> Vào Thư viện
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
