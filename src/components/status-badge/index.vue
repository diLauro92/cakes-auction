<script setup lang="ts">
import IconClock from '@/common-components/icons/icon-clock.vue'

interface Props {
  active?: boolean
}

defineProps<Props>()
</script>

<template>
  <div class="status-badge" :class="{ 'status-badge--active': active }">
    <slot name="icon">
      <icon-clock />
    </slot>
    <slot />
  </div>
</template>

<style src="./style.scss" lang="scss"></style>