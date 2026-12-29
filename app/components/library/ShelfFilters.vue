<script setup lang="ts">
import type { LibraryCategory } from '~/types/library'
import type { LibrarySortKey, LibraryWork } from '~/utils/library-shelf'
import { EMPTY_LIBRARY_SHELF_FILTER, formatShelfSize, LIBRARY_SORTS } from '~/utils/library-shelf'

/**
 * Top of the Thư viện shelf: its heading, how much it shows, a button for the
 * books that can be listened to, and a "Bộ lọc" button for the category and
 * sort order, which fewer readers need.
 */
const props = defineProps<{
  /** Id for the heading. */
  headingId: string
  categories: (LibraryCategory & { count: number })[]
  /** Works under "Tất cả": those that pass the search and the author filter. */
  allCount: number
  /** What the shelf shows. */
  works: LibraryWork[]
  /** Books on the shelf. */
  total: number
  /** Works to listen to under the rest of the filter. */
  listenCount: number
  /** Some book on the shelf can be listened to. */
  canListen: boolean
  /** Something other than the sort order is set. */
  filtered: boolean
}>()

const emit = defineEmits<{
  /** Clear everything but the sort order. */
  clear: []
}>()

const category = defineModel<string>('category', { required: true })
const listen = defineModel<boolean>('listen', { required: true })
const sort = defineModel<LibrarySortKey>('sort', { required: true })

const open = ref(false)

const status = computed(() => {
  if (!props.works.length) return `Không có cuốn nào phù hợp trong ${props.total} cuốn sách`
  // Named here because the panel that shows which one is picked is mostly closed.
  const picked = props.categories.find(item => item.slug === category.value)
  return `${props.filtered ? 'Tìm thấy ' : ''}${formatShelfSize(props.works)}${picked ? ` thể loại ${picked.name}` : ''}${listen.value ? ' có bản nghe' : ''}`
})

/** Choices made behind the button, so that it can say so while they are out of sight. */
const chosen = computed(() => Number(Boolean(category.value)) + Number(sort.value !== EMPTY_LIBRARY_SHELF_FILTER.sort))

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
</script>

<template>
  <div class="mb-4">
    <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
      <div class="min-w-0">
        <h2 :id="headingId" class="scroll-mt-24 font-serif text-2xl font-bold leading-tight text-text-primary">
          Tủ sách
        </h2>
        <div class="flex flex-wrap items-center gap-x-2">
          <p class="py-1 text-sm text-text-secondary" role="status">
            {{ status }}
          </p>
          <button
            v-if="filtered"
            type="button"
            class="-ml-2 inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-brand-accent transition-colors hover:bg-brand-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:ml-0"
            @click="emit('clear')"
          >
            <Icon name="mdi:close" aria-hidden="true" />
            Xóa bộ lọc
          </button>
        </div>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <button v-if="canListen" type="button" class="shrink-0" :class="chipClass(listen, !listenCount)" :aria-pressed="listen" @click="listen = !listen">
          <Icon name="mdi:headphones" class="text-lg text-brand-accent" aria-hidden="true" />
          Có bản nghe
          <span class="text-xs text-text-muted">{{ listenCount }}<span class="sr-only"> đầu sách</span></span>
        </button>
        <button type="button" class="shrink-0" :class="chipClass(open || chosen > 0)" :aria-expanded="open" aria-controls="shelf-filters" @click="open = !open">
          <Icon name="mdi:tune-variant" class="text-lg" aria-hidden="true" />
          Bộ lọc
          <span v-if="chosen" class="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-accent px-1 text-xs font-bold text-white">
            {{ chosen }}<span class="sr-only"> đang dùng</span>
          </span>
        </button>
      </div>
    </div>

    <div v-show="open" id="shelf-filters" class="mt-3 grid gap-4 rounded-card border border-brand-primary/20 bg-white p-4 shadow-card">
      <div v-if="categories.length" class="flex flex-wrap items-center gap-2" role="group" aria-labelledby="shelf-categories">
        <span id="shelf-categories" class="w-full text-sm font-semibold text-text-primary">Thể loại</span>
        <button type="button" :class="chipClass(!category)" :aria-pressed="!category" @click="category = ''">
          Tất cả
          <span class="text-xs text-text-muted">{{ allCount }}<span class="sr-only"> đầu sách</span></span>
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
          <span class="text-xs text-text-muted">{{ item.count }}<span class="sr-only"> đầu sách</span></span>
        </button>
      </div>

      <div class="sm:max-w-xs">
        <label for="shelf-sort" class="mb-1.5 block text-sm font-semibold text-text-primary">Sắp xếp</label>
        <div class="relative">
          <select
            id="shelf-sort"
            v-model="sort"
            class="h-11 w-full cursor-pointer appearance-none truncate rounded-pill border border-brand-primary/25 bg-white pl-5 pr-11 text-base text-text-primary outline-none transition-colors duration-200 hover:border-brand-primary/50 focus:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/30"
          >
            <option v-for="option in LIBRARY_SORTS" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
          <Icon name="mdi:chevron-down" class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xl text-text-muted" aria-hidden="true" />
        </div>
      </div>
    </div>
  </div>
</template>
