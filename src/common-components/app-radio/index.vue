<script setup lang="ts">
interface Props {
  modelValue: string
  value: string
  label?: string
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function select(): void {
  emit('update:modelValue', props.value)
}
</script>

<template>
  <label class="app-radio">
    <input
      type="radio"
      class="app-radio__native"
      :value="value"
      :checked="modelValue === value"
      @change="select"
    />
    <span class="app-radio__circle" :class="{ 'app-radio__circle--checked': modelValue === value }">
      <span v-if="modelValue === value" class="app-radio__dot"></span>
    </span>
    <span v-if="label" class="app-radio__label">
      {{ label }}
    </span>
  </label>
</template>

<style src="./style.scss" lang="scss"></style>
