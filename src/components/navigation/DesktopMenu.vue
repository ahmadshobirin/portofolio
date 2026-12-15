<script setup lang="ts">
import type { NavigationItem } from '../../types';

defineProps<{
  navigation: NavigationItem[];
  onNavClick: (href: string) => void;
}>();
</script>

<template>
  <div class="hidden md:flex items-center space-x-8">
    <button v-for="item in navigation" 
      :key="item.name"
      @click="onNavClick(item.href)"
      class="label px-3 py-2 min-h-11 hover:text-elegant-900">
      <span class="link-draw pb-0.5">{{ item.name }}</span>
    </button>
  </div>
</template>