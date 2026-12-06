<script setup lang="ts">
import { MAX_UPLOAD_MB } from '~/composables/api/admin/usePolicy'
import type { PolicyUpload } from '~/composables/api/admin/usePolicy'

const props = defineProps<{
  /** すでに規程が登録されているか（置き換えの確認を出す） */
  hasPolicy: boolean
  upload: PolicyUpload | null
  uploading: boolean
}>()

const emit = defineEmits<{ submit: [file: File] }>()

const file = ref<File | null>(null)
const input = ref<HTMLInputElement | null>(null)

const onPick = (e: Event) => {
  file.value = (e.target as HTMLInputElement).files?.[0] ?? null
}
const confirming = ref(false)

const processing = computed(() => props.uploading || props.upload?.status === 'processing')

// サーバーも確認する。ここは、送る前に分かるものを、先に知らせるための確認
const validate = (f: File | null): string | null => {
  if (!f) return null
  const isPdf = f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf')
  if (!isPdf) return 'PDFファイルを選択してください'
  if (f.size > MAX_UPLOAD_MB * 1024 * 1024) return `ファイルが大きすぎます（上限: ${MAX_UPLOAD_MB}MB）`
  return null
}

const fileError = computed(() => validate(file.value))
const canSubmit = computed(() => file.value !== null && fileError.value === null && !processing.value)

const submit = () => {
  confirming.value = false
  if (file.value) emit('submit', file.value)
}

const onClick = () => {
  if (!canSubmit.value) return
  if (props.hasPolicy) confirming.value = true
  else submit()
}

// 受け付けられたら、選んだファイルは空にする
watch(
  () => props.upload?.status,
  (status) => {
    if (status === 'processing') {
      file.value = null
      if (input.value) input.value.value = ''
    }
  },
)
</script>

<template>
  <div>
    <label class="field-label" for="policy-file">規程のPDF</label>
    <div class="picker" :class="{ 'picker--error': fileError }">
      <input
        id="policy-file"
        ref="input"
        type="file"
        accept="application/pdf,.pdf"
        class="d-none"
        :disabled="processing"
        @change="onPick"
      >
      <v-btn class="picker__button" variant="outlined" :disabled="processing" @click="input?.click()">
        ファイルを選択
      </v-btn>
      <span class="text-body-2">{{ file?.name ?? '選択されていません' }}</span>
    </div>
    <p class="picker__hint" :class="{ 'text-error': fileError }">
      {{ fileError ?? `PDFのみ、${MAX_UPLOAD_MB}MBまで。アップロードすると、現行の規程を全文置き換えます。` }}
    </p>
    <div class="d-flex justify-end mt-4">
      <v-btn class="page-action" color="primary" variant="flat" :disabled="!canSubmit" :loading="uploading" @click="onClick">
        アップロード
      </v-btn>
    </div>

    <v-alert v-if="upload?.status === 'processing'" type="info" variant="tonal" class="mt-4">
      <div class="d-flex align-center ga-3">
        <v-progress-circular indeterminate size="20" width="2" />
        「{{ upload.original_filename }}」を処理中です。完了まで、このままお待ちください。
      </div>
    </v-alert>

    <v-alert v-else-if="upload?.status === 'failed'" type="error" variant="tonal" class="mt-4">
      「{{ upload.original_filename }}」を取り込めませんでした。{{ upload.error_message }}
    </v-alert>

    <CommonConfirmDialog
      v-model="confirming"
      title="規程を置き換えますか？"
      text="現在の規程は、新しいPDFに置き換わります。取り込みが完了するまでは、現在の規程で回答します。"
      confirm-label="置き換える"
      @confirm="submit"
    />
  </div>
</template>

<style scoped>
.field-label {
  display: block;
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 700;
  color: #344054;
}

.picker {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border: 1px dashed #d0d5dd;
  border-radius: 8px;
  background: #fcfcfd;
}

.picker--error {
  border-color: rgb(var(--v-theme-error));
}

.picker__button {
  height: 36px !important;
  border-color: #d0d5dd;
  background: #fff;
  color: #344054;
  font-size: 14px;
  font-weight: 400;
}

.picker__hint {
  margin: 6px 0 0;
  font-size: 12px;
  color: #667085;
}
</style>
