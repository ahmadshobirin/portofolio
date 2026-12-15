import { ref, computed } from 'vue';
import { scrollToElement } from './smoothScroll';

export function usePagination<T>(itemsGetter: () => T[], itemsPerPage: number) {
  const currentPage = ref(1);
  
  const totalPages = computed(() => Math.ceil(itemsGetter().length / itemsPerPage));
  
  const paginatedItems = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return itemsGetter().slice(start, end);
  });

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages.value) {
      currentPage.value = page;
      const list = document.getElementById('portfolio');
      if (list) scrollToElement(list);
    }
  };

  return {
    currentPage,
    totalPages,
    paginatedItems,
    goToPage
  };
}