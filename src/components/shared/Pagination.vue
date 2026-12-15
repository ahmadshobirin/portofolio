<script setup lang="ts">
const props = defineProps<{
  currentPage: number;
  totalPages: number;
}>();

const emit = defineEmits<{
  (e: 'update:page', page: number): void;
}>();

const goToPage = (page: number) => {
  if (page >= 1 && page <= props.totalPages) {
    emit('update:page', page);
  }
};
</script>

<template>
  <div class="flex justify-center gap-2">
    <button
      @click="goToPage(currentPage - 1)"
      :disabled="currentPage === 1"
      class="pagination-button"
      :class="{ 'opacity-50 cursor-not-allowed': currentPage === 1 }"
      aria-label="Previous page"
    >
      Previous
    </button>
    
    <button
      v-for="page in totalPages"
      :key="page"
      @click="goToPage(page)"
      class="pagination-button"
      :class="[
        currentPage === page 
          ? 'bg-elegant-900 text-elegant-50'
          : 'hover:bg-elegant-200 hover:text-elegant-900'
      ]"
      :aria-current="currentPage === page ? 'page' : undefined"
    >
      {{ page }}
    </button>
    
    <button
      @click="goToPage(currentPage + 1)"
      :disabled="currentPage === totalPages"
      class="pagination-button"
      :class="{ 'opacity-50 cursor-not-allowed': currentPage === totalPages }"
      aria-label="Next page"
    >
      Next
    </button>
  </div>
</template>

<style scoped>
.pagination-button {
  @apply px-4 min-h-11 rounded-full bg-elegant-100 text-elegant-700 font-mono text-xs
         transition-colors duration-150 ease-out;
}
</style>