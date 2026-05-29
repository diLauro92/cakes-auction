<script setup lang="ts">
import { computed } from 'vue'
interface Props {
  tag?: 'button' | 'router-link'
  to?: string
  nativeType?: 'button' | 'submit'
  disabled?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  tag: 'button',
  to: '',
  nativeType: 'button',
  disabled: false,
})

const resolvedTag = computed(() => (props.disabled ? 'button' : props.tag))
const linkTo = computed(() => (resolvedTag.value === 'router-link' ? props.to : undefined))
const buttonType = computed(() => (resolvedTag.value === 'button' ? props.nativeType : undefined))
const nativeDisabled = computed(() => (props.disabled ? true : undefined))
</script>

<template>
  <component
    :is="resolvedTag"
    :to="linkTo"
    :type="buttonType"
    :disabled="nativeDisabled"
    class="app-button"
    :class="{ 'app-button--disabled': disabled }"
  >
    <slot />
  </component>
</template>

<style src="./style.scss" lang="scss"></style>
