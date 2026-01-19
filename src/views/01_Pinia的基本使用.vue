<template>
  <div class="">
    home
    <h2>{{ counterStore.count }}</h2>
    <!-- pinia可以直接拿数据来操作 -->
    <button @click="counterStore.count++">+</button>
  </div>
</template>

<script setup>
import useCounter from '../stores/counter.js'

const counterStore = useCounter();

// 解构会失去响应性，所以不要解构赋值
// const { count } = counterStore;
  
</script>

<style scoped>
</style>