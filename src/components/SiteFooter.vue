<template>
  <footer class="bg-ink text-white">
    <div
      class="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-6 gap-y-2 px-6 py-8 md:px-10"
    >
      <!-- The year of the build, until the browser corrects it. -->
      <p data-allow-mismatch="text">
        &copy; {{ new Date().getFullYear() }} Jose Manuel Córdoba Castillo
      </p>
      <RouterLink to="/privacy" class="py-1 transition-colors hover:text-highlight"
        >Privacy and cookies</RouterLink
      >
    </div>
  </footer>
</template>
