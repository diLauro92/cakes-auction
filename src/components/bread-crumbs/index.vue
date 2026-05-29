<script setup lang="ts">
import type { BreadcrumbItem } from '@/types'

interface Props {
  items: BreadcrumbItem[]
}

defineProps<Props>()
</script>

<template>
  <nav class="bread-crumbs">
    <template v-for="(item, index) in items" :key="index">
      <router-link v-if="item.to" :to="item.to" class="bread-crumbs__item bread-crumbs__link">
        {{ item.label }}
      </router-link>
      <span v-else class="bread-crumbs__item bread-crumbs__current">
        {{ item.label }}
      </span>
    </template>
  </nav>
</template>

<style src="./style.scss" lang="scss"></style>
