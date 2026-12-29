<script setup lang="ts">
/** A book is in the player (useNarration). Pages that never play one do not load it. */
const listening = useState('library-listening', () => false)
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <TheNavigation />
    <main class="flex-1">
      <slot />
    </main>
    <TheFooter />
    <LazyLibraryPlayer v-if="listening" />
    <!-- Thiện Thư (AnLacVienChat) is paused while the platform is reworked; /thien-thu explains it to readers. -->
  </div>
</template>
