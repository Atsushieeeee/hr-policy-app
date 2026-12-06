<script setup lang="ts">
// データがないときの表示。何ができるかを、見出し、説明、（あれば）ボタンで示す
defineProps<{ title: string; text?: string }>()
</script>

<template>
  <div class="empty">
    <div class="empty__title">{{ title }}</div>
    <div v-if="text" class="empty__text">{{ text }}</div>
    <div v-if="$slots.default" class="empty__action"><slot /></div>
  </div>
</template>

<style scoped>
.empty {
  padding: 24px 16px;
  text-align: center;
  font-size: 14px;
  line-height: 1.8;
}

.empty__title {
  font-weight: 500;
  color: #344054;
}

.empty__text {
  color: #667085;
}

.empty__action {
  margin-top: 12px;
}
</style>
