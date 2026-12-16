<script setup lang="ts">
/**
 * Panel used by the reader: a drawer from the left or right, a bottom sheet on
 * phones, a dialog in the centre, or a popover under the toolbar that leaves
 * the page in full view. Closes on Escape or a tap outside, keeps focus inside
 * while open and returns it afterwards.
 */
const props = withDefaults(defineProps<{
  open: boolean
  title: string
  side?: 'left' | 'right' | 'bottom' | 'center' | 'popover'
}>(), {
  side: 'left',
})

const emit = defineEmits<{ 'update:open': [value: boolean] }>()
const panel = ref<HTMLElement | null>(null)
let returnFocus: HTMLElement | null = null

function close() {
  emit('update:open', false)
}

function trapFocus(event: KeyboardEvent) {
  if (event.key !== 'Tab' || !panel.value) return
  const focusable = panel.value.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input, select, [tabindex]:not([tabindex="-1"])')
  if (!focusable.length) return
  const first = focusable[0]!
  const last = focusable[focusable.length - 1]!
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last.focus()
  }
  else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first.focus()
  }
}

watch(() => props.open, async (open) => {
  if (open) {
    returnFocus = document.activeElement as HTMLElement | null
    if (props.side !== 'popover') document.documentElement.style.overflow = 'hidden'
    await nextTick()
    panel.value?.focus()
  }
  else {
    document.documentElement.style.overflow = ''
    returnFocus?.focus?.()
  }
})

onKeyStroke('Escape', () => {
  if (props.open) close()
})

onBeforeUnmount(() => {
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="lib-sheet-fade">
      <div v-if="open" class="lib-sheet-backdrop" :class="`lib-sheet-backdrop--${side}`" aria-hidden="true" @click="close" />
    </Transition>
    <Transition :name="`lib-sheet-${side}`">
      <div
        v-if="open"
        ref="panel"
        class="lib-sheet"
        :class="`lib-sheet--${side}`"
        role="dialog"
        aria-modal="true"
        :aria-label="title"
        tabindex="-1"
        @keydown="trapFocus"
      >
        <header class="lib-sheet__header">
          <h2 class="lib-sheet__title">
            {{ title }}
          </h2>
          <button type="button" class="lib-sheet__close" aria-label="Đóng" @click="close">
            <Icon name="mdi:close" aria-hidden="true" />
          </button>
        </header>
        <div class="lib-sheet__body" data-panel-scroll>
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.lib-sheet-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(20, 15, 8, 0.45);
}

.lib-sheet-backdrop--popover {
  background: transparent;
}

.lib-sheet {
  position: fixed;
  z-index: 61;
  display: flex;
  flex-direction: column;
  background: var(--r-surface, #fff);
  color: var(--r-text, #3E2F1B);
  box-shadow: var(--r-shadow, 0 12px 32px rgba(62, 47, 27, 0.16));
  outline: none;
}

.lib-sheet--left,
.lib-sheet--right {
  top: 0;
  bottom: 0;
  width: min(24rem, 88vw);
}

.lib-sheet--left { left: 0; }
.lib-sheet--right { right: 0; }

.lib-sheet--bottom {
  left: 0;
  right: 0;
  bottom: 0;
  max-height: 85vh;
  border-radius: 18px 18px 0 0;
  padding-bottom: env(safe-area-inset-bottom);
}

.lib-sheet--popover {
  top: calc(3.5rem + 0.5rem);
  right: 0.75rem;
  width: min(31.5rem, calc(100vw - 1.5rem));
  max-height: calc(100dvh - 5rem);
  border: 1px solid var(--r-border, rgba(184, 134, 11, 0.18));
  border-radius: 14px;
}

.lib-sheet--center {
  top: 50%;
  left: 50%;
  width: min(30rem, calc(100vw - 2rem));
  max-height: calc(100dvh - 4rem);
  border-radius: 16px;
  transform: translate(-50%, -50%);
}

.lib-sheet__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.9rem 1rem 0.9rem 1.25rem;
  border-bottom: 1px solid var(--r-border, rgba(184, 134, 11, 0.18));
}

.lib-sheet__title {
  margin: 0;
  font-family: 'Lora', Georgia, serif;
  font-size: 1.1rem;
  font-weight: 700;
  color: inherit;
}

.lib-sheet__close {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: inherit;
  font-size: 1.35rem;
  cursor: pointer;
}

.lib-sheet__close:hover,
.lib-sheet__close:focus-visible {
  background: var(--r-accent-soft, rgba(212, 175, 55, 0.12));
}

.lib-sheet__body {
  --r-panel-bg: var(--r-surface, #fff);
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 1rem 1.25rem 1.5rem;
}

.lib-sheet__body:has(.reader-tabs-wrap) {
  padding: 0;
}

.lib-sheet-fade-enter-active,
.lib-sheet-fade-leave-active { transition: opacity 0.22s ease-out; }
.lib-sheet-fade-enter-from,
.lib-sheet-fade-leave-to { opacity: 0; }

.lib-sheet-left-enter-active,
.lib-sheet-left-leave-active,
.lib-sheet-right-enter-active,
.lib-sheet-right-leave-active,
.lib-sheet-bottom-enter-active,
.lib-sheet-bottom-leave-active { transition: transform 0.28s ease-out; }

.lib-sheet-popover-enter-active,
.lib-sheet-popover-leave-active,
.lib-sheet-center-enter-active,
.lib-sheet-center-leave-active { transition: opacity 0.15s ease-out; }
.lib-sheet-popover-enter-from,
.lib-sheet-popover-leave-to,
.lib-sheet-center-enter-from,
.lib-sheet-center-leave-to { opacity: 0; }

.lib-sheet-left-enter-from,
.lib-sheet-left-leave-to { transform: translateX(-100%); }
.lib-sheet-right-enter-from,
.lib-sheet-right-leave-to { transform: translateX(100%); }
.lib-sheet-bottom-enter-from,
.lib-sheet-bottom-leave-to { transform: translateY(100%); }

@media (prefers-reduced-motion: reduce) {
  .lib-sheet-fade-enter-active,
  .lib-sheet-fade-leave-active,
  .lib-sheet-left-enter-active,
  .lib-sheet-left-leave-active,
  .lib-sheet-right-enter-active,
  .lib-sheet-right-leave-active,
  .lib-sheet-bottom-enter-active,
  .lib-sheet-bottom-leave-active,
  .lib-sheet-popover-enter-active,
  .lib-sheet-popover-leave-active,
  .lib-sheet-center-enter-active,
  .lib-sheet-center-leave-active { transition: none; }
}
</style>
