<script setup lang="ts">
import Navigation from '../components/Navigation.vue'
import Hero from '../components/Hero.vue'
import Career from '../components/Career.vue'
import Portfolio from '../components/Portfolio.vue'
import Contact from '../components/Contact.vue'
import Footer from '../components/shared/Footer.vue'
</script>

<template>
  <Navigation />
  <main id="main" class="pt-16">
    <Hero />
    <Career />
    <Portfolio />
    <Contact />
  </main>
  <Footer />
</template>
