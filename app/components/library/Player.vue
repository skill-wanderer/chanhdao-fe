<script setup lang="ts">
import type { NarrationSleep } from '~/composables/useNarration'
import { NuxtLink } from '#components'
import { NARRATION_SLEEP, NARRATION_SPEEDS } from '~/composables/useNarration'
import { libraryChapterPath } from '~/types/library'
import { formatPlayTime } from '~/utils/narration'

/**
 * The player of books read aloud: above the footer in the reader, and at the
 * bottom of every other page. On phones it is one short bar, and opens to show
 * the rest.
 */
const props = defineProps<{
  /** In the reader, with this book open: its name leads back to the words being read. */
  here?: boolean
  inReader?: boolean
  /** The words being read are not on the page. */
  away?: boolean
}>()

const emit = defineEmits<{ return: [] }>()

const { track, status, playing, time, duration, chapter, speed, sleep, toggle, skip, previous, next, setSpeed, setSleep, close } = useNarration()

const open = ref(false)

const action = computed(() => {
  if (status.value === 'failed') return { label: 'Thử lại', icon: 'mdi:reload' }
  return playing.value ? { label: 'Tạm dừng', icon: 'mdi:pause' } : { label: 'Nghe tiếp', icon: 'mdi:play' }
})

const message = computed(() => {
  if (status.value === 'offline') return 'Mất mạng. Có mạng lại sẽ nghe tiếp.'
  if (status.value === 'failed') return 'Chưa tải được bản nghe'
  if (status.value === 'ended') return chapter.value?.next ? 'Hết chương. Bấm để nghe chương sau.' : 'Bạn đã nghe đến cuối sách'
  return ''
})

const speeds = NARRATION_SPEEDS.map(value => ({ value, label: `${String(value).replace('.', ',')}×` }))

function goBack() {
  open.value = false
  emit('return')
}

// Buttons fixed to the bottom of other pages stay clear of the player (their styles use this).
function reserve(height: string) {
  if (!props.inReader) document.documentElement.style.setProperty('--player-height', height)
}
onMounted(() => reserve('3.75rem'))
onBeforeUnmount(() => reserve('0px'))
</script>

<template>
  <section v-if="track" class="lib-player" :class="inReader ? 'lib-player--reader' : 'lib-player--page'" aria-label="Trình phát sách nói">
    <div class="lib-player__line" aria-hidden="true">
      <span :style="{ transform: `scaleX(${duration ? Math.min(1, time / duration) : 0})` }" />
    </div>

    <button type="button" class="lib-player__button lib-player__wide" aria-label="Lùi 15 giây" title="Lùi 15 giây" @click="skip(-15)">
      <Icon name="mdi:rewind-15" aria-hidden="true" />
    </button>
    <button type="button" class="lib-player__main" :class="{ 'is-loading': status === 'loading' }" :aria-label="action.label" :title="action.label" @click="toggle">
      <Icon :name="action.icon" aria-hidden="true" />
    </button>
    <button type="button" class="lib-player__button lib-player__wide" aria-label="Tới 15 giây" title="Tới 15 giây" @click="skip(15)">
      <Icon name="mdi:fast-forward-15" aria-hidden="true" />
    </button>

    <component
      :is="here ? 'button' : NuxtLink"
      v-bind="here ? { type: 'button', title: 'Về chỗ đang nghe' } : { to: libraryChapterPath(track.book, track.chapter), title: 'Mở chỗ đang nghe trong sách' }"
      class="lib-player__titles"
      @click="here && goBack()"
    >
      <span class="lib-player__title">{{ track.title }}</span>
      <span v-if="message" class="lib-player__about" role="status">{{ message }}</span>
      <span v-else-if="here && away" class="lib-player__about lib-player__back"><Icon name="mdi:keyboard-return" aria-hidden="true" /> Về chỗ đang nghe</span>
      <span v-else class="lib-player__about">
        <span class="lib-player__narrow">{{ formatPlayTime(time) }} / {{ formatPlayTime(duration) }} · </span>{{ track.bookTitle }}
      </span>
    </component>

    <LibraryPlayerSeek class="lib-player__seek lib-player__wide" />
    <label class="lib-player__choice lib-player__wide" title="Tốc độ đọc">
      <span class="sr-only">Tốc độ đọc</span>
      <select :value="speed" @change="setSpeed(Number(($event.target as HTMLSelectElement).value))">
        <option v-for="item in speeds" :key="item.value" :value="item.value">{{ item.label }}</option>
      </select>
    </label>
    <label class="lib-player__choice lib-player__wide" :class="{ 'is-set': sleep !== 'off' }" title="Hẹn giờ tắt">
      <span class="sr-only">Hẹn giờ tắt</span>
      <Icon name="mdi:weather-night" aria-hidden="true" />
      <select :value="sleep" @change="setSleep(($event.target as HTMLSelectElement).value as NarrationSleep)">
        <option v-for="item in NARRATION_SLEEP" :key="item.value" :value="item.value">{{ item.label }}</option>
      </select>
    </label>

    <button type="button" class="lib-player__button lib-player__narrow" aria-label="Lùi 15 giây" @click="skip(-15)">
      <Icon name="mdi:rewind-15" aria-hidden="true" />
    </button>
    <button type="button" class="lib-player__button lib-player__narrow" aria-label="Mở trình phát: tốc độ, hẹn giờ tắt" :aria-expanded="open" @click="open = true">
      <Icon name="mdi:chevron-up" aria-hidden="true" />
    </button>
    <button type="button" class="lib-player__button" aria-label="Tắt trình phát" title="Tắt trình phát" @click="close">
      <Icon name="mdi:close" aria-hidden="true" />
    </button>

    <LibrarySheet v-model:open="open" title="Đang nghe" side="bottom">
      <div class="lib-player-sheet">
        <p class="lib-player-sheet__title">
          {{ track.title }}
        </p>
        <p class="lib-player-sheet__book">
          {{ track.bookTitle }} · Giọng đọc AI
        </p>
        <LibraryPlayerSeek />
        <div class="lib-player-sheet__buttons">
          <button type="button" class="lib-player__button" aria-label="Chương trước" @click="previous">
            <Icon name="mdi:skip-previous" aria-hidden="true" />
          </button>
          <button type="button" class="lib-player__button" aria-label="Lùi 15 giây" @click="skip(-15)">
            <Icon name="mdi:rewind-15" aria-hidden="true" />
          </button>
          <button type="button" class="lib-player__main" :class="{ 'is-loading': status === 'loading' }" :aria-label="action.label" @click="toggle">
            <Icon :name="action.icon" aria-hidden="true" />
          </button>
          <button type="button" class="lib-player__button" aria-label="Tới 15 giây" @click="skip(15)">
            <Icon name="mdi:fast-forward-15" aria-hidden="true" />
          </button>
          <button type="button" class="lib-player__button" aria-label="Chương sau" :disabled="chapter !== null && !chapter.next" @click="next">
            <Icon name="mdi:skip-next" aria-hidden="true" />
          </button>
        </div>
        <p v-if="message" class="lib-player-sheet__book" role="status">
          {{ message }}
        </p>
        <div class="lib-player-sheet__choices">
          <label class="lib-player__choice">
            <span>Tốc độ đọc</span>
            <select :value="speed" @change="setSpeed(Number(($event.target as HTMLSelectElement).value))">
              <option v-for="item in speeds" :key="item.value" :value="item.value">{{ item.label }}</option>
            </select>
          </label>
          <label class="lib-player__choice">
            <span>Hẹn giờ tắt</span>
            <select :value="sleep" @change="setSleep(($event.target as HTMLSelectElement).value as NarrationSleep)">
              <option v-for="item in NARRATION_SLEEP" :key="item.value" :value="item.value">{{ item.label }}</option>
            </select>
          </label>
        </div>
        <button v-if="here && away" type="button" class="lib-player-sheet__back" @click="goBack">
          <Icon name="mdi:keyboard-return" aria-hidden="true" /> Về chỗ đang nghe
        </button>
      </div>
    </LibrarySheet>
  </section>
</template>

<style scoped>
.lib-player {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  box-sizing: content-box;
  /* PLAYER_HEIGHT in useNarration.ts */
  height: 3.75rem;
  padding: 0 max(0.5rem, env(safe-area-inset-right)) 0 max(0.75rem, env(safe-area-inset-left));
  background: var(--r-bar, #FFFDF7);
  color: var(--r-text, #3E2F1B);
}

.lib-player--reader {
  position: fixed;
  right: 0;
  bottom: calc(3.25rem + env(safe-area-inset-bottom));
  left: var(--r-dock, 0px);
  z-index: 46;
  transition: transform 0.25s ease-out, opacity 0.2s ease-out;
}

.lib-player--page {
  position: sticky;
  bottom: 0;
  z-index: 40;
  padding-bottom: env(safe-area-inset-bottom);
  box-shadow: 0 -4px 20px rgba(62, 47, 27, 0.1);
}

/* How far through the chapter. */
.lib-player__line {
  position: absolute;
  inset: 0 0 auto;
  height: 2px;
  overflow: hidden;
  background: var(--r-border, rgba(184, 134, 11, 0.2));
}

.lib-player__line span {
  display: block;
  height: 100%;
  background: var(--r-accent, #B8860B);
  transform-origin: left center;
}

.lib-player__button,
.lib-player__main {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--r-text-soft, #6B5B3E);
  font-size: 1.4rem;
  cursor: pointer;
}

.lib-player__button:hover:not(:disabled),
.lib-player__button:focus-visible {
  background: var(--r-accent-soft, rgba(212, 175, 55, 0.16));
  color: var(--r-text, #3E2F1B);
}

.lib-player__button:disabled {
  opacity: 0.35;
  cursor: default;
}

.lib-player__main {
  position: relative;
  background: var(--r-accent, #8A6309);
  color: var(--r-bg, #fff);
  font-size: 1.6rem;
}

.lib-player__main:hover { filter: brightness(1.08); }

.lib-player__main:focus-visible {
  outline: 2px solid var(--r-accent, #8A6309);
  outline-offset: 2px;
}

/* A ring that turns while it loads, but not for a wait too short to notice. */
.lib-player__main.is-loading::after {
  content: '';
  position: absolute;
  inset: -4px;
  border: 2px solid var(--r-accent, #8A6309);
  border-right-color: transparent;
  border-radius: 50%;
  opacity: 0;
  animation: lib-player-turn 1s linear 0.4s infinite;
}

@keyframes lib-player-turn {
  from { opacity: 1; rotate: 0deg; }
  to { opacity: 1; rotate: 360deg; }
}

.lib-player__titles {
  display: flex;
  flex: 1 1 8rem;
  flex-direction: column;
  justify-content: center;
  min-width: 0;
  min-height: 2.75rem;
  padding: 0 0.6rem;
  border: 0;
  border-radius: 10px;
  background: none;
  color: inherit;
  font: inherit;
  line-height: 1.35;
  text-align: left;
  text-decoration: none;
  cursor: pointer;
}

.lib-player__titles:hover,
.lib-player__titles:focus-visible {
  background: var(--r-accent-soft, rgba(212, 175, 55, 0.12));
  color: inherit;
}

.lib-player__title,
.lib-player__about {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.lib-player__title {
  font-size: 0.92rem;
  font-weight: 600;
}

.lib-player__about {
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
  color: var(--r-muted, #7A6A4C);
}

.lib-player__back {
  font-weight: 600;
  color: var(--r-accent, #8A6309);
}

.lib-player__seek { flex: 2 1 16rem; }

.lib-player__choice {
  position: relative;
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  gap: 0.35rem;
  color: var(--r-text-soft, #6B5B3E);
}

.lib-player__choice.is-set { color: var(--r-accent, #8A6309); }

.lib-player__choice select {
  max-width: 9rem;
  min-height: 2.5rem;
  padding: 0 0.4rem;
  border: 1px solid var(--r-border, rgba(184, 134, 11, 0.25));
  border-radius: 10px;
  background: var(--r-surface, #fff);
  color: var(--r-text, #3E2F1B);
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
}

.lib-player__choice select:focus-visible {
  outline: 2px solid var(--r-accent, #8A6309);
  outline-offset: 1px;
}

@media (min-width: 900px) {
  .lib-player { gap: 0.4rem; }
  .lib-player__narrow { display: none; }
}

@media (max-width: 899px) {
  .lib-player__wide { display: none; }
}

.lib-player-sheet { text-align: center; }

.lib-player-sheet p { margin: 0; }

.lib-player-sheet__title {
  font-family: 'Lora', Georgia, serif;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.4;
}

.lib-player-sheet__book {
  font-size: 0.85rem;
  color: var(--r-muted, #7A6A4C);
}

.lib-player-sheet__buttons {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}

.lib-player-sheet__buttons .lib-player__main {
  width: 3.75rem;
  height: 3.75rem;
  font-size: 2.1rem;
}

.lib-player-sheet__buttons .lib-player__button {
  width: 3rem;
  height: 3rem;
  font-size: 1.7rem;
}

.lib-player-sheet__choices {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
  margin-top: 0.75rem;
  text-align: left;
}

.lib-player-sheet__choices .lib-player__choice {
  flex-direction: column;
  align-items: stretch;
  font-size: 0.82rem;
  font-weight: 600;
}

.lib-player-sheet__choices select {
  max-width: none;
  min-height: 2.75rem;
  /* Smaller text makes iPhones zoom in on the page. */
  font-size: 1rem;
  font-weight: 400;
}

.lib-player-sheet__back {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.75rem;
  margin-top: 1rem;
  padding: 0 1.1rem;
  border: 1px solid var(--r-accent, #8A6309);
  border-radius: 999px;
  background: none;
  color: var(--r-accent, #8A6309);
  font: inherit;
  font-size: 0.92rem;
  font-weight: 600;
  cursor: pointer;
}

@media (prefers-reduced-motion: reduce) {
  .lib-player--reader { transition: none; }
}

@media print {
  .lib-player { display: none; }
}
</style>
