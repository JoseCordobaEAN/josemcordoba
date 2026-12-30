<script setup lang="ts">
import JcMark from '@/components/JcMark.vue'
import TapeArt from '@/components/TapeArt.vue'
import type { Tape } from '@/components/tapes'

defineProps<{ tape: Tape }>()
</script>

<template>
  <!-- Sized by `--tape`, the height of the tape. -->
  <div class="cover worn" :style="tape.look">
    <p class="name" :class="{ long: tape.title.length > 24 }">{{ tape.title }}</p>
    <TapeArt :art="tape.role?.art ?? 'next'" class="art" />
    <div class="foot">
      <span
        v-if="tape.role?.logo"
        class="logo"
        :class="{ dark: tape.role.logo.look === 'light' || tape.role.logo.look === 'dark' }"
      >
        <img :src="tape.role.logo.src" alt="" draggable="false" />
      </span>
      <JcMark v-else class="mark" />
      <span class="years">{{ tape.years }}</span>
    </div>
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  display: flex;
  flex-direction: column;
  height: var(--tape);
  width: calc(var(--tape) * 0.56);
  padding: calc(var(--tape) * 0.045);
  overflow: hidden;
  border-radius: calc(var(--tape) * 0.012);
  background: var(--tape-bg);
  color: var(--tape-text);
}

.name {
  font-size: calc(var(--tape) * 0.066);
  font-weight: 600;
  line-height: 1;
  letter-spacing: -0.035em;
  text-wrap: balance;
}

.long {
  font-size: calc(var(--tape) * 0.052);
}

.art {
  flex: 1;
  min-height: 0;
  width: 100%;
  margin: calc(var(--tape) * 0.035) 0;
}

.foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: calc(var(--tape) * 0.02);
  height: calc(var(--tape) * 0.095);
}

.logo {
  display: flex;
  align-items: center;
  height: 100%;
  max-width: 55%;
  padding: calc(var(--tape) * 0.014);
  border-radius: calc(var(--tape) * 0.012);
  background: white;
}

.logo.dark {
  background: var(--color-ink);
}

.logo img {
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
}

.mark {
  height: 80%;
  width: auto;
}

.years {
  font-size: calc(var(--tape) * 0.034);
  font-weight: 500;
  white-space: nowrap;
}
</style>
