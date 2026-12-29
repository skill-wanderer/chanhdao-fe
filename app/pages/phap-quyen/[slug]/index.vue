<script setup lang="ts">
import type { Module } from '~/types/course'
import { getAllLessons, isPublishedLesson, isStandaloneSectionHeaderLesson } from '~/types/course'
import { isLibraryCourse } from '~/data/library'
import { libraryBookPath } from '~/types/library'

const route = useRoute()
// Courses with a custom path (e.g. /ban-do-tu-phat) pass their slug via route meta.
const slug = (route.params.slug ?? route.meta.courseSlug) as string

const { getCourseBySlug, formatDuration, getCourseDuration, getModuleDuration } = useCourses()
const course = getCourseBySlug(slug)

if (!course) {
  throw createError({ statusCode: 404, statusMessage: 'Không tìm thấy pháp tập' })
}

useCourseSeo({
  title: course.title,
  description: course.description,
  slug: course.slug,
  thumbnail: course.thumbnail,
  tags: course.tags,
  difficulty: course.difficulty,
  datePublished: course.createdAt,
  dateModified: course.updatedAt,
  author: course.author ? { name: course.author.name, url: course.author.websiteUrl } : undefined,
})

const config = useRuntimeConfig()
const siteUrl = ((config.public.siteUrl as string) || 'https://chanhdao.vn').replace(/\/+$/, '')

const allLessons = computed(() => getAllLessons(course))
const availableLessons = computed(() => allLessons.value.filter(isPublishedLesson))

// Finished lessons, also those read or listened to in Thư viện. Known in the browser only.
const reading = useReadingState()
const isMounted = useMounted()
const completedLessons = computed(() => isMounted.value && reading.loaded.value ? reading.completedChapters(slug) : [])
onMounted(() => { reading.loadCompletions(slug) })

const completedCount = computed(() =>
  availableLessons.value.filter(l => completedLessons.value.includes(l.slug)).length
)
const progressPercent = computed(() =>
  availableLessons.value.length
    ? Math.round((completedCount.value / availableLessons.value.length) * 100)
    : 0
)

const difficultyClass = computed(() => {
  switch (course.difficulty) {
    case 'beginner': return 'badge-beginner'
    case 'intermediate': return 'badge-intermediate'
    case 'advanced': return 'badge-advanced'
    default: return 'badge-beginner'
  }
})

const difficultyLabel = computed(() => {
  switch (course.difficulty) {
    case 'beginner': return 'Cơ bản'
    case 'intermediate': return 'Trung cấp'
    case 'advanced': return 'Nâng cao'
    default: return course.difficulty
  }
})

const totalDuration = computed(() => getCourseDuration(course))
const authorBioParagraphs = computed(() =>
  (course.author?.bio ?? '')
    .split(/\n\s*\n/)
    .map(paragraph => paragraph.trim())
    .filter(Boolean)
)

const getVisibleModuleLessonCount = (module: Module) =>
  module.lessons.filter(lesson => !isStandaloneSectionHeaderLesson(lesson)).length

useSchemaOrg([{
  '@type': 'ItemList',
  name: `Danh sách bài học trong pháp tập ${course.title}`,
  itemListElement: availableLessons.value.map((lesson, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: lesson.title,
    url: `${siteUrl}${getLessonPath(course.slug, lesson.slug)}`,
  })),
}])
</script>

<template>
  <div>
    <!-- Breadcrumb -->
    <div class="section" style="padding-bottom: 0;">
      <BreadcrumbNav :items="[
        { label: 'Trang chủ', to: '/' },
        { label: 'Pháp tập', to: '/phap-quyen' },
        { label: course.title },
      ]" />
    </div>

    <!-- Course Header -->
    <section class="px-5 pt-10 pb-[60px] max-md:px-4 max-md:pt-6 max-md:pb-10 max-sm:px-3 max-sm:pb-8">
      <div class="max-w-content mx-auto grid grid-cols-[1fr_340px] gap-12 items-start max-[900px]:grid-cols-1 max-[900px]:gap-6">
        <div>
          <div class="flex gap-2 mb-4">
            <span :class="['badge', difficultyClass]">{{ difficultyLabel }}</span>
            <span class="badge badge-free">Miễn phí</span>
          </div>

          <h1 class="gradient-text text-[clamp(1.8rem,4vw,2.8rem)] font-black font-serif leading-[1.15] mb-4">{{ course.title }}</h1>
          <p class="text-text-secondary text-[1.05rem] leading-[1.8] mb-5" style="white-space: pre-line;">{{ course.description }}</p>

          <div class="flex gap-5 flex-wrap mb-4 max-sm:gap-3">
            <span class="flex items-center gap-1.5 text-sm text-text-muted max-sm:text-[0.82rem]">
              <Icon name="mdi:play-circle-outline" /> {{ course.lessonCount }} bài học
            </span>
            <span v-if="totalDuration" class="flex items-center gap-1.5 text-sm text-text-muted max-sm:text-[0.82rem]">
              <Icon name="mdi:clock-outline" /> {{ formatDuration(totalDuration) }}
            </span>
            <span class="flex items-center gap-1.5 text-sm text-text-muted max-sm:text-[0.82rem]">
              <Icon name="mdi:account-outline" /> {{ course.instructor || 'Ban biên soạn' }}
            </span>
          </div>

          <div class="flex gap-2 flex-wrap">
            <span v-for="tag in course.tags" :key="tag" class="py-1 px-3 rounded-full text-[0.78rem] bg-brand-primary/10 text-brand-accent border border-brand-primary/15">
              {{ tag }}
            </span>
          </div>

          <template v-if="availableLessons.length">
            <div class="mt-6 flex flex-wrap items-center gap-3">
              <NuxtLink
                :to="getLessonPath(course.slug, availableLessons[0]!.slug)"
                class="btn btn-primary"
              >
                <Icon name="mdi:play" /> Bắt đầu học
              </NuxtLink>
            </div>

            <!-- The same text as a book in Thư viện -->
            <NuxtLink
              v-if="isLibraryCourse(course.slug)"
              :to="libraryBookPath(course.slug)"
              prefetch-on="interaction"
              class="group mt-5 flex max-w-2xl items-start gap-4 rounded-card border border-brand-primary/25 bg-gradient-to-r from-[#FFFDF5] to-[#F9EDCB] p-4 text-text-primary no-underline shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/50 hover:text-text-primary hover:shadow-brand sm:items-center sm:p-5"
            >
              <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-primary/15 text-brand-accent">
                <Icon name="mdi:book-open-page-variant" class="text-2xl" aria-hidden="true" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block font-serif text-lg font-bold leading-snug">Đọc dạng sách trong Thư viện</span>
                <span class="mt-1 block text-sm leading-relaxed text-text-secondary">
                  Lật trang như sách giấy, tô sáng và ghi chú, tải về đọc khi không có mạng. Chỗ đang đọc được lưu lại để lần sau đọc tiếp.
                </span>
              </span>
              <Icon name="mdi:arrow-right" class="mt-1 shrink-0 text-xl text-brand-accent transition-transform duration-300 group-hover:translate-x-0.5 sm:mt-0" aria-hidden="true" />
            </NuxtLink>
          </template>

          <div v-else class="mt-6 rounded-xl border border-dashed border-brand-primary/20 bg-brand-primary/5 py-3 px-4 text-sm text-text-secondary">
            Nội dung bài học đang được cập nhật. Cấu trúc pháp tập đã sẵn sàng và bài học sẽ mở dần.
          </div>
        </div>

        <!-- Progress Card (sidebar) -->
        <div class="sticky top-[100px] max-[900px]:static">
          <div class="glass-card p-6">
            <h3 class="text-lg font-bold mb-4">Tiến độ của bạn</h3>
            <div class="progress-bar mb-2">
              <div class="progress-bar-fill" :style="{ width: `${progressPercent}%` }" />
            </div>
            <p class="text-sm text-text-secondary mb-4">
              Đã hoàn thành {{ completedCount }} / {{ availableLessons.length }} bài học đang mở
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Author Bio -->
    <section v-if="course.author" class="section" style="padding-bottom: 0;">
      <div class="glass-card flex gap-5 p-6 items-start max-sm:flex-col max-sm:items-center max-sm:text-center">
        <img
          :src="course.author.avatarUrl"
          :alt="`${course.author.name} — Tác giả pháp tập`"
          class="w-20 h-20 rounded-full object-cover border-2 border-brand-primary/30 shrink-0"
          width="80"
          height="80"
          loading="lazy"
        />
        <div class="flex-1">
          <h2 class="text-[1.1rem] font-bold font-serif text-text-primary mb-1">Thông tin tác giả</h2>
          <p class="text-sm text-brand-accent mb-2 font-semibold">{{ course.author.name }} · {{ course.author.title }}</p>
          <div class="mb-3 space-y-3 text-sm text-text-secondary leading-relaxed text-left max-sm:text-center">
            <p v-for="(paragraph, index) in authorBioParagraphs" :key="`${course.author.name}-${index}`">
              {{ paragraph }}
            </p>
          </div>
          <div class="flex gap-4 max-sm:justify-center">
            <a v-if="course.author.linkedinUrl" :href="course.author.linkedinUrl" target="_blank" rel="noopener" class="flex items-center gap-1 text-[0.85rem] text-text-muted transition-colors duration-300 hover:text-brand-accent">
              <Icon name="mdi:linkedin" /> LinkedIn
            </a>
            <a v-if="course.author.websiteUrl" :href="course.author.websiteUrl" target="_blank" rel="noopener" class="flex items-center gap-1 text-[0.85rem] text-text-muted transition-colors duration-300 hover:text-brand-accent">
              <Icon name="mdi:web" /> Website
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Last Updated -->
    <section class="section" style="padding-top: 12px; padding-bottom: 0;">
      <div class="flex gap-5 flex-wrap">
        <span class="flex items-center gap-1.5 text-[0.85rem] text-text-light">
          <Icon name="mdi:calendar-outline" /> Đăng: {{ new Date(course.createdAt).toLocaleDateString('vi-VN', { year: 'numeric', month: 'long', day: 'numeric' }) }}
        </span>
        <span v-if="course.updatedAt !== course.createdAt" class="flex items-center gap-1.5 text-[0.85rem] text-text-light">
          <Icon name="mdi:update" /> Cập nhật: {{ new Date(course.updatedAt).toLocaleDateString('vi-VN', { year: 'numeric', month: 'long', day: 'numeric' }) }}
        </span>
      </div>
    </section>

    <!-- Lessons List -->
    <section class="section">
      <h2 class="text-2xl font-bold mb-6">Nội dung pháp tập</h2>

      <div v-for="mod in course.modules" :key="mod.id" class="mb-8 last:mb-0">
        <div class="flex items-center gap-3 mb-4 p-3 px-4 rounded-xl bg-brand-primary/[0.06] border border-brand-primary/[0.12]">
          <Icon name="mdi:book-open-variant" class="text-[1.4rem] text-brand-accent" />
          <div>
            <h3 class="text-[1.1rem] font-bold font-serif text-text-primary">{{ mod.title }}</h3>
            <span class="text-[0.8rem] text-text-muted">
              {{ getVisibleModuleLessonCount(mod) }} bài học
              <template v-if="getModuleDuration(mod)">
                · {{ formatDuration(getModuleDuration(mod)) }}
              </template>
            </span>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <LessonItem
            v-for="lesson in mod.lessons"
            :key="lesson.id"
            :lesson="lesson"
            :course-slug="course.slug"
            :index="allLessons.indexOf(lesson)"
            :completed="completedLessons.includes(lesson.slug)"
          />
        </div>
      </div>
    </section>
  </div>
</template>


