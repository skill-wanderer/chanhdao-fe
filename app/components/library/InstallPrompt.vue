<script setup lang="ts">
/** "Install the app" button (Android, Chrome, Edge) or Home Screen hint (iPhone, iPad). */
const { canPrompt, showIosHint, install } = usePwaInstall()
</script>

<template>
  <ClientOnly>
    <button v-if="canPrompt" type="button" class="btn btn-outline btn-sm" @click="install">
      <Icon name="mdi:cellphone-arrow-down" aria-hidden="true" />
      Cài ứng dụng Thư viện
    </button>
    <p v-else-if="showIosHint" class="flex items-start gap-2 text-sm leading-relaxed text-text-secondary">
      <Icon name="mdi:export-variant" class="mt-0.5 shrink-0 text-lg text-brand-accent" aria-hidden="true" />
      <span>Dùng như ứng dụng: nhấn nút <strong>Chia sẻ</strong> của Safari rồi chọn <strong>Thêm vào MH chính</strong>.</span>
    </p>
  </ClientOnly>
</template>
