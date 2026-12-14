<script setup lang="ts">
/**
 * Tells the reader where their progress and bookmarks are kept: on this device
 * only, or synced with their account. Invites guests to sign in.
 */
withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })

const route = useRoute()
const reading = useReadingState()
const { isAuthEnabled, isAuthenticated, user, loginUrl, registerUrl } = useKeycloak()

const syncText = computed(() => {
  switch (reading.status.value) {
    case 'syncing': return 'Đang đồng bộ…'
    case 'offline': return 'Đang ngoại tuyến. Sẽ đồng bộ khi có mạng.'
    case 'error': return 'Chưa đồng bộ được. Sẽ thử lại sau.'
    case 'synced': {
      const at = reading.lastSyncedAt.value
      return at ? `Đã đồng bộ lúc ${new Date(at).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}` : 'Đã đồng bộ'
    }
    default: return 'Đồng bộ với tài khoản của bạn'
  }
})
</script>

<template>
  <div v-if="reading.loaded.value" class="lib-sync" :class="{ 'lib-sync--compact': compact }">
    <!-- Signed in, synced with the account -->
    <template v-if="reading.isSignedIn.value">
      <Icon :name="reading.status.value === 'error' || reading.status.value === 'offline' ? 'mdi:cloud-alert-outline' : 'mdi:cloud-check-outline'" class="lib-sync__icon" aria-hidden="true" />
      <div class="lib-sync__text">
        <p class="lib-sync__title">
          Đã lưu vào tài khoản{{ user?.name ? ` ${user.name}` : '' }}
        </p>
        <p class="lib-sync__detail" role="status">
          {{ syncText }}
          <button v-if="reading.status.value === 'error'" type="button" class="lib-sync__retry" @click="reading.syncNow()">
            Thử lại
          </button>
        </p>
      </div>
    </template>

    <!-- Guest: invite to sign in -->
    <template v-else-if="isAuthEnabled && !isAuthenticated">
      <Icon name="mdi:cloud-sync-outline" class="lib-sync__icon" aria-hidden="true" />
      <div class="lib-sync__text">
        <p class="lib-sync__title">
          Đọc tiếp trên mọi thiết bị
        </p>
        <p class="lib-sync__detail">
          Chỗ đang đọc, dấu trang và ghi chú đang được lưu trên thiết bị này. Đăng nhập để lưu vào tài khoản và đọc tiếp trên điện thoại, máy tính bảng hay máy tính.
        </p>
        <p class="lib-sync__actions">
          <a :href="loginUrl(route.fullPath)" class="lib-sync__button lib-sync__button--primary">Đăng nhập</a>
          <a :href="registerUrl(route.fullPath)" class="lib-sync__button">Đăng ký</a>
        </p>
      </div>
    </template>

    <!-- No accounts on this site, or sync is not set up -->
    <template v-else>
      <Icon name="mdi:cellphone-check" class="lib-sync__icon" aria-hidden="true" />
      <div class="lib-sync__text">
        <p class="lib-sync__detail">
          Chỗ đang đọc, dấu trang và ghi chú được lưu trên thiết bị này.
        </p>
      </div>
    </template>
  </div>
</template>

<style scoped>
.lib-sync {
  display: flex;
  gap: 0.85rem;
  padding: 1rem 1.1rem;
  border: 1px solid var(--r-border, rgba(184, 134, 11, 0.18));
  border-radius: 14px;
  background: var(--r-callout, rgba(212, 175, 55, 0.06));
  color: var(--r-text, #3E2F1B);
}

.lib-sync--compact {
  padding: 0.85rem 1rem;
}

.lib-sync__icon {
  flex-shrink: 0;
  margin-top: 0.1rem;
  font-size: 1.5rem;
  color: var(--r-accent, #B8860B);
}

.lib-sync__text {
  min-width: 0;
}

.lib-sync__title {
  margin: 0 0 0.15rem;
  font-weight: 600;
  font-size: 0.95rem;
}

.lib-sync__detail {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.55;
  color: var(--r-text-soft, #6B5B3E);
}

.lib-sync__retry {
  margin-left: 0.35rem;
  padding: 0;
  border: 0;
  background: none;
  color: var(--r-accent, #B8860B);
  font: inherit;
  font-weight: 600;
  text-decoration: underline;
  cursor: pointer;
}

.lib-sync__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.75rem 0 0;
}

.lib-sync__button {
  display: inline-flex;
  align-items: center;
  min-height: 2.5rem;
  padding: 0 1.1rem;
  border: 1px solid var(--r-accent, #B8860B);
  border-radius: 999px;
  color: var(--r-accent, #B8860B);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
}

.lib-sync__button--primary {
  background: linear-gradient(135deg, #D4AF37, #B8860B);
  border-color: transparent;
  color: #fff;
}

.lib-sync__button:hover {
  filter: brightness(1.05);
}
</style>
