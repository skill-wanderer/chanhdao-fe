<script setup lang="ts">
/** Keyboard shortcuts of the reader. */
const shortcuts = [
  { keys: ['→', 'Space', 'Page Down'], does: 'Trang sau' },
  { keys: ['←', 'Shift + Space', 'Page Up'], does: 'Trang trước' },
  { keys: ['Home', 'End'], does: 'Đầu chương, cuối chương' },
  { keys: ['N', 'P'], does: 'Chương sau, chương trước' },
  { keys: ['M'], does: 'Mục lục' },
  { keys: ['S'], does: 'Sổ tay: tô sáng, ghi chú, dấu trang' },
  { keys: ['Ctrl + F', '/'], does: 'Tìm trong sách' },
  { keys: ['B'], does: 'Đánh dấu trang này' },
  { keys: ['L'], does: 'Nghe từ trang này, tạm dừng nghe' },
  { keys: ['+', '−'], does: 'Chữ lớn hơn, nhỏ hơn' },
  { keys: ['F'], does: 'Toàn màn hình' },
  { keys: ['?'], does: 'Bảng phím tắt này' },
]
</script>

<template>
  <div class="reader-help">
    <dl>
      <div v-for="item in shortcuts" :key="item.does">
        <dt>
          <kbd v-for="key in item.keys" :key="key">{{ key }}</kbd>
        </dt>
        <dd>{{ item.does }}</dd>
      </div>
    </dl>
    <p>Lăn chuột hoặc bấm vào lề trái, lề phải cũng lật trang. Bôi đen chữ để tô sáng hay ghi chú.</p>
  </div>
</template>

<style scoped>
.reader-help dl {
  margin: 0;
}

.reader-help dl div {
  display: grid;
  grid-template-columns: 13.5rem 1fr;
  align-items: center;
  gap: 1rem;
  padding: 0.45rem 0;
  border-bottom: 1px solid var(--r-border, #E5E1D8);
}

.reader-help dt {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}

.reader-help dd {
  margin: 0;
  font-size: 0.92rem;
}

.reader-help kbd {
  padding: 0.1rem 0.45rem;
  border: 1px solid var(--r-border, #E5E1D8);
  border-bottom-width: 2px;
  border-radius: 6px;
  background: var(--r-callout, #FAF7EF);
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 0.78rem;
  white-space: nowrap;
}

.reader-help p {
  margin: 1rem 0 0;
  font-size: 0.88rem;
  line-height: 1.6;
  color: var(--r-text-soft, #4A453D);
}
</style>
