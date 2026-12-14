<script setup lang="ts">
import type { ReadingBookmark } from '~/composables/useReadingState'
import { libraryChapterPath } from '~/types/library'

/** Saved places in a book. Opening one jumps to the exact spot. */
defineProps<{
  bookmarks: ReadingBookmark[]
  /** Show which book each bookmark belongs to (library page). */
  bookTitles?: Record<string, string>
}>()

const emit = defineEmits<{ navigate: [] }>()
const { removeBookmark } = useReadingState()

function linkTo(bookmark: ReadingBookmark) {
  return {
    path: libraryChapterPath(bookmark.bookSlug, bookmark.chapterSlug),
    query: { pos: bookmark.position.toFixed(6) },
  }
}
</script>

<template>
  <p v-if="!bookmarks.length" class="lib-marks__empty">
    Chưa có dấu trang. Khi đọc, nhấn
    <Icon name="mdi:bookmark-outline" aria-hidden="true" />
    trên thanh công cụ để đánh dấu chỗ đang đọc.
  </p>
  <ul v-else class="lib-marks">
    <li v-for="bookmark in bookmarks" :key="bookmark.id" class="lib-marks__item">
      <NuxtLink :to="linkTo(bookmark)" class="lib-marks__link" @click="emit('navigate')">
        <span v-if="bookTitles?.[bookmark.bookSlug]" class="lib-marks__book">{{ bookTitles[bookmark.bookSlug] }}</span>
        <span class="lib-marks__chapter">{{ bookmark.chapterTitle || bookmark.chapterSlug }}</span>
        <span v-if="bookmark.excerpt" class="lib-marks__excerpt">“{{ bookmark.excerpt }}”</span>
        <span class="lib-marks__date">{{ formatRelativeDate(bookmark.createdAt) }}</span>
      </NuxtLink>
      <button
        type="button"
        class="lib-marks__remove"
        :aria-label="`Xóa dấu trang ${bookmark.chapterTitle || ''}`"
        @click="removeBookmark(bookmark.id)"
      >
        <Icon name="mdi:trash-can-outline" aria-hidden="true" />
      </button>
    </li>
  </ul>
</template>

<style scoped>
.lib-marks {
  margin: 0;
  padding: 0;
  list-style: none;
}

.lib-marks__item {
  display: flex;
  align-items: flex-start;
  gap: 0.25rem;
  border-bottom: 1px solid var(--r-border, rgba(184, 134, 11, 0.18));
}

.lib-marks__link {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
  padding: 0.75rem 0.25rem;
  color: var(--r-text, #3E2F1B);
  text-decoration: none;
}

.lib-marks__link:hover .lib-marks__chapter,
.lib-marks__link:focus-visible .lib-marks__chapter {
  color: var(--r-accent, #B8860B);
}

.lib-marks__book {
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--r-accent, #B8860B);
}

.lib-marks__chapter {
  font-weight: 600;
  font-size: 0.95rem;
  line-height: 1.4;
}

.lib-marks__excerpt {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-family: 'Lora', Georgia, serif;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--r-text-soft, #6B5B3E);
}

.lib-marks__date {
  font-size: 0.75rem;
  color: var(--r-muted, #8B7B5E);
}

.lib-marks__remove {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  margin-top: 0.4rem;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--r-muted, #8B7B5E);
  font-size: 1.15rem;
  cursor: pointer;
}

.lib-marks__remove:hover,
.lib-marks__remove:focus-visible {
  background: rgba(244, 67, 54, 0.1);
  color: #c62828;
}

.lib-marks__empty {
  margin: 0;
  font-size: 0.9rem;
  line-height: 1.6;
  color: var(--r-text-soft, #6B5B3E);
}
</style>
