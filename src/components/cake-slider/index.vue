<script setup lang="ts">
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Thumbs } from 'swiper/modules'
import type { Swiper as SwiperClass } from 'swiper/types'

import type { Cake } from '@/types'

import 'swiper/css'
import 'swiper/css/thumbs'

interface Props {
  cake: Cake
}

defineProps<Props>()

const thumbsSwiper = ref<SwiperClass | null>(null)

function setThumbsSwiper(swiper: SwiperClass): void {
  thumbsSwiper.value = swiper
}
</script>

<template>
  <div class="cake-slider">
    <swiper :modules="[Thumbs]" :thumbs="{ swiper: thumbsSwiper }" class="cake-slider__main">
      <swiper-slide v-for="(slide, index) in cake.slides" :key="index">
        <img :src="slide.img" :alt="cake.name" class="cake-slider__main-img" />
      </swiper-slide>
    </swiper>

    <swiper
      :modules="[Thumbs]"
      :slides-per-view="4"
      :space-between="8"
      watch-slides-progress
      class="cake-slider__thumbs"
      @swiper="setThumbsSwiper"
    >
      <swiper-slide v-for="(slide, index) in cake.slides" :key="index">
        <img :src="slide.img" :alt="cake.name" class="cake-slider__thumb-img" />
      </swiper-slide>
    </swiper>
  </div>
</template>

<style src="./style.scss" lang="scss"></style>
