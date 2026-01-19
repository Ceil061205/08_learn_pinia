import { defineStore } from "pinia";

const useHome = defineStore("home", {
  state: () => ({
    banners: []
  }),
  actions: {
    // 异步函数默认返回一个Promise
    async fetchBanners() {
      const res = await fetch("/api/banners");
      this.banners = (await res.json()).data;
    }
  }
});

export default useHome;