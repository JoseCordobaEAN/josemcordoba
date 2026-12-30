<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import TapeCover from '@/components/TapeCover.vue'
import type { Tape } from '@/components/tapes'
import { linkedInUrl } from '@/content/home'

defineProps<{ tape: Tape }>()
const emit = defineEmits<{ close: []; move: [by: number] }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
onMounted(() => {
  dialog.value?.showModal?.()
  window.addEventListener('keydown', onKey, true)
})
onBeforeUnmount(() => window.removeEventListener('keydown', onKey, true))

// On the window, so the keys work wherever the focus is.
function onKey(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    dialog.value?.close()
  } else if (event.key === 'ArrowLeft') emit('move', -1)
  else if (event.key === 'ArrowRight') emit('move', 1)
}

// The second click of a double click on the shelf must not press something in here.
const openedAt = performance.now()
function onClick(event: MouseEvent) {
  if (event.detail < 2 || performance.now() - openedAt > 500) return
  event.preventDefault()
  event.stopPropagation()
}
</script>

<template>
  <!-- The browser keeps the focus inside and gives it back after closing. -->
  <dialog
    ref="dialog"
    aria-labelledby="story-title"
    class="story m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-ink text-white"
    @close="emit('close')"
    @click.capture="onClick"
  >
    <div
      class="mx-auto grid min-h-full max-w-page content-center items-center gap-x-20 gap-y-10 px-6 py-24 md:grid-cols-[auto_1fr] md:px-10"
    >
      <button
        type="button"
        class="fixed top-5 right-5 z-10 cursor-pointer rounded-full bg-white px-5 py-2.5 font-medium text-ink transition-colors hover:bg-highlight md:right-10"
        @click="dialog?.close()"
      >
        Close
      </button>
      <div class="scene justify-self-center" aria-hidden="true">
        <TapeCover :key="tape.title" :tape="tape" class="swing shadow-2xl" />
      </div>
      <div class="max-w-2xl">
        <div :key="tape.title" aria-live="polite">
          <p v-if="tape.role" class="rise text-highlight">
            {{ tape.role.kind }}<template v-if="tape.years"> · {{ tape.years }}</template>
          </p>
          <h2
            id="story-title"
            class="rise mt-3 text-4xl leading-[1.02] font-medium tracking-[-0.035em] text-balance md:text-6xl"
          >
            {{ tape.title }}
          </h2>
          <p class="rise rise-2 mt-4 text-xl">{{ tape.subtitle }}</p>
          <div class="rise rise-2 mt-6 space-y-4 text-lg leading-relaxed text-white/85">
            <template v-if="tape.role">
              <p>{{ tape.role.text }}</p>
              <p v-for="text in tape.role.details" :key="text">{{ text }}</p>
            </template>
            <p v-else>
              This tape is still empty. If you have an idea for it, I would like to hear it.
            </p>
          </div>
        </div>
        <!-- Not replaced with the text, so the buttons keep the focus. -->
        <div class="rise rise-3 mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a
            v-if="!tape.role || tape.role.link"
            :href="tape.role?.link?.url ?? linkedInUrl"
            class="py-2 font-medium underline decoration-highlight decoration-2 underline-offset-8 transition-colors hover:text-highlight"
            >{{ tape.role?.link?.label ?? 'Start a conversation on LinkedIn' }}</a
          >
          <span class="flex gap-3">
            <button type="button" class="change" @click="emit('move', -1)">Previous</button>
            <button type="button" class="change" @click="emit('move', 1)">Next</button>
          </span>
        </div>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.story {
  --tape: min(66svh, 38rem);
}

@media (max-width: 48rem) {
  .story {
    --tape: 19rem;
  }
}

.scene {
  perspective: 70rem;
}

.change {
  cursor: pointer;
  border: 1px solid rgb(255 255 255 / 0.5);
  border-radius: 100vw;
  padding: 0.5rem 1.25rem;
  font-weight: 500;
  transition:
    background-color 0.2s,
    color 0.2s;
}

.change:hover {
  background: white;
  color: var(--color-ink);
}

/* The dark ring of the site does not show here. */
.story :focus-visible {
  outline-color: var(--color-highlight);
  box-shadow: none;
}

@media (prefers-reduced-motion: no-preference) {
  .story {
    animation: open 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .swing {
    animation: swing 1s cubic-bezier(0.22, 1, 0.36, 1);
  }

  @keyframes open {
    from {
      clip-path: circle(0 at 50% 45%);
    }
    to {
      clip-path: circle(150% at 50% 45%);
    }
  }

  @keyframes swing {
    from {
      transform: translateX(30%) rotateY(75deg) scale(0.8);
    }
  }
}
</style>
