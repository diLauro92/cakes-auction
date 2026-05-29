<script setup lang="ts">
interface Props {
  modelValue: boolean
  label?: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

function toggle(): void {
  emit('update:modelValue', !props.modelValue)
}
</script>

<template>
  <label class="app-checkbox">
    <input type="checkbox" class="app-checkbox__native" :checked="modelValue" @change="toggle" />
    <span class="app-checkbox__box" :class="{ 'app-checkbox__box--checked': modelValue }">
      <svg v-if="modelValue" class="app-checkbox__icon" viewBox="0 0 16 16" fill="none">
        <path
          d="M3.5 8l3 3 6-6.5"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </span>
    <span v-if="label" class="app-checkbox__label">
      {{ label }}
    </span>
  </label>
</template>

<style src="./style.scss" lang="scss"></style>
