<script setup lang="ts">
import type { Bet } from '@/types'

interface Props {
  bets: Bet[]
}

defineProps<Props>()
</script>

<template>
  <div class="bet-list">
    <ul v-if="bets.length" class="bet-list__items">
      <li v-for="bet in bets" :key="bet.id" class="bet-list__item">
        <div class="bet-list__row">
          <div class="bet-list__person">
            <img :src="bet.avatar" :alt="bet.userName" class="bet-list__avatar" />
            <p class="bet-list__name">{{ bet.userName }}</p>
          </div>
          <span class="bet-list__time">{{ bet.created }}</span>
        </div>
        <p class="bet-list__amount">{{ bet.amount }}&nbsp;{{ bet.currency }}</p>
      </li>
    </ul>

    <p v-else class="bet-list__empty">Пока не было сделано ни одной ставки</p>
  </div>
</template>

<style src="./style.scss" lang="scss"></style>
