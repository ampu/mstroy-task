<template>
  <ItemGrid
    :rowData="items"
  />
</template>

<script setup lang="ts">
import ItemGrid from './components/ItemGrid.vue'
import {items} from './mocks/item-mocks.ts'
</script>

<style lang="scss">
</style>
