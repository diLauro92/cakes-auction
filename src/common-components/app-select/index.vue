<script setup lang="ts">
interface SelectOption {
  value: string | number
  label: string
}

interface Props {
  modelValue: string | number
  options: SelectOption[]
  label?: string
  placeholder?: string
  error?: string
  disabled?: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: string | number]
}>()

function onChange(event: Event): void {
  const target = event.target as HTMLSelectElement

  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="app-select">
    <label v-if="label" class="app-select_label">
      {{ label }}
    </label>
    <div class="app-select__control">
      <select
        :value="modelValue"
        :disabled="disabled"
        class="app-select__field"
        :class="{ 'app-select__field--error': error }"
        @change="onChange"
      >
        <option v-if="placeholder" value="" disabled>
          {{ placeholder }}
        </option>
        <option v-for="option in options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
      <svg class="app-select__arrow" viewBox="0 0 20 20" fill="none">
        <path
          d="M5 8l5 5 5-5"
          stroke="currentColor"
          stroke-width="1.6"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </div>
    <p v-if="error" class="app-select__error">
      {{ error }}
    </p>
  </div>
</template>

<style src="./style.scss" lang="scss"></style>
