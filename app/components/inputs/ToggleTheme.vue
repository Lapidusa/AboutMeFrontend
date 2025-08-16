<script setup lang="ts">
import { ref, onMounted, watch } from "vue"

const isDark = ref(false)

const applyTheme = (dark: boolean) => {
  const root = document.documentElement
  root.classList.toggle("dark", dark)
  localStorage.setItem("theme", dark ? "dark" : "light")
}

onMounted(() => {
  const savedTheme = localStorage.getItem("theme")
  isDark.value = savedTheme
      ? savedTheme === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches
  applyTheme(isDark.value)
})

watch(isDark, applyTheme)
</script>

<template>
  <div class="theme-toggle">
    <input
        id="switch"
        type="checkbox"
        v-model="isDark"
        class="visually-hidden"
        tabindex="-1"
    />
    <label
        for="switch"
        class="switch-label"
        tabindex="0"
        @keydown.enter.space.prevent="isDark = !isDark"
    >
      <span class="visually-hidden">
        {{ isDark ? "Сменить тему на светлую" : "Сменить тему на тёмную" }}
      </span>
    </label>
  </div>
</template>

<style scoped lang="sass">
.theme-toggle
  display: inline-block

.switch-label
  @apply cursor-pointer w-12 h-6 bg-black block rounded-full relative overflow-hidden
  display: block
  position: relative

  &:after
    @apply absolute top-[2px] left-[2px] w-[20px] h-[20px] bg-white rounded-full transition-all duration-300
    content: ''

  &:focus-visible
    outline: 2px solid currentColor
    outline-offset: 2px

input:checked + .switch-label
  @apply bg-white

input:checked + .switch-label:after
  transform: translateX(calc(100% + 2px))
  @apply bg-black

.switch-label:active:after
  width: 16px

.visually-hidden
  position: absolute
  width: 1px
  height: 1px
  padding: 0
  margin: -1px
  overflow: hidden
  clip: rect(0, 0, 0, 0)
  white-space: nowrap
  border: 0
</style>