<script setup lang="ts">
// 画面の上に並べる、要点のまとめ。ひと目で、状況をつかめるようにする
export type SummaryItem = {
  label: string
  value: string | number
  /** 値の前に付ける、色付きの点（状態を示すとき） */
  color?: string
  /** 値が長い文字（ファイル名など）のとき、小さく表示する */
  text?: boolean
}
defineProps<{ items: SummaryItem[] }>()
</script>

<template>
  <div class="summary">
    <div v-for="item in items" :key="item.label" class="summary__tile">
      <div class="summary__label">
        <v-icon v-if="item.color" icon="mdi-circle" size="8" :color="item.color" class="mr-1" />{{ item.label }}
      </div>
      <div class="summary__value" :class="{ 'summary__value--text': item.text }">{{ item.value }}</div>
    </div>
  </div>
</template>

<style scoped>
.summary {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 12px;
}

.summary__tile {
  padding: 14px 16px;
  border: 1px solid #e4e7ec;
  border-radius: 12px;
  background: #fff;
}

.summary__label {
  font-size: 12px;
  color: #667085;
}

.summary__value {
  margin-top: 4px;
  font-size: 24px;
  font-weight: 700;
  line-height: 1.3;
  font-variant-numeric: tabular-nums;
}

.summary__value--text {
  overflow: hidden;
  font-size: 15px;
  line-height: 1.8;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
