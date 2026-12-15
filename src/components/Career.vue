<script setup lang="ts">
import { careerPositions } from '../data/portfolio';
import { skillGroups, education } from '../data/profile';
import SkillsList from './about/SkillsList.vue';
import TechTag from './shared/TechTag.vue';
</script>

<template>
  <section id="career" class="bg-elegant-100">
    <div class="section-container grid gap-12 lg:grid-cols-12">
      <div class="lg:col-span-4">
        <div class="lg:sticky lg:top-24">
          <h2 class="section-title">Experience</h2>
          <p class="text-elegant-700 leading-relaxed mb-8">
            I build backend systems for lending and payments in Go, on clean and modular
            architecture. I have co-designed and co-led platforms end to end, and earlier led ERP
            and retail projects in Laravel, working with clients directly.
          </p>
          <SkillsList :groups="skillGroups" />
          <div class="mt-8">
            <h3 class="label mb-2">Education</h3>
            <p class="text-elegant-900 font-medium">{{ education.school }}</p>
            <p class="text-elegant-700">{{ education.program }}, {{ education.period }}</p>
          </div>
        </div>
      </div>

      <ol class="lg:col-span-8 border-l border-elegant-300 pl-8 space-y-12">
        <li v-for="position in careerPositions" :key="position.title + position.company" class="relative">
          <span
            class="absolute -left-[37px] top-2 h-2.5 w-2.5 rounded-full bg-elegant-900 ring-4 ring-elegant-100"
            aria-hidden="true"
          ></span>
          <p class="label">{{ position.period }}</p>
          <h3 class="mt-1 text-xl font-medium tracking-tight text-elegant-900">{{ position.title }}</h3>
          <p class="text-elegant-700">{{ position.company }}</p>
          <p class="mt-3 text-elegant-700 leading-relaxed">{{ position.description }}</p>
          <ul class="mt-4 flex flex-wrap gap-2">
            <li v-for="tech in position.technologies" :key="tech"><TechTag :name="tech" /></li>
          </ul>
        </li>
      </ol>
    </div>
  </section>
</template>
