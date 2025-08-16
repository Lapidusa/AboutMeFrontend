<script setup lang="ts">
import { onMounted } from 'vue'
let resizeRaf: number | null = null

function updateSpaceHeight() {
  const header = document.querySelector('.header') as HTMLElement | null
  const space = document.querySelector('.space') as HTMLElement | null

  if (header && space) {
    space.style.height = `${header.offsetHeight -25}px`
  }
}

function onResize() {
  if (resizeRaf) cancelAnimationFrame(resizeRaf)
  resizeRaf = requestAnimationFrame(updateSpaceHeight)
}

onMounted(() => {
  updateSpaceHeight()
  window.addEventListener('resize', onResize)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  if (resizeRaf) cancelAnimationFrame(resizeRaf)
})
</script>


<template>
  <Header/>
  <div class="space"></div>
  <MainBlock />
</template>
<style scoped lang="sass">
.space
  @apply bg-gradient-background
</style>