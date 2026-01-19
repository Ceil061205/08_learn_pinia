import { defineStore } from "pinia";

import useUser from './user'

const useCounter = defineStore('counter', {
  state: () => ({
    count: 90,
    friends: [
      { id: 1, name: 'John' },
      { id: 2, name: 'Jane' }
    ]
  }),
  getters: {
    doubleCount: (state) => state.count * 2,
    // 引入外部的getter
    doubleCountAddOne() {
      // 这里的 `this` 是 store 的实例。
      return this.doubleCount + 1;
    },
    // 也支持返回一个函数。
    getFriendById(state) {
      return function (id) {
        return state.friends.find((friend) => friend.id === id);
      };
    },
    // 用到别的stores中的数据
    showMsg() {
      const userStore = useUser();
      return `name: ${userStore.name}-count:${this.count}`
    }
  },
  actions: {
    // 不传入state
    increment(num) {
      this.count += num || 1;
    }
  },
})

export default useCounter;