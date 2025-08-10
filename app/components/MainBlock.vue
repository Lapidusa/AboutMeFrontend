<template>
  <main class="main">
    <h1 :class="['main__title', $i18n.locale === 'en' ? 'main__title--en' : 'main__title--ru']">
      {{ $t('StartPage.Title') }}
    </h1>
  </main>
</template>

<script setup lang="ts">
</script>

<style lang="sass" scoped>
@use '@assets/styles/mixins' as *
.main
  &__title
    @apply text-center text-nowrap bg-gradient-title select-none
    font-size: clamp(14px, 10vw, 140px)
    line-height: clamp(14px, 10vw, 140px)
    @include text-gradient-title
    &--en
      font-size: clamp(14px, 13.5vw, 170px)
</style>