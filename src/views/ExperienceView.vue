<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'
import { useRouter } from 'vue-router'
import ExperienceList from '@/components/ExperienceList.vue'
import RoleShelf from '@/components/RoleShelf.vue'

const router = useRouter()
const title = useTemplateRef<HTMLElement>('title')

// Coming from another page of the site, continue at the title with the keyboard or screen reader.
onMounted(() => {
  if (router.options.history.state.back) title.value?.focus({ preventScroll: true })
})
</script>

<template>
  <section
    aria-labelledby="experience-title"
    class="flex min-h-svh flex-col justify-between gap-y-4 overflow-x-clip pt-24 pb-6 md:pt-28"
  >
    <div class="pointer-events-none relative z-10 mx-auto w-full max-w-page px-6 md:px-10">
      <h1
        id="experience-title"
        ref="title"
        tabindex="-1"
        class="text-4xl font-medium tracking-[-0.03em] outline-none focus:shadow-none md:text-5xl"
      >
        Experience
      </h1>
      <p class="mt-2 max-w-xs text-lg leading-snug text-balance text-muted">
        20 years on tape. Pick one and press play.
      </p>
    </div>
    <!-- The tapes at the sides are lower, so the shelf can start beside the title. -->
    <RoleShelf class="md:-mt-28" />
  </section>
  <section
    aria-labelledby="roles-title"
    class="mx-auto max-w-page px-6 pt-20 pb-24 md:px-10 md:pt-28 md:pb-36"
  >
    <h2 id="roles-title" class="text-3xl font-medium tracking-tight md:text-4xl">Every role</h2>
    <ExperienceList class="mt-8" />
  </section>
</template>
