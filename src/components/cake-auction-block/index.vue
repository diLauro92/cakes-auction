<script setup lang="ts">
import { computed, ref } from 'vue'

import type { Cake } from '@/types'
import { useBetsStore } from '@/stores'
import AppButton from '@/common-components/app-button/index.vue'
import BetList from '@/components/bet-list/index.vue'
import StatusBadge from '@/components/status-badge/index.vue'
import IconCheck from '@/common-components/icons/icon-check.vue'

interface Props {
  cake: Cake
}

const props = defineProps<Props>()

const betsStore = useBetsStore()

const cakeBets = computed(() => betsStore.getBetsByCakeId(props.cake.id))

const step = ref(props.cake.minStep)
const isBetPlaced = ref(false)

const minBet = computed(() => {
  if (cakeBets.value.length) {
    return cakeBets.value[0].amount + props.cake.minStep
  }

  return props.cake.startBet
})

const yourBet = computed(() => minBet.value + step.value - props.cake.minStep)
const canDecrease = computed(() => step.value > props.cake.minStep)

function increaseStep(): void {
  step.value += props.cake.minStep
}

function decreaseStep(): void {
  if (canDecrease.value) {
    step.value -= props.cake.minStep
  }
}

function makeBet(): void {
  betsStore.addBet({
    userName: 'Вы',
    amount: yourBet.value,
    currency: props.cake.currency,
    created: '1 минуту назад',
    cakeId: props.cake.id,
    avatar: '/images/avatars/profile.png',
  })

  step.value = props.cake.minStep
  isBetPlaced.value = true
}
</script>

<template>
  <div class="cake-auction-block">
    <div class="cake-auction-block__form">
      <h2 class="cake-auction-block__title">Сделать ставку</h2>

      <p class="cake-auction-block__label">Шаг</p>
      <div class="cake-auction-block__counter">
        <button
          type="button"
          class="cake-auction-block__counter-btn"
          :disabled="!canDecrease"
          @click="decreaseStep"
        >
          −
        </button>
        <span class="cake-auction-block__counter-value">{{ step }}</span>
        <button type="button" class="cake-auction-block__counter-btn" @click="increaseStep">
          +
        </button>
      </div>

      <p class="cake-auction-block__label">Ваша ставка:</p>
      <p class="cake-auction-block__your-bet">{{ yourBet }}&nbsp;{{ cake.currency }}</p>

      <app-button :disabled="!cake.active" class="cake-auction-block__submit" @click="makeBet">
        Сделать ставку
      </app-button>
    </div>

    <div class="cake-auction-block__history">
      <div class="cake-auction-block__history-head">
        <h2 class="cake-auction-block__title">История ставок</h2>
        <status-badge v-if="isBetPlaced" active>
          <template #icon>
            <icon-check />
          </template>
          Ставка сделана
        </status-badge>
      </div>

      <bet-list :bets="cakeBets" />
    </div>
  </div>
</template>

<style src="./style.scss" lang="scss"></style>
