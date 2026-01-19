<template>
  <div class="">
    <h1>Hello {{ name }}!</h1>
    <h2>Age: {{ age }}</h2>
    <h2>Level: {{ level }}</h2>
    <button @click="changeState">修改state</button>
    <button @click="resetState">重置state</button>
  </div>
</template>

<script setup>
import useUser from "../stores/user";
import { storeToRefs } from "pinia";

const userStore = useUser();
const { name, age, level } = storeToRefs(userStore);

function changeState() {
  // 一个一个修改state的方法,常用
  // userStore.age = 20;
  // userStore.level = 10;

  // 批量修改state的方法
  // userStore.$patch({
  //   age: 20,
  //   level: 10,
  // });

  // 替换state的方法
  const oldState = userStore.$state;
  userStore.$state = {
    age: 20,
    level: 10,
  };
  // userStore.$state = oldState; 并没有完全替换state
}

function resetState() {
  // 重置state的方法
  userStore.$reset();
}

</script>

<style scoped>
</style>