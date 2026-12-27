<script setup lang="ts">
import type { LibraryBookMarks } from '~/types/library'
import type { LibraryWork } from '~/utils/library-shelf'
import { groupLibraryWorks, volumeUnit } from '~/utils/library-shelf'

/**
 * Works, with this reader's progress and which books are saved for offline
 * reading: a list on phones, cover cards on wider screens. Both are in the
 * page, which is built before the screen is known, and CSS shows one. A work
 * in several volumes is one entry that opens to show them.
 */
const props = defineProps<{
  works: LibraryWork[]
  /** On phones, put works under the first person each one credits. */
  byTeacher?: boolean
}>()

const reading = useReadingState()
const offline = useLibraryOffline()

const marks = computed(() => {
  const perBook: Record<string, LibraryBookMarks> = {}
  for (const { slug } of props.works.flatMap(work => work.books)) {
    const progress = reading.loaded.value ? reading.progressFor(slug) : undefined
    perBook[slug] = {
      percent: progress?.percent,
      readAt: progress?.readAt,
      downloaded: offline.supported.value && offline.isDownloaded(slug),
    }
  }
  return perBook
})

const groups = computed(() => (props.byTeacher
  ? groupLibraryWorks(props.works)
  : [{ slug: '', name: '', works: props.works }]))

/** Keys of the works that show their volumes. Outlives the page, so that Back from a volume returns to them. */
const openWorks = useState<string[]>('library-open-works', () => [])

function isOpen(work: LibraryWork): boolean {
  return openWorks.value.includes(work.key)
}

function setOpen(work: LibraryWork, open: boolean): void {
  if (open === isOpen(work)) return
  openWorks.value = open ? [...openWorks.value, work.key] : openWorks.value.filter(key => key !== work.key)
}

function volumesId(work: LibraryWork): string {
  return `cac-quyen-${work.books[0]!.slug}`
}

/** The volumes show below the card's row, which can be off the screen. */
async function setCardOpen(work: LibraryWork, open: boolean): Promise<void> {
  setOpen(work, open)
  if (!open) return
  await nextTick()
  document.getElementById(volumesId(work))?.scrollIntoView({ block: 'nearest' })
}
</script>

<template>
  <div>
    <div class="overflow-hidden rounded-card border border-brand-primary/20 bg-white shadow-card sm:hidden">
      <section v-for="group in groups" :key="group.slug || group.name" class="border-brand-primary/20 [&:not(:first-child)]:border-t">
        <h3 v-if="byTeacher" class="border-b border-brand-primary/20 bg-surface-bg-alt/60 px-4 py-2 font-serif text-[0.95rem] font-bold text-text-primary">
          {{ group.name }}
        </h3>
        <ul class="divide-y divide-brand-primary/15">
          <li v-for="work in group.works" :key="work.key">
            <LibraryBookRow
              :work="work"
              :marks="marks"
              :open="isOpen(work)"
              :under-name="byTeacher"
              @update:open="setOpen(work, $event)"
            />
          </li>
        </ul>
      </section>
    </div>

    <!-- The volumes of a work take a whole row below its card; "dense" lets the next cards fill the row above them. -->
    <ul class="hidden grid-flow-row-dense gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="work in works" :key="work.key" class="contents">
        <LibraryBookCard
          :work="work"
          :marks="marks"
          :open="isOpen(work)"
          :volumes-id="volumesId(work)"
          @update:open="setCardOpen(work, $event)"
        />
        <section
          v-if="work.books.length > 1 && isOpen(work)"
          :id="volumesId(work)"
          :aria-label="`Các ${volumeUnit(work)} của ${work.title}`"
          class="col-span-full scroll-mb-6 scroll-mt-20 rounded-card border border-brand-accent bg-white p-5 shadow-card"
        >
          <p class="mb-3 font-serif text-lg font-bold text-text-primary">
            {{ work.title }}
          </p>
          <LibraryVolumeList :work="work" :marks="marks" />
        </section>
      </li>
    </ul>
  </div>
</template>
