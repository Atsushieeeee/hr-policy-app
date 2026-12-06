<script setup lang="ts">
import type { ChatMessage, ChatSource } from '~/composables/api/chat/useChat'

defineProps<{ message: ChatMessage }>()
defineEmits<{ 'open-source': [source: ChatSource] }>()
</script>

<template>
  <div class="answer">
    <span v-if="message.fromFaq" class="answer__chip">FAQより</span>
    <div class="answer__body" :class="{ 'answer__body--none': !message.found }">
      <v-icon v-if="!message.found" icon="ui:warning" size="18" color="warning" class="answer__icon" />
      <span>{{ message.content }}</span>
    </div>
    <div v-if="message.sources.length" class="answer__sources">
      <span class="answer__label">根拠</span>
      <button
        v-for="s in message.sources"
        :key="`${s.article}-${s.page}`"
        type="button"
        class="source-chip"
        @click="$emit('open-source', s)"
      >
        <v-icon icon="ui:file" size="14" />
        {{ s.article }}<template v-if="s.page">（p.{{ s.page }}）</template>
      </button>
    </div>
    <p class="answer__note">
      <template v-if="message.fromFaq">
        管理者が確認したFAQの回答です。最終的な判断は人事担当にご確認ください。
      </template>
      <template v-else>本回答は就業規則の記載に基づく案内です。最終的な判断は人事担当にご確認ください。</template>
    </p>
  </div>
</template>

<style scoped>
.answer {
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 92%;
}

.answer__chip {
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

.answer__body {
  padding: 16px 18px;
  border: 1px solid #e4e7ec;
  border-radius: 14px 14px 14px 4px;
  background: #fff;
  font-size: 15px;
  line-height: 1.8;
  white-space: pre-wrap;
}

.answer__body--none {
  display: flex;
  gap: 10px;
  border-color: rgba(var(--v-theme-warning), 0.6);
}

.answer__icon {
  flex: none;
  margin-top: 4px;
}

.answer__sources {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.answer__label {
  font-size: 12px;
  color: #667085;
}

.answer__note {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: #667085;
}
</style>
