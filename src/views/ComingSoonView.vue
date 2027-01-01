<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  projectName: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <main class="coming-soon">
    <RouterLink class="brand" to="/">OJANLI</RouterLink>
    <p class="eyebrow">PROJECT IN PROGRESS</p>
    <h1>{{ projectName }}</h1>
    <p>This project is taking shape. Check back soon.</p>
    <RouterLink class="back-link" to="/">← Back to projects</RouterLink>
  </main>
</template>

<style scoped>
.coming-soon {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 32px max(24px, calc((100vw - 720px) / 2));
  background: #f7f5ef;
  color: #292c23;
  font-family: Inter, 'Segoe UI', Tahoma, sans-serif;
}

.brand {
  position: absolute;
  top: 32px;
  color: inherit;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-decoration: none;
}

.eyebrow {
  margin: 0 0 12px;
  color: #777a6d;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.13em;
}

h1 {
  margin: 0;
  font-size: clamp(44px, 8vw, 72px);
  font-weight: 500;
  letter-spacing: -0.05em;
}

.coming-soon > p:not(.eyebrow) {
  color: #74766c;
}

.back-link {
  margin-top: 18px;
  color: #68734e;
  font-size: 13px;
  text-decoration: none;
}
</style>
