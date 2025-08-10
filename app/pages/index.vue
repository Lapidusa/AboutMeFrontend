<script setup lang="ts">
import { onMounted } from 'vue'

onMounted(() => {
  const header = document.querySelector('.header') as HTMLElement | null
  const space = document.querySelector('.space') as HTMLElement | null

  if (header && space) {
    const height = header.offsetHeight
    space.style.height = `${height}px`
  }
})
</script>


<template>
  <Header class="header-component"/>
  <div class="space" style="background: black"></div>
  <MainBlock />
</template>