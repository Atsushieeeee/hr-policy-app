<script setup lang="ts">
import { useDisplay } from 'vuetify'
import type { FaqSource } from '~/composables/api/admin/useFaqCandidates'
import type { ChatSource } from '~/composables/api/chat/useChat'

const open = defineModel<boolean>({ required: true })
const props = defineProps<{
  title: string
  saveLabel: string
  initialQuestion: string
  initialAnswer: string
  sources: FaqSource[]
  saving: boolean
  error: string | null
}>()
const emit = defineEmits<{ save: [value: { question: string; answer: string }] }>()

const { smAndDown } = useDisplay()

const MAX_QUESTION_LENGTH = 1000

const question = ref('')
const answer = ref('')

// 開くたびに、渡された内容を入れ直す（前回の編集を引きずらない）
watch(open, (isOpen) => {
  if (!isOpen) return
  question.value = props.initialQuestion
  answer.value = props.initialAnswer
})

const canSave = computed(
  () => question.value.trim() !== '' && answer.value.trim() !== '' && question.value.length <= MAX_QUESTION_LENGTH,
)

const save = () => {
  if (canSave.value && !props.saving) emit('save', { question: question.value.trim(), answer: answer.value.trim() })
}

// 根拠から、現在の規程のPDFをそのページで開く（チャットの根拠と同じ仕組み）
const policyFile = usePolicyFile()
const sourceOpen = ref(false)
const selected = ref<ChatSource | null>(null)

const openSource = async (source: FaqSource) => {
  selected.value = { article: source.article, page: source.page }
  sourceOpen.value = true
  await policyFile.load()
}

onBeforeUnmount(policyFile.release)
</script>

<template>
  <v-dialog v-model="open" max-width="640" :fullscreen="smAndDown" scrollable persistent>
    <v-card>
      <v-card-title>{{ title }}</v-card-title>

      <v-card-text class="d-flex flex-column ga-4">
        <div role="note" class="note">
          <v-icon icon="ui:warning" size="18" color="#B54708" />
          <span>AIの回答は、誤りを含むことがあります。規程の原文を確認してから、公開してください。</span>
        </div>

        <div class="d-flex flex-column ga-1">
          <label class="field-label" for="faq-question">質問</label>
          <v-textarea
            id="faq-question"
            v-model="question"
            rows="2"
            auto-grow
            hide-details
            :disabled="saving"
          />
          <span class="field-count">{{ question.length }} / {{ MAX_QUESTION_LENGTH }}</span>
        </div>
        <div class="d-flex flex-column ga-1">
          <label class="field-label" for="faq-answer">回答</label>
          <v-textarea id="faq-answer" v-model="answer" rows="5" auto-grow hide-details :disabled="saving" />
        </div>

        <div v-if="sources.length" class="d-flex align-center flex-wrap ga-2">
          <span class="text-caption text-medium-emphasis">根拠（押すと、規程のPDFを開きます）</span>
          <button v-for="(source, i) in sources" :key="i" type="button" class="source-chip" @click="openSource(source)">
            <v-icon icon="ui:file" size="14" />
            {{ source.article }}<template v-if="source.page">（p.{{ source.page }}）</template>
          </button>
        </div>

        <v-alert v-if="error" type="error" variant="tonal">{{ error }}</v-alert>
      </v-card-text>

      <v-card-actions>
        <v-spacer />
        <v-btn :disabled="saving" @click="open = false">キャンセル</v-btn>
        <v-btn color="primary" variant="flat" :loading="saving" :disabled="!canSave" @click="save">
          {{ saveLabel }}
        </v-btn>
      </v-card-actions>
    </v-card>

    <ChatSourceDialog
      v-model="sourceOpen"
      :source="selected"
      :url="policyFile.url.value"
      :loading="policyFile.loading.value"
      :error="policyFile.error.value"
      @retry="policyFile.load"
    />
  </v-dialog>
</template>

<style scoped>
.note {
  display: flex;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid #fec84b;
  border-radius: 10px;
  background: #fffaeb;
  color: #7a2e0e;
  font-size: 13px;
  line-height: 1.7;
}

.note .v-icon {
  margin-top: 2px;
}

.field-label {
  font-size: 13px;
  font-weight: 500;
  color: #344054;
}

.field-count {
  align-self: flex-end;
  font-size: 12px;
  color: #98a2b3;
}
</style>
