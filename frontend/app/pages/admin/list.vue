<script setup lang="ts">
definePageMeta({ admin: true, layout: 'admin' })

const auth = useAuthStore()
const notification = useNotificationStore()
const { items, total, loading, error, loadAdmins, revoke } = useAdminUsers()

const page = ref(1)
const itemsPerPage = ref(20)
const selected = ref<number[]>([])
const confirming = ref(false)
const revoking = ref(false)

// ページをまたいで選択しても、確認ダイアログに名前を出せるよう、表示した人の名前を覚えておく
const names = new Map<number, string>()
watch(items, (list) => list.forEach((u) => names.set(u.id, u.name)))
const selectedNames = computed(() => selected.value.map((id) => names.get(id) ?? `ID ${id}`))

const onlyOne = computed(() => total.value === 1)
const canRevoke = computed(() => selected.value.length > 0 && !onlyOne.value && !revoking.value)

const reload = async () => {
  await loadAdmins(page.value, itemsPerPage.value)
  // 最後のページの人を全員外したときは、1つ前のページに戻る（page の変更で、再取得される）
  if (items.value.length === 0 && page.value > 1) page.value -= 1
}

onMounted(reload)
watch([page, itemsPerPage], reload)

const onRevoke = async () => {
  revoking.value = true
  const count = selected.value.length
  const ok = await revoke(selected.value)
  confirming.value = false
  if (ok) {
    selected.value = []
    notification.show(`${count}人の管理者権限を外しました`)
  }
  // 失敗（409など）したときも、最新の状態を表示する
  await reload()
  revoking.value = false
}
</script>

<template>
  <div class="admin-page">
    <div class="d-flex align-center ga-2 flex-wrap">
      <h1 class="mr-auto">管理者一覧</h1>
      <span v-if="onlyOne" class="text-body-2 text-medium-emphasis mr-2">管理者が1人のため、権限を外せません。</span>
      <span v-else-if="selected.length" class="text-body-2 text-medium-emphasis mr-2">{{ selected.length }}人を選択中</span>
      <v-btn class="page-action" color="error" variant="outlined" :disabled="!canRevoke" @click="confirming = true">
        権限を外す
      </v-btn>
      <v-btn class="page-action" color="primary" variant="flat" to="/admin/create">
        <v-icon icon="ui:plus" size="16" start />
        管理者を追加
      </v-btn>
    </div>

    <v-alert v-if="error" type="error" variant="tonal">{{ error }}</v-alert>

    <v-card>
      <AdminUserTable
        v-model="selected"
        :page="page"
        :items-per-page="itemsPerPage"
        :items="items"
        :total="total"
        :loading="loading"
        :disabled-ids="auth.user ? [auth.user.id] : []"
        :marked-id="auth.user?.id"
        @update:page="page = $event"
        @update:items-per-page="itemsPerPage = $event"
      />
    </v-card>

    <CommonConfirmDialog
      v-model="confirming"
      title="管理者権限を外しますか？"
      :targets="selectedNames"
      :text="`${selected.length}人から、管理者権限を外します。`"
      confirm-label="外す"
      confirm-color="error"
      :loading="revoking"
      @confirm="onRevoke"
    />
  </div>
</template>
