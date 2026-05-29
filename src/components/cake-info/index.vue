<script setup lang="ts">
import { computed } from 'vue'

import type { Cake } from '@/types'
import { useReferencesStore } from '@/stores'
import { getCakeStatusText, getCakeDeliveryText } from '@/helpers/cake'
import CakeFilling from '@/components/cake-filling/index.vue'
import StatusBadge from '@/components/status-badge/index.vue'
import InfoRow from '@/components/info-row/index.vue'

interface Props {
  cake: Cake
}

const props = defineProps<Props>()

const referencesStore = useReferencesStore()

const filling = computed(() => referencesStore.getFillingById(props.cake.filling))
const statusText = computed(() => getCakeStatusText(props.cake))
const deliveryText = computed(() => getCakeDeliveryText(props.cake))
</script>

<template>
  <div class="cake-info">
    <div class="cake-info__top">
      <div class="cake-info__main">
        <h1 class="cake-info__title">{{ cake.name }}</h1>

        <status-badge class="cake-info__status" :active="cake.active">
          {{ statusText }}
        </status-badge>

        <p class="cake-info__bet-label">Начальная ставка</p>
        <div class="cake-info__bet">
          <span class="cake-info__bet-amount">
            {{ cake.startBet }}&nbsp;{{ cake.currency }}
          </span>
          <span class="cake-info__bet-step">
            минимальный шаг {{ cake.minStep }}&nbsp;{{ cake.currency }}
          </span>
        </div>
      </div>

      <div class="cake-info__advanced">
        <cake-filling
            v-if="filling"
            :filling="filling"
            class="cake-info__filling"
        />

        <info-row class="cake-info__row">
          Адрес: {{ cake.address }}
        </info-row>

        <info-row class="cake-info__row" :muted="!cake.delivery">
          {{ deliveryText }}
        </info-row>
      </div>
    </div>

    <p class="cake-info__description" v-html="cake.description"></p>
  </div>
</template>

<style src="./style.scss" lang="scss"></style>