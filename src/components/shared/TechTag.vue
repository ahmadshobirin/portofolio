<script setup lang="ts">
import { techIcons } from '../../data/techIcons';

defineProps<{
  name: string;
}>();
</script>

<template>
  <span class="tag inline-flex items-center gap-1.5">
    <svg
      v-if="techIcons[name]"
      class="h-3.5 w-3.5 shrink-0"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path :d="techIcons[name]" />
    </svg>
    {{ name }}
  </span>
</template>
