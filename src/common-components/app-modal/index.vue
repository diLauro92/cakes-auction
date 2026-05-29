<script setup lang="ts">
import { watch, onBeforeUnmount } from 'vue'

interface Props {
  modelValue: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

function close(): void {
  emit('update:modelValue', false)
}

function lockScroll(isLocked: boolean): void {
  document.body.style.overflow = isLocked ? 'hidden' : ''
}

watch(
  () => props.modelValue,
  (isOpen) => {
    lockScroll(isOpen)
  },
)

onBeforeUnmount(() => {
  lockScroll(false)
})
</script>

<template>
  <transition name="app-modal">
    <div v-if="modelValue" class="app-modal" @click.self="close">
      <div class="app-modal__window">
        <button type="button" class="app-modal__close" aria-label="Закрыть" @click="close">
          <svg viewBox="0 0 20 20" fill="none">
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
            />
          </svg>
        </button>

        <div class="app-modal__content">
          <slot />
        </div>
      </div>
    </div>
  </transition>
</template>

<style src="./style.scss" lang="scss"></style>
