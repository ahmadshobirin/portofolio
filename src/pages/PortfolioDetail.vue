<script setup lang="ts">
import { computed, watchEffect, onUnmounted } from 'vue';
import { useRoute } from 'vue-router';
import { projects } from '../data/portfolio';
import ProjectOverview from '../components/Portfolio/Detail/ProjectOverview.vue';
import ProjectChallenges from '../components/Portfolio/Detail/ProjectChallenges.vue';
import ProjectResults from '../components/Portfolio/Detail/ProjectResults.vue';
import ProjectFeatures from '../components/Portfolio/Detail/ProjectFeatures.vue';
import ProjectCover from '../components/Portfolio/ProjectCover.vue';
import ProjectSidebar from '../components/Portfolio/Detail/ProjectSidebar.vue';

const route = useRoute();
const projectId = computed(() => route.params.id as string);
const project = computed(() => projects.find(p => p.id === projectId.value));

const defaultTitle = document.title;
watchEffect(() => {
  document.title = project.value ? `${project.value.title} · Ahmad Shobirin` : defaultTitle;
});
onUnmounted(() => {
  document.title = defaultTitle;
});
</script>

<template>
  <main v-if="project" id="main" class="min-h-screen bg-elegant-50 pt-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-12">
        <div class="flex items-center gap-4 mb-6">
          <router-link to="/" class="text-accent-700 hover:text-accent-800">
            ← Back to Portfolio
          </router-link>
          <span class="text-sm px-3 py-1 border border-elegant-300 text-elegant-700 rounded-full font-mono text-xs">
            {{ project.category }}
          </span>
        </div>
        <h1 class="text-4xl sm:text-5xl font-medium tracking-[-0.04em] text-elegant-900 mb-4">{{ project.title }}</h1>
        <p class="text-xl text-elegant-700">{{ project.description }}</p>
      </div>

      <!-- Project Image -->
      <div class="mb-12">
        <ProjectCover :project="project" size="hero" class="rounded-lg overflow-hidden" />
      </div>

      <!-- Project Details -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <!-- Main Content -->
        <div class="lg:col-span-2 space-y-12">
          <ProjectOverview :project="project" />
          <ProjectChallenges v-if="project.details?.challenges?.length" :project="project" />
          <ProjectResults v-if="project.details?.results?.length" :project="project" />
          <ProjectFeatures v-if="project.details?.features?.length" :project="project" />
        </div>

        <!-- Sidebar -->
        <ProjectSidebar :project="project" />
      </div>
    </div>
  </main>
</template>