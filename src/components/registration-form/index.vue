<script setup lang="ts">
import AppModal from '@/common-components/app-modal/index.vue'
import AppInput from '@/common-components/app-input/index.vue'
import AppButton from '@/common-components/app-button/index.vue'
import AppPhoneInput from '@/common-components/app-phone-input/index.vue'

import { useRegistrationForm } from './composables/useRegistrationForm'

interface Props {
  modelValue: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const { form, errors, validate, clearFieldError, reset } = useRegistrationForm()

function close(): void {
  emit('update:modelValue', false)
}

function submit(): void {
  if (!validate()) {
    return
  }

  // здесь была бы отправка на бэкенд
  reset()
  close()
}
</script>

<template>
  <app-modal :model-value="modelValue" @update:model-value="close">
    <h3 class="registration-form__title">Регистрация</h3>
    <p class="registration-form__subtitle">Для участия в аукционе необходимо зарегистрироваться</p>

    <div class="registration-form__grid">
      <app-input
        v-model="form.firstName"
        label="Имя"
        placeholder="Иван"
        :error="errors.firstName"
        @update:model-value="clearFieldError('firstName')"
      />
      <app-input
        v-model="form.lastName"
        label="Фамилия"
        placeholder="Иванов"
        :error="errors.lastName"
        @update:model-value="clearFieldError('lastName')"
      />
      <app-input
        v-model="form.middleName"
        label="Отчество"
        placeholder="Иванович"
        :error="errors.middleName"
        @update:model-value="clearFieldError('middleName')"
      />
      <app-phone-input
        v-model="form.phone"
        label="Телефон"
        :error="errors.phone"
        @update:model-value="clearFieldError('phone')"
      />
      <app-input
        v-model="form.email"
        label="E-mail"
        placeholder="pochta@mail.ru"
        :error="errors.email"
        @update:model-value="clearFieldError('email')"
      />
      <app-input
        v-model="form.city"
        label="Город"
        placeholder="Москва"
        :error="errors.city"
        @update:model-value="clearFieldError('city')"
      />
    </div>

    <div class="registration-form__footer">
      <app-button class="registration-form__submit" @click="submit">
        Зарегистрироваться
      </app-button>
      <p class="registration-form__policy">
        Нажимая на кнопку, вы соглашаетесь с
        <router-link to="/rules">политикой конфиденциальности</router-link>
      </p>
    </div>
  </app-modal>
</template>

<style src="./style.scss" lang="scss"></style>
