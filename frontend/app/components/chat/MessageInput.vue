<script setup lang="ts">
const MAX_LENGTH = 1000

const question = defineModel<string>({ required: true })
const props = defineProps<{
  disabled: boolean
  sending: boolean
}>()
const emit = defineEmits<{ send: [] }>()

const canSend = computed(
  () =>
    question.value.trim().length > 0 &&
    question.value.length <= MAX_LENGTH &&
    !props.sending &&
    !props.disabled,
)

const send = () => {
  if (canSend.value) emit('send')
}

// 日本語入力の変換確定のEnterでは送信しない。Shift+Enter は改行
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault()
    send()
  }
}
</script>

<template>
  <div>
    <div class="input" :class="{ 'input--disabled': disabled }">
      <textarea
        v-model="question"
        class="input__field"
        rows="1"
        placeholder="質問を入力してください"
        aria-label="質問"
        :maxlength="MAX_LENGTH"
        :disabled="disabled"
        @keydown="onKeydown"
      />
      <v-btn
        color="primary"
        icon
        size="40"
        rounded="lg"
        aria-label="送信"
        :disabled="!canSend"
        :loading="sending"
        @click="send"
      >
        <v-icon icon="ui:arrow-up" size="18" />
      </v-btn>
    </div>
    <p class="input__hint">Enterで送信、Shift+Enterで改行</p>
  </div>
</template>

<style scoped>
.input {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  padding: 8px 8px 8px 16px;
  border: 1px solid #d0d5dd;
  border-radius: 14px;
  background: #fff;
}

.input:focus-within {
  border-color: rgb(var(--v-theme-primary));
}

.input__field {
  flex: 1;
  max-height: 160px;
  padding: 8px 0;
  border: 0;
  outline: 0;
  resize: none;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: 15px;
  line-height: 1.7;
  field-sizing: content;
}

.input__hint {
  margin: 8px 0 0;
  text-align: center;
  font-size: 12px;
  color: #98a2b3;
}
</style>
