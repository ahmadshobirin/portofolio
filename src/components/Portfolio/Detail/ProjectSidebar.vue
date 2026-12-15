<script setup lang="ts">
import type { Project } from '../../../types';
import TechTag from '../../shared/TechTag.vue';

defineProps<{
  project: Project;
}>();
</script>

<template>
  <div class="space-y-8">
    <!-- Technologies -->
    <section v-if="project.technologies.length">
      <h2 class="text-2xl font-medium tracking-tight mb-4 text-elegant-900">Technologies Used</h2>
      <div class="flex flex-wrap gap-2">
        <TechTag v-for="tech in project.technologies" :key="tech" :name="tech" />
      </div>
    </section>

    <!-- Details -->
    <section>
      <h2 class="text-2xl font-medium tracking-tight mb-4 text-elegant-900">Details</h2>
      <dl class="space-y-3">
        <div>
          <dt class="label">Year</dt>
          <dd class="text-elegant-900">{{ project.year }}</dd>
        </div>
        <div>
          <dt class="label">Client</dt>
          <dd class="text-elegant-900">{{ project.client }}</dd>
        </div>
        <div>
          <dt class="label">Category</dt>
          <dd class="text-elegant-900">{{ project.category }}</dd>
        </div>
      </dl>
    </section>

    <!-- Links -->
    <section v-if="project.details?.demoUrl || project.details?.githubUrl">
      <h2 class="text-2xl font-medium tracking-tight mb-4 text-elegant-900">Project Links</h2>
      <div class="space-y-3">
        <a v-if="project.details?.demoUrl"
          :href="project.details.demoUrl"
          target="_blank"
          class="btn-primary block w-full text-center">
          View Live Demo
        </a>
        <a v-if="project.details?.githubUrl"
          :href="project.details.githubUrl"
          target="_blank"
          class="btn-secondary block w-full text-center">
          View on GitHub
        </a>
      </div>
    </section>
  </div>
</template>