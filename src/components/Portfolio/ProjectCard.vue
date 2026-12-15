<script setup lang="ts">
import type { Project } from '../../types';
import ProjectCover from './ProjectCover.vue';
import TechTag from '../shared/TechTag.vue';

defineProps<{
  project: Project;
}>();
</script>

<template>
  <div class="flex flex-col bg-elegant-100 rounded-lg overflow-hidden border border-elegant-200 hover:border-elegant-900 hover:-translate-y-0.5 transition-[transform,border-color] duration-200 ease-out">
    <ProjectCover :project="project" />
    <div class="flex flex-1 flex-col p-6 space-y-4">
      <h3 class="text-xl font-medium tracking-tight text-elegant-900">{{ project.title }}</h3>
      <p class="text-elegant-700">{{ project.description }}</p>
      <div v-if="project.technologies.length" class="flex flex-wrap gap-2">
        <TechTag v-for="tech in project.technologies" :key="tech" :name="tech" />
      </div>
      <div class="pt-4 mt-auto">
        <router-link :to="{ name: 'portfolio-detail', params: { id: project.id } }"
          class="btn-primary">
          View Details
        </router-link>
      </div>
    </div>
  </div>
</template>