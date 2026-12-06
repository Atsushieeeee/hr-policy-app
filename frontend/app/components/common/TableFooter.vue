<script setup lang="ts">
const props = defineProps<{
  page: number
  itemsPerPage: number
  total: number
  /** 件数の単位（人、件など） */
  unit: string
}>()
const emit = defineEmits<{ 'update:page': [page: number] }>()

const from = computed(() => (props.total === 0 ? 0 : (props.page - 1) * props.itemsPerPage + 1))
const to = computed(() => Math.min(props.page * props.itemsPerPage, props.total))
const lastPage = computed(() => Math.max(1, Math.ceil(props.total / props.itemsPerPage)))
</script>

<template>
  <div class="table-footer">
    <!-- 1ページに収まるときは、範囲を出さず、全件数だけを出す -->
    <span v-if="lastPage <= 1">全{{ total }}{{ unit }}</span>
    <span v-else>{{ from }}〜{{ to }}{{ unit }}（全{{ total }}{{ unit }}）</span>
    <template v-if="lastPage > 1">
      <v-btn
        icon
        size="28"
        variant="text"
        aria-label="前のページ"
        :disabled="page <= 1"
        @click="emit('update:page', page - 1)"
      >
        <v-icon icon="ui:chevron-left" size="18" />
      </v-btn>
      <v-btn
        icon
        size="28"
        variant="text"
        aria-label="次のページ"
        :disabled="page >= lastPage"
        @click="emit('update:page', page + 1)"
      >
        <v-icon icon="ui:chevron-right" size="18" />
      </v-btn>
    </template>
  </div>
</template>

<style scoped>
.table-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  padding: 8px 16px;
  min-height: 46px;
  border-top: 1px solid #e4e7ec;
  font-size: 13px;
  color: #667085;
}

.table-footer span {
  margin-right: 8px;
}
</style>
