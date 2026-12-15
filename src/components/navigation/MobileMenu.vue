<script setup lang="ts">
import type { NavigationItem } from '../../types';

defineProps<{
  isOpen: boolean;
  navigation: NavigationItem[];
  onNavClick: (href: string) => void;
}>();
</script>

<template>
  <div v-show="isOpen" id="mobile-menu" class="md:hidden">
    <div class="px-2 pt-2 pb-3 space-y-1">
      <button v-for="item in navigation" 
        :key="item.name"
        @click="onNavClick(item.href)"
        class="block w-full text-left px-3 min-h-11 label hover:text-elegant-900">
        {{ item.name }}
      </button>
    </div>
  </div>
</template>