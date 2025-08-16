<script setup lang="ts">
</script>
<template>
  <main class="main">
    <h1 :class="['main__title', $i18n.locale === 'en' ? 'main__title--en' : 'main__title--ru']">
      {{ $t('StartPage.Title') }}
    </h1>
    <div class="main__wrapper container">
      <div class="main__text">{{ $t('StartPage.Description') }}</div>
      <img class="main__img" src="/images/my_head.png" alt="" loading="lazy"/>
      <div class="main__btn">{{ $t('Buttons.Contact_me') }}</div>
    </div>

  </main>
</template>

<style lang="sass" scoped>
@use '@assets/styles/mixins' as *
.main

  &__title
    @apply text-center text-nowrap bg-gradient-title select-none
    font-size: clamp(14px, 9vw, 136px)
    line-height: clamp(14px, 9vw, 136px)
    background-image: var(--gradient-title)
    @include text-gradient-title

    &--en
      font-size: clamp(14px, 12.5vw, 170px)
      line-height: clamp(14px, 12.5vw, 170px)

  &__wrapper
    @apply relative flex justify-between mx-auto

  &__img
    @apply w-1/3 absolute left-1/2 -translate-x-1/2 -top-20

  &__text
    @apply w-1/3 text-color-text

</style>