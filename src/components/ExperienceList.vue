<script setup lang="ts">
import { computed, ref } from 'vue'
import ExperienceItem from '@/components/ExperienceItem.vue'
import { roles, roleTypes, type RoleType } from '@/content/experience'

const filters: { type?: RoleType; label: string }[] = [{ label: 'All' }, ...roleTypes]

const selected = ref<RoleType>()
const shown = computed(() => {
  const type = selected.value
  return type ? roles.filter(({ types }) => types.includes(type)) : roles
})
</script>

<template>
  <div>
    <div role="group" aria-label="Filter roles by type" class="flex flex-wrap gap-2">
      <button
        v-for="filter in filters"
        :key="filter.label"
        type="button"
        :aria-pressed="selected === filter.type"
        class="cursor-pointer rounded-full border px-5 py-2 font-medium transition-colors"
        :class="
          selected === filter.type
            ? 'border-accent bg-accent text-white'
            : 'border-muted hover:border-accent hover:text-accent'
        "
        @click="selected = filter.type"
      >
        {{ filter.label }}
      </button>
    </div>
    <p role="status" class="mt-4 text-muted">
      Showing {{ shown.length }} of {{ roles.length }} roles
    </p>
    <ol class="isolate mt-8 border-b border-line">
      <li v-for="role in shown" :key="role.name" class="border-t border-line">
        <ExperienceItem :role="role" />
      </li>
    </ol>
  </div>
</template>
