<script setup lang="ts">
import { ref } from 'vue';
import { useScrollNavigation } from '../composables/useScrollNavigation';
import DesktopMenu from './navigation/DesktopMenu.vue';
import MobileMenu from './navigation/MobileMenu.vue';
import MobileMenuButton from './navigation/MobileMenuButton.vue';

const isMenuOpen = ref(false);
const { scrollToSection } = useScrollNavigation();

const navigation = [
  { name: 'Experience', href: 'career' },
  { name: 'Portfolio', href: 'portfolio' },
  { name: 'Contact', href: 'contact' },
];

const handleNavClick = (sectionId: string) => {
  isMenuOpen.value = false;
  scrollToSection(sectionId);
};

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};
</script>

<template>
  <nav aria-label="Primary" class="bg-elegant-50/90 backdrop-blur border-b border-elegant-200 fixed w-full top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between h-16">
        <div class="flex items-center">
          <router-link to="/" class="text-xl font-medium tracking-tighter text-elegant-900">Shob</router-link>
        </div>
        
        <div class="flex items-center">
          <DesktopMenu 
            :navigation="navigation"
            :onNavClick="handleNavClick"
          />
          <MobileMenuButton 
            :isOpen="isMenuOpen"
            :onClick="toggleMenu"
            class="md:hidden"
          />
        </div>
      </div>
    </div>

    <MobileMenu 
      :isOpen="isMenuOpen"
      :navigation="navigation"
      :onNavClick="handleNavClick"
    />
  </nav>
</template>