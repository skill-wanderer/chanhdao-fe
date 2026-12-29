<script setup lang="ts">
import { NuxtLink } from '#components'
import type { LibraryBookMarks } from '~/types/library'
import { libraryBookPath } from '~/types/library'
import type { LibraryWork } from '~/utils/library-shelf'
import { formatListening, formatVolumeCount, volumeUnit } from '~/utils/library-shelf'

/**
 * A work in the list on phones: a small cover, the title and one line about it.
 * A work in several volumes opens in place to show them.
 */
const props = defineProps<{
  work: LibraryWork
  /** Per book slug. */
  marks: Record<string, LibraryBookMarks>
  /** Its volumes are showing. */
  open: boolean
  /** The row is under the name of the first person on its credit line, and leaves that name out. */
  underName?: boolean
}>()

const emit = defineEmits<{ 'update:open': [open: boolean] }>()

const several = computed(() => props.work.books.length > 1)
const book = computed(() => props.work.books[0]!)
const unit = computed(() => volumeUnit(props.work))

/** "Bộ 19 quyển · Cẩn dịch: Vọng Tây Cư Sĩ", "11 chương · Việt dịch: Thích Tuệ Nhuận". */
const details = computed(() => {
  const credits = book.value.author?.split(' · ') ?? []
  return [
    several.value ? formatVolumeCount(props.work) : `${book.value.chapterCount} chương`,
    ...(props.underName ? credits.slice(1) : credits),
  ].filter(Boolean).join(' · ')
})
</script>

<template>
  <component
    :is="several ? 'details' : 'div'"
    :open="several ? open : undefined"
    @toggle="emit('update:open', ($event.target as HTMLDetailsElement).open)"
  >
    <component
      :is="several ? 'summary' : NuxtLink"
      v-bind="several ? {} : { to: libraryBookPath(book.slug), prefetchOn: 'interaction' }"
      class="flex cursor-pointer list-none items-center gap-3 px-4 py-2.5 text-text-primary no-underline transition-colors active:bg-brand-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-accent [&::-webkit-details-marker]:hidden"
    >
      <LibraryWorkCover :work="work" small class="w-10 shrink-0" />
      <span class="min-w-0 flex-1">
        <span class="block font-serif text-[1.05rem] font-bold leading-snug">{{ work.title }}</span>
        <span class="mt-0.5 text-sm leading-snug text-text-secondary" :class="underName ? 'block truncate' : 'line-clamp-2'">{{ details }}</span>
        <span v-if="formatListening(work)" class="mt-1 flex items-center gap-1 text-sm font-semibold leading-snug text-brand-accent">
          <Icon name="mdi:headphones" class="shrink-0 text-base" aria-hidden="true" />
          {{ formatListening(work) }}
        </span>
        <span v-if="several" class="btn my-1.5 !flex h-9 w-fit !gap-1 !py-0 !pl-3.5 !pr-2 !text-sm !transition-shadow" :class="open ? 'btn-outline !border-solid' : 'btn-primary'">
          {{ open ? `Ẩn các ${unit}` : `Chọn ${unit} để đọc` }}
          <Icon name="mdi:chevron-down" class="text-lg transition-transform duration-200" :class="{ 'rotate-180': open }" aria-hidden="true" />
        </span>
        <LibraryBookProgress :work="work" :marks="marks" class="mt-1.5" />
      </span>
    </component>
    <LibraryVolumeList v-if="several" :work="work" :marks="marks" class="border-t border-brand-primary/15 bg-surface-bg" />
  </component>
</template>
