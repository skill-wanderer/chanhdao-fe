<script setup lang="ts">
import type { BookSearchResult } from '~/composables/useBookSearch'

/** Search the whole book; a result opens its place in the text. */
const props = defineProps<{
  bookSlug: string
  query: string
  /** Chapter being read, marked in the list. */
  current: string
}>()

const emit = defineEmits<{
  'update:query': [query: string]
  'open': [result: BookSearchResult, query: string]
}>()

const input = ref<HTMLInputElement | null>(null)
const { groups, total, status, search } = useBookSearch(props.bookSlug)
const searchSoon = useDebounceFn(() => search(props.query), 220)

watch(() => props.query, () => { searchSoon() })

function focus() {
  input.value?.focus()
  input.value?.select()
}

onMounted(() => {
  if (props.query) search(props.query)
  focus()
})

defineExpose({ focus })
</script>

<template>
  <div class="lib-search">
    <form class="lib-search__form" role="search" @submit.prevent="search(query)">
      <Icon name="mdi:magnify" class="lib-search__icon" aria-hidden="true" />
      <input
        ref="input"
        :value="query"
        type="search"
        class="lib-search__input"
        placeholder="Tìm trong sách"
        aria-label="Tìm trong sách"
        autocomplete="off"
        spellcheck="false"
        @input="emit('update:query', ($event.target as HTMLInputElement).value)"
      >
    </form>

    <p class="lib-search__status" role="status">
      <template v-if="status === 'loading'">
        Đang tìm…
      </template>
      <template v-else-if="status === 'error'">
        Chưa tải được nội dung để tìm. Hãy kiểm tra mạng rồi thử lại.
      </template>
      <template v-else-if="status === 'done' && !total">
        Không thấy “{{ query }}” trong sách này.
      </template>
      <template v-else-if="status === 'done'">
        {{ total }} chỗ trong {{ groups.length }} chương
      </template>
      <template v-else>
        Gõ có dấu hay không dấu đều được.
      </template>
    </p>

    <section v-for="group in groups" :key="group.chapterSlug" class="lib-search__group" :class="{ 'is-current': group.chapterSlug === current }">
      <h3 class="lib-search__chapter">
        {{ group.chapterTitle }} <span>{{ group.total }}</span>
      </h3>
      <ul class="lib-search__list">
        <li v-for="result in group.results" :key="result.nth">
          <button type="button" class="lib-search__result" @click="emit('open', result, query)">
            {{ result.before }}<mark>{{ result.match }}</mark>{{ result.after }}
          </button>
        </li>
      </ul>
      <p v-if="group.total > group.results.length" class="lib-search__more">
        và {{ group.total - group.results.length }} chỗ nữa trong chương này
      </p>
    </section>
  </div>
</template>

<style scoped>
.lib-search__form {
  position: sticky;
  top: 4.35rem;
  z-index: 3;
  margin: -0.9rem 0 0;
  padding: 0.9rem 0 0.5rem;
  background: var(--r-panel-bg, var(--r-surface, #fff));
}

.lib-search__icon {
  position: absolute;
  top: 50%;
  left: 0.8rem;
  font-size: 1.15rem;
  color: var(--r-muted, #6E675C);
  transform: translateY(-50%);
}

.lib-search__input {
  width: 100%;
  height: 2.75rem;
  padding: 0 0.75rem 0 2.4rem;
  border: 1px solid var(--r-border, #E5E1D8);
  border-radius: 10px;
  background: var(--r-bg, #fff);
  color: inherit;
  font: inherit;
  font-size: 1rem;
}

.lib-search__input:focus-visible {
  border-color: var(--r-accent, #8A6309);
  outline: 2px solid var(--r-accent-soft, rgba(212, 175, 55, 0.3));
}

.lib-search__status,
.lib-search__more {
  margin: 0.75rem 0.25rem;
  font-size: 0.82rem;
  color: var(--r-muted, #6E675C);
}

.lib-search__group {
  margin-top: 1rem;
}

.lib-search__chapter {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  margin: 0 0 0.25rem;
  padding: 0 0.25rem;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  line-height: 1.45;
  color: var(--r-text, #1C1A17);
}

.is-current .lib-search__chapter {
  color: var(--r-accent, #8A6309);
}

.lib-search__chapter span {
  font-weight: 500;
  color: var(--r-muted, #6E675C);
}

.lib-search__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.lib-search__result {
  display: block;
  width: 100%;
  padding: 0.55rem 0.5rem;
  border: 0;
  border-top: 1px solid var(--r-border, #E5E1D8);
  background: none;
  color: var(--r-text-soft, #4A453D);
  font-family: 'Lora', Georgia, serif;
  font-size: 0.9rem;
  line-height: 1.55;
  text-align: left;
  cursor: pointer;
}

.lib-search__result:hover,
.lib-search__result:focus-visible {
  background: var(--r-accent-soft, rgba(212, 175, 55, 0.15));
}

.lib-search__result mark {
  border-radius: 2px;
  background: var(--r-hl-search, #FFD36B);
  color: #1C1A17;
}
</style>
