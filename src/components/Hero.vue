<script setup lang="ts">
import { projects } from '../data/portfolio';

const base = import.meta.env.BASE_URL;
const email = 'mailto:ahmadshobirin.dev@gmail.com';
const cv = `${base}${encodeURI('Ahmad-Shobirin-CV-2026.pdf')}`;
const photo = `${base}images/profile-snapseed-r.jpg`;

const facts = [
  { label: 'Since', value: '2017' },
  { label: 'Now at', value: 'Amartha' },
  { label: 'Projects', value: String(projects.length) },
];
</script>

<template>
  <section id="top" class="relative bg-elegant-50 overflow-hidden">
    <div
      class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[calc(100svh-4rem)] py-12 grid items-center gap-10 lg:gap-16 lg:grid-cols-12"
    >
      <div class="lg:col-span-7">
        <p class="enter label" style="--i: 0">
          Ahmad Shobirin · Software Engineer
        </p>
        <h1
          class="enter mt-4 text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.04em] leading-[1.02] text-elegant-900 text-balance"
          style="--i: 1"
        >
          Backend engineer building lending and payment systems in Go.
        </h1>
        <p class="enter mt-6 max-w-xl text-lg text-elegant-700 leading-relaxed" style="--i: 2">
          Nine years in production. At Amartha I work on loan origination, disbursement and
          installment payments. Before that I built ERP systems in Laravel.
        </p>

        <div class="enter mt-8 flex flex-col sm:flex-row gap-3" style="--i: 3">
          <a :href="email" class="btn-primary">Email me</a>
          <a
            :href="cv"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-secondary"
          >
            Download CV
          </a>
        </div>

        <dl class="enter mt-12 max-w-xl border-t border-elegant-300" style="--i: 4">
          <div
            v-for="fact in facts"
            :key="fact.label"
            class="flex items-baseline justify-between border-b border-elegant-200 py-3"
          >
            <dt class="label">{{ fact.label }}</dt>
            <dd class="text-lg font-medium text-elegant-900">{{ fact.value }}</dd>
          </div>
        </dl>
      </div>

      <div class="enter lg:col-span-5 w-full max-w-sm mx-auto lg:max-w-none" style="--i: 1">
        <img
          :src="photo"
          alt="Ahmad Shobirin"
          width="400"
          height="400"
          class="w-full aspect-[4/5] object-cover object-top rounded-lg grayscale contrast-105"
        />
      </div>
    </div>
    <div class="halftone pointer-events-none absolute inset-x-0 bottom-0 h-24 text-elegant-900/40" aria-hidden="true"></div>
  </section>
</template>
