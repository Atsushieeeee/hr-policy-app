<script setup lang="ts">
definePageMeta({ admin: true, layout: 'admin' })

const { items, total, actions, loading, error, load } = useAuditLogs()

const page = ref(1)
const itemsPerPage = ref(20)
const action = ref<string | null>(null)

const reload = () => load(page.value, itemsPerPage.value, action.value)

onMounted(reload)
watch([page, itemsPerPage], reload)
// 絞り込みを変えたら、1ページ目から表示する
watch(action, () => {
  if (page.value === 1) reload()
  else page.value = 1
})
</script>

<template>
  <div class="admin-page">
    <div class="d-flex align-center flex-wrap ga-3">
      <h1 class="mr-auto">監査ログ</h1>
      <label class="text-body-2 text-medium-emphasis" for="audit-action">操作の種類</label>
      <v-select
        id="audit-action"
        v-model="action"
        :items="actions"
        item-title="label"
        item-value="value"
        placeholder="すべて"
        density="compact"
        clearable
        hide-details
        max-width="200"
      />
    </div>

    <v-alert v-if="error" type="error" variant="tonal">{{ error }}</v-alert>

    <v-card>
      <AdminAuditLogTable
        :page="page"
        :items-per-page="itemsPerPage"
        :items="items"
        :total="total"
        :loading="loading"
        @update:page="page = $event"
        @update:items-per-page="itemsPerPage = $event"
      />
    </v-card>
  </div>
</template>
