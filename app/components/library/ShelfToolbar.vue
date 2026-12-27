<script setup lang="ts">
import type { LibraryShelfAuthor } from '~/utils/library-shelf'

/**
 * The two main ways to find a book in the Thư viện: typing its title or a
 * name, and picking who wrote or translated it.
 */
defineProps<{ authors: LibraryShelfAuthor[] }>()

const emit = defineEmits<{
  /** The reader is done typing (Enter, or the search box lost focus). */
  commit: []
}>()

const query = defineModel<string>('query', { required: true })
const author = defineModel<string>('author', { required: true })

const input = ref<HTMLInputElement | null>(null)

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

const fieldClass = 'h-12 w-full rounded-pill border border-brand-primary/40 bg-white text-base text-text-primary outline-none transition-colors duration-200 hover:border-brand-primary/70 focus:border-brand-primary focus-visible:ring-2 focus-visible:ring-brand-primary/30'
</script>

<template>
  <!-- 23rem fits the longest name today; a longer one is cut short with an ellipsis. -->
  <div class="grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,23rem)]">
    <form role="search" class="relative min-w-0" @submit.prevent="onSubmit">
      <label for="shelf-search" class="sr-only">Tìm sách theo tên kinh sách hoặc tác giả</label>
      <Icon name="mdi:magnify" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-xl text-text-muted" aria-hidden="true" />
      <input
        id="shelf-search"
        ref="input"
        v-model="query"
        type="search"
        enterkeyhint="search"
        autocomplete="off"
        spellcheck="false"
        placeholder="Tên kinh sách hoặc tác giả…"
        :class="[fieldClass, query ? 'pr-12' : 'pr-4', 'pl-11 placeholder:text-text-muted [&::-webkit-search-cancel-button]:appearance-none']"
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
    </form>

    <div class="relative min-w-0">
      <label for="shelf-author" class="sr-only">Tác giả, dịch giả</label>
      <select id="shelf-author" v-model="author" :class="[fieldClass, 'cursor-pointer appearance-none truncate pl-5 pr-11']">
        <option value="">
          Tất cả tác giả, dịch giả
        </option>
        <option v-for="person in authors" :key="person.slug" :value="person.slug">
          {{ person.name }} ({{ person.count }})
        </option>
      </select>
      <Icon name="mdi:chevron-down" class="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xl text-text-muted" aria-hidden="true" />
    </div>
  </div>
</template>
