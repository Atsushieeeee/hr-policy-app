<script setup lang="ts">
import type { PublicFaq } from '~/composables/api/chat/usePublicFaqs'

// 会話の途中で使う、よくある質問のパネル。閉じておけば、1行の帯になり、会話を広く見せられる
const open = defineModel<boolean>({ required: true })
defineProps<{
  items: PublicFaq[]
  loading: boolean
  error: string | null
  /** FAQの回答を取得している間は、選べなくする */
  busy: boolean
}>()
const emit = defineEmits<{ select: [faq: PublicFaq]; retry: [] }>()
</script>

<template>
  <section aria-label="よくある質問" class="panel">
    <button type="button" class="panel__head" :aria-expanded="open" @click="open = !open">
      <span class="d-inline-flex align-center ga-2">
        <v-icon icon="ui:help" size="16" />
        よくある質問
        <span v-if="items.length" class="panel__count">{{ items.length }}件</span>
      </span>
      <v-icon :icon="open ? 'ui:chevron-up' : 'ui:chevron-down'" size="18" />
    </button>

    <div v-if="open" class="panel__body">
      <div v-if="loading" class="d-flex justify-center pa-2">
        <v-progress-circular indeterminate size="24" />
      </div>
      <v-alert v-else-if="error" type="error" variant="tonal" density="compact">
        よくある質問を読み込めませんでした。
        <div class="mt-2">
          <v-btn size="small" variant="outlined" @click="emit('retry')">もう一度読み込む</v-btn>
        </div>
      </v-alert>
      <div v-else class="panel__cards">
        <button v-for="faq in items" :key="faq.id" type="button" class="mini" :disabled="busy" @click="emit('select', faq)">
          <span class="mini__question">{{ faq.question }}</span>
          <span class="mini__preview">{{ faq.answer }}</span>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.panel {
  flex: none;
  overflow: hidden;
  border: 1px solid #e4e7ec;
  border-radius: 12px;
  background: #fff;
}

.panel__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-sizing: border-box;
  width: 100%;
  height: 40px;
  padding: 0 14px;
  font-size: 14px;
  font-weight: 700;
  color: #475467;
  text-align: left;
}

.panel__count {
  font-size: 12px;
  font-weight: 400;
  color: #667085;
}

.panel__body {
  padding: 0 14px 14px;
}

.panel__cards {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
}

.mini {
  display: flex;
  flex: none;
  flex-direction: column;
  gap: 6px;
  box-sizing: border-box;
  width: 260px;
  padding: 12px 14px;
  border: 1px solid #e4e7ec;
  border-radius: 12px;
  background: #fff;
  color: #505050;
  text-align: left;
  scroll-snap-align: start;
}

.mini:hover:not(:disabled) {
  border-color: #d0d5dd;
}

.mini__question {
  font-size: 14px;
  font-weight: 700;
  line-height: 1.5;
}

.mini__preview {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-size: 12px;
  line-height: 1.6;
  color: #667085;
}
</style>
