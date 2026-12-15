<script setup lang="ts">
const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="bg-elegant-900 text-elegant-400">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div>
        <div class="font-mono text-xs">
          © {{ currentYear }} Ahmad Shobirin. All rights reserved.
        </div>
      </div>
    </div>
  </footer>
</template>
