<script setup lang="ts">
import type { Project } from '../../../types';

defineProps<{
  project: Project;
}>();
</script>

<template>
  <section>
    <h2 class="text-2xl font-medium tracking-tight mb-4 text-elegant-900">Challenges</h2>
    <ul class="space-y-2">
      <li v-for="challenge in project.details?.challenges" :key="challenge" class="flex items-start gap-2">
        <span class="text-accent-600 mt-1">•</span>
        <span class="text-elegant-700">{{ challenge }}</span>
      </li>
    </ul>
  </section>
</template>
