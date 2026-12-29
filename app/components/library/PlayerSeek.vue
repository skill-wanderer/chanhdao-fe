<script setup lang="ts">
import { formatPlayTime } from '~/utils/narration'

/** Where the voice is in the chapter, and a bar to move it. */
const { time, duration, seek } = useNarration()

const dragged = ref<number | null>(null)
const shown = computed(() => dragged.value ?? time.value)
/** Moved with the mouse or a finger, not with the arrow keys. */
let dragging = false

function onChange(event: Event) {
  const input = event.target as HTMLInputElement
  dragged.value = null
  seek(Number(input.value))
  // Let the arrow keys turn pages again.
  if (dragging) input.blur()
  dragging = false
}
</script>

<template>
  <div class="lib-seek">
    <span class="lib-seek__time">{{ formatPlayTime(shown) }}</span>
    <input
      type="range"
      min="0"
      :max="Math.max(1, Math.floor(duration))"
      step="5"
      :value="shown"
      :style="{ '--place': `${duration ? Math.min(100, shown / duration * 100) : 0}%` }"
      aria-label="Vị trí trong chương đang nghe"
      :aria-valuetext="`${formatPlayTime(shown)} trong ${formatPlayTime(duration)}`"
      @pointerdown="dragging = true"
      @input="dragged = Number(($event.target as HTMLInputElement).value)"
      @change="onChange"
    >
    <span class="lib-seek__time">{{ formatPlayTime(duration) }}</span>
  </div>
</template>

<style scoped>
.lib-seek {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-width: 0;
}

.lib-seek__time {
  min-width: 2.4rem;
  font-size: 0.78rem;
  font-variant-numeric: tabular-nums;
  color: var(--r-muted, #7A6A4C);
}

.lib-seek__time:last-child { text-align: right; }

.lib-seek input {
  --accent: var(--r-accent, #8A6309);
  flex: 1;
  min-width: 0;
  height: 2.75rem;
  margin: 0;
  background: transparent;
  cursor: pointer;
  appearance: none;
}

.lib-seek input::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(to right, var(--accent) var(--place), var(--r-border, #E6DCC0) var(--place));
}

.lib-seek input::-moz-range-track {
  height: 4px;
  border-radius: 2px;
  background: var(--r-border, #E6DCC0);
}

.lib-seek input::-moz-range-progress {
  height: 4px;
  border-radius: 2px;
  background: var(--accent);
}

.lib-seek input::-webkit-slider-thumb {
  width: 16px;
  height: 16px;
  margin-top: -6px;
  border: 2px solid var(--r-surface, #fff);
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 1px var(--accent);
  appearance: none;
}

.lib-seek input::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border: 2px solid var(--r-surface, #fff);
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 0 1px var(--accent);
}

.lib-seek input:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 0;
  border-radius: 8px;
}
</style>
