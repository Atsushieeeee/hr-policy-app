<script setup lang="ts">
const route = useRoute()
const { login, loading, error } = useAuth()

const email = ref('')
const password = ref('')

const canSubmit = computed(() => email.value.trim() !== '' && password.value !== '' && !loading.value)

const submit = async () => {
  if (!canSubmit.value) return
  const ok = await login(email.value.trim(), password.value)
  if (ok) {
    await navigateTo(safeRedirect(route.query.redirect))
  }
}
</script>

<template>
  <div class="login">
    <div class="login__head">
      <h1 class="login__title">就業規則アプリ</h1>
      <p class="login__lead">就業規則について、チャットで質問できます</p>
    </div>
    <v-card class="login__card" width="400" max-width="100%">
      <v-form class="d-flex flex-column ga-5" @submit.prevent="submit">
        <div class="d-flex flex-column ga-1">
          <label class="login__label" for="login-email">メールアドレス</label>
          <v-text-field
            id="login-email"
            v-model="email"
            type="email"
            autocomplete="username"
            hide-details
            :disabled="loading"
          />
        </div>
        <div class="d-flex flex-column ga-1">
          <label class="login__label" for="login-password">パスワード</label>
          <v-text-field
            id="login-password"
            v-model="password"
            type="password"
            autocomplete="current-password"
            hide-details
            :disabled="loading"
          />
        </div>
        <v-alert v-if="error" type="error" variant="tonal">{{ error }}</v-alert>
        <v-btn class="login__submit" type="submit" color="primary" block :disabled="!canSubmit" :loading="loading">
          ログイン
        </v-btn>
      </v-form>
    </v-card>
  </div>
</template>

<style scoped>
.login {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 24px;
  min-height: calc(100dvh - 48px);
  padding: 48px 16px;
}

.login__head {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.login__title {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.02em !important;
}

.login__lead {
  margin: 0;
  font-size: 14px;
  color: #667085;
}

.login__card {
  padding: 32px;
  border-radius: 12px;
}

.login__label {
  font-size: 13px;
  font-weight: 500;
  color: #344054;
}

.login__card :deep(.v-input) {
  --v-input-control-height: 44px;
}

.login__card :deep(.v-field) {
  --v-field-padding-top: 0;
  --v-field-padding-bottom: 0;
  border-radius: 8px;
}

.login__card :deep(.v-field__input) {
  min-height: 44px;
  padding-top: 0;
  padding-bottom: 0;
}

.login__submit {
  height: 44px !important;
  font-size: 15px;
  font-weight: 500;
}
</style>
