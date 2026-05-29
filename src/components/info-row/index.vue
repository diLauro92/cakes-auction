<script setup lang="ts">
import IconCheck from '@/common-components/icons/icon-check.vue'

interface Props {
  muted?: boolean
}

defineProps<Props>()
</script>

<template>
  <div class="info-row">
    <icon-check
        class="info-row__icon"
        :class="{ 'info-row__icon--muted': muted }"
    />
    <p class="info-row__text">
      <slot />
    </p>
  </div>
</template>

<style src="./style.scss" lang="scss"></style>