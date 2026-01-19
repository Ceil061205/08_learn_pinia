<template>
  <div class="">
    <h2>{{ counter.doubleCount }}</h2>
    <h2>{{ counter.doubleCountAddOne }}</h2>
    <h2>{{ counter.getFriendById(1) }}</h2>
    <h2>{{ counter.showMsg }}</h2>
  </div>
</template>

<script setup>
import useCounter from "@/stores/counter";
const counter = useCounter();
</script>

<style scoped lang="scss">
</style>