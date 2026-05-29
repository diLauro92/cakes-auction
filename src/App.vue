<script setup lang="ts">
import TopBar from '@/components/top-bar/index.vue'
import FooterBlock from '@/components/footer-block/index.vue'
</script>

<template>
  <top-bar />
  <router-view />
  <footer-block />
</template>

<style scoped lang="scss"></style>
