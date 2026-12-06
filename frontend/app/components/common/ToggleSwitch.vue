<script setup lang="ts">
// 小さなオン・オフのスイッチ（幅36px、高さ20px）
defineProps<{ label: string }>()
const on = defineModel<boolean>({ required: true })
</script>

<template>
  <button
    type="button"
    role="switch"
    class="toggle"
    :class="{ 'toggle--on': on }"
    :aria-checked="on"
    :aria-label="label"
    @click="on = !on"
  >
    <span class="toggle__thumb" />
    <v-tooltip activator="parent" :text="label" />
  </button>
</template>

<style scoped>
.toggle {
  position: relative;
  display: block;
  width: 36px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: #d0d5dd;
  cursor: pointer;
  transition: background 0.15s;
}

.toggle--on {
  background: rgb(var(--v-theme-primary));
}

.toggle__thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.3);
  transition: left 0.15s;
}

.toggle--on .toggle__thumb {
  left: 18px;
}
</style>
