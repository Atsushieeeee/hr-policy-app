<script setup lang="ts">
definePageMeta({ admin: true, layout: 'admin' })

const tab = ref<'candidates' | 'list'>('candidates')
</script>

<template>
  <div class="admin-page">
    <h1>FAQ</h1>

    <v-tabs v-model="tab" color="primary">
      <v-tab value="candidates">FAQ候補</v-tab>
      <v-tab value="list">FAQ一覧</v-tab>
    </v-tabs>

    <!-- タブを切り替えるたびに作り直し、最新の内容を読み込む -->
    <AdminFaqCandidates v-if="tab === 'candidates'" />
    <AdminFaqList v-else />
  </div>
</template>
