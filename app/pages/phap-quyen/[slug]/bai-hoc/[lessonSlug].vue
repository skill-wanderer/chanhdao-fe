<script setup lang="ts">
import { getAllLessons, isPublishedLesson, isSectionHeaderLesson, isStandaloneSectionHeaderLesson } from '~/types/course'
import { isLibraryCourse } from '~/data/library'
import type { LibraryBook } from '~/types/library'
import { libraryBookDataUrl, libraryChapterPath } from '~/types/library'

const route = useRoute()
// Courses with a custom path (e.g. /ban-do-tu-phat) pass their slug via route meta.
const courseSlug = (route.params.slug ?? route.meta.courseSlug) as string
const lessonSlug = route.params.lessonSlug as string

const { getCourseBySlug, formatDuration, getLessonDuration } = useCourses()
const course = getCourseBySlug(courseSlug)

if (!course) {
  throw createError({ statusCode: 404, statusMessage: 'Không tìm thấy pháp tập' })
}

const allLessons = getAllLessons(course)
const listedLesson = allLessons.find(l => l.slug === lessonSlug)

if (!listedLesson) {
  throw createError({ statusCode: 404, statusMessage: 'Không tìm thấy bài học' })
}

if (!isPublishedLesson(listedLesson)) {
  throw createError({ statusCode: 404, statusMessage: 'Bài học chưa được công bố' })
}

const { data: loadedLesson, error: lessonError } = await useCourseLesson(courseSlug, lessonSlug)
if (lessonError.value || !loadedLesson.value) {
  throw createError({ statusCode: 503, statusMessage: 'Không tải được bài học', fatal: true })
}
const lesson = loadedLesson.value

function stripHtmlContent(content?: string): string {
  return (content || '')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const lessonPlainText = stripHtmlContent(lesson.content)
const lessonDescription = lessonPlainText
  ? `${lessonPlainText.slice(0, 180)}${lessonPlainText.length > 180 ? '…' : ''}`
  : `Bài học ${lesson.title} thuộc pháp tập ${course.title} trên Chánh Đạo, giúp người học tiếp cận giáo lý rõ ràng và có dẫn chiếu.`
const lessonKeywords = [lesson.title, course.title, 'bài học Phật học', ...(course.tags || [])]

// Extract first YouTube video URL from lesson content for VideoObject schema
const videoUrlMatch = lesson.content?.match(/youtube-nocookie\.com\/embed\/([a-zA-Z0-9_-]{11})/)
const firstVideoUrl = videoUrlMatch ? `https://www.youtube.com/embed/${videoUrlMatch[1]}` : undefined

useLessonSeo({
  title: lesson.title,
  courseTitle: course.title,
  courseSlug: courseSlug,
  lessonSlug: lessonSlug,
  description: lessonDescription,
  keywords: lessonKeywords,
  datePublished: lesson.createdAt || course.createdAt,
  dateModified: lesson.updatedAt || course.updatedAt,
  videoUrl: firstVideoUrl,
  author: course.author ? { name: course.author.name, url: course.author.websiteUrl } : undefined,
})

// The same text as a chapter of the Thư viện book, when this course is one.
// Looked up in the book the library build wrote, so the link never points at
// a chapter that was left out; only the chapter's slug goes into the payload.
const { data: libraryChapterSlug } = useLazyAsyncData(
  `library-lesson-chapter:${courseSlug}:${lessonSlug}`,
  async () => {
    if (!isLibraryCourse(courseSlug)) return null
    const book = await $fetch<LibraryBook>(libraryBookDataUrl(courseSlug))
    return book.chapters.find(chapter => chapter.slug === lessonSlug && chapter.title === lesson.title)?.slug ?? null
  },
  { default: () => null },
)

const currentIndex = allLessons.findIndex(l => l.slug === lessonSlug)
const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null
const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null
const lessonDuration = computed(() => getLessonDuration(lesson))

const isMobile = ref(false)
const sidebarOpen = ref(false)

function updateIsMobile() {
  isMobile.value = window.innerWidth < 768
}

onMounted(() => {
  updateIsMobile()
  sidebarOpen.value = false
  window.addEventListener('resize', updateIsMobile)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateIsMobile)
})

function closeSidebarOnMobile() {
  if (isMobile.value) {
    sidebarOpen.value = false
  }
}

const { isAuthEnabled, isAuthenticated, getAccessToken } = useKeycloak()
const config = useRuntimeConfig()
const apiBaseUrl = (config.public.apiBaseUrl as string).replace(/\/+$/, '')

// Sandbox YouTube & Spotify iframes to prevent cross-origin frame access errors
const processedContent = computed(() => {
  if (!lesson.content) return ''
  return lesson.content.replace(
    /<iframe([^>]*src="https:\/\/www\.youtube-nocookie\.com\/[^"]*"[^>]*)>/g,
    '<iframe$1 sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation" loading="lazy">'
  )
})

const router = useRouter()
// The built page has the first tab open: see LessonMultiLearn.
const isMounted = useMounted()
const activeTab = computed<'summary' | 'quiz'>({
  get: () => isMounted.value && route.query.tab === 'quiz' ? 'quiz' : 'summary',
  set: (val) => {
    router.replace({ query: { ...route.query, tab: val === 'quiz' ? 'quiz' : undefined } })
  },
})

// Finished lessons, also those read or listened to in Thư viện. Known in the browser only.
const reading = useReadingState()
const completedLessons = computed(() => isMounted.value && reading.loaded.value ? reading.completedChapters(courseSlug) : [])
const isCompleted = computed(() => completedLessons.value.includes(lessonSlug))
const progressPercent = computed(() => {
  const open = allLessons.filter(isPublishedLesson)
  return Math.round(open.filter(l => completedLessons.value.includes(l.slug)).length / open.length * 100)
})
onMounted(() => { reading.loadCompletions(courseSlug) })

const isLoading = ref(false)
const showLoginModal = ref(false)
const errorToast = ref('')
let errorTimer: ReturnType<typeof setTimeout> | null = null

function showError(msg: string) {
  errorToast.value = msg
  if (errorTimer) clearTimeout(errorTimer)
  errorTimer = setTimeout(() => { errorToast.value = '' }, 5000)
}

function buildCompletionUrl() {
  return `${apiBaseUrl}/api/courses/${courseSlug}/lessons/${lessonSlug}/complete`
}

/** The sign-in to send, renewed first if it ran out. */
async function buildAuthHeaders(): Promise<Record<string, string>> {
  const headers: Record<string, string> = {}
  const token = await getAccessToken()
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  return headers
}

async function toggleComplete() {
  // If auth is enabled but user is not logged in, show login modal
  if (isAuthEnabled.value && !isAuthenticated.value) {
    showLoginModal.value = true
    return
  }

  const newState = !isCompleted.value
  isLoading.value = true

  try {
    const headers = await buildAuthHeaders()
    // Keycloak ended the sign-in on renewing it: sign in again.
    if (isAuthEnabled.value && !isAuthenticated.value) {
      showLoginModal.value = true
      return
    }
    if (newState) {
      await $fetch(buildCompletionUrl(), { method: 'POST', headers })
    }
    else {
      await $fetch(buildCompletionUrl(), { method: 'DELETE', headers })
    }
    reading.setCompleted(courseSlug, lessonSlug, newState, { saved: true })
  }
  catch {
    showError('Đã xảy ra lỗi. Vui lòng thử lại sau.')
  }
  finally {
    isLoading.value = false
  }
}
</script>

<template>
  <div v-if="course && lesson">
    <!-- Error Toast -->
    <Transition name="toast">
      <div v-if="errorToast" class="fixed top-5 right-5 z-[9999] flex items-center gap-2 py-3 px-4 bg-red-600/95 text-white rounded-[10px] text-sm font-medium shadow-[0_4px_20px_rgba(220,38,38,0.4)] max-w-[380px]" role="alert">
        <Icon name="mdi:alert-circle-outline" />
        <span>{{ errorToast }}</span>
        <button class="ml-2 bg-transparent border-none text-white text-xl cursor-pointer opacity-80 leading-none hover:opacity-100" aria-label="Đóng" @click="errorToast = ''">&times;</button>
      </div>
    </Transition>

    <!-- Breadcrumb -->
    <div class="section" style="padding-bottom: 0;">
      <BreadcrumbNav :items="[
        { label: 'Trang chủ', to: '/' },
        { label: 'Pháp tập', to: '/phap-quyen' },
        { label: course.title, to: getCoursePath(course.slug) },
        { label: lesson.title },
      ]" />
    </div>

    <!-- Sidebar Toggle Button -->
    <button
      class="sidebar-toggle-btn"
      :class="{ 'sidebar-toggle-btn--open': sidebarOpen }"
      :aria-label="sidebarOpen ? 'Đóng danh sách bài học' : 'Mở danh sách bài học'"
      :aria-expanded="sidebarOpen"
      @click="sidebarOpen = !sidebarOpen"
    >
      <Icon :name="sidebarOpen ? 'mdi:close' : 'mdi:format-list-bulleted'" class="text-lg" />
      <span class="sidebar-toggle-label">{{ sidebarOpen ? 'Đóng' : 'Bài học' }}</span>
    </button>

    <!-- Sidebar Backdrop (mobile) -->
    <Transition name="backdrop">
      <div
        v-if="sidebarOpen && isMobile"
        class="fixed inset-0 bg-black/40 z-40"
        @click="sidebarOpen = false"
      />
    </Transition>

    <!-- Sidebar Drawer -->
    <Transition name="sidebar">
      <aside
        v-if="sidebarOpen"
        class="sidebar-drawer"
      >
        <div class="flex items-center justify-between mb-3">
          <h3 class="text-base font-bold text-text-primary m-0">{{ course.title }}</h3>
          <button
            class="p-1.5 rounded-lg hover:bg-brand-primary/10 text-text-muted transition-colors"
            aria-label="Đóng"
            @click="sidebarOpen = false"
          >
            <Icon name="mdi:close" class="text-lg" />
          </button>
        </div>
        <div class="mb-4">
          <div class="progress-bar">
            <div class="progress-bar-fill" :style="{ width: `${progressPercent}%` }" />
          </div>
        </div>
        <nav class="flex flex-col gap-0.5">
          <template v-for="(mod, mi) in course.modules" :key="mod.id">
            <div class="text-xs font-bold uppercase tracking-wide text-text-light py-3 px-3 pb-1 mt-2 first:mt-0">{{ mod.title }}</div>
            <template v-for="(l, li) in mod.lessons" :key="l.id">
              <div
                v-if="isSectionHeaderLesson(l)"
                class="py-2.5 px-3 mt-2 text-xs font-bold uppercase tracking-wide text-brand-accent"
              >
                {{ l.title }}
              </div>
              <NuxtLink
                v-if="!isStandaloneSectionHeaderLesson(l) && isPublishedLesson(l)"
                :to="getLessonPath(course.slug, l.slug)"
                prefetch-on="interaction"
                :class="[
                  'flex items-center gap-2.5 py-2.5 px-3 rounded-lg no-underline text-[0.85rem] transition-all duration-200',
                  l.slug === lessonSlug
                    ? 'bg-brand-primary/10 text-brand-primary font-semibold'
                    : 'text-text-muted hover:bg-brand-primary/5 hover:text-text-primary'
                ]"
                @click="closeSidebarOnMobile"
              >
                <span :class="['shrink-0 text-xs w-6', l.slug === lessonSlug ? 'text-brand-primary' : 'text-text-light']">{{ String(allLessons.indexOf(l) + 1).padStart(2, '0') }}</span>
                <span>{{ l.title }}</span>
                <Icon v-if="completedLessons.includes(l.slug)" name="mdi:check-circle" class="ml-auto shrink-0 text-base text-semantic-success" role="img" aria-label="Đã học xong" />
              </NuxtLink>
              <div
                v-else-if="!isStandaloneSectionHeaderLesson(l)"
                class="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-[0.85rem] text-text-light"
              >
                <span class="shrink-0 text-xs w-6 text-text-light">{{ String(allLessons.indexOf(l) + 1).padStart(2, '0') }}</span>
                <span>{{ l.title }}</span>
                <span class="ml-auto text-[0.68rem] uppercase tracking-wider text-brand-accent/75">Sắp mở</span>
              </div>
            </template>
          </template>
        </nav>
      </aside>
    </Transition>

    <!-- Lesson Content -->
    <section class="max-w-content mx-auto p-5 max-md:p-4 max-sm:p-3">
      <!-- Main content -->
      <main>
        <div class="mb-8">
          <span class="text-[0.85rem] text-brand-primary font-semibold uppercase tracking-wide">
            Bài học {{ currentIndex + 1 }} / {{ allLessons.length }}
          </span>
          <h1 class="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold mt-2 mb-3">{{ lesson.title }}</h1>
          <div class="flex gap-4 text-sm text-text-muted flex-wrap">
            <span class="flex items-center gap-1">
              <Icon :name="lesson.type === 'video' ? 'mdi:play-circle-outline' : 'mdi:file-document-outline'" />
              {{ lesson.type === 'video' ? 'Video' : 'Bài viết' }}
            </span>
            <span v-if="lessonDuration" class="flex items-center gap-1">
              <Icon name="mdi:clock-outline" />
              {{ formatDuration(lessonDuration) }}
            </span>
            <span v-if="lesson.updatedAt || course.updatedAt" class="flex items-center gap-1 text-[0.82rem] text-text-light">
              <Icon name="mdi:update" />
              Cập nhật: {{ new Date(lesson.updatedAt || course.updatedAt).toLocaleDateString('vi-VN', { year: 'numeric', month: 'short', day: 'numeric' }) }}
            </span>
          </div>
          <NuxtLink
            v-if="libraryChapterSlug"
            :to="libraryChapterPath(courseSlug, libraryChapterSlug)"
            prefetch-on="interaction"
            class="mt-5 inline-flex max-w-full items-center gap-2 rounded-pill border border-brand-primary/30 bg-brand-primary/[0.06] px-4 py-2 text-sm font-semibold text-brand-accent no-underline transition-colors duration-200 hover:border-brand-primary/60 hover:bg-brand-primary/[0.12]"
          >
            <Icon name="mdi:book-open-page-variant" class="shrink-0 text-base" aria-hidden="true" />
            <span>Đọc bài này trong Thư viện</span>
            <span class="font-normal text-text-muted max-md:hidden">· lật trang, tô sáng, ghi chú, đọc offline</span>
            <Icon name="mdi:arrow-right" class="shrink-0" aria-hidden="true" />
          </NuxtLink>
        </div>

        <!-- Lesson Cover -->
        <NuxtImg
          v-if="lesson.coverImage"
          :src="lesson.coverImage"
          :alt="`Ảnh bìa bài học: ${lesson.title}`"
          width="1200"
          height="675"
          loading="lazy"
          class="w-full rounded-2xl border border-brand-primary/15 object-cover mb-8"
        />

        <!-- Video Placeholder -->
        <div v-if="lesson.type === 'video' && !lesson.learningMethods?.length" class="aspect-video bg-brand-primary/[0.03] border border-brand-primary/15 rounded-2xl flex flex-col items-center justify-center mb-8">
          <Icon name="mdi:play-circle" class="text-6xl text-brand-primary opacity-50" />
          <p class="text-text-muted mt-4">Trình phát video sẽ được tích hợp tại đây</p>
        </div>

        <!-- Multi-learn tabbed layout -->
        <LessonMultiLearn
          v-if="lesson.learningMethods?.length"
          :learning-methods="lesson.learningMethods"
          :quiz="lesson.quiz"
          :course-slug="courseSlug"
          :lesson-slug="lessonSlug"
          :return-to="route.path"
          class="mb-8"
        />

        <!-- Tabbed layout when lesson has both content and quiz (no learningMethods) -->
        <div v-else-if="lesson.content && lesson.quiz" class="flex flex-col mb-8">
          <div class="lesson-tabs">
            <button
              :class="[
                'inline-flex items-center gap-2 py-3 px-6 text-[0.95rem] font-semibold bg-transparent border-none border-b-[3px] border-transparent cursor-pointer transition-all duration-200 -mb-[2px]',
                activeTab === 'summary' ? 'text-brand-primary !border-brand-primary' : 'text-text-muted hover:text-text-secondary hover:bg-brand-primary/[0.04]'
              ]"
              @click="activeTab = 'summary'"
            >
              <Icon name="mdi:book-open-variant" />
              Tóm tắt và ghi nhớ
            </button>
            <button
              :class="[
                'inline-flex items-center gap-2 py-3 px-6 text-[0.95rem] font-semibold bg-transparent border-none border-b-[3px] border-transparent cursor-pointer transition-all duration-200 -mb-[2px]',
                activeTab === 'quiz' ? 'text-brand-primary !border-brand-primary' : 'text-text-muted hover:text-text-secondary hover:bg-brand-primary/[0.04]'
              ]"
              @click="activeTab = 'quiz'"
            >
              <Icon name="mdi:pencil-outline" />
              Câu hỏi
            </button>
          </div>
          <div v-show="activeTab === 'summary'" class="rounded-b-2xl glass-card">
            <div class="lesson-content p-4 sm:p-6 md:p-8 prose-content" v-html="processedContent" />
          </div>
          <div v-show="activeTab === 'quiz'" class="rounded-b-2xl">
            <QuizSection
              :questions="lesson.quiz.questions"
              :title="lesson.quiz.title"
              :pass-percentage="lesson.quiz.passPercentage"
              :return-to="route.path"
              :course-slug="courseSlug"
              :lesson-slug="lessonSlug"
            />
          </div>
        </div>

        <!-- Article Content (normal when no quiz) -->
        <div v-else-if="lesson.content" class="lesson-content glass-card p-4 sm:p-6 md:p-8 mb-8 prose-content" v-html="processedContent" />

        <!-- Quiz only (no content) -->
        <QuizSection
          v-else-if="lesson.quiz"
          :questions="lesson.quiz.questions"
          :title="lesson.quiz.title"
          :pass-percentage="lesson.quiz.passPercentage"
          :return-to="route.path"
          :course-slug="courseSlug"
          :lesson-slug="lessonSlug"
          class="mb-8"
        />

        <!-- Article Content Placeholder (no content yet) -->
        <div v-else class="lesson-content glass-card p-4 sm:p-6 md:p-8 mb-8">
          <p class="text-text-secondary leading-relaxed">
            Nội dung của bài <strong>"{{ lesson.title }}"</strong> sẽ hiển thị tại đây.
            Nội dung có thể bao gồm văn bản định dạng, đoạn mã, hình ảnh và thành phần tương tác.
          </p>
        </div>

        <!-- Mark Complete -->
        <div v-if="!lesson.hideCompletion" class="mb-8 flex items-center gap-3">
          <button
            :class="['btn', isCompleted ? 'btn-completed' : 'btn-outline']"
            :disabled="isLoading"
            @click="toggleComplete"
          >
            <Icon :name="isLoading ? 'mdi:loading' : isCompleted ? 'mdi:check-circle' : 'mdi:check-circle-outline'" :class="{ 'animate-spin': isLoading }" />
            {{ isCompleted ? 'Đã hoàn thành' : 'Đánh dấu đã học xong' }}
          </button>
        </div>

        <!-- Login Required Modal -->
        <LoginRequiredModal :visible="showLoginModal" :return-to="route.path" @close="showLoginModal = false" />

        <!-- Prev / Next Navigation -->
        <nav class="grid grid-cols-2 gap-4 max-md:grid-cols-1">
          <NuxtLink
            v-if="prevLesson"
            :to="getLessonPath(course.slug, prevLesson.slug)"
            class="flex items-center gap-3 py-4 px-5 no-underline text-text-primary glass-card max-sm:py-3 max-sm:px-3.5 max-sm:gap-2"
          >
            <Icon name="mdi:arrow-left" />
            <div>
              <span class="block text-xs text-text-light uppercase tracking-wide">Trước</span>
              <span class="block font-semibold text-[0.95rem] max-sm:text-[0.85rem]">{{ prevLesson.title }}</span>
            </div>
          </NuxtLink>
          <div v-else />

          <NuxtLink
            v-if="nextLesson"
            :to="getLessonPath(course.slug, nextLesson.slug)"
            class="flex items-center gap-3 py-4 px-5 no-underline text-text-primary text-right justify-end glass-card max-sm:py-3 max-sm:px-3.5 max-sm:gap-2"
          >
            <div>
              <span class="block text-xs text-text-light uppercase tracking-wide">Tiếp theo</span>
              <span class="block font-semibold text-[0.95rem] max-sm:text-[0.85rem]">{{ nextLesson.title }}</span>
            </div>
            <Icon name="mdi:arrow-right" />
          </NuxtLink>
          <div v-else />
        </nav>
      </main>
    </section>
    <!-- end lesson content -->
  </div>
</template>

<style scoped>
.btn-completed {
  @apply bg-[rgba(76,175,80,0.15)] text-[#4caf50] border border-[rgba(76,175,80,0.4)];
}
.btn-completed:hover {
  @apply bg-[rgba(76,175,80,0.25)] border-[rgba(76,175,80,0.6)];
}

.lesson-tabs {
  @apply flex gap-1 border-b-2 border-brand-primary/[0.06];
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateX(40px);
}

/* Sidebar Toggle Button */
.sidebar-toggle-btn {
  @apply fixed z-50 flex items-center gap-1.5 py-2 px-3 rounded-full
    bg-surface-card border border-brand-primary/20
    text-text-secondary text-sm font-medium
    shadow-lg cursor-pointer
    transition-all duration-200
    hover:bg-brand-primary/10 hover:border-brand-primary/40 hover:text-brand-primary
    hover:shadow-xl;
  bottom: calc(24px + var(--player-height, 0px));
  left: 24px;
  backdrop-filter: blur(12px);
}
.sidebar-toggle-btn--open {
  @apply bg-brand-primary/10 text-brand-primary border-brand-primary/40;
}
.sidebar-toggle-label {
  @apply max-sm:hidden;
}

/* Sidebar Drawer */
.sidebar-drawer {
  @apply fixed top-0 left-0 z-50 h-full w-[300px] max-w-[85vw]
    bg-surface-bg border-r border-brand-primary/10
    overflow-y-auto p-5 pt-20
    shadow-2xl;
}

/* Desktop sidebar */
@media (min-width: 768px) {
  .sidebar-drawer {
    @apply top-[64px] h-[calc(100vh-64px)] pt-5 w-[300px]
      shadow-lg;
  }
  .sidebar-toggle-btn {
    bottom: auto;
    top: 80px;
    left: 16px;
  }
}

/* Sidebar transitions */
.sidebar-enter-active,
.sidebar-leave-active {
  transition: transform 0.3s ease;
}
.sidebar-enter-from,
.sidebar-leave-to {
  transform: translateX(-100%);
}

/* Backdrop transitions */
.backdrop-enter-active,
.backdrop-leave-active {
  transition: opacity 0.3s ease;
}
.backdrop-enter-from,
.backdrop-leave-to {
  opacity: 0;
}
</style>
