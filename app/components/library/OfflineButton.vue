<script setup lang="ts">
import type { LibraryBook } from '~/types/library'

/** Download a whole book for reading without a connection, or remove the download. */
const props = defineProps<{ book: LibraryBook }>()

const offline = useLibraryOffline()
const downloading = computed(() => offline.job.value?.book === props.book.slug)
const downloaded = computed(() => offline.isDownloaded(props.book.slug))
const progressLabel = computed(() => {
  const job = offline.job.value
  return job ? `Đang tải ${job.done}/${job.total} chương…` : ''
})
</script>

<template>
  <ClientOnly>
    <div v-if="offline.supported.value" class="flex flex-col gap-2">
      <div class="flex flex-wrap items-center gap-3">
        <button
          v-if="!downloaded"
          type="button"
          class="btn btn-outline btn-sm"
          :disabled="Boolean(offline.job.value)"
          @click="offline.downloadBook(book)"
        >
          <Icon :name="downloading ? 'mdi:loading' : 'mdi:download-outline'" :class="{ 'animate-spin': downloading }" aria-hidden="true" />
          {{ downloading ? progressLabel : 'Tải về để đọc offline' }}
        </button>
        <template v-else>
          <span class="inline-flex items-center gap-1.5 text-sm font-semibold text-semantic-success">
            <Icon name="mdi:check-circle" aria-hidden="true" />
            Đã tải về, đọc được khi không có mạng
          </span>
          <button type="button" class="text-sm text-text-muted underline hover:text-text-secondary" @click="offline.removeBook(book.slug)">
            Xóa bản tải
          </button>
        </template>
      </div>
      <p v-if="offline.error.value" class="text-sm text-semantic-failure" role="alert">
        {{ offline.error.value }}
      </p>
    </div>
  </ClientOnly>
</template>
