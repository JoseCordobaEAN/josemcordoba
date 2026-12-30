<script setup lang="ts">
import { useTemplateRef } from 'vue'
import AiSection from '@/components/AiSection.vue'
import BackgroundSection from '@/components/BackgroundSection.vue'
import DecodedText from '@/components/DecodedText.vue'
import FeaturedProjects from '@/components/FeaturedProjects.vue'
import HandSignature from '@/components/HandSignature.vue'
import JourneySection from '@/components/JourneySection.vue'
import { useInView } from '@/components/inView'
import { linkedInUrl, principles } from '@/content/home'

// Reached once the section fills the upper half of the screen.
const leadershipReached = useInView(useTemplateRef<HTMLElement>('leadership'), 0, '50%')
</script>

<template>
  <JourneySection />
  <AiSection />
  <FeaturedProjects />

  <section
    id="leadership"
    ref="leadership"
    aria-labelledby="leadership-title"
    class="mx-auto max-w-page px-6 pt-24 md:px-10 md:pt-36"
  >
    <h2 id="leadership-title" class="text-3xl font-medium tracking-tight md:text-4xl">
      <DecodedText text="How I lead" :ready="leadershipReached" />
    </h2>
    <div class="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2 md:gap-y-16">
      <div v-for="(principle, index) in principles" :key="principle.title" class="max-w-lg">
        <h3 class="text-2xl font-medium tracking-tight">
          <DecodedText
            :text="principle.title"
            :ready="leadershipReached"
            :delay="200 + index * 150"
          />
        </h3>
        <p class="mt-3 text-lg leading-relaxed text-muted">{{ principle.text }}</p>
      </div>
    </div>
  </section>

  <BackgroundSection />

  <section
    id="contact"
    data-tone="dark"
    aria-labelledby="contact-title"
    class="flex min-h-svh items-center bg-accent text-white"
  >
    <div
      class="mx-auto grid w-full max-w-page items-center gap-16 px-6 py-24 md:px-10 md:py-32 lg:grid-cols-2 lg:gap-12"
    >
      <div>
        <h2
          id="contact-title"
          class="max-w-[20ch] text-4xl leading-tight font-medium tracking-[-0.03em] text-balance md:text-6xl"
        >
          Building or reshaping a technology organization? Let’s talk.
        </h2>
        <a
          :href="linkedInUrl"
          class="mt-10 inline-block rounded-full bg-white px-7 py-3.5 font-medium text-ink transition-colors hover:bg-ink hover:text-white"
          >Message me on LinkedIn</a
        >
      </div>
      <HandSignature class="w-64 md:w-96 lg:w-full" />
    </div>
  </section>
</template>
