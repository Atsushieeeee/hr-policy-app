<script setup lang="ts">
// 確認のダイアログ。対象は、灰色の枠に出し、その下に注意書きを出す
const open = defineModel<boolean>({ required: true })
withDefaults(
  defineProps<{
    title: string
    /** 対象の名前など（1行ずつ、灰色の枠に出す） */
    targets?: string[]
    text: string
    confirmLabel: string
    confirmColor?: string
    loading?: boolean
  }>(),
  { targets: () => [], confirmColor: 'primary', loading: false },
)
const emit = defineEmits<{ confirm: [] }>()
</script>

<template>
  <v-dialog v-model="open" max-width="440">
    <v-card :title="title">
      <v-card-text class="d-flex flex-column ga-3">
        <div v-if="targets.length" class="targets">
          <div v-for="t in targets" :key="t">{{ t }}</div>
        </div>
        <p class="ma-0">{{ text }}</p>
      </v-card-text>
      <v-card-actions>
        <v-spacer />
        <v-btn :disabled="loading" @click="open = false">キャンセル</v-btn>
        <v-btn :color="confirmColor" variant="flat" :loading="loading" @click="emit('confirm')">
          {{ confirmLabel }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<style scoped>
.targets {
  padding: 10px 12px;
  border-radius: 8px;
  background: #f6f7f8;
  font-size: 14px;
  line-height: 1.7;
}
</style>
