<script setup lang="ts">
/**
 * Headphones on the corner of a cover: this book can be listened to. Only a
 * picture; the page has to say it in words as well.
 */
defineProps<{
  /** On a thumbnail, as in the list on phones. */
  small?: boolean
}>()
</script>

<template>
  <span
    class="pointer-events-none absolute z-[1] inline-flex items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-accent text-white shadow-[0_2px_8px_rgba(62,47,27,0.35)] ring-white"
    :class="small ? '-right-1.5 -top-1.5 h-5 w-5 text-xs ring-1' : '-right-4 -top-4 h-10 w-10 text-[1.4rem] ring-[3px]'"
    aria-hidden="true"
  >
    <Icon name="mdi:headphones" />
  </span>
</template>
