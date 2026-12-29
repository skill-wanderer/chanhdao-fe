<script setup lang="ts">
import type { LibraryWork } from '~/utils/library-shelf'
import { volumeUnit } from '~/utils/library-shelf'

/**
 * The cover of a work. With several volumes, the next two are fanned out
 * behind the first, so that it looks like more than one book. They spread a
 * little more when the "group" around the cover is hovered.
 */
const props = defineProps<{
  work: LibraryWork
  /** A thumbnail next to the title, as in the list on phones: only the pictures. */
  small?: boolean
}>()

const book = computed(() => props.work.books[0]!)
const behind = computed(() => props.work.books.slice(1, 3))
const label = computed(() => (behind.value.length ? `Bộ ${props.work.total} ${volumeUnit(props.work)}` : book.value.volume))

const canListen = computed(() => props.work.books.some(volume => volume.listenMinutes))

/** Right, then left. The thumbnail has little room beside it. */
const fan = computed(() => (props.small
  ? ['translate-x-[4%] rotate-[6deg]', '-translate-x-[4%] -rotate-[6deg]']
  : [
      'translate-x-[9%] rotate-[8deg] group-hover:translate-x-[12%] group-hover:rotate-[11deg]',
      '-translate-x-[9%] -rotate-[8deg] group-hover:-translate-x-[12%] group-hover:-rotate-[11deg]',
    ]))
</script>

<template>
  <div class="relative">
    <!-- Mostly hidden, so the small copies of these covers will do. -->
    <div
      v-for="(volume, index) in behind"
      :key="volume.slug"
      class="absolute inset-0 origin-bottom scale-95 transition-transform duration-300 ease-out"
      :class="fan[index]"
      aria-hidden="true"
    >
      <LibraryBookCover :title="work.title" :cover="volume.thumb ?? volume.cover" small :class="{ '!rounded-[10px]': !small }" />
    </div>
    <!-- The white edge keeps dark covers apart. -->
    <LibraryBookCover
      :title="work.title"
      :cover="small ? book.thumb ?? book.cover : book.cover"
      :volume="small ? undefined : label"
      :small="small"
      :class="behind.length && ['!ring-white', small ? '!ring-1' : '!ring-2']"
    />
    <LibraryListenBadge v-if="canListen" :small="small" />
  </div>
</template>
