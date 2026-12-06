<script setup lang="ts">
definePageMeta({ admin: true, layout: 'admin' })

const { current, upload, pdfUrl, loading, uploading, error, succeeded, load, submit } = usePolicy()

onMounted(load)

const summary = computed(() =>
  current.value
    ? [
        { label: '現行の規程', value: current.value.original_filename, text: true },
        { label: '更新日時', value: formatDateTime(current.value.uploaded_at), text: true },
        { label: 'ページ数', value: current.value.page_count ?? '-' },
        { label: 'アップロードした管理者', value: current.value.uploaded_by.name, text: true },
      ]
    : [],
)
</script>

<template>
  <div class="admin-page">
    <h1>就業規則</h1>

    <v-card v-if="loading"><CommonLoadingBars /></v-card>

    <template v-else>
      <v-alert v-if="error" type="error" variant="tonal">{{ error }}</v-alert>
      <v-alert v-if="succeeded" type="success" variant="tonal">
        規程を更新しました。以降の質問は、新しい規程に基づいて回答します。
      </v-alert>

      <CommonSummary v-if="current" :items="summary" />

      <v-card class="policy-card">
        <h2 class="policy-card__title">規程のアップロード</h2>
        <AdminPolicyUploader
          :has-policy="current !== null"
          :upload="upload"
          :uploading="uploading"
          @submit="submit"
        />
      </v-card>

      <v-card class="policy-card policy-card--flush">
        <h2 class="policy-card__title">現行の規程のプレビュー</h2>
        <AdminPolicyPreview v-if="current" :url="pdfUrl" />
        <p v-else class="text-medium-emphasis ma-0">
          まだ規程が登録されていません。PDFをアップロードしてください。
        </p>
      </v-card>
    </template>
  </div>
</template>

<style scoped>
.policy-card {
  padding: 24px;
}

.policy-card__title {
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 700;
}

/* 現行の規程は、プレビューを枠いっぱいに広げる */
.policy-card--flush {
  overflow: hidden;
  padding-bottom: 0;
}
</style>
