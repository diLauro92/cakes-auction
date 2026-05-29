<script setup lang="ts">
interface Props {
  modelValue: string
  label?: string
  placeholder?: string
  error?: string
  type?: 'text' | 'date' | 'time' | 'number'
  suffix?: string
}

withDefaults(defineProps<Props>(), {
  type: 'text',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onInput(event: Event): void {
  const target = event.target as HTMLInputElement

  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="app-input">
    <label v-if="label" class="app-input__label">{{ label }}</label>
    <div class="app-input__control">
      <input
        :value="modelValue"
        :type="type"
        :placeholder="placeholder"
        class="app-input__field"
        :class="{
          'app-input__field--error': error,
          'app-input__field--with-suffix': suffix,
        }"
        @input="onInput"
      />
      <span v-if="suffix" class="app-input__suffix">{{ suffix }}</span>
    </div>
    <p v-if="error" class="app-input__error">{{ error }}</p>
  </div>
</template>

<style src="./style.scss" lang="scss"></style>
