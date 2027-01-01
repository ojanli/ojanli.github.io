<script setup>
import { language, setLanguage, t } from '../projects/mylife/services/locale.js'
</script>

<template>
  <div class="language-toggle" role="group" :aria-label="t('language.label')">
    <button type="button" :aria-label="t('language.fa')" :aria-pressed="language === 'fa'" @click="setLanguage('fa')">FA</button>
    <span aria-hidden="true">/</span>
    <button type="button" :aria-label="t('language.en')" :aria-pressed="language === 'en'" @click="setLanguage('en')">EN</button>
  </div>
</template>

<style scoped>
.language-toggle { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; color: #a0a197; font: inherit; font-size: 10px; }
.language-toggle button { padding: 4px 3px; border: 0; background: transparent; color: inherit; cursor: pointer; font: inherit; }
.language-toggle button[aria-pressed='true'] { color: #626b48; font-weight: 700; }
.language-toggle button:focus-visible { border-radius: 3px; outline: 2px solid #9ba384; outline-offset: 2px; }
</style>
