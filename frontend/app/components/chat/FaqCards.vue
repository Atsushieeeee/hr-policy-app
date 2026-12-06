<script setup lang="ts">
import type { PublicFaq } from '~/composables/api/chat/usePublicFaqs'
import type { ChatSource } from '~/composables/api/chat/useChat'

defineProps<{
  items: PublicFaq[]
  loading: boolean
  error: string | null
}>()
const emit = defineEmits<{ view: [faq: PublicFaq]; 'open-source': [source: ChatSource]; retry: [] }>()

// 開いているカードは、1枚だけ。閉じて開き直しても、表示回数は1回しか数えない
const openId = ref<number | null>(null)
const viewed = new Set<number>()

const toggle = (faq: PublicFaq) => {
  if (openId.value === faq.id) {
    openId.value = null
    return
  }
  openId.value = faq.id
  if (!viewed.has(faq.id)) {
    viewed.add(faq.id)
    emit('view', faq)
  }
}
</script>

<template>
  <section v-if="loading || error || items.length" aria-labelledby="faq-title" class="faq">
    <h2 id="faq-title" class="faq__title">よくある質問</h2>

    <div v-if="loading" class="d-flex justify-center pa-4">
      <v-progress-circular indeterminate size="24" />
    </div>
    <v-alert v-else-if="error" type="error" variant="tonal" density="compact">
      よくある質問を読み込めませんでした。
      <div class="mt-2">
        <v-btn size="small" variant="outlined" @click="emit('retry')">もう一度読み込む</v-btn>
      </div>
    </v-alert>

    <div v-else class="faq__grid">
      <template v-for="faq in items" :key="faq.id">
        <div v-if="openId === faq.id" class="faq-card faq-card--open">
          <button type="button" class="faq-card__head" aria-expanded="true" @click="toggle(faq)">
            <span>{{ faq.question }}</span>
            <v-icon icon="ui:chevron-up" size="18" color="#667085" />
          </button>
          <div class="faq-card__body">
            <span class="faq-card__chip">FAQ</span>
            <p class="faq-card__answer">{{ faq.answer }}</p>
            <div v-if="faq.sources.length" class="faq-card__sources">
              <span class="faq-card__label">根拠</span>
              <button
                v-for="s in faq.sources"
                :key="`${s.article}-${s.page}`"
                type="button"
                class="source-chip"
                @click="emit('open-source', s)"
              >
                <v-icon icon="ui:file" size="14" />
                {{ s.article }}<template v-if="s.page">（p.{{ s.page }}）</template>
              </button>
            </div>
            <p class="faq-card__note">管理者が確認したFAQの回答です。最終的な判断は人事担当にご確認ください。</p>
          </div>
        </div>

        <button v-else type="button" class="faq-card faq-card--closed" aria-expanded="false" @click="toggle(faq)">
          <span class="faq-card__question">{{ faq.question }}</span>
          <span class="faq-card__preview">{{ faq.answer }}</span>
        </button>
      </template>
    </div>
  </section>
</template>

<style scoped>
.faq {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq__title {
  font-size: 14px;
  font-weight: 700;
  color: #475467;
}

.faq__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  align-items: start;
}

.faq-card {
  box-sizing: border-box;
  width: 100%;
  background: #fff;
  border-radius: 12px;
  color: #505050;
  text-align: left;
}

.faq-card--closed {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: 16px 18px;
  border: 1px solid #e4e7ec;
  cursor: pointer;
}

.faq-card--closed:hover {
  border-color: #d0d5dd;
}

.faq-card__question {
  font-size: 15px;
  font-weight: 700;
  line-height: 1.5;
}

.faq-card__preview {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  font-size: 13px;
  line-height: 1.7;
  color: #667085;
}

.faq-card--open {
  grid-column: 1 / -1;
  overflow: hidden;
  border: 1px solid rgb(var(--v-theme-primary));
  box-shadow: 0 4px 12px rgba(16, 24, 40, 0.08);
}

.faq-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-sizing: border-box;
  width: 100%;
  padding: 16px 20px;
  font-size: 15px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}

.faq-card__body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 20px 18px;
}

.faq-card__chip {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: 11px;
  background: #eef2f6;
  color: #475467;
  font-size: 12px;
  font-weight: 500;
}

.faq-card__answer {
  margin: 0;
  font-size: 15px;
  line-height: 1.8;
  white-space: pre-wrap;
}

.faq-card__sources {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.faq-card__label {
  font-size: 12px;
  color: #667085;
}

.faq-card__note {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: #667085;
}
</style>
