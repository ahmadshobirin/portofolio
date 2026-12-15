<script setup lang="ts">
import { RouterView } from 'vue-router'
</script>

<template>
  <a
    href="#main"
    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-elegant-900 focus:px-4 focus:py-2 focus:text-elegant-50"
  >
    Skip to content
  </a>
  <RouterView />
</template>