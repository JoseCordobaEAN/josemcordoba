<script setup lang="ts">
import { useTemplateRef } from 'vue'
import DepthCarousel from '@/components/DepthCarousel.vue'
import HandMark from '@/components/HandMark.vue'
import { useInView } from '@/components/inView'
import RollingNumber from '@/components/RollingNumber.vue'
import { experience } from '@/content/home'

// Reached once the section fills the upper half of the screen.
const reached = useInView(useTemplateRef<HTMLElement>('section'), 0, '50%')
</script>

<template>
  <section
    id="background"
    ref="section"
    aria-labelledby="background-title"
    class="overflow-x-clip pt-24 pb-20 md:pt-36 md:pb-28"
  >
    <div class="mx-auto max-w-page px-6 md:px-10">
      <h2 id="background-title" class="text-3xl font-medium tracking-tight md:text-4xl">
        Background
      </h2>
      <p class="mt-8 flex flex-col gap-4 md:flex-row md:items-end md:gap-8">
        <span class="text-8xl leading-none font-medium tracking-[-0.05em] text-accent md:text-9xl">
          <span class="relative isolate inline-block">
            <RollingNumber :value="experience.figure" :ready="reached" />
            <HandMark
              shape="circle"
              :drawn="reached"
              :delay="1700"
              class="-top-[16%] -left-[17%] h-[132%] w-[134%] -z-10 text-highlight"
            />
          </span>
        </span>
        <span class="max-w-sm text-xl leading-relaxed text-balance text-muted md:pb-2 md:pl-8"
          >{{ experience.caption }}
          <span class="mt-1 block font-hand text-4xl leading-none whitespace-nowrap text-accent">{{
            experience.note
          }}</span></span
        >
      </p>
    </div>
    <DepthCarousel :open="reached" class="mt-10 md:mt-12" />
    <p class="mt-10 text-center">
      <RouterLink
        to="/experience"
        class="inline-block py-3 font-medium underline decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-accent"
        >See all my roles</RouterLink
      >
    </p>
  </section>
</template>
