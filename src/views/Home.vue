<template>
  <div class="">
    <h2>{{ counter.count }}</h2>
    <!-- 直接调用actions中的方法 -->
    <button @click="counter.increment(10)">+</button>

    <ul>
      <template v-for="item in homeStore.banners">
        {{ item }}
      </template>
    </ul>

  </div>
</template>

<script setup>
import useCounter from "@/stores/counter";
import useHome from "@/stores/home";

const counter = useCounter();

const homeStore = useHome();
// 也可以监听到数据拿到
homeStore.fetchBanners().then(() => {
  console.log('fetchBanners success')
})

homeStore


</script>

<style scoped lang="scss">
</style>