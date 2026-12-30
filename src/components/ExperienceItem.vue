<script setup lang="ts">
import type { Role } from '@/content/experience'

defineProps<{ role: Role }>()
</script>

<template>
  <details class="group">
    <summary
      class="row relative grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-6 py-6 transition-[color,padding] duration-300 group-open:text-accent md:grid-cols-[10rem_1fr_16rem_auto] md:py-7 [&::-webkit-details-marker]:hidden"
    >
      <span class="text-muted transition-colors max-md:col-span-2 max-md:mb-1">{{
        role.years
      }}</span>
      <h3 class="text-2xl leading-tight font-medium tracking-[-0.03em] text-balance md:text-4xl">
        {{ role.name }}
      </h3>
      <span class="transition-colors max-md:order-last max-md:mt-1">{{ role.role }}</span>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        aria-hidden="true"
        class="w-7 duration-300 group-open:rotate-45 motion-safe:transition-transform"
      >
        <path d="M12 4v16M4 12h16" />
      </svg>
    </summary>
    <div class="grid gap-x-6 gap-y-5 pb-10 md:grid-cols-[10rem_1fr]">
      <!-- The name is right above it, so the logo itself needs no description. -->
      <span
        v-if="role.logo"
        class="inline-flex h-14 items-center justify-self-start rounded-xl"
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
          class="max-h-full max-w-28 object-contain"
          :class="{ 'rounded-xl': role.logo.look === 'square' }"
        />
      </span>
      <div class="max-w-2xl space-y-4 text-lg leading-relaxed text-muted md:col-start-2">
        <p class="text-ink">{{ role.text }}</p>
        <p v-for="text in role.details" :key="text">{{ text }}</p>
        <p v-if="role.link">
          <a
            :href="role.link.url"
            class="inline-block py-1 font-medium text-ink underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent"
            >{{ role.link.label }}</a
          >
        </p>
      </div>
    </div>
  </details>
</template>

<style scoped>
/* A colour that wipes in from the left, slightly wider than the text. */
.row::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 0 -1.25rem;
  border-radius: 1rem;
  background: var(--color-highlight);
  transform: scaleX(0);
  transform-origin: left;
}

@media (hover: hover) {
  .row:hover {
    color: var(--color-ink);
  }

  .row:hover > span {
    color: inherit;
  }

  .row:hover::before {
    transform: none;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .row::before {
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  }
}
</style>
