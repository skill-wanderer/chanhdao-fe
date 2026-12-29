<template>
  <div class="min-h-screen flex flex-col">
    <TheNavigation />
    <main class="flex-1">
      <slot />
    </main>
    <TheFooter />
    <!-- Thiện Thư (AnLacVienChat) is paused while the platform is reworked; /thien-thu explains it to readers. -->
  </div>
</template>
