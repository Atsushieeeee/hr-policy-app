<script setup lang="ts">
const busy = useBusyStore()
</script>

<template>
  <v-overlay
    :model-value="busy.visible"
    persistent
    no-click-animation
    scrim="#FFFFFF"
    :opacity="0.6"
    :z-index="3000"
    class="align-center justify-center"
    aria-live="polite"
    aria-busy="true"
  >
    <v-progress-circular indeterminate color="primary" size="40" width="3" aria-label="処理中" />
  </v-overlay>
</template>
