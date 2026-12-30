<script setup lang="ts">
import { useTemplateRef } from 'vue'
import HandMark from '@/components/HandMark.vue'
import { useInView } from '@/components/inView'
import RollingNumber from '@/components/RollingNumber.vue'
import { impact } from '@/content/home'

// Reached once the section fills the upper half of the screen.
const reached = useInView(useTemplateRef<HTMLElement>('section'), 0, '50%')
</script>

<template>
  <section
    id="impact"
    ref="section"
    aria-labelledby="impact-title"
    class="mx-auto max-w-page px-6 pt-24 md:px-10 md:pt-36"
  >
    <h2 id="impact-title" class="text-3xl font-medium tracking-tight md:text-4xl">Impact</h2>
    <ul class="mt-10 border-b border-line">
      <li
        v-for="item in impact"
        :key="item.title"
        class="grid gap-6 border-t border-line py-10 md:grid-cols-2 md:gap-12 md:py-14"
      >
        <p>
          <span
            class="block text-5xl leading-none font-medium tracking-[-0.04em] text-accent lg:text-7xl"
            ><span class="relative inline-block"
              ><RollingNumber :value="item.figure" :ready="reached" /><HandMark
                v-if="item.marked"
                shape="underline"
                :drawn="reached"
                :delay="1900"
                class="top-[104%] left-0 h-[0.22em] w-full text-highlight" /></span
          ></span>
          <span class="mt-5 block text-muted">{{ item.caption }}</span>
        </p>
        <div class="max-w-xl">
          <h3 class="text-2xl font-medium tracking-tight">{{ item.title }}</h3>
          <p class="mt-3 text-lg leading-relaxed text-muted">{{ item.text }}</p>
        </div>
      </li>
    </ul>
  </section>
</template>
