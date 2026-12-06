<script setup lang="ts">
const auth = useAuthStore()
const { logout } = useAuth()
const route = useRoute()

// 管理者画面にいるときは、管理画面へのボタンの代わりに、チャット画面へ戻るボタンを出す
const inAdmin = computed(() => route.path.startsWith('/admin'))

const onLogout = async () => {
  await logout()
  await navigateTo('/login')
}
</script>

<template>
  <v-app-bar flat height="56" class="app-header">
    <NuxtLink to="/chat" class="app-header__title text-decoration-none text-high-emphasis">就業規則アプリ</NuxtLink>
    <v-spacer />

    <span class="app-header__user">{{ auth.user?.name }}</span>

    <!-- ボタンはアイコンだけにして、名前はホバーのツールチップで示す -->
    <v-btn v-if="inAdmin" to="/chat" icon size="36" aria-label="チャットへ">
      <v-icon icon="ui:chat" size="20" />
      <v-tooltip activator="parent" text="チャットへ" />
    </v-btn>
    <v-btn v-else-if="auth.isAdmin" to="/admin/upload" icon size="36" aria-label="管理画面">
      <v-icon icon="ui:gear" size="20" />
      <v-tooltip activator="parent" text="管理画面" />
    </v-btn>

    <v-btn icon size="36" aria-label="ログアウト" @click="onLogout">
      <v-icon icon="ui:logout" size="20" />
      <v-tooltip activator="parent" text="ログアウト" />
    </v-btn>
  </v-app-bar>
</template>

<style scoped>
/* 下に、アプリのイメージカラーの線を引く */
.app-header {
  border-bottom: 2px solid rgb(var(--v-theme-primary)) !important;
}

.app-header :deep(.v-toolbar__content) {
  padding: 0 24px;
  gap: 4px;
}

.app-header__title {
  font-size: 17px;
  font-weight: 700;
}

.app-header__user {
  margin-right: 8px;
  font-size: 14px;
  color: #475467;
}

.app-header :deep(.v-btn--icon) {
  border-radius: 8px;
}
</style>
