<script setup lang="ts">
import type { SkillGroup } from '../../types';
import TechTag from '../shared/TechTag.vue';

defineProps<{
  groups: SkillGroup[];
}>();
</script>

<template>
  <div class="space-y-5">
    <div v-for="group in groups" :key="group.label">
      <h3 class="label mb-2">{{ group.label }}</h3>
      <ul class="flex flex-wrap gap-2">
        <li v-for="item in group.items" :key="item"><TechTag :name="item" /></li>
      </ul>
    </div>
  </div>
</template>
