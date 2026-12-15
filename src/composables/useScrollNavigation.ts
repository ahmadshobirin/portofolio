import { useRouter } from 'vue-router';
import { scrollToElement } from './smoothScroll';

export function useScrollNavigation() {
  const router = useRouter();

  const scrollToSection = async (sectionId: string) => {
    // Remove the '#' if it exists
    const cleanSectionId = sectionId.replace('#', '');
    
    // If we're not on the home page, navigate there first
    if (router.currentRoute.value.name !== 'home') {
      await router.push('/');
      // Wait for the DOM to update
      await new Promise(resolve => setTimeout(resolve, 100));
    }

    const element = document.getElementById(cleanSectionId);
    if (element) {
      scrollToElement(element);
    }
  };

  return {
    scrollToSection
  };
}