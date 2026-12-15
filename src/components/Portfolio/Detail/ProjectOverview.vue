<script setup lang="ts">
import type { Project } from '../../../types';

defineProps<{
  project: Project;
}>();
</script>

<template>
  <section>
    <h2 class="text-2xl font-medium tracking-tight mb-4 text-elegant-900">Project Overview</h2>
    <div class="space-y-4">
      <p v-for="paragraph in project.details?.overview" :key="paragraph" class="text-elegant-700 leading-relaxed">
        {{ paragraph }}
      </p>
    </div>
  </section>
</template>