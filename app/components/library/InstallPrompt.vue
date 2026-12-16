<script setup lang="ts">
/**
 * Prominent install banner/button for the Thư viện PWA.
 *
 * Uses the browser's native install dialog when available (`canPrompt`), and
 * opens a tailored step-by-step mobile/desktop install guide when the browser
 * requires manual installation (iOS Safari, non-Safari iOS, Android manual,
 * in-app browsers, or desktop browsers without `beforeinstallprompt`).
 */
withDefaults(defineProps<{ compact?: boolean }>(), { compact: false })

const { canPrompt, canShowInstall, isStandalone, installed, platform, isInAppBrowser, install } = usePwaInstall()
const isDesktop = useMediaQuery('(min-width: 768px)')
const guideOpen = ref(false)
const copiedUrl = ref(false)

const buttonLabel = computed(() => {
  if (canPrompt.value) return 'Cài Web App ngay'
  return platform.value === 'desktop' ? 'Cài ứng dụng web' : 'Thêm Web App về máy'
})

async function handleAction() {
  if (canPrompt.value) {
    const accepted = await install()
    if (accepted) return
    if (!canPrompt.value && !installed.value) {
      // User dismissed or browser deferred; leave guide accessible on next tap if desired.
      return
    }
  }
  guideOpen.value = true
}

async function copyAppUrl() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copiedUrl.value = true
    setTimeout(() => { copiedUrl.value = false }, 2200)
  }
  catch {
    copiedUrl.value = false
  }
}
</script>

<template>
  <ClientOnly>
    <div v-if="!isStandalone">
      <!-- Installed confirmation -->
      <div
        v-if="installed"
        class="inline-flex items-center gap-2 rounded-full border border-semantic-success/30 bg-semantic-success/10 px-4 py-2 text-sm font-semibold text-semantic-success"
      >
        <Icon name="mdi:check-circle" aria-hidden="true" />
        Đã cài ứng dụng Thư viện Chánh Đạo
      </div>

      <!-- Compact banner (Book detail page) -->
      <div
        v-else-if="canShowInstall && compact"
        class="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-brand-primary/35 bg-gradient-to-r from-[#FFFDF5] to-[#F9EDCB] px-4 py-3 shadow-sm"
      >
        <div class="flex min-w-0 items-center gap-3">
          <img
            src="/icons/app-192.png"
            alt="Biểu tượng ứng dụng Thư viện Chánh Đạo"
            width="40"
            height="40"
            class="h-10 w-10 shrink-0 rounded-xl shadow-sm ring-1 ring-brand-primary/25"
          >
          <div class="min-w-0">
            <p class="text-sm font-bold text-text-primary">
              Cài ứng dụng web (Web App) đọc trên điện thoại
            </p>
            <p class="text-xs text-text-secondary">
              An toàn trực tiếp từ trình duyệt, không tải APK, không cần Google Play / App Store — đọc toàn màn hình khi không có mạng.
            </p>
          </div>
        </div>
        <button type="button" class="btn btn-primary btn-sm w-full justify-center sm:w-auto shrink-0" @click="handleAction">
          <Icon name="mdi:cellphone-arrow-down" aria-hidden="true" />
          {{ buttonLabel }}
        </button>
      </div>

      <!-- Full noteworthy hero banner (/thu-vien index) -->
      <aside
        v-else-if="canShowInstall"
        aria-label="Cài ứng dụng Thư viện Chánh Đạo"
        class="relative overflow-hidden rounded-card border-2 border-brand-primary/40 bg-gradient-to-br from-[#FFFDF5] via-[#FDF5DF] to-[#F8E9C2] p-5 shadow-brand sm:p-6"
      >
        <div class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div class="flex items-start gap-4">
            <img
              src="/icons/app-192.png"
              alt="Biểu tượng ứng dụng Thư viện Chánh Đạo"
              width="56"
              height="56"
              class="h-14 w-14 shrink-0 rounded-2xl shadow-md ring-1 ring-brand-primary/25"
            >
            <div class="min-w-0">
              <span class="inline-flex items-center gap-1.5 rounded-full bg-brand-primary/15 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-brand-accent">
                <Icon name="mdi:shield-check-outline" aria-hidden="true" />
                Ứng dụng Web (Web App) · Miễn phí
              </span>
              <h2 class="mt-1.5 font-serif text-xl font-bold leading-snug text-text-primary sm:text-2xl">
                Cài ứng dụng web Thư viện Chánh Đạo
              </h2>
              <p class="mt-1 max-w-2xl text-sm leading-relaxed text-text-secondary sm:text-[0.95rem]">
                Đọc kinh sách toàn màn hình trên điện thoại, máy tính bảng và máy tính — mở nhanh từ màn hình chính, lưu dấu trang và đọc khi không có mạng.
              </p>
              <p class="mt-2 flex max-w-2xl items-start gap-1.5 text-xs leading-relaxed text-text-muted sm:text-[0.82rem]">
                <Icon name="mdi:shield-check-outline" class="mt-0.5 shrink-0 text-base text-semantic-success" aria-hidden="true" />
                <span><strong>An toàn &amp; gọn nhẹ:</strong> Đây là <strong>ứng dụng web (Web App)</strong> tạo trực tiếp bằng trình duyệt — không tải file cài đặt (APK), không cần Google Play hay App Store và có thể xóa bất cứ lúc nào.</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            class="btn btn-primary w-full shrink-0 justify-center px-6 py-3.5 text-base shadow-brand md:w-auto"
            @click="handleAction"
          >
            <Icon name="mdi:cellphone-arrow-down" aria-hidden="true" />
            {{ buttonLabel }}
          </button>
        </div>
      </aside>
    </div>

    <!-- Step-by-step install guide sheet for iOS, Android manual, in-app browsers, and desktop -->
    <LibrarySheet
      v-model:open="guideOpen"
      title="Cài Web App Thư viện Chánh Đạo"
      :side="isDesktop ? 'center' : 'bottom'"
    >
      <div class="install-guide">
        <div class="install-guide__head">
          <img
            src="/icons/app-192.png"
            alt="Biểu tượng Thư viện Chánh Đạo"
            width="48"
            height="48"
            class="h-12 w-12 shrink-0 rounded-xl shadow-sm ring-1 ring-brand-primary/20"
          >
          <div>
            <p class="install-guide__name">
              Thư viện Chánh Đạo
            </p>
            <p class="install-guide__sub">
              Ứng dụng Web (PWA) · Miễn phí · Đọc offline
            </p>
          </div>
        </div>

        <p class="install-guide__trust">
          <Icon name="mdi:shield-check-outline" class="install-guide__trust-icon" aria-hidden="true" />
          <span>Đây là <strong>ứng dụng web (Web App)</strong> chạy trực tiếp qua trình duyệt — <strong>không tải file lạ hay APK</strong> ngoài Google Play / App Store, an toàn, nhẹ máy và có thể gỡ khỏi màn hình chính bất cứ lúc nào.</span>
        </p>

        <div v-if="isInAppBrowser" class="install-guide__notice">
          <p>
            Bạn đang mở trang trong trình duyệt tích hợp (Zalo, Facebook…). Hãy mở đường dẫn này bằng
            <strong>Safari</strong> (trên iPhone/iPad) hoặc <strong>Chrome</strong> (trên Android) để cài ứng dụng ra màn hình chính:
          </p>
          <button type="button" class="install-guide__copy" @click="copyAppUrl">
            <Icon :name="copiedUrl ? 'mdi:check' : 'mdi:content-copy'" aria-hidden="true" />
            {{ copiedUrl ? 'Đã sao chép đường dẫn' : 'Sao chép đường dẫn' }}
          </button>
        </div>

        <ol v-else-if="platform === 'ios-safari'" class="install-guide__steps">
          <li>
            <span class="install-guide__step-num">1</span>
            <span>Nhấn nút <strong class="inline-flex items-center gap-1">Chia sẻ <Icon name="mdi:export-variant" aria-hidden="true" /></strong> ở thanh công cụ dưới cùng của Safari.</span>
          </li>
          <li>
            <span class="install-guide__step-num">2</span>
            <span>Cuộn xuống và chọn <strong class="inline-flex items-center gap-1">Thêm vào Màn hình chính <Icon name="mdi:plus-box-outline" aria-hidden="true" /></strong>.</span>
          </li>
          <li>
            <span class="install-guide__step-num">3</span>
            <span>Nhấn <strong>Thêm</strong> ở góc trên bên phải để đặt biểu tượng lên màn hình chính.</span>
          </li>
        </ol>

        <div v-else-if="platform === 'ios-other'" class="install-guide__steps-wrap">
          <ol class="install-guide__steps">
            <li>
              <span class="install-guide__step-num">1</span>
              <span>Nhấn nút <strong class="inline-flex items-center gap-1">Chia sẻ <Icon name="mdi:export-variant" aria-hidden="true" /></strong> trên thanh địa chỉ, sau đó chọn <strong>Thêm vào Màn hình chính</strong>.</span>
            </li>
            <li>
              <span class="install-guide__step-num">2</span>
              <span>Nếu không thấy mục này, hãy mở trang bằng trình duyệt <strong>Safari</strong> của iPhone/iPad rồi chọn Chia sẻ → Thêm vào Màn hình chính.</span>
            </li>
          </ol>
          <button type="button" class="install-guide__copy" @click="copyAppUrl">
            <Icon :name="copiedUrl ? 'mdi:check' : 'mdi:content-copy'" aria-hidden="true" />
            {{ copiedUrl ? 'Đã sao chép đường dẫn' : 'Sao chép đường dẫn để mở bằng Safari' }}
          </button>
        </div>

        <ol v-else-if="platform === 'android'" class="install-guide__steps">
          <li>
            <span class="install-guide__step-num">1</span>
            <span>Nhấn nút <strong class="inline-flex items-center gap-1">Menu <Icon name="mdi:dots-vertical" aria-hidden="true" /></strong> ở góc trên bên phải trình duyệt (Chrome / Samsung Internet / Cốc Cốc).</span>
          </li>
          <li>
            <span class="install-guide__step-num">2</span>
            <span>Chọn <strong>Cài đặt ứng dụng</strong> hoặc <strong>Thêm vào màn hình chính</strong>.</span>
          </li>
          <li>
            <span class="install-guide__step-num">3</span>
            <span>Nhấn <strong>Cài đặt</strong> để thêm Thư viện Chánh Đạo như một ứng dụng độc lập.</span>
          </li>
        </ol>

        <ol v-else class="install-guide__steps">
          <li>
            <span class="install-guide__step-num">1</span>
            <span>Trên <strong>Chrome / Edge</strong>: nhấn biểu tượng <strong class="inline-flex items-center gap-1">Cài đặt <Icon name="mdi:laptop" aria-hidden="true" /></strong> ở góc phải thanh địa chỉ (hoặc vào <strong>Menu ⋮ → Truyền, lưu và chia sẻ → Cài đặt Thư viện Chánh Đạo</strong>).</span>
          </li>
          <li>
            <span class="install-guide__step-num">2</span>
            <span>Trên <strong>Safari (macOS)</strong>: chọn <strong>Tệp (File) → Thêm vào Dock (Add to Dock)</strong>.</span>
          </li>
          <li>
            <span class="install-guide__step-num">3</span>
            <span>Sau khi cài, bạn có thể tải từng quyển sách về máy để đọc mọi lúc kể cả khi không có internet.</span>
          </li>
        </ol>
      </div>
    </LibrarySheet>
  </ClientOnly>
</template>

<style scoped>
.install-guide {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.install-guide__head {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid var(--r-border, rgba(184, 134, 11, 0.2));
}

.install-guide__name {
  margin: 0;
  font-family: 'Lora', Georgia, serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--r-text, #3E2F1B);
}

.install-guide__sub {
  margin: 0.15rem 0 0;
  font-size: 0.82rem;
  color: var(--r-muted, #6B5B3E);
}

.install-guide__trust {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  margin: 0;
  padding: 0.75rem 0.9rem;
  border: 1px solid rgba(76, 175, 80, 0.28);
  border-radius: 10px;
  background: rgba(76, 175, 80, 0.08);
  font-size: 0.84rem;
  line-height: 1.55;
  color: var(--r-text-soft, #4A453D);
}

.install-guide__trust-icon {
  flex-shrink: 0;
  margin-top: 0.15rem;
  font-size: 1.15rem;
  color: #2e7d32;
}

.install-guide__steps-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.install-guide__steps {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  margin: 0;
  padding: 0;
  list-style: none;
}

.install-guide__steps li {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.94rem;
  line-height: 1.6;
  color: var(--r-text, #3E2F1B);
}

.install-guide__step-num {
  display: inline-flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  width: 1.65rem;
  height: 1.65rem;
  margin-top: 0.15rem;
  border-radius: 999px;
  background: rgba(212, 175, 55, 0.2);
  color: var(--r-accent, #8A6309);
  font-size: 0.82rem;
  font-weight: 700;
}

.install-guide__notice {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 0.95rem 1rem;
  border: 1px solid rgba(212, 175, 55, 0.35);
  border-radius: 12px;
  background: rgba(212, 175, 55, 0.08);
  font-size: 0.92rem;
  line-height: 1.6;
}

.install-guide__notice p {
  margin: 0;
}

.install-guide__copy {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 2.5rem;
  padding: 0.5rem 1rem;
  border: 1px solid var(--r-accent, #B8860B);
  border-radius: 999px;
  background: transparent;
  color: var(--r-accent, #8A6309);
  font: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
}

.install-guide__copy:hover {
  background: rgba(212, 175, 55, 0.12);
}
</style>
