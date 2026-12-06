<script setup lang="ts">
const notification = useNotificationStore()
</script>

<template>
  <v-snackbar
    :key="notification.sequence"
    v-model="notification.visible"
    color="#344054"
    rounded="lg"
    :timeout="4000"
    location="bottom"
  >
    <div class="d-flex align-center ga-2">
      <v-icon
        :icon="notification.type === 'error' ? 'ui:warning' : 'ui:check-circle'"
        size="18"
        :color="notification.type === 'error' ? '#FDA29B' : '#A6F4C5'"
      />
      {{ notification.message }}
    </div>
    <template #actions>
      <v-btn variant="text" color="#D0D5DD" @click="notification.hide()">閉じる</v-btn>
    </template>
  </v-snackbar>
</template>
