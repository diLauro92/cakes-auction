<script setup lang="ts">
import type { Filling } from '@/types'

interface Props {
  filling: Filling
}

defineProps<Props>()
</script>

<template>
  <div class="cake-filling">
    <img :src="filling.img" :alt="filling.name" class="cake-filling__img" />
    <p class="cake-filling__text">Начинка: {{ filling.name }}</p>
  </div>
</template>

<style src="./style.scss" lang="scss"></style>
