<script setup lang="ts">
import type { LibraryBookMarks } from '~/types/library'
import type { LibraryWork } from '~/utils/library-shelf'
import { lastReadBook, volumeUnit } from '~/utils/library-shelf'

/**
 * How far this reader is in a work, and whether it is saved on their device;
 * nothing when neither. Of several volumes: the one they read last, and how
 * many are saved.
 */
const props = defineProps<{
  work: LibraryWork
  /** Per book slug. */
  marks: Record<string, LibraryBookMarks>
}>()

const several = computed(() => props.work.books.length > 1)
const last = computed(() => lastReadBook(props.work, props.marks))
const percent = computed(() => (last.value ? props.marks[last.value.slug]?.percent : undefined))
const label = computed(() => `${several.value && last.value?.volume ? `${last.value.volume} · ` : ''}Đã đọc ${percent.value}%`)
const downloaded = computed(() => props.work.books.filter(book => props.marks[book.slug]?.downloaded).length)
</script>

<template>
  <div v-if="percent !== undefined || downloaded">
    <div v-if="percent !== undefined" class="progress-bar !h-1.5" role="progressbar" :aria-valuenow="percent" aria-valuemin="0" aria-valuemax="100" :aria-label="label">
      <div class="progress-bar-fill" :style="{ width: `${Math.max(percent, 2)}%` }" />
    </div>
    <p class="mt-1 flex flex-wrap gap-x-3 text-xs font-semibold">
      <span v-if="percent !== undefined" class="text-brand-accent">{{ label }}</span>
      <span v-if="downloaded" class="inline-flex items-center gap-1 text-semantic-success">
        <Icon name="mdi:check-circle" aria-hidden="true" />
        Đã tải {{ several ? `${downloaded} ${volumeUnit(work)}` : 'offline' }}
      </span>
    </p>
  </div>
</template>
