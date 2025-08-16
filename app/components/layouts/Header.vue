<script setup lang="ts">
import ToggleTheme from "~/components/inputs/ToggleTheme.vue";
</script>

<template>
  <header class="header">
    <nav class="header__nav">
      <ul class="header__list">
        <li class="header__item">
          <a href="" class="header__link link">{{ $t('Menu.About')}}</a>
        </li>
        <li class="header__item">
          <a href="" class="header__link link">{{ $t('Menu.Projects')}}</a>
        </li>
        <li class="header__item">
          <a href="" class="header__link link">{{ $t('Menu.Contacts')}}</a>
        </li>
        <li class="header__item">
          <ToggleTheme/>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped lang="sass">
@use '@assets/styles/mixins' as *

.header
  @apply fixed top-0 w-full bg-gradient-background text-color-text font-bold backdrop-blur-[35px] z-10
  padding: clamp(12px, 2vw, 24px)

  &__nav
    @apply max-w-7xl mx-auto

  &__list
    @apply flex justify-around

  &__link
    @apply uppercase

.link
  @include text-base
</style>