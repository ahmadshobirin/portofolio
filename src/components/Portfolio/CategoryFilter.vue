<script setup lang="ts">
defineProps<{
  categories: string[];
  selectedCategory: string;
}>();

const emit = defineEmits<{
  (e: 'select', category: string): void;
}>();
</script>

<template>
  <div class="flex flex-wrap gap-2 mb-8">
    <button v-for="category in categories" :key="category"
      :class="[
        'px-4 min-h-11 rounded-full font-mono text-xs uppercase tracking-[0.12em] transition-colors',
        selectedCategory === category
          ? 'bg-elegant-900 text-elegant-50'
          : 'border border-elegant-300 text-elegant-700 hover:border-elegant-900 hover:text-elegant-900'
      ]"
      @click="emit('select', category)">
      {{ category }}
    </button>
  </div>
</template>