<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  cover?: string
  volume?: string
  sizes?: string
  eager?: boolean
  /** A thumbnail next to the title, as in the list on phones: only the picture. */
  small?: boolean
}>(), {
  cover: undefined,
  volume: undefined,
  sizes: '180px sm:220px',
  eager: false,
  small: false,
})
</script>

<template>
  <div
    class="relative aspect-[2/3] w-full overflow-hidden bg-[#3E2F1B] ring-1 ring-black/5"
    :class="small ? 'rounded-[4px] shadow-[0_1px_4px_rgba(62,47,27,0.3)]' : 'rounded-[10px] shadow-[0_10px_28px_rgba(62,47,27,0.22)]'"
  >
    <!-- Small copies are the right size already, and are not in public/, where the image tool looks for files. -->
    <img v-if="cover && small" :src="cover" alt="" loading="lazy" class="absolute inset-0 h-full w-full object-cover">
    <NuxtImg
      v-else-if="cover"
      :src="cover"
      :alt="`Bìa sách ${title}`"
      :sizes="sizes"
      :loading="eager ? 'eager' : 'lazy'"
      class="absolute inset-0 h-full w-full object-cover"
    />
    <div
      v-else
      class="absolute inset-0 flex flex-col justify-end bg-gradient-to-br from-[#5a4526] to-[#2b2117] p-4"
    >
      <span v-if="!small" class="font-serif text-lg font-semibold leading-snug text-[#F5E6B8]">{{ title }}</span>
    </div>
    <!-- Spine shading -->
    <span class="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-black/30 to-transparent" :class="small ? 'w-1' : 'w-3'" aria-hidden="true" />
    <span
      v-if="volume"
      class="absolute inset-x-3 bottom-3 rounded-full bg-[#3E2F1B]/90 px-3 py-1 text-center text-xs font-semibold uppercase tracking-wider text-[#F5E6B8] backdrop-blur-sm"
    >
      {{ volume }}
    </span>
  </div>
</template>
