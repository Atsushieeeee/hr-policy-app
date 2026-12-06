<script setup lang="ts">
import type { Faq, FaqStatus } from '~/composables/api/admin/useFaqs'

const notification = useNotificationStore()
const { items, loading, error, load, update, remove, publishReviewed, messageOf } = useFaqs()

const STATUS_FILTERS: { title: string; value: FaqStatus | null }[] = [
  { title: 'すべて', value: null },
  { title: '下書き', value: 'draft' },
  { title: '公開', value: 'published' },
  { title: '要確認', value: 'needs_review' },
]
const STATUS_COLORS: Record<FaqStatus, string> = { draft: 'grey', published: 'success', needs_review: 'warning' }

const status = ref<FaqStatus | null>(null)
const reload = () => load(status.value)
onMounted(reload)
watch(status, reload)

// 操作の失敗は、画面の下に通知する
const run = async (action: () => Promise<unknown>, success?: string) => {
  try {
    await action()
    if (success) notification.show(success)
  } catch (e) {
    notification.show(messageOf(e), 'error')
  }
  await reload()
}

const togglePublish = (faq: Faq) =>
  run(
    () => update(faq.id, { status: faq.status === 'published' ? 'draft' : 'published' }),
    faq.status === 'published' ? '非公開（下書き）にしました' : '公開しました',
  )

// 並べ替えは、隣のFAQと並び順の値を入れ替える。「すべて」で見ているときだけ行う
const canReorder = computed(() => status.value === null)
const move = (index: number, direction: -1 | 1) => {
  const a = items.value[index]
  const b = items.value[index + direction]
  if (!a || !b) return
  return run(async () => {
    // 同じ値のときは、入れ替えても変わらないため、位置から振り直す
    const [first, second] = direction === -1 ? [a, b] : [b, a]
    const [firstOrder, secondOrder] =
      a.sort_order === b.sort_order ? [index, index + 1] : [Math.min(a.sort_order, b.sort_order), Math.max(a.sort_order, b.sort_order)]
    await update(first.id, { sort_order: firstOrder })
    await update(second.id, { sort_order: secondOrder })
  })
}

// 編集（質問と回答）
const editing = ref<Faq | null>(null)
const editOpen = ref(false)
const saving = ref(false)
const saveError = ref<string | null>(null)

const openEdit = (faq: Faq) => {
  editing.value = faq
  saveError.value = null
  editOpen.value = true
}

const save = async ({ question, answer }: { question: string; answer: string }) => {
  if (!editing.value) return
  saving.value = true
  saveError.value = null
  try {
    await update(editing.value.id, { question, answer })
    editOpen.value = false
    notification.show('保存しました')
    await reload()
  } catch (e) {
    saveError.value = messageOf(e)
  } finally {
    saving.value = false
  }
}

// 削除と、要確認のまとめての公開は、確認してから行う
const deleting = ref<Faq | null>(null)
const deleteOpen = computed({
  get: () => deleting.value !== null,
  set: (open) => {
    if (!open) deleting.value = null
  },
})
const confirmDelete = async () => {
  const faq = deleting.value
  if (!faq) return
  deleting.value = null
  await run(() => remove(faq.id), '削除しました')
}

const needsReviewCount = computed(() => items.value.filter((f) => f.status === 'needs_review').length)
const publishAllOpen = ref(false)
const confirmPublishAll = async () => {
  publishAllOpen.value = false
  try {
    const { count } = await publishReviewed()
    notification.show(`${count}件を公開に戻しました`)
  } catch (e) {
    notification.show(messageOf(e), 'error')
  }
  await reload()
}
</script>

<template>
  <div class="d-flex flex-column ga-5">
    <div v-if="needsReviewCount" role="status" class="banner">
      <span>規程が置き換えられたため、{{ needsReviewCount }}件のFAQが要確認です。内容を確認して、公開に戻してください。</span>
      <v-btn class="banner__action" variant="outlined" @click="publishAllOpen = true">要確認をすべて公開に戻す</v-btn>
    </div>

    <v-btn-toggle v-model="status" mandatory divided class="filter">
      <v-btn v-for="filter in STATUS_FILTERS" :key="filter.title" :value="filter.value">
        {{ filter.title }}
      </v-btn>
    </v-btn-toggle>

    <v-alert v-if="error" type="error" variant="tonal">{{ error }}</v-alert>

    <v-card>
      <v-table>
        <thead>
          <tr>
            <th>質問</th>
            <th>状態</th>
            <th>公開</th>
            <th class="text-end">表示回数</th>
            <th>更新日</th>
            <th class="text-end">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(faq, index) in items" :key="faq.id">
            <td>{{ faq.question }}</td>
            <td>
              <CommonStatusLabel :label="faq.status_label" :color="STATUS_COLORS[faq.status]" />
            </td>
            <td>
              <CommonToggleSwitch
                :model-value="faq.status === 'published'"
                :label="faq.status === 'published' ? '非公開にする' : '公開する'"
                @update:model-value="togglePublish(faq)"
              />
            </td>
            <td class="text-end">{{ faq.view_count }}</td>
            <td class="text-no-wrap">{{ formatDate(faq.updated_at) }}</td>
            <td class="text-end text-no-wrap">
              <v-btn
                icon
                size="32"
                variant="text"
                aria-label="上へ"
                :disabled="!canReorder || index === 0"
                @click="move(index, -1)"
              >
                <v-icon icon="ui:arrow-up" size="18" />
                <v-tooltip activator="parent" text="上へ" />
              </v-btn>
              <v-btn
                icon
                size="32"
                variant="text"
                aria-label="下へ"
                :disabled="!canReorder || index === items.length - 1"
                @click="move(index, 1)"
              >
                <v-icon icon="ui:arrow-down" size="18" />
                <v-tooltip activator="parent" text="下へ" />
              </v-btn>
              <v-btn icon size="32" variant="text" aria-label="編集" @click="openEdit(faq)">
                <v-icon icon="ui:pencil" size="18" />
                <v-tooltip activator="parent" text="編集" />
              </v-btn>
              <v-btn icon size="32" variant="text" color="error" aria-label="削除" @click="deleting = faq">
                <v-icon icon="ui:trash" size="18" />
                <v-tooltip activator="parent" text="削除" />
              </v-btn>
            </td>
          </tr>
          <tr v-if="loading && !items.length">
            <td colspan="6"><CommonLoadingBars /></td>
          </tr>
          <tr v-else-if="!items.length">
            <td colspan="6">
              <CommonEmptyState title="FAQはありません" text="「FAQ候補」から、よく聞かれる質問を登録できます。" />
            </td>
          </tr>
        </tbody>
      </v-table>
    </v-card>

    <AdminFaqEditDialog
      v-model="editOpen"
      title="FAQの編集"
      save-label="保存"
      :initial-question="editing?.question ?? ''"
      :initial-answer="editing?.answer ?? ''"
      :sources="editing?.sources ?? []"
      :saving="saving"
      :error="saveError"
      @save="save"
    />

    <CommonConfirmDialog
      v-model="deleteOpen"
      title="FAQを削除しますか？"
      :targets="deleting ? [deleting.question] : []"
      text="削除すると、元に戻せません。公開中の場合は、従業員の画面からも消えます。"
      confirm-label="削除する"
      confirm-color="error"
      @confirm="confirmDelete"
    />

    <CommonConfirmDialog
      v-model="publishAllOpen"
      title="要確認のFAQを公開に戻しますか？"
      text="要確認のFAQを、すべて公開に戻します。規程の改定に合わせて、内容を確認したことを前提にします。"
      confirm-label="公開に戻す"
      @confirm="confirmPublishAll"
    />
  </div>
</template>

<style scoped>
.banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border: 1px solid #fec84b;
  border-radius: 10px;
  background: #fffaeb;
  color: #7a2e0e;
  font-size: 14px;
  line-height: 1.6;
}

.banner__action {
  height: 36px !important;
  border-color: #f79009;
  background: #fff;
  color: #b54708;
  font-size: 13px;
  font-weight: 500;
}

/* 状態で絞り込む、つながったボタン */
.filter {
  align-self: flex-start;
  height: 36px !important;
  border: 1px solid #d0d5dd;
  border-radius: 8px;
  background: #fff;
}

.filter .v-btn {
  height: 34px !important;
  padding: 0 16px;
  border-radius: 0 !important;
  font-size: 13px;
  font-weight: 400;
}

.filter .v-btn--active {
  background: rgba(var(--v-theme-primary), 0.08);
  color: rgb(var(--v-theme-primary));
  font-weight: 500;
}
</style>
