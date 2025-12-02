<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <main class="page">
    <RouterView />
  </main>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 40px 16px;
}
</style>
