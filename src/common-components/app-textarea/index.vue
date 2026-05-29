<script setup lang="ts">
interface Props {
  modelValue: string
  label?: string
  placeholder?: string
  error?: string
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function onInput(event: Event): void {
  const target = event.target as HTMLTextAreaElement

  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="app-textarea">
    <label v-if="label" class="app-textarea__label">
      {{ label }}
    </label>
    <textarea
      :value="modelValue"
      :placeholder="placeholder"
      class="app-textarea__field"
      :class="{ 'app-textarea__field--error': error }"
      @input="onInput"
    >
    </textarea>
    <p v-if="error" class="app-textarea__error">
      {{ error }}
    </p>
  </div>
</template>

<style src="./style.scss" lang="scss"></style>
