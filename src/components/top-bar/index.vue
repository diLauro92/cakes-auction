<script setup lang="ts">
import { ref } from 'vue'
import AppButton from '@/common-components/app-button/index.vue'
import RegistrationForm from '@/components/registration-form/index.vue'

const selectedCity = ref('Санкт-Петербург')
const isRegistrationOpen = ref(false)

function onCityClick(): void {
  // выбор города — модалка
}

function openRegistration(): void {
  isRegistrationOpen.value = true
}
</script>

<template>
  <header class="top-bar">
    <div class="top-bar__inner">
      <div class="top-bar__nav-group">
        <router-link to="/" class="top-bar__logo">
          <img src="@/assets/images/logo-sladostey.png" alt="Сладости" class="top-bar__logo-img" />
        </router-link>
        <nav class="top-bar__menu">
          <router-link to="/" class="top-bar__link"> Аукцион </router-link>
          <router-link to="/rules" class="top-bar__link"> Правила аукциона </router-link>
        </nav>
      </div>

      <div class="top-bar__signup">
        <button class="top-bar__city" type="button" @click="onCityClick">
          {{ selectedCity }}
        </button>
        <app-button class="top-bar__register" @click="openRegistration"> Регистрация </app-button>
      </div>
    </div>
  </header>

  <registration-form v-model="isRegistrationOpen" />
</template>

<style src="./style.scss" lang="scss"></style>
