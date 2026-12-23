<script setup lang="ts">
import type { LibraryCategory } from '~/types/library'
import type { LibraryShelfAuthor, LibrarySortKey } from '~/utils/library-shelf'
import { LIBRARY_SORTS } from '~/utils/library-shelf'

/** Search, category, author, translator and sort controls of the Thư viện shelf. */
const props = defineProps<{
  categories: (LibraryCategory & { count: number })[]
  authors: LibraryShelfAuthor[]
  translators: LibraryShelfAuthor[]
  /** Books under "Tất cả": those that pass the search and the author and translator filters. */
  allCount: number
  /** Books the shelf shows. */
  shown: number
  /** Books on the shelf. */
  total: number
  /** A search, category, author or translator is set. */
  filtered: boolean
}>()

const emit = defineEmits<{
  /** Clear the search, category, author and translator. */
  clear: []
  /** The reader is done typing (Enter, or the search box lost focus). */
  commit: []
}>()

const query = defineModel<string>('query', { required: true })
const category = defineModel<string>('category', { required: true })
const author = defineModel<string>('author', { required: true })
const translator = defineModel<string>('translator', { required: true })
const sort = defineModel<LibrarySortKey>('sort', { required: true })

const input = ref<HTMLInputElement | null>(null)

const status = computed(() => {
  if (!props.filtered) return `${props.total} cuốn sách`
  return props.shown
    ? `Tìm thấy ${props.shown} trong số ${props.total} cuốn sách`
    : `Không có cuốn nào phù hợp trong ${props.total} cuốn sách`
})

function clearQuery(): void {
  query.value = ''
  input.value?.focus()
}

function onEscape(event: KeyboardEvent): void {
  if (!query.value) return
  event.preventDefault()
  query.value = ''
}

/** Enter: hide the phone keyboard so the results show; blurring also commits the search. */
function onSubmit(): void {
  if (input.value && document.activeElement === input.value) input.value.blur()
  else emit('commit')
}

function toggleCategory(slug: string): void {
  category.value = category.value === slug ? '' : slug
}

function chipClass(pressed: boolean, empty = false) {
  return [
    'inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent',
    pressed
      ? 'border-brand-accent bg-brand-primary/15 font-semibold text-text-primary'
      : 'border-brand-primary/25 bg-white font-medium text-text-secondary hover:border-brand-primary hover:text-text-primary',
    empty && !pressed ? 'opacity-60' : '',
  ]
}

const fieldClass = 'h-12 w-full rounded-pill border border-brand-primary/25 bg-white text-base text-text-primary outline-none transition-colors duration-200 hover:border-brand-primary/50 focus:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/30'
</script>

<template>
  <div class="mb-6">
    <!-- Phones: one control a row, so the chosen name reads in full. Small tablets: the search, then
         author and translator side by side, then sort. Tablets and laptops: the search, then the
         three selects in a row. Wide screens: one row. A name too long for its select is cut short
         with an ellipsis. -->
    <div
      class="grid items-end gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,13rem)] xl:grid-cols-[minmax(0,1fr)_minmax(0,20rem)_minmax(0,16rem)_minmax(0,12rem)]"
    >
      <form role="search" class="min-w-0 sm:col-span-2 md:col-span-3 xl:col-span-1" @submit.prevent="onSubmit">
        <label for="shelf-search" class="mb-1.5 block text-sm font-semibold text-text-primary">Tìm sách</label>
        <div class="relative">
          <Icon name="mdi:magnify" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl text-text-light" aria-hidden="true" />
          <input
            id="shelf-search"
            ref="input"
            v-model="query"
            type="search"
            enterkeyhint="search"
            autocomplete="off"
            spellcheck="false"
            placeholder="Tên sách, tác giả, chủ đề…"
            :class="[fieldClass, 'pl-11 pr-12 placeholder:text-text-light [&::-webkit-search-cancel-button]:appearance-none']"
            @keydown.esc="onEscape"
            @blur="emit('commit')"
          >
          <button
            v-if="query"
            type="button"
            class="absolute right-1 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-brand-primary/10 hover:text-text-primary"
            aria-label="Xóa từ khóa"
            @click="clearQuery"
          >
            <Icon name="mdi:close" aria-hidden="true" />
          </button>
        </div>
      </form>

      <div class="min-w-0">
        <label for="shelf-author" class="mb-1.5 block text-sm font-semibold text-text-primary">Tác giả</label>
        <div class="relative">
          <select id="shelf-author" v-model="author" :class="[fieldClass, 'cursor-pointer appearance-none truncate pl-5 pr-11']">
            <option value="">
              Tất cả tác giả
            </option>
            <option v-for="person in authors" :key="person.slug" :value="person.slug">
              {{ person.name }} ({{ person.count }})
            </option>
          </select>
          <Icon name="mdi:chevron-down" class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xl text-text-muted" aria-hidden="true" />
        </div>
      </div>

      <div class="min-w-0">
        <label for="shelf-translator" class="mb-1.5 block text-sm font-semibold text-text-primary">Dịch giả</label>
        <div class="relative">
          <select id="shelf-translator" v-model="translator" :class="[fieldClass, 'cursor-pointer appearance-none truncate pl-5 pr-11']">
            <option value="">
              Tất cả dịch giả
            </option>
            <option v-for="person in translators" :key="person.slug" :value="person.slug">
              {{ person.name }} ({{ person.count }})
            </option>
          </select>
          <Icon name="mdi:chevron-down" class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xl text-text-muted" aria-hidden="true" />
        </div>
      </div>

      <div class="min-w-0 sm:col-span-2 md:col-span-1">
        <label for="shelf-sort" class="mb-1.5 block text-sm font-semibold text-text-primary">Sắp xếp</label>
        <div class="relative">
          <select id="shelf-sort" v-model="sort" :class="[fieldClass, 'cursor-pointer appearance-none truncate pl-5 pr-11']">
            <option v-for="option in LIBRARY_SORTS" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
          <Icon name="mdi:chevron-down" class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xl text-text-muted" aria-hidden="true" />
        </div>
      </div>
    </div>

    <div v-if="categories.length" class="mt-4 flex flex-wrap items-center gap-2" role="group" aria-labelledby="shelf-categories">
      <span id="shelf-categories" class="mr-1 text-sm font-semibold text-text-primary">Thể loại</span>
      <button type="button" :class="chipClass(!category)" :aria-pressed="!category" @click="category = ''">
        Tất cả
        <span class="text-xs text-text-muted">{{ allCount }}<span class="sr-only"> cuốn</span></span>
      </button>
      <button
        v-for="item in categories"
        :key="item.slug"
        type="button"
        :class="chipClass(category === item.slug, !item.count)"
        :aria-pressed="category === item.slug"
        :title="item.description"
        @click="toggleCategory(item.slug)"
      >
        {{ item.name }}
        <span class="text-xs text-text-muted">{{ item.count }}<span class="sr-only"> cuốn</span></span>
      </button>
    </div>

    <div class="mt-3 flex min-h-10 flex-wrap items-center justify-between gap-x-4 gap-y-1">
      <p class="text-sm text-text-muted" role="status">
        {{ status }}
      </p>
      <button
        v-if="filtered"
        type="button"
        class="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-brand-accent transition-colors hover:bg-brand-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent"
        @click="emit('clear')"
      >
        <Icon name="mdi:filter-remove-outline" aria-hidden="true" />
        Xóa bộ lọc
      </button>
    </div>
  </div>
</template>
