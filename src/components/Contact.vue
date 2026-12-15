<script setup lang="ts">
const emailAddress = 'ahmadshobirin.dev@gmail.com';
const linkedin = 'https://www.linkedin.com/in/ahmad-shobirin';
</script>

<template>
  <section id="contact" class="bg-elegant-900 text-elegant-50">
    <div class="section-container min-h-[60svh] flex flex-col justify-center">
      <h2 class="text-3xl sm:text-5xl font-medium tracking-[-0.04em] max-w-3xl text-balance">
        Have a backend or ERP project to build?
      </h2>
      <p class="mt-6 max-w-xl text-lg text-elegant-400">
        I take on backend and full-stack work. Email is the quickest way to reach me.
      </p>
      <div class="mt-10 flex flex-col sm:flex-row sm:items-center gap-6">
        <a
          :href="`mailto:${emailAddress}`"
          class="inline-flex items-center justify-center min-h-11 rounded-full bg-elegant-50 px-6 py-3 text-base font-medium text-elegant-900 hover:bg-elegant-200 active:scale-[0.98] transition duration-150 ease-out"
        >
          Email me
        </a>
        <a
          :href="linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center min-h-11 text-elegant-50"
        >
          <span class="link-draw border-b border-elegant-600 pb-0.5">LinkedIn</span>
        </a>
      </div>
    </div>
  </section>
</template>
