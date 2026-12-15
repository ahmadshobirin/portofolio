<script setup lang="ts">
import { computed } from 'vue';
import type { Project } from '../../types';

const props = withDefaults(
  defineProps<{
    project: Project;
    size?: 'card' | 'hero';
  }>(),
  { size: 'card' },
);

const tones: Record<string, string> = {
  Backend: 'bg-elegant-900 text-elegant-50',
  'Full Stack': 'bg-elegant-700 text-elegant-50',
  Mobile: 'bg-elegant-500 text-elegant-900',
  Web: 'bg-elegant-200 text-elegant-900',
};
const tone = computed(() =>
  tones[props.project.category] ?? 'bg-elegant-700 text-elegant-50',
);
const height = computed(() => (props.size === 'hero' ? 'h-40 sm:h-56' : 'h-48'));
</script>

<template>
  <img
    v-if="project.image"
    :src="project.image"
    :alt="project.title"
    :class="['w-full object-cover', height]"
    loading="lazy"
  />
  <div v-else :class="['relative overflow-hidden flex flex-col justify-between p-6', tone, height]" role="img" :aria-label="project.title">
    <div class="halftone absolute inset-0 opacity-25" style="--fade: to bottom left" aria-hidden="true"></div>
    <span class="label relative !text-current opacity-80">{{ project.category }}</span>
    <div class="relative">
      <span class="block text-4xl sm:text-5xl font-medium tracking-[-0.04em] leading-none">{{ project.year }}</span>
      <span class="mt-3 block font-mono text-xs opacity-80">{{ project.client }}</span>
    </div>
  </div>
</template>
