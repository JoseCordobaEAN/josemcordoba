<script setup lang="ts">
import type { Role } from '@/content/experience'

defineProps<{ role: Role }>()
</script>

<template>
  <article class="grid gap-x-12 gap-y-4 py-10 md:grid-cols-[12rem_1fr] md:py-12">
    <div class="flex flex-wrap items-center gap-x-6 gap-y-4 md:block">
      <p class="text-muted">{{ role.years }}</p>
      <!-- The name is right beside it, so the logo itself needs no description. -->
      <span
        v-if="role.logo"
        class="inline-flex h-14 items-center rounded-xl md:mt-4"
        :class="{
          'bg-white px-4 py-2.5': !role.logo.look,
          'bg-ink px-4 py-2.5': role.logo.look === 'light',
          'bg-ink p-1.5': role.logo.look === 'dark',
        }"
      >
        <img
          :src="role.logo.src"
          alt=""
          loading="lazy"
          class="max-h-full max-w-32 object-contain"
          :class="{ 'rounded-xl': role.logo.look === 'square' }"
        />
      </span>
    </div>
    <div class="max-w-2xl">
      <h2 class="text-2xl font-medium tracking-tight">{{ role.name }}</h2>
      <p class="mt-1 text-lg text-accent">{{ role.role }}</p>
      <p class="mt-3 text-lg leading-relaxed text-muted">{{ role.text }}</p>
      <details v-if="role.details?.length" class="group mt-4">
        <summary
          class="inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-accent px-5 py-2 font-medium text-accent transition-colors hover:bg-accent hover:text-white [&::-webkit-details-marker]:hidden"
        >
          More about {{ role.name }}
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="w-3 group-open:rotate-180 motion-safe:transition-transform"
          >
            <path d="M2 4l4 4 4-4" />
          </svg>
        </summary>
        <p v-for="text in role.details" :key="text" class="mt-4 text-lg leading-relaxed text-muted">
          {{ text }}
        </p>
      </details>
    </div>
  </article>
</template>
