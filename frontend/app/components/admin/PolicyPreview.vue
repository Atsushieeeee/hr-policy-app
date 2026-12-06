<script setup lang="ts">
defineProps<{ url: string | null }>()
</script>

<template>
  <div class="preview-frame">
    <iframe v-if="url" :src="url" title="現行の規程のPDF" class="preview" />
    <div v-else class="d-flex align-center justify-center ga-3 pa-4">
      <v-progress-circular indeterminate size="24" />
      PDFを読み込み中...
    </div>
  </div>
</template>

<style scoped>
.preview-frame {
  margin: 0 -24px;
  border-top: 1px solid #e4e7ec;
  background: #eef0f3;
}

.preview {
  display: block;
  width: 100%;
  height: 70vh;
  border: 0;
}
</style>
