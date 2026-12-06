<script setup lang="ts">
import { useDisplay } from 'vuetify'

const auth = useAuthStore()
const { mdAndUp } = useDisplay()

// 左のナビを、アイコンだけの幅に閉じられる
const rail = ref(false)

const items = [
  { title: '就業規則', to: '/admin/upload', icon: 'ui:doc' },
  { title: '管理者一覧', to: '/admin/list', icon: 'ui:users' },
  { title: 'FAQ', to: '/admin/faq', icon: 'ui:help' },
  { title: '監査ログ', to: '/admin/audit-logs', icon: 'ui:history' },
]
</script>

<template>
  <div>
    <CommonAppHeader v-if="auth.isLoggedIn" />

    <v-navigation-drawer v-if="mdAndUp" permanent width="220" rail-width="64" :rail="rail" class="admin-nav">
      <div class="admin-nav__toggle" :class="{ 'admin-nav__toggle--rail': rail }">
        <v-btn
          icon
          size="36"
          variant="text"
          color="medium-emphasis"
          :aria-label="rail ? 'メニューを開く' : 'メニューを閉じる'"
          :aria-expanded="!rail"
          @click="rail = !rail"
        >
          <v-icon icon="ui:panel" size="20" />
          <v-tooltip activator="parent" :text="rail ? 'メニューを開く' : 'メニューを閉じる'" />
        </v-btn>
      </div>
      <v-list nav>
        <v-list-item
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          :prepend-icon="item.icon"
          :title="rail ? undefined : item.title"
          :aria-label="item.title"
          color="primary"
        >
          <v-tooltip v-if="rail" activator="parent" location="end" :text="item.title" />
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <!-- 画面が狭いときは、左のナビの代わりに、上にタブで表示する -->
      <v-tabs v-if="!mdAndUp" color="primary" class="admin-tabs">
        <v-tab v-for="item in items" :key="item.to" :to="item.to">{{ item.title }}</v-tab>
      </v-tabs>
      <slot />
    </v-main>
  </div>
</template>

<style scoped>
.admin-nav :deep(.v-navigation-drawer__content) {
  padding: 12px 8px 16px;
}

.admin-nav__toggle {
  display: flex;
  justify-content: flex-end;
  padding-bottom: 8px;
}

.admin-nav__toggle--rail {
  justify-content: center;
}

.admin-nav :deep(.v-list) {
  padding: 0;
}

.admin-nav :deep(.v-list-item) {
  min-height: 40px;
  padding: 0 12px;
  margin-bottom: 4px;
  border-radius: 8px;
  font-size: 14px;
}

.admin-nav :deep(.v-list-item--active) {
  font-weight: 500;
}

.admin-nav :deep(.v-list-item__prepend > .v-icon) {
  font-size: 20px;
  margin-inline-end: 12px;
  opacity: 1;
}

.admin-nav :deep(.v-list-item__spacer) {
  width: 0 !important;
}

.admin-nav :deep(.v-list-item) {
  --v-activated-opacity: 0.08;
}

.admin-nav :deep(.v-list-item-title) {
  font-size: 14px;
  font-weight: 400;
}

.admin-nav :deep(.v-list-item--active .v-list-item-title) {
  font-weight: 500;
}

/* アイコンだけのときは、中央に寄せる */
.admin-nav.v-navigation-drawer--rail :deep(.v-list-item) {
  display: flex;
  padding: 0;
  justify-content: center;
}

.admin-nav.v-navigation-drawer--rail :deep(.v-list-item__content) {
  display: none;
}

.admin-nav.v-navigation-drawer--rail :deep(.v-list-item__prepend > .v-icon) {
  margin-inline-end: 0;
}

.admin-tabs {
  padding: 0 16px;
  background: #fff;
}
</style>
