<script setup lang="ts">
import { onMounted, ref } from 'vue'

// Plays by itself once, also without a script. A new key starts it again.
const plays = ref(0)
const canReplay = ref(false)
onMounted(() => (canReplay.value = true))
</script>

<template>
  <div>
    <svg
      :key="plays"
      viewBox="0 0 800 330"
      role="img"
      aria-label="Jose plays first base and catches the ball just before runner number 404 arrives. Out!"
      class="w-full overflow-hidden"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <!-- The field -->
      <ellipse cx="400" cy="296" rx="390" ry="26" fill="#c5d6d8" opacity=".55" />
      <path d="M362 292l10-14h62l8 14z" fill="#fff" stroke="#45616a" stroke-width="2" />

      <!-- The runner -->
      <g class="run">
        <g class="bounce">
          <g fill="none" stroke-width="17">
            <path class="limb back" d="M285 212L262 246 234 270" stroke="#45616a" />
            <path class="limb front" d="M285 212L316 240 320 280" stroke="#5d7a83" />
          </g>
          <path class="shoe back" d="M234 272l-7 11" stroke="#08262c" stroke-width="13" />
          <path class="shoe front" d="M321 283h13" stroke="#08262c" stroke-width="13" />
          <g class="slump">
            <path
              class="arm back"
              d="M294 156L268 180 246 164"
              fill="none"
              stroke="#c98f6b"
              stroke-width="12"
            />
            <path d="M286 204L297 160" stroke="#08262c" stroke-width="46" />
            <text
              x="291"
              y="190"
              text-anchor="middle"
              transform="rotate(8 291 184)"
              font-size="21"
              font-weight="700"
              fill="#fff"
            >
              404
            </text>
            <g class="droop">
              <circle cx="306" cy="112" r="21" fill="#c98f6b" />
              <path d="M283 112a23 23 0 0 1 45-6l10 3-2 5-53 2z" fill="#45616a" />
              <circle cx="318" cy="118" r="2.4" fill="#08262c" />
              <path d="M313 126q5-4 9-1" fill="none" stroke="#08262c" stroke-width="2.2" />
            </g>
            <path
              class="arm front"
              d="M300 158L322 184 346 168"
              fill="none"
              stroke="#c98f6b"
              stroke-width="12"
            />
          </g>
        </g>
      </g>
      <g class="dust" fill="#c5d6d8">
        <circle cx="344" cy="284" r="8" />
        <circle cx="331" cy="277" r="6" />
        <circle cx="355" cy="278" r="5" />
      </g>

      <!-- Jose, with one foot on the base -->
      <g class="fielder">
        <g fill="none" stroke="#a9c0c4" stroke-width="20">
          <path d="M478 214L446 240 416 264" />
          <path d="M478 214L528 236 560 276" />
        </g>
        <path d="M414 270h13M560 284h16" stroke="#08262c" stroke-width="14" />
        <g class="cheer">
          <path d="M500 152L503 195 469 216" fill="none" stroke="#dca680" stroke-width="14" />
          <circle cx="469" cy="216" r="10" fill="#dca680" />
        </g>
        <path d="M480 206L508 158" stroke="#006272" stroke-width="50" />
        <path d="M465 220L497 233" stroke="#08262c" stroke-width="7" />
        <path d="M512 134l5-12" stroke="#dca680" stroke-width="17" />
        <circle cx="524" cy="106" r="24" fill="#dca680" />
        <!-- Beard, smile, eyes and cap -->
        <path
          d="M502 104c0 22 9 32 25 32 14 0 21-9 21-23-5 3-9 1-13 1-8 0-11 4-17 2-7-2-9-7-10-12z"
          fill="#2b2322"
        />
        <path d="M527 121q7 6 14 0" fill="none" stroke="#fff" stroke-width="3" />
        <circle cx="529" cy="104" r="2.6" fill="#08262c" />
        <circle cx="541" cy="104" r="2.6" fill="#08262c" />
        <path d="M499 101a25 25 0 0 1 48-7l17 3-1 6-31-3z" fill="#006272" />
        <circle cx="523" cy="78" r="3" fill="#ffc94d" />
        <g class="catch">
          <path d="M514 152L560 142 602 112" fill="none" stroke="#dca680" stroke-width="14" />
          <path d="M514 152L540 146" stroke="#006272" stroke-width="22" />
          <path
            d="M596 116c-8-14-2-34 14-37 5-7 15-6 18 1 9-1 14 8 11 16 5 14-6 29-21 30-9 1-18-2-22-10z"
            fill="#8a4b2a"
          />
          <path d="M608 82l5 14M625 82l-1 14" stroke="#5f3019" stroke-width="3" />
        </g>
      </g>

      <!-- The ball ends up in the glove -->
      <g class="ball">
        <circle cx="618" cy="104" r="12" fill="#ffc94d" />
        <path
          d="M611 95q6 9 0 18M625 95q-6 9 0 18"
          fill="none"
          stroke="#c8402f"
          stroke-width="1.8"
          stroke-dasharray="2.5 2.5"
        />
      </g>

      <text
        class="out font-hand"
        x="668"
        y="236"
        text-anchor="middle"
        font-size="110"
        fill="#006272"
      >
        out!
      </text>
    </svg>
    <p v-if="canReplay" class="text-center motion-reduce:hidden">
      <button
        type="button"
        class="cursor-pointer px-3 py-2 text-base text-muted underline underline-offset-4 transition-colors hover:text-accent"
        @click="plays++"
      >
        Play it again
      </button>
    </p>
  </div>
</template>

<style scoped>
/* Everything is drawn as it ends, so without motion the picture still tells the story. */
.dust {
  opacity: 0;
}

@media (prefers-reduced-motion: no-preference) {
  .run {
    animation: run 1.9s cubic-bezier(0.3, 0.3, 0.6, 1) backwards;
  }

  .bounce {
    animation: bounce 0.19s ease-in-out 10 alternate;
  }

  .limb,
  .shoe {
    transform-origin: 285px 212px;
    animation: stride 0.38s ease-in-out 5 alternate-reverse;
  }

  .limb.front,
  .shoe.front {
    animation-name: stride-front;
  }

  .arm {
    transform-origin: 297px 157px;
    animation: stride-front 0.38s ease-in-out 5 alternate-reverse;
  }

  .arm.front {
    animation-name: stride;
  }

  .slump {
    transform-origin: 285px 212px;
    animation: slump 0.5s ease-out 2s both;
  }

  .droop {
    transform-origin: 300px 134px;
    animation: droop 0.6s ease-out 2.3s both;
  }

  .dust circle {
    transform-box: fill-box;
    transform-origin: center;
  }

  .dust {
    animation: dust 0.7s ease-out 1.75s;
  }

  .ball {
    animation: throw 0.6s linear 0.9s backwards;
  }

  .catch {
    transform-origin: 514px 152px;
    animation: catch 0.35s ease-out 1.5s;
  }

  .cheer {
    transform-origin: 500px 152px;
    animation: cheer 0.5s cubic-bezier(0.3, 1.6, 0.6, 1) 2s backwards;
  }

  .out {
    transform-box: fill-box;
    transform-origin: center;
    animation: out 0.45s cubic-bezier(0.3, 1.7, 0.5, 1) 2.1s backwards;
  }
}

/* The free arm ends up in the air. */
.cheer {
  transform: rotate(122deg);
  transform-origin: 500px 152px;
}

.slump {
  transform: rotate(-4deg);
  transform-origin: 285px 212px;
}

.droop {
  transform: rotate(14deg);
  transform-origin: 300px 134px;
}

.out {
  transform: rotate(-7deg);
  transform-box: fill-box;
  transform-origin: center;
}

@keyframes run {
  from {
    transform: translateX(-400px);
  }
}

@keyframes bounce {
  to {
    transform: translateY(-7px);
  }
}

@keyframes stride {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(-72deg);
  }
}

@keyframes stride-front {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(68deg);
  }
}

@keyframes slump {
  from {
    transform: rotate(8deg);
  }
}

@keyframes droop {
  from {
    transform: rotate(0deg);
  }
}

@keyframes dust {
  from {
    opacity: 0.9;
    transform: translate(0, 0);
  }
  to {
    opacity: 0;
    transform: translate(14px, -16px);
  }
}

@keyframes throw {
  from {
    transform: translate(230px, -70px);
  }
  50% {
    transform: translate(112px, -50px);
  }
}

@keyframes catch {
  30% {
    transform: rotate(-3deg);
  }
}

@keyframes cheer {
  from {
    transform: rotate(0deg);
  }
}

@keyframes out {
  from {
    opacity: 0;
    transform: rotate(-7deg) scale(0.3);
  }
}
</style>
