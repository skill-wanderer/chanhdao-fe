<script setup lang="ts">
import type { HighlightColor } from '~/composables/useReaderHighlights'
import { HIGHLIGHT_COLORS } from '~/composables/useReaderHighlights'
import { NOTE_LIMIT } from '~/composables/useReadingState'

/**
 * Menu beside chosen words: colour them, write a note, listen from there, copy,
 * or search the book for them. Also opens on an existing highlight, to change or
 * delete it.
 */
const props = defineProps<{
  /** Box around the words, in window coordinates. */
  box: { top: number, bottom: number, left: number, right: number }
  existing: boolean
  color?: HighlightColor
  note?: string
  /** Show the note editor instead of the menu. */
  writing: boolean
  /** Chosen by touch: stay clear of the system's own selection menu. */
  touch: boolean
  /** The chapter can be read aloud. */
  listenable?: boolean
}>()

const emit = defineEmits<{
  color: [color: HighlightColor]
  write: []
  listen: []
  save: [note: string]
  cancel: []
  copy: []
  search: []
  remove: []
}>()

const root = ref<HTMLElement | null>(null)
const editor = ref<HTMLTextAreaElement | null>(null)
const draft = ref(props.note ?? '')
const style = ref<Record<string, string>>({ visibility: 'hidden' })

function place() {
  const menu = root.value
  if (!menu) return
  const width = menu.offsetWidth
  const height = menu.offsetHeight
  const middle = (props.box.left + props.box.right) / 2
  const left = Math.min(Math.max(8, middle - width / 2), window.innerWidth - width - 8)
  const above = props.box.top - height - 10
  const below = props.box.bottom + (props.touch ? 28 : 10)
  const fitsBelow = below + height < window.innerHeight - 8
  let top = props.touch ? (fitsBelow ? below : above) : (above > 60 ? above : below)
  // On phones the keyboard covers the lower half while a note is written.
  if (props.writing && window.innerWidth < 640) top = 68
  style.value = {
    left: `${left}px`,
    top: `${Math.min(Math.max(64, top), Math.max(64, window.innerHeight - height - 8))}px`,
  }
}

/** Pressing a button must not clear the selection it is about. */
function keepSelection(event: Event) {
  if (!(event.target instanceof HTMLTextAreaElement)) event.preventDefault()
}

watch(() => [props.box, props.writing], async () => {
  await nextTick()
  place()
  if (props.writing) editor.value?.focus()
}, { immediate: true })
onMounted(place)
</script>

<template>
  <div
    ref="root"
    class="reader-menu"
    :class="{ 'reader-menu--writing': writing }"
    role="dialog"
    :aria-label="writing ? 'Viết ghi chú' : 'Tô sáng và ghi chú'"
    :style="style"
    @mousedown="keepSelection"
  >
    <form v-if="writing" class="reader-menu__form" @submit.prevent="emit('save', draft)">
      <textarea
        ref="editor"
        v-model="draft"
        rows="4"
        :maxlength="NOTE_LIMIT"
        aria-label="Ghi chú"
        placeholder="Viết ghi chú…"
        @keydown.esc.stop.prevent="emit('cancel')"
        @keydown.ctrl.enter.prevent="emit('save', draft)"
        @keydown.meta.enter.prevent="emit('save', draft)"
      />
      <div>
        <button type="button" @click="emit('cancel')">
          Hủy
        </button>
        <button type="submit" class="is-primary">
          Lưu ghi chú
        </button>
      </div>
    </form>

    <template v-else>
      <div class="reader-menu__colors" role="group" aria-label="Màu tô sáng">
        <button
          v-for="item in HIGHLIGHT_COLORS"
          :key="item.value"
          type="button"
          class="reader-menu__color"
          :data-color="item.value"
          :aria-label="`Tô màu ${item.label.toLowerCase()}`"
          :title="item.label"
          :aria-pressed="color === item.value"
          @click="emit('color', item.value)"
        >
          <Icon v-if="color === item.value" name="mdi:check" aria-hidden="true" />
        </button>
      </div>
      <div class="reader-menu__actions">
        <button type="button" @click="emit('write')">
          <Icon name="mdi:note-edit-outline" aria-hidden="true" /> {{ note ? 'Sửa ghi chú' : 'Ghi chú' }}
        </button>
        <button v-if="listenable" type="button" title="Nghe từ đây" @click="emit('listen')">
          <Icon name="mdi:headphones" aria-hidden="true" /> Nghe
        </button>
        <button type="button" @click="emit('copy')">
          <Icon name="mdi:content-copy" aria-hidden="true" /> Chép
        </button>
        <button v-if="existing" type="button" @click="emit('remove')">
          <Icon name="mdi:trash-can-outline" aria-hidden="true" /> Xóa
        </button>
        <button v-else type="button" @click="emit('search')">
          <Icon name="mdi:magnify" aria-hidden="true" /> Tìm
        </button>
      </div>
      <p v-if="note" class="reader-menu__note">
        {{ note }}
      </p>
    </template>
  </div>
</template>
