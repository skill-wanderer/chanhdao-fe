<script setup lang="ts">
import type { LibraryBook } from '~/types/library'
import { libraryChapterPath } from '~/types/library'

/**
 * Table of contents of a book, on the book page and in the reader. In the
 * reader it also lists the headings of the chapter being read, and tells the
 * reader what to open instead of following links.
 */
const props = defineProps<{
  book: LibraryBook
  /** Chapter being read, highlighted in the list. */
  current?: string
  /** Headings of the current chapter, with where they are in its text. */
  headings?: { title: string, level: number, offset: number }[]
  /** Heading being read: index in `headings`. */
  currentHeading?: number
  /** Slugs of the finished chapters. */
  completed?: string[]
  /** Chapter being read aloud. */
  playing?: string
  inReader?: boolean
}>()

const emit = defineEmits<{ open: [chapter: string], heading: [offset: number] }>()
const list = ref<HTMLElement | null>(null)

function onChapter(event: MouseEvent, slug: string) {
  // Let the browser handle "open in a new tab" and the like.
  if (!props.inReader || event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return
  event.preventDefault()
  emit('open', slug)
}

/** Scrolls the panel, never the page, and only if the chapter is out of sight. */
function revealCurrent() {
  const item = list.value?.querySelector('[aria-current="page"]')?.getBoundingClientRect()
  const panel = list.value?.closest<HTMLElement>('[data-panel-scroll]')
  if (!item || !panel) return
  const box = panel.getBoundingClientRect()
  if (item.top >= box.top && item.bottom <= box.bottom) return
  panel.scrollTop += item.top - box.top - panel.clientHeight / 3
}

onMounted(() => { if (props.inReader) revealCurrent() })
watch(() => props.current, () => { if (props.inReader) nextTick(revealCurrent) })
</script>

<template>
  <nav ref="list" class="lib-toc" aria-label="Mục lục">
    <section v-for="(part, partIndex) in book.parts" :key="partIndex" class="lib-toc__part">
      <h3 class="lib-toc__part-title">
        {{ part.title }}
      </h3>
      <ol class="lib-toc__list">
        <template v-for="(entry, entryIndex) in part.entries" :key="entryIndex">
          <li v-if="entry.type === 'heading'" class="lib-toc__heading">
            {{ entry.title }}
          </li>
          <li v-else>
            <NuxtLink
              :to="libraryChapterPath(book.slug, entry.slug)"
              prefetch-on="interaction"
              class="lib-toc__link"
              :class="{ 'lib-toc__link--current': entry.slug === current }"
              :aria-current="entry.slug === current ? 'page' : undefined"
              @click.capture="onChapter($event, entry.slug)"
            >
              <span class="lib-toc__title">{{ entry.title }}</span>
              <span class="lib-toc__time">
                <Icon v-if="entry.slug === playing" name="mdi:volume-high" class="lib-toc__mark" role="img" aria-label="Đang nghe" />
                <Icon v-if="completed?.includes(entry.slug)" name="mdi:check-circle" class="lib-toc__mark" role="img" aria-label="Đã xong" />
                {{ entry.minutes }} phút
              </span>
            </NuxtLink>
            <ol v-if="entry.slug === current && headings?.length" class="lib-toc__list lib-toc__inner">
              <li v-for="(heading, index) in headings" :key="heading.offset">
                <button
                  type="button"
                  class="lib-toc__sub"
                  :class="{ 'lib-toc__sub--deep': heading.level > 2, 'is-current': index === currentHeading }"
                  :aria-current="index === currentHeading ? 'true' : undefined"
                  @click="emit('heading', heading.offset)"
                >
                  {{ heading.title }}
                </button>
              </li>
            </ol>
          </li>
        </template>
      </ol>
    </section>
  </nav>
</template>

<style scoped>
.lib-toc__part + .lib-toc__part {
  margin-top: 1.5rem;
}

.lib-toc__part-title {
  margin: 0 0 0.5rem;
  padding: 0 0.75rem;
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  line-height: 1.5;
  text-transform: uppercase;
  color: var(--r-accent, #B8860B);
}

.lib-toc__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.lib-toc__heading {
  margin: 0.75rem 0 0.25rem;
  padding: 0 0.75rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--r-text-soft, #6B5B3E);
}

.lib-toc__link {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  min-height: 2.75rem;
  padding: 0.6rem 0.75rem;
  border-radius: 10px;
  color: var(--r-text, #3E2F1B);
  font-size: 0.95rem;
  line-height: 1.45;
  text-decoration: none;
}

.lib-toc__link:hover,
.lib-toc__link:focus-visible {
  background: var(--r-accent-soft, rgba(212, 175, 55, 0.12));
  color: var(--r-text, #3E2F1B);
}

.lib-toc__link--current {
  background: var(--r-accent-soft, rgba(212, 175, 55, 0.12));
  box-shadow: inset 3px 0 0 var(--r-accent, #B8860B);
  font-weight: 600;
}

.lib-toc__time {
  flex-shrink: 0;
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--r-muted, #8B7B5E);
}

.lib-toc__mark {
  margin-right: 0.25rem;
  font-size: 1rem;
  vertical-align: -0.2em;
  color: var(--r-accent, #B8860B);
}

.lib-toc__inner {
  margin: 0.25rem 0 0.75rem 1.1rem;
  border-left: 1px solid var(--r-border, rgba(184, 134, 11, 0.2));
}

.lib-toc__sub {
  display: block;
  width: 100%;
  padding: 0.35rem 0.6rem 0.35rem 0.8rem;
  border: 0;
  background: none;
  color: var(--r-text-soft, #6B5B3E);
  font: inherit;
  font-size: 0.82rem;
  line-height: 1.4;
  text-align: left;
  cursor: pointer;
}

.lib-toc__sub--deep {
  padding-left: 1.6rem;
}

.lib-toc__sub:hover,
.lib-toc__sub:focus-visible {
  color: var(--r-accent, #B8860B);
}

.lib-toc__sub.is-current {
  box-shadow: inset 2px 0 0 var(--r-accent, #B8860B);
  color: var(--r-text, #3E2F1B);
  font-weight: 600;
}
</style>
