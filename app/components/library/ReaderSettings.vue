<script setup lang="ts">
import type { ReaderAlign, ReaderColumns, ReaderWidth } from '~/composables/useReaderSettings'
import { READER_FONTS, READER_LINE_HEIGHTS, READER_THEMES } from '~/composables/useReaderSettings'

/** Display settings for the reader; saved on this device. */
defineProps<{
  /** The layout in use now; settings may say "auto". */
  paged: boolean
  columns: 1 | 2
}>()

const emit = defineEmits<{ help: [] }>()

const { settings, canDecrease, canIncrease, decreaseFont, increaseFont, reset } = useReaderSettings()

const columnOptions: { value: ReaderColumns, label: string }[] = [
  { value: 'auto', label: 'Tự động' },
  { value: 'one', label: '1 cột' },
  { value: 'two', label: '2 cột' },
]
const widthOptions: { value: ReaderWidth, label: string }[] = [
  { value: 'narrow', label: 'Hẹp' },
  { value: 'normal', label: 'Vừa' },
  { value: 'wide', label: 'Rộng' },
]
const alignOptions: { value: ReaderAlign, label: string, icon: string }[] = [
  { value: 'left', label: 'Trái', icon: 'mdi:format-align-left' },
  { value: 'justify', label: 'Đều hai bên', icon: 'mdi:format-align-justify' },
]
</script>

<template>
  <div class="lib-settings">
    <fieldset class="lib-settings__group lib-settings__group--full">
      <legend class="lib-settings__label">
        Nền
      </legend>
      <div class="lib-settings__options lib-settings__options--4">
        <button
          v-for="theme in READER_THEMES"
          :key="theme.value"
          type="button"
          class="lib-settings__option lib-settings__swatch"
          :style="{ background: theme.bg, color: theme.fg }"
          :aria-pressed="settings.theme === theme.value"
          @click="settings.theme = theme.value"
        >
          {{ theme.label }}
        </button>
      </div>
    </fieldset>

    <fieldset class="lib-settings__group lib-settings__group--full">
      <legend class="lib-settings__label">
        Kiểu chữ
      </legend>
      <div class="lib-settings__options lib-settings__options--fonts">
        <button
          v-for="font in READER_FONTS"
          :key="font.value"
          type="button"
          class="lib-settings__option"
          :style="{ fontFamily: font.family }"
          :aria-pressed="settings.font === font.value"
          @click="settings.font = font.value"
        >
          {{ font.label }}
        </button>
      </div>
    </fieldset>

    <fieldset class="lib-settings__group">
      <legend class="lib-settings__label">
        Cỡ chữ
      </legend>
      <div class="lib-settings__stepper">
        <button type="button" class="lib-settings__option" :disabled="!canDecrease" aria-label="Chữ nhỏ hơn" @click="decreaseFont">
          <span class="text-sm">A</span><Icon name="mdi:minus" aria-hidden="true" />
        </button>
        <output class="lib-settings__value" aria-live="polite">{{ settings.fontSize }}</output>
        <button type="button" class="lib-settings__option" :disabled="!canIncrease" aria-label="Chữ lớn hơn" @click="increaseFont">
          <span class="text-lg">A</span><Icon name="mdi:plus" aria-hidden="true" />
        </button>
      </div>
    </fieldset>

    <fieldset class="lib-settings__group">
      <legend class="lib-settings__label">
        Căn chữ
      </legend>
      <div class="lib-settings__options">
        <button
          v-for="option in alignOptions"
          :key="option.value"
          type="button"
          class="lib-settings__option"
          :aria-pressed="settings.align === option.value"
          @click="settings.align = option.value"
        >
          <Icon :name="option.icon" aria-hidden="true" /> {{ option.label }}
        </button>
      </div>
    </fieldset>

    <fieldset class="lib-settings__group">
      <legend class="lib-settings__label">
        Cách đọc
      </legend>
      <div class="lib-settings__options">
        <button type="button" class="lib-settings__option" :aria-pressed="paged" @click="settings.layout = 'paged'">
          Lật trang
        </button>
        <button type="button" class="lib-settings__option" :aria-pressed="!paged" @click="settings.layout = 'scroll'">
          Cuộn
        </button>
      </div>
    </fieldset>

    <fieldset class="lib-settings__group lib-settings__group--large-only" :disabled="!paged">
      <legend class="lib-settings__label">
        Số cột
      </legend>
      <div class="lib-settings__options lib-settings__options--3">
        <button
          v-for="option in columnOptions"
          :key="option.value"
          type="button"
          class="lib-settings__option"
          :aria-pressed="settings.columns === option.value"
          @click="settings.columns = option.value"
        >
          {{ option.label }}
        </button>
      </div>
      <p v-if="paged && settings.columns === 'two' && columns === 1" class="lib-settings__hint">
        Cửa sổ chưa đủ rộng cho 2 cột với cỡ chữ này.
      </p>
    </fieldset>

    <fieldset class="lib-settings__group">
      <legend class="lib-settings__label">
        Giãn dòng
      </legend>
      <div class="lib-settings__options lib-settings__options--3">
        <button
          v-for="option in READER_LINE_HEIGHTS"
          :key="option.value"
          type="button"
          class="lib-settings__option"
          :aria-pressed="settings.lineHeight === option.value"
          @click="settings.lineHeight = option.value"
        >
          {{ option.label }}
        </button>
      </div>
    </fieldset>

    <fieldset class="lib-settings__group lib-settings__group--large-only">
      <legend class="lib-settings__label">
        Độ dài dòng chữ
      </legend>
      <div class="lib-settings__options lib-settings__options--3">
        <button
          v-for="option in widthOptions"
          :key="option.value"
          type="button"
          class="lib-settings__option"
          :aria-pressed="settings.width === option.value"
          @click="settings.width = option.value"
        >
          {{ option.label }}
        </button>
      </div>
    </fieldset>

    <div class="lib-settings__end lib-settings__group--full">
      <button type="button" class="lib-settings__link" @click="reset">
        <Icon name="mdi:restore" aria-hidden="true" /> Đặt lại mặc định
      </button>
      <button type="button" class="lib-settings__link lib-settings__group--large-only" @click="emit('help')">
        <Icon name="mdi:keyboard-outline" aria-hidden="true" /> Phím tắt
      </button>
    </div>
  </div>
</template>

<style scoped>
.lib-settings {
  display: grid;
  gap: 1rem 1.1rem;
}

.lib-settings__group {
  margin: 0;
  padding: 0;
  border: 0;
}

.lib-settings__label {
  margin-bottom: 0.4rem;
  padding: 0;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--r-text-soft, #4A453D);
}

.lib-settings__stepper {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 0.5rem;
}

.lib-settings__options {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.4rem;
}

.lib-settings__options--3 { grid-template-columns: repeat(3, 1fr); }
.lib-settings__options--3 .lib-settings__option { padding: 0 0.45rem; font-size: 0.84rem; }
.lib-settings__options--4 { grid-template-columns: repeat(4, 1fr); }

.lib-settings__option {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  min-height: 2.5rem;
  padding: 0 0.35rem;
  border: 1px solid var(--r-border, #E5E1D8);
  border-radius: 10px;
  background: transparent;
  color: var(--r-text, #1C1A17);
  font-size: 0.88rem;
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 0.15s ease-out, background-color 0.15s ease-out;
}

.lib-settings__swatch {
  min-height: 3rem;
  padding: 0 0.15rem;
  font-size: 0.8rem;
}

.lib-settings__option:hover:not(:disabled):not(.lib-settings__swatch) {
  background: var(--r-accent-soft, rgba(212, 175, 55, 0.15));
}

.lib-settings__option:disabled,
.lib-settings__group:disabled .lib-settings__option {
  opacity: 0.4;
  cursor: not-allowed;
}

.lib-settings__option[aria-pressed='true'] {
  border-color: var(--r-accent, #8A6309);
  box-shadow: 0 0 0 1px var(--r-accent, #8A6309) inset;
  font-weight: 600;
}

.lib-settings__value {
  min-width: 3rem;
  text-align: center;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.lib-settings__hint {
  margin: 0.4rem 0 0;
  font-size: 0.8rem;
  color: var(--r-muted, #6E675C);
}

.lib-settings__end {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.lib-settings__link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 2.5rem;
  padding: 0;
  border: 0;
  background: none;
  color: var(--r-accent, #8A6309);
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
}

@media (min-width: 1024px) {
  .lib-settings { grid-template-columns: 1fr 1fr; }
  .lib-settings__group--full { grid-column: 1 / -1; }
  .lib-settings__options--fonts { grid-template-columns: repeat(4, 1fr); }
}

@media (max-width: 767px) {
  .lib-settings__group--large-only { display: none; }
}
</style>
