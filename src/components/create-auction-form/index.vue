<script setup lang="ts">
import { computed } from 'vue'

import { useReferencesStore } from '@/stores'
import AppModal from '@/common-components/app-modal/index.vue'
import AppInput from '@/common-components/app-input/index.vue'
import AppSelect from '@/common-components/app-select/index.vue'
import AppTextarea from '@/common-components/app-textarea/index.vue'
import AppCheckbox from '@/common-components/app-checkbox/index.vue'
import AppRadio from '@/common-components/app-radio/index.vue'
import AppButton from '@/common-components/app-button/index.vue'

import { FILLING_TYPE_OPTIONS, WEIGHT_UNIT_OPTIONS, DURATION_OPTIONS } from './constants'
import { useCreateAuctionForm } from './composables/useCreateAuctionForm'

interface Props {
  modelValue: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const referencesStore = useReferencesStore()

const { form, errors, validate, clearFieldError, reset } = useCreateAuctionForm()

const cityOptions = computed(() =>
  referencesStore.cities.map((city) => ({
    value: city.id,
    label: city.name,
  })),
)

const fillingOptions = computed(() =>
  referencesStore.fillings.map((filling) => ({
    value: filling.id,
    label: filling.name,
  })),
)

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
    <h3 class="create-auction-form__title">Создание аукциона</h3>

    <app-select
      v-model="form.city"
      class="create-auction-form__city"
      label="Город"
      placeholder="Выберите город"
      :options="cityOptions"
      :error="errors.city"
      @update:model-value="clearFieldError('city')"
    />

    <div class="create-auction-form__body">
      <div class="create-auction-form__photos">
        <div class="create-auction-form__photo-preview">
          <svg viewBox="0 0 48 48" fill="none">
            <path
              d="M6 34l10-10 8 8 8-12 10 14M6 10h36v28H6z"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <div class="create-auction-form__photo-thumbs">
          <span v-for="n in 4" :key="n" class="create-auction-form__photo-thumb"></span>
        </div>
        <app-button class="create-auction-form__upload"> Загрузите фотографии </app-button>
      </div>

      <div class="create-auction-form__fields">
        <app-input
          v-model="form.name"
          label="Название аукциона"
          placeholder="Продаётся торт Наполеон"
          :error="errors.name"
          @update:model-value="clearFieldError('name')"
        />

        <div class="create-auction-form__row">
          <app-input
            v-model="form.startBet"
            type="number"
            label="Начальная ставка"
            placeholder="500"
            suffix="₽"
            :error="errors.startBet"
            @update:model-value="clearFieldError('startBet')"
          />
          <app-input
            v-model="form.minStep"
            type="number"
            label="Минимальный шаг"
            placeholder="100"
            suffix="₽"
            :error="errors.minStep"
            @update:model-value="clearFieldError('minStep')"
          />
        </div>

        <div class="create-auction-form__row">
          <app-input
            v-model="form.startDate"
            type="date"
            label="Дата начала аукциона"
            :error="errors.startDate"
            @update:model-value="clearFieldError('startDate')"
          />
          <app-input
            v-model="form.startTime"
            type="time"
            label="Время начала"
            :error="errors.startTime"
            @update:model-value="clearFieldError('startTime')"
          />
          <app-select
            v-model="form.duration"
            label="Продолжительность"
            :options="DURATION_OPTIONS"
            :error="errors.duration"
            @update:model-value="clearFieldError('duration')"
          />
        </div>

        <div class="create-auction-form__filling">
          <div class="create-auction-form__radios">
            <app-radio
              v-for="option in FILLING_TYPE_OPTIONS"
              :key="option.value"
              v-model="form.fillingType"
              :value="option.value"
              :label="option.label"
            />
          </div>
          <div class="create-auction-form__row">
            <app-select
              v-model="form.standardFilling"
              placeholder="Выберите начинку"
              :options="fillingOptions"
              :error="errors.standardFilling"
              :disabled="form.fillingType !== 'standard'"
              @update:model-value="clearFieldError('standardFilling')"
            />
            <app-input
              v-model="form.customFilling"
              placeholder="Напишите название"
              :error="errors.customFilling"
              @update:model-value="clearFieldError('customFilling')"
            />
          </div>
        </div>

        <div class="create-auction-form__filling">
          <div class="create-auction-form__radios">
            <app-radio
              v-for="option in WEIGHT_UNIT_OPTIONS"
              :key="option.value"
              v-model="form.weightUnit"
              :value="option.value"
              :label="option.label"
            />
          </div>
          <div class="create-auction-form__row">
            <app-input
              v-model="form.weightValue"
              type="number"
              placeholder="2000"
              :error="errors.weightValue"
              @update:model-value="clearFieldError('weightValue')"
            />
            <app-input
              v-model="form.piecesValue"
              type="number"
              placeholder="0"
              :error="errors.piecesValue"
              @update:model-value="clearFieldError('piecesValue')"
            />
          </div>
        </div>
      </div>
    </div>

    <app-input
      v-model="form.address"
      class="create-auction-form__address"
      label="Адрес самовывоза"
      placeholder="г. Москва, ул. Ленина, д. 3, кв. 1348"
      :error="errors.address"
      @update:model-value="clearFieldError('address')"
    />

    <app-checkbox
      v-model="form.hasDelivery"
      class="create-auction-form__delivery"
      label="Есть доставка"
    />

    <app-input
      v-if="form.hasDelivery"
      v-model="form.deliveryPrice"
      type="number"
      class="create-auction-form__delivery-price"
      label="Стоимость доставки"
      placeholder="200"
      suffix="₽"
      :error="errors.deliveryPrice"
      @update:model-value="clearFieldError('deliveryPrice')"
    />

    <app-textarea
      v-model="form.description"
      class="create-auction-form__description"
      label="Описание"
      placeholder="Торт как на фото, сделала вчера"
    />

    <div class="create-auction-form__footer">
      <app-button class="create-auction-form__submit" @click="submit"> Создать аукцион </app-button>
      <p class="create-auction-form__policy">
        Нажимая на кнопку, вы соглашаетесь с
        <router-link to="/rules">политикой конфиденциальности</router-link>
      </p>
    </div>
  </app-modal>
</template>

<style src="./style.scss" lang="scss"></style>
