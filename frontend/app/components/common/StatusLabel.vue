<script setup lang="ts">
// 状態を、色付きの点と文字で示す
defineProps<{ label: string; color: string }>()
</script>

<template>
  <span class="text-no-wrap">
    <v-icon icon="mdi-circle" size="10" :color="color" class="mr-1" />{{ label }}
  </span>
</template>
