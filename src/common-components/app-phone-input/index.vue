<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import IMask, { type InputMask } from 'imask'

interface Props {
  modelValue: string
  label?: string
  error?: string
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const PHONE_MASK = '(000) 000-00-00'

const inputRef = ref<HTMLInputElement | null>(null)
let maskInstance: InputMask | null = null

onMounted(() => {
  if (!inputRef.value) {
    return
  }

  maskInstance = IMask(inputRef.value, { mask: PHONE_MASK })
  maskInstance.on('accept', () => {
    emit('update:modelValue', maskInstance?.unmaskedValue ?? '')
  })
})

onBeforeUnmount(() => {
  maskInstance?.destroy()
  maskInstance = null
})
</script>

<template>
  <div class="app-phone-input">
    <label v-if="label" class="app-phone-input__label">{{ label }}</label>
    <div class="app-phone-input__group">
      <div class="app-phone-input__code">+7</div>
      <input
        ref="inputRef"
        type="tel"
        placeholder="(___) ___-__-__"
        class="app-phone-input__field"
        :class="{ 'app-phone-input__field--error': error }"
      />
    </div>
    <p v-if="error" class="app-phone-input__error">{{ error }}</p>
  </div>
</template>

<style src="./style.scss" lang="scss"></style>
