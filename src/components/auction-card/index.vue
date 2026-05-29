<script setup lang="ts">
import { computed } from 'vue'

import type { Cake } from '@/types'
import { useReferencesStore } from '@/stores'
import { getCakeStatusText, getCakeDeliveryText } from '@/helpers/cake'
import AppButton from '@/common-components/app-button/index.vue'
import CakeFilling from '@/components/cake-filling/index.vue'
import StatusBadge from '@/components/status-badge/index.vue'
import InfoRow from '@/components/info-row/index.vue'

interface Props {
  cake: Cake
}

const props = defineProps<Props>()

const referencesStore = useReferencesStore()

const filling = computed(() => referencesStore.getFillingById(props.cake.filling))
const cakeLink = computed(() => `/${props.cake.slug}`)
const buttonTag = computed(() => (props.cake.active ? 'router-link' : 'button'))
const statusText = computed(() => getCakeStatusText(props.cake))
const deliveryText = computed(() => getCakeDeliveryText(props.cake))
</script>

<template>
  <article class="auction-card">
    <router-link :to="cakeLink" class="auction-card__img-link">
      <img :src="cake.img" :alt="cake.name" class="auction-card__img" />
    </router-link>

    <div class="auction-card__info">
      <h3 class="auction-card__title">{{ cake.name }}</h3>

      <status-badge class="auction-card__status" :active="cake.active">
        {{ statusText }}
      </status-badge>

      <cake-filling
          v-if="filling"
          :filling="filling"
          class="auction-card__filling"
      />

      <info-row class="auction-card__row">
        Адрес: {{ cake.address }}
      </info-row>

      <info-row class="auction-card__row" :muted="!cake.delivery">
        {{ deliveryText }}
      </info-row>

      <p class="auction-card__bet-label">Начальная ставка</p>
      <div class="auction-card__bet">
        <span class="auction-card__bet-amount">
          {{ cake.startBet }}&nbsp;{{ cake.currency }}
        </span>
        <span class="auction-card__bet-step">
          минимальный шаг {{ cake.minStep }}&nbsp;{{ cake.currency }}
        </span>
      </div>

      <app-button
          :tag="buttonTag"
          :to="cakeLink"
          :disabled="!cake.active"
          class="auction-card__btn"
      >
        Участвовать
      </app-button>
    </div>
  </article>
</template>

<style src="./style.scss" lang="scss"></style>