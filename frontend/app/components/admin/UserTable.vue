<script setup lang="ts">
import type { AdminUser } from '~/composables/api/admin/useAdminUsers'

defineProps<{
  items: AdminUser[]
  total: number
  loading: boolean
  /** チェックできない行（自分自身など）のID */
  disabledIds?: number[]
  /** 行の名前の横に付ける印（自分の行など）。ID を指定する */
  markedId?: number
  page: number
  itemsPerPage: number
}>()

const emit = defineEmits<{
  'update:page': [page: number]
  'update:itemsPerPage': [itemsPerPage: number]
}>()

// 選択（ユーザーID）は、ページをまたいで保持される
const selected = defineModel<number[]>({ required: true })

// ソートは、しない（並びは、登録日の古い順）
const headers = [
  { title: '名前', key: 'name', sortable: false },
  { title: 'メールアドレス', key: 'email', sortable: false },
  { title: '登録日', key: 'created_at', sortable: false },
]

</script>

<template>
  <v-data-table-server
    v-model="selected"
    :page="page"
    :items-per-page="itemsPerPage"
    :headers="headers"
    :items="items"
    :items-length="total"
    :loading="loading"
    :item-selectable="(item: AdminUser) => !disabledIds?.includes(item.id)"
    item-value="id"
    show-select
    @update:page="emit('update:page', $event)"
    @update:items-per-page="emit('update:itemsPerPage', $event)"
  >
    <template #bottom>
      <CommonTableFooter :page :items-per-page :total unit="人" @update:page="emit('update:page', $event)" />
    </template>
    <template #loading><CommonLoadingBars /></template>
    <template #no-data><CommonEmptyState title="該当するユーザーがいません" /></template>
    <template #[`item.name`]="{ item }">
      {{ item.name }}
      <v-chip v-if="item.id === markedId" size="x-small" class="ml-2">あなた</v-chip>
    </template>
    <template #[`item.created_at`]="{ item }">{{ formatDate(item.created_at) }}</template>
  </v-data-table-server>
</template>
