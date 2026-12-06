<script setup lang="ts">
// 読み込み中の表示。内容の形に見立てた、灰色の棒を並べる
const widths = ['70%', '90%', '55%', '80%']
</script>

<template>
  <div class="bars" role="status" aria-label="読み込み中">
    <div v-for="w in widths" :key="w" class="bars__bar" :style="{ width: w }" />
  </div>
</template>

<style scoped>
.bars {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px 16px;
}

.bars__bar {
  height: 14px;
  border-radius: 4px;
  background: #eef0f3;
  animation: pulse 1.4s ease-in-out infinite;
}

@keyframes pulse {
  50% {
    opacity: 0.5;
  }
}
</style>
